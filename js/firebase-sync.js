(function () {
  const googleRedirectKey = 'mytinerary-google-redirect';
  const clientId = `client-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`;
  let firestore = null;
  let currentTripId = '';
  let currentDocument = null;
  let unsubscribe = null;
  let tripLibraryUnsubscribe = null;
  let remoteStateHandler = null;
  let statusHandler = null;
  let initializationPromise = null;
  let presenceUnsubscribe = null;
  let presenceInterval = null;
  let authStateListenerBound = false;
  let connectionGeneration = 0;

  function updateStatus(status, message) {
    if (statusHandler) statusHandler(status, message);
  }

  function isConfigured() {
    const config = window.FIREBASE_CONFIG || {};
    return Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);
  }

  function cleanState(value) {
    return JSON.parse(JSON.stringify(value));
  }

  async function withSignInTimeout(promise, timeout = 15000) {
    let timer;
    try {
      return await Promise.race([
        promise,
        new Promise((resolve, reject) => {
          timer = setTimeout(() => reject(Object.assign(new Error('Sign-in timed out. Please try again.'), {
            code: 'auth/timeout',
          })), timeout);
        }),
      ]);
    } finally {
      clearTimeout(timer);
    }
  }

  async function initializeFirebase(createGuest = false) {
    if (firestore) return firebase.auth().currentUser?.uid || '';
    if (initializationPromise) return initializationPromise;
    const auth = initializeFirebaseApp();
    initializationPromise = (async () => {
      if (!authStateListenerBound) {
        authStateListenerBound = true;
        auth.onAuthStateChanged((user) => {
          window.dispatchEvent(new CustomEvent('itinerary-auth-user-changed', {
            detail: user ? {
              displayName: user.displayName || user.email?.split('@')[0] || '',
              email: user.email || '',
            } : null,
          }));
        });
      }
      // Prefer LOCAL persistence so a refresh restores the same Google or guest session.
      try {
        await withSignInTimeout(auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL));
      } catch (e) {
        if (e?.code === 'auth/timeout') throw e;
        console.warn('auth.setPersistence LOCAL failed, attempting fallbacks', e);
        try {
          await withSignInTimeout(auth.setPersistence(firebase.auth.Auth.Persistence.SESSION));
          console.info('auth.setPersistence: SESSION fallback applied');
        } catch (e2) {
          if (e2?.code === 'auth/timeout') throw e2;
          console.warn('auth.setPersistence SESSION failed, attempting NONE', e2);
          try {
            await withSignInTimeout(auth.setPersistence(firebase.auth.Auth.Persistence.NONE));
            console.info('auth.setPersistence: NONE fallback applied');
          } catch (e3) {
            if (e3?.code === 'auth/timeout') throw e3;
            console.warn('auth.setPersistence NONE failed; auth may not persist across reloads', e3);
          }
        }
      }
      let restoredUser = auth.currentUser;
      if (!restoredUser) {
        let unsubscribeAuth = () => {};
        try {
          restoredUser = await withSignInTimeout(new Promise((resolve, reject) => {
            unsubscribeAuth = auth.onAuthStateChanged(resolve, reject);
          }));
        } finally {
          unsubscribeAuth();
        }
      }
      let user = restoredUser;
      // Do not create a guest session while a Google redirect is still returning.
      let hasActiveRedirect = null;
      try {
        hasActiveRedirect = localStorage.getItem(googleRedirectKey);
      } catch (error) {
        console.warn('Could not read Google redirect state from local storage', error);
      }
      if (!user && !hasActiveRedirect && createGuest) {
        const anonResult = await withSignInTimeout(auth.signInAnonymously());
        user = anonResult.user;
      }
      firestore = firebase.firestore();
      return user?.uid || '';
    })().catch((error) => {
      initializationPromise = null;
      throw error;
    });
    return initializationPromise;
  }

  function getUid() {
    if (!window.firebase?.apps?.length) return '';
    return window.firebase?.auth().currentUser?.uid || '';
  }

  function getCurrentUser(additionalUserInfo = null) {
    if (!window.firebase?.apps?.length) return null;
    const user = window.firebase?.auth().currentUser;
    if (!user) return null;
    return {
      uid: user.uid,
      anonymous: user.isAnonymous,
      displayName: user.displayName || user.email?.split('@')[0] || '',
      email: user.email || '',
      providerId: additionalUserInfo?.providerId || user.providerData?.find((provider) => provider.providerId !== 'firebase')?.providerId || '',
      isNewUser: additionalUserInfo?.isNewUser === true,
    };
  }

  async function loadAccountProfile() {
    await initializeFirebase();
    const user = firebase.auth().currentUser;
    if (!user) return null;
    const snapshot = await withSignInTimeout(firestore.collection('userProfiles').doc(user.uid).get());
    return snapshot.exists ? snapshot.data() : null;
  }

  async function saveAccountProfile(profile) {
    await initializeFirebase();
    const user = firebase.auth().currentUser;
    if (!user) throw new Error('A signed-in account is required to save its profile.');
    const accountProfile = {
      name: profile.name,
      avatarId: profile.avatarId,
      travelerPersonality: profile.travelerPersonality,
      coverPalette: profile.coverPalette,
      planningHabit: profile.planningHabit,
      setupComplete: profile.setupComplete,
      updatedAt: Number.isFinite(profile.updatedAt) ? profile.updatedAt : 0,
      travelInterests: Array.isArray(profile.travelInterests) ? profile.travelInterests : [],
      passportStampPlacements: Array.isArray(profile.passportStampPlacements) ? profile.passportStampPlacements : [],
      passportStampAutoPlacementHandledCodes: Array.isArray(profile.passportStampAutoPlacementHandledCodes)
        ? profile.passportStampAutoPlacementHandledCodes
        : [],
      passportStampAchievementIds: Array.isArray(profile.passportStampAchievementIds)
        ? profile.passportStampAchievementIds
        : [],
      passportStampCountryCodes: Array.isArray(profile.passportStampCountryCodes)
        ? profile.passportStampCountryCodes
        : [],
    };
    await withSignInTimeout(firestore.collection('userProfiles').doc(user.uid).set(accountProfile, { merge: true }));
  }

  function initializeFirebaseApp() {
    if (!isConfigured()) throw new Error('Firebase is not configured');
    if (!window.firebase) throw new Error('Firebase SDK did not load');
    const config = { ...window.FIREBASE_CONFIG };
    if (window.itineraryNative?.isIOS) {
      if (!window.itineraryNative.firebaseApiKey) {
        throw Object.assign(new Error('Configure the iOS Firebase API key in native/config.local.json, then rebuild the app.'), {
          code: 'native/not-configured',
        });
      }
      config.apiKey = window.itineraryNative.firebaseApiKey;
    }
    if (!firebase.apps.length) firebase.initializeApp(config);
    return firebase.auth();
  }

  async function completeGoogleRedirect() {
    let redirectUrl = null;
    try {
      redirectUrl = localStorage.getItem(googleRedirectKey);
    } catch (e) {
      console.warn('localStorage is disabled', e);
    }
    const auth = initializeFirebaseApp();
    if (window.itineraryNative?.isIOS) {
      return auth.currentUser ? getCurrentUser() : null;
    }
    if (!redirectUrl && auth.currentUser) return getCurrentUser();
    let result = null;
    
    try {
      result = await withSignInTimeout(auth.getRedirectResult());
    } catch (redirectErr) {
      console.warn("Redirect result error, clearing transition state", redirectErr);
      // Clean up local storage key to prevent infinite redirect loops on error
      try {
        localStorage.removeItem(googleRedirectKey);
      } catch (e) {}
      
      if (!auth.currentUser || auth.currentUser.isAnonymous) throw redirectErr;
      result = { user: auth.currentUser };
    }

    // Force redirect detection check on Safari/Google redirect flow if we have stored state
    if (!result?.user && !redirectUrl) {
      return auth.currentUser ? getCurrentUser() : null;
    }

    // Wait explicitly for onAuthStateChanged to resolve if auth is in mid-recovery
    const user = result?.user || auth.currentUser || await new Promise((resolve) => {
      let resolved = false;
      const unsubscribeAuth = auth.onAuthStateChanged((nextUser) => {
        if (!resolved) {
          resolved = true;
          unsubscribeAuth();
          resolve(nextUser);
        }
      });
      setTimeout(() => {
        if (!resolved) {
          resolved = true;
          unsubscribeAuth();
          resolve(auth.currentUser);
        }
      }, 5000);
    });

    // Always tidy up state tracking
    try {
      localStorage.removeItem(googleRedirectKey);
    } catch (e) {}

    if (redirectUrl && (!user || user.isAnonymous)) {
      throw Object.assign(new Error('Google sign-in did not finish. Please try again.'), {
        code: 'auth/redirect-cancelled-by-user',
      });
    }
    if (!user) return null;

    // Set authenticated state explicitly for security.js
    window.__IS_AUTHENTICATED__ = true;
    if (redirectUrl) {
      try {
        const returnUrl = new URL(redirectUrl);
        const currentUrl = new URL(window.location.href);
        if (returnUrl.origin === currentUrl.origin && !currentUrl.searchParams.has('trip')) {
          window.history.replaceState(null, '', returnUrl.href);
        }
      } catch (error) {
        console.warn('Could not restore the Google sign-in return URL', error);
      }
    }
    firestore = firebase.firestore();
    initializationPromise = Promise.resolve(user.uid);
    return getCurrentUser(result?.additionalUserInfo);
  }

  async function finishProviderSignIn(result) {
    firestore = firebase.firestore();
    initializationPromise = Promise.resolve(firebase.auth().currentUser?.uid || '');
    return getCurrentUser(result?.additionalUserInfo);
  }

  async function signInWithNativeProvider(providerId, auth) {
    if (initializationPromise) await initializationPromise;
    const nativeResult = await withSignInTimeout(window.itineraryNative.signIn(providerId), 120000);
    let credential;
    if (providerId === 'apple') {
      if (!nativeResult.rawNonce) throw new Error('Apple sign-in did not return a nonce.');
      credential = new firebase.auth.OAuthProvider('apple.com').credential({
        idToken: nativeResult.idToken, rawNonce: nativeResult.rawNonce,
      });
    } else {
      credential = firebase.auth.GoogleAuthProvider.credential(nativeResult.idToken);
    }
    const result = await withSignInTimeout(auth.signInWithCredential(credential));
    return finishProviderSignIn(result);
  }

  async function signInWithApple() {
    if (!window.itineraryNative?.isIOS) throw new Error('Sign in with Apple is only available in the iOS app.');
    const auth = initializeFirebaseApp();
    return signInWithNativeProvider('apple', auth);
  }

  function signInWithGoogle() {
    let auth;
    try {
      auth = initializeFirebaseApp();
    } catch (error) {
      return Promise.reject(error);
    }
    if (window.itineraryNative?.isIOS) return signInWithNativeProvider('google', auth);
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    try {
      return withSignInTimeout(auth.signInWithPopup(provider), 120000).then(finishProviderSignIn).catch((error) => {
        throw error;
      });
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async function signOut() {
    disconnect();
    if (window.itineraryNative?.isIOS && getCurrentUser()?.providerId === 'google.com') {
      await window.itineraryNative.logoutGoogle();
    }
    await firebase.auth().signOut();
    firestore = null;
    initializationPromise = null;
  }

  async function startFreshGuestSession() {
    initializeFirebaseApp();
    await signOut();
    await initializeFirebase(true);
    return getCurrentUser();
  }

  function getCallable(name, options) {
    return firebase.app().functions('asia-east2').httpsCallable(name, options);
  }

  async function prepareTrip(tripId, initialState, memberName, memberAvatarId) {
    await initializeFirebase();
    const response = await getCallable('prepareTrip', { timeout: 300000 })({
      tripId,
      initialState: cleanState(initialState),
      memberName,
      memberAvatarId,
    });
    return response.data;
  }

  async function setTripPin(tripId, pin, enabled = true) {
    await initializeFirebase();
    const response = await getCallable('setTripPin')({ tripId, pin, enabled });
    return response.data;
  }

  async function joinTrip(tripId, pin, memberName, avatarId) {
    await initializeFirebase();
    const response = await getCallable('joinTrip')({ tripId, pin, memberName, avatarId });
    return response.data;
  }

  async function removeTripMember(tripId, memberUid) {
    await initializeFirebase();
    const response = await getCallable('removeTripMember')({ tripId, memberUid });
    return response.data;
  }

  async function leaveTrip(tripId) {
    await initializeFirebase();
    const response = await getCallable('leaveTrip')({ tripId });
    return response.data;
  }

  async function sendTripInvitation(tripId, recipientUid) {
    await initializeFirebase();
    const response = await getCallable('sendTripInvitation')({ tripId, recipientUid });
    return response.data;
  }

  async function respondToTripInvitation(invitationId, accept, pin = '') {
    await initializeFirebase();
    const response = await getCallable('respondToTripInvitation')({ invitationId, accept, pin });
    return response.data;
  }

  async function getOwnedTrips(tripIds) {
    await initializeFirebase();
    const response = await getCallable('getOwnedTrips')({ tripIds });
    return { ...response.data, uid: getUid() };
  }

  async function getAccessibleTrips() {
    await initializeFirebase();
    const response = await getCallable('getAccessibleTrips')();
    return { ...response.data, uid: getUid() };
  }

  async function watchAccessibleTrips(onUpdate, onError) {
    await initializeFirebase();
    if (tripLibraryUnsubscribe) tripLibraryUnsubscribe();
    const uid = getUid();
    if (!uid || getCurrentUser()?.anonymous) throw new Error('Sign in to watch shared trip likes.');
    tripLibraryUnsubscribe = firestore.collection('trips')
      .where('memberUids', 'array-contains', uid)
      .limit(50)
      .onSnapshot((snapshot) => {
        snapshot.docChanges().forEach((change) => {
          const trip = change.doc.data();
          onUpdate(change.doc.id, {
            isMember: change.type !== 'removed',
            likesCount: trip.likesCount,
          });
        });
      }, (error) => {
        console.error('Shared trip likes listener failed', error);
        if (onError) onError(error);
      });
    return tripLibraryUnsubscribe;
  }

  async function toggleTripLike(tripId) {
    await initializeFirebase();
    const response = await getCallable('toggleTripLike')({ tripId });
    return response.data;
  }

  async function deleteTrip(tripId) {
    await initializeFirebase();
    const response = await getCallable('deleteTrip')({ tripId });
    return response.data;
  }

  function disconnect() {
    connectionGeneration += 1;
    if (unsubscribe) unsubscribe();
    unsubscribe = null;
    if (tripLibraryUnsubscribe) tripLibraryUnsubscribe();
    tripLibraryUnsubscribe = null;
    if (presenceUnsubscribe) {
      try {
        presenceUnsubscribe();
      } catch (e) {}
    }
    presenceUnsubscribe = null;
    if (presenceInterval) clearInterval(presenceInterval);
    presenceInterval = null;

    if (currentTripId && firestore) {
      const uid = getUid();
      if (uid) {
        firestore.collection('trips').doc(currentTripId).collection('presence').doc(uid).delete().catch(() => {});
      }
    }

    currentTripId = '';
    currentDocument = null;
    remoteStateHandler = null;
    statusHandler = null;
  }

  async function connect({ tripId, initialState, memberName, memberAvatarId, onRemoteState, onStatus, onPresence, onAccessRequired, onAccessResolved, onAccessRevoked, onConnectionError, onTripMetadata }) {
    const generation = ++connectionGeneration;
    remoteStateHandler = onRemoteState;
    statusHandler = onStatus;
    if (!isConfigured()) {
      updateStatus('not-configured', 'Firebase setup required');
      return false;
    }

    try {
      await initializeFirebase();
      if (generation !== connectionGeneration) return false;
      const access = await prepareTrip(tripId, initialState, memberName, memberAvatarId);
      if (generation !== connectionGeneration) return false;
      if (onAccessResolved) onAccessResolved({ ...access, uid: getUid() });
      if (!access.access) {
        if (access.revoked) {
          updateStatus('locked', 'Access removed');
          if (onAccessRevoked) onAccessRevoked();
          return false;
        }
        updateStatus('locked', 'PIN required');
        if (onAccessRequired) onAccessRequired(access);
        return false;
      }
      if (currentTripId === tripId && unsubscribe) {
        updateStatus('online', 'Synced');
        return true;
      }
      updateStatus('connecting', 'Connecting…');
      if (unsubscribe) unsubscribe();
      currentTripId = tripId;
      currentDocument = firestore.collection('trips').doc(tripId);
      let receivedInitialRemoteState = false;
      unsubscribe = currentDocument.onSnapshot({ includeMetadataChanges: true }, async (snapshot) => {
        if (currentTripId !== tripId) return;
        if (snapshot.metadata.fromCache) {
          updateStatus('connecting', 'Waiting for latest trip…');
          return;
        }
        if (!snapshot.exists) {
          updateStatus('locked', 'Trip no longer exists');
          if (onAccessRevoked) onAccessRevoked();
          return;
        }

        updateStatus('online', 'Synced');
        const remoteDocument = snapshot.data();
        if (onTripMetadata) onTripMetadata({
          likesCount: remoteDocument.likesCount,
          memberUids: remoteDocument.memberUids,
          accessMembers: remoteDocument.accessMembers,
          ownerUid: remoteDocument.ownerUid,
        });
        if (snapshot.metadata.hasPendingWrites) return;
        if (receivedInitialRemoteState && remoteDocument.updatedBy === clientId) return;
        if (remoteDocument.state && remoteStateHandler) {
          remoteStateHandler(cleanState(remoteDocument.state), !receivedInitialRemoteState);
        }
        receivedInitialRemoteState = true;
      }, (error) => {
        console.error('Firebase sync listener failed', error);
        if (error?.code === 'permission-denied') {
          updateStatus('locked', 'Access removed');
          if (onAccessRevoked) onAccessRevoked();
        } else {
          updateStatus('error', 'Sync unavailable');
        }
      });

      // Start presence tracking
      if (presenceUnsubscribe) {
        try {
          presenceUnsubscribe();
        } catch (e) {}
      }
      presenceUnsubscribe = null;
      if (presenceInterval) clearInterval(presenceInterval);
      presenceInterval = null;

      const uid = getUid();
      if (uid) {
        const updatePresenceFunc = async () => {
          if (!firestore || !currentTripId) return;
          try {
            await firestore.collection('trips').doc(currentTripId).collection('presence').doc(uid).set({
              lastActive: firebase.firestore.FieldValue.serverTimestamp(),
              name: memberName || '',
            });
          } catch (e) {
            console.warn('Could not update active presence', e);
          }
        };

        // Immediate presence update
        updatePresenceFunc();
        presenceInterval = setInterval(updatePresenceFunc, 15000);

        // Listen for all presence documents in this trip
        const presenceCollection = firestore.collection('trips').doc(tripId).collection('presence');
        presenceUnsubscribe = presenceCollection.onSnapshot((querySnapshot) => {
          const activeUsers = {};
          const now = Date.now();
          querySnapshot.forEach((doc) => {
            const data = doc.data();
            const lastActiveMillis = data.lastActive?.toMillis?.() || 0;
            // Consider online if updated in the last 45 seconds or if it contains a verified emoji transaction
            const isOnline = (now - lastActiveMillis) < 45000 || (data.emoji && (now - (data.emojiTime || 0)) < 15000);
            if (isOnline) {
              activeUsers[doc.id] = {
                uid: doc.id,
                name: data.name || '',
                emoji: data.emoji || null,
                emojiTarget: data.emojiTarget || null,
                emojiTime: data.emojiTime || 0
              };
            }
          });
          if (onPresence) {
            onPresence(activeUsers);
          }
        }, (err) => {
          console.warn('Presence listener failed', err);
        });
      }

      return true;
    } catch (error) {
      if (generation !== connectionGeneration) return false;
      console.error('Firebase connection failed', error);
      updateStatus('error', 'Sync unavailable');
      if (onConnectionError) onConnectionError(error);
      return false;
    }
  }

  async function save(tripId, nextState) {
    if (!isConfigured() || !currentDocument || currentTripId !== tripId) return false;
    try {
      updateStatus('saving', 'Saving…');
      await getCallable('saveTripState', { timeout: 300000 })({ tripId, state: cleanState(nextState), clientId });
      updateStatus('online', 'Synced');
      return true;
    } catch (error) {
      console.error('Firebase save failed', error);
      updateStatus(error?.details?.reason === 'storage-quota-exceeded' ? 'quota' : 'error', 'Not synced');
      return false;
    }
  }

  async function refresh(tripId) {
    if (!currentDocument || currentTripId !== tripId) return false;
    const document = currentDocument;
    try {
      const snapshot = await document.get({ source: 'server' });
      if (currentDocument !== document || currentTripId !== tripId || !snapshot.exists) return false;
      const remoteState = snapshot.data().state;
      if (!remoteState || !remoteStateHandler) return false;
      remoteStateHandler(cleanState(remoteState), false);
      return true;
    } catch (error) {
      console.error('Could not refresh latest trip data', error);
      updateStatus('error', 'Sync unavailable');
      return false;
    }
  }

  async function saveRecoveredTrip(tripId, nextState, expectedRevision) {
    await initializeFirebase();
    const response = await getCallable('saveTripState', { timeout: 300000 })({
      tripId, state: cleanState(nextState), clientId, expectedRevision,
    });
    return response.data;
  }

  async function reserveReceiptNumber(tripId, localState) {
    if (!isConfigured() || !currentDocument || currentTripId !== tripId) {
      throw new Error('Trip sync is not connected; cannot reserve a unique receipt number');
    }
    try {
      const response = await getCallable('reserveTripReceiptNumber', { timeout: 300000 })({
        tripId, localState: cleanState(localState), clientId,
      });
      return response.data;
    } catch (error) {
      console.error('Receipt number reservation failed', error);
      throw error;
    }
  }

  async function sendPresenceEmoji(emoji, targetName) {
    await initializeFirebase();
    const uid = getUid();
    if (!uid || !currentTripId || !firestore) return;
    try {
      const userProfileStr = window.localStorage.getItem('mytinerary-user-profile');
      const parsedUserProfile = userProfileStr ? JSON.parse(userProfileStr) : {};
      const senderName = parsedUserProfile.name || '';
      await firestore.collection('trips').doc(currentTripId).collection('presence').doc(uid).set({
        lastActive: firebase.firestore.FieldValue.serverTimestamp(),
        name: senderName,
        emoji: emoji,
        emojiTarget: targetName,
        emojiTime: Date.now()
      });
    } catch (e) {
      console.warn('Failed to send presence emoji', e);
    }
  }

  // Wipe presence document immediately on page close to avoid waiting for timeout
  window.addEventListener('beforeunload', () => {
    if (firestore && currentTripId) {
      const uid = getUid();
      if (uid) {
        try {
          firestore.collection('trips').doc(currentTripId).collection('presence').doc(uid).delete();
        } catch (e) {}
      }
    }
  });

  window.itinerarySync = {
    authenticate: initializeFirebase,
    completeGoogleRedirect,
    connect,
    deleteTrip,
    disconnect,
    getAccessibleTrips,
    loadAccountProfile,
    getCurrentUser,
    getOwnedTrips,
    getUid,
    isConfigured,
    joinTrip,
    leaveTrip,
    removeTripMember,
    refresh,
    reserveReceiptNumber,
    respondToTripInvitation,
    save,
    saveRecoveredTrip,
    saveAccountProfile,
    sendPresenceEmoji,
    sendTripInvitation,
    signInWithGoogle,
    signInWithApple,
    signOut,
    startFreshGuestSession,
    setTripPin,
    toggleTripLike,
    watchAccessibleTrips,
  };
}());