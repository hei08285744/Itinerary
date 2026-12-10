const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const syncSource = fs.readFileSync(`${__dirname}/firebase-sync.js`, 'utf8');
const appSource = fs.readFileSync(`${__dirname}/app.js`, 'utf8');

function loadFunction(context, source, start, end) {
  vm.runInContext(source.slice(source.indexOf(start), source.indexOf(end, source.indexOf(start))), context);
}

function setupTimeout() {
  const timers = new Map();
  let nextTimer = 0;
  const context = vm.createContext({
    setTimeout: (callback) => { timers.set(++nextTimer, callback); return nextTimer; },
    clearTimeout: (timer) => timers.delete(timer),
  });
  loadFunction(context, syncSource, '  async function withSignInTimeout(', '\n  async function initializeFirebase(');
  return { context, timers };
}

test('stalled sign-in requests time out and clear their timer', async () => {
  const { context, timers } = setupTimeout();
  const pending = context.withSignInTimeout(new Promise(() => {}));
  const rejection = assert.rejects(pending, { code: 'auth/timeout' });
  for (const callback of timers.values()) callback();
  await rejection;
  assert.equal(timers.size, 0);
  assert.equal(await context.withSignInTimeout(Promise.resolve('restored')), 'restored');
  assert.equal(timers.size, 0);
});

test('a stalled Google redirect falls back to the restored account and keeps the invitation URL', async () => {
  const { context, timers } = setupTimeout();
  const account = { uid: 'returning-member' };
  let redirectRemoved = false;
  Object.assign(context, {
    googleRedirectKey: 'redirect',
    localStorage: {
      getItem: () => 'https://example.test/?trip=invited-trip',
      removeItem: () => { redirectRemoved = true; },
    },
    URL,
    window: {
      location: { href: 'https://example.test/' },
      history: { replaceState: (state, title, url) => { context.window.location.href = url; } },
    },
    initializeFirebaseApp: () => ({ currentUser: account, getRedirectResult: () => new Promise(() => {}) }),
    firebase: { firestore: () => ({}) },
    getCurrentUser: () => account,
    firestore: null, initializationPromise: null,
    console: { warn: () => {} },
  });
  loadFunction(context, syncSource, '  async function completeGoogleRedirect(', '\n  async function finishProviderSignIn(');
  const result = context.completeGoogleRedirect();
  for (const callback of timers.values()) callback();
  assert.deepEqual(await result, account);
  assert.equal(redirectRemoved, true);
  assert.equal(context.window.location.href, 'https://example.test/?trip=invited-trip');
  assert.equal(context.window.__IS_AUTHENTICATED__, true);
});

test('returning sessions without a pending redirect do not wait for Google redirect recovery', async () => {
  const { context, timers } = setupTimeout();
  const account = { uid: 'returning-member' };
  Object.assign(context, {
    googleRedirectKey: 'redirect', localStorage: { getItem: () => null }, window: {},
    initializeFirebaseApp: () => ({
      currentUser: account,
      getRedirectResult: () => { assert.fail('No redirect is pending'); },
    }),
    getCurrentUser: () => account,
  });
  loadFunction(context, syncSource, '  async function completeGoogleRedirect(', '\n  async function finishProviderSignIn(');
  assert.deepEqual(await context.completeGoogleRedirect(), account);
  assert.equal(timers.size, 0);
});

test('a failed Google redirect cannot silently sign in with an old guest identity', async () => {
  const { context } = setupTimeout();
  Object.assign(context, {
    googleRedirectKey: 'redirect',
    localStorage: { getItem: () => 'https://example.test/?trip=invited-trip', removeItem: () => {} },
    window: {},
    initializeFirebaseApp: () => ({
      currentUser: { uid: 'old-guest', isAnonymous: true },
      getRedirectResult: async () => { throw { code: 'auth/network-request-failed' }; },
    }),
    console: { warn: () => {} },
  });
  loadFunction(context, syncSource, '  async function completeGoogleRedirect(', '\n  async function finishProviderSignIn(');
  await assert.rejects(context.completeGoogleRedirect(), { code: 'auth/network-request-failed' });
  assert.notEqual(context.window.__IS_AUTHENTICATED__, true);
});

test('an unfinished Google redirect reports retry instead of reusing a guest session', async () => {
  const { context } = setupTimeout();
  Object.assign(context, {
    googleRedirectKey: 'redirect',
    localStorage: { getItem: () => 'https://example.test/?trip=invited-trip', removeItem: () => {} },
    window: {},
    initializeFirebaseApp: () => ({
      currentUser: { uid: 'old-guest', isAnonymous: true }, getRedirectResult: async () => ({ user: null }),
    }),
  });
  loadFunction(context, syncSource, '  async function completeGoogleRedirect(', '\n  async function finishProviderSignIn(');
  await assert.rejects(context.completeGoogleRedirect(), { code: 'auth/redirect-cancelled-by-user' });
});

test('offline profile reads time out so account restoration can use its existing cached fallback', async () => {
  const { context, timers } = setupTimeout();
  Object.assign(context, {
    initializeFirebase: async () => {},
    firebase: { auth: () => ({ currentUser: { uid: 'member' } }) },
    firestore: { collection: () => ({ doc: () => ({ get: () => new Promise(() => {}) }) }) },
  });
  loadFunction(context, syncSource, '  async function loadAccountProfile(', '\n  async function saveAccountProfile(');
  const pending = context.loadAccountProfile();
  const rejection = assert.rejects(pending, { code: 'auth/timeout' });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(timers.size, 1);
  for (const callback of timers.values()) callback();
  await rejection;
  assert.equal(timers.size, 0);
});

test('restored-account errors leave a retry message instead of an automatic-login spinner', async () => {
  const context = vm.createContext({
    loginError: { textContent: '' }, googleSignInText: { textContent: 'Continue with Google' },
    sessionStorage: { getItem: () => null }, MANUAL_LOGOUT_KEY: 'logout',
    accountSignInPending: false, syncLoginConsentButtons: () => {},
    window: { itinerarySync: {
      authenticate: async () => {}, completeGoogleRedirect: async () => null,
      getCurrentUser: () => ({ uid: 'member' }),
    } },
    finishAccountSignIn: async () => { throw new Error('Profile unavailable'); },
    console: { error: () => {} },
  });
  loadFunction(context, appSource, 'async function initializeAccountGate(', '\nfunction closeLoginLegalPanel(');
  await context.initializeAccountGate();
  assert.match(context.loginError.textContent, /try again/);
  assert.equal(context.googleSignInText.textContent, 'Continue with Google');
  assert.equal(context.accountSignInPending, false);
});

function setupAuthentication(user = null) {
  const { context, timers } = setupTimeout();
  const auth = {
    currentUser: user,
    setPersistence: async () => {},
    onAuthStateChanged: (callback) => {
      queueMicrotask(() => callback(auth.currentUser));
      return () => {};
    },
    signInAnonymously: async () => {
      context.guestCreations += 1;
      auth.currentUser = { uid: 'explicit-guest', isAnonymous: true };
      return { user: auth.currentUser };
    },
  };
  const authFactory = () => auth;
  authFactory.Auth = { Persistence: { LOCAL: 'local', SESSION: 'session', NONE: 'none' } };
  Object.assign(context, {
    firestore: null, initializationPromise: null, authStateListenerBound: false, guestCreations: 0,
    googleRedirectKey: 'redirect', localStorage: { getItem: () => null },
    initializeFirebaseApp: () => auth,
    firebase: { auth: authFactory, firestore: () => ({}) },
    window: { dispatchEvent: () => {} },
    CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options.detail; } },
    console: { warn: () => {}, info: () => {} },
  });
  loadFunction(context, syncSource, '  async function initializeFirebase(', '\n  function getUid(');
  return { context, timers, auth };
}

test('startup without a restored account does not silently create a guest identity', async () => {
  const { context, timers } = setupAuthentication();
  assert.equal(await context.initializeFirebase(), '');
  assert.equal(context.guestCreations, 0);
  assert.equal(timers.size, 0);
});

test('existing sessions are preserved and explicit guest sign-in still works', async () => {
  const restored = setupAuthentication({ uid: 'existing-member', isAnonymous: true });
  assert.equal(await restored.context.initializeFirebase(), 'existing-member');
  assert.equal(restored.context.guestCreations, 0);
  const guest = setupAuthentication();
  assert.equal(await guest.context.initializeFirebase(true), 'explicit-guest');
  assert.equal(guest.context.guestCreations, 1);
});

function setupGoogle(auth) {
  const { context } = setupTimeout();
  const saved = new Map();
  Object.assign(context, {
    window: { location: { href: 'https://example.test/?trip=invited-trip' } },
    initializeFirebaseApp: () => auth,
    firebase: { auth: { GoogleAuthProvider: class { setCustomParameters() {} } } },
    localStorage: { setItem: (key, value) => saved.set(key, value) },
    googleRedirectKey: 'redirect',
    finishProviderSignIn: async (result) => result.user,
  });
  loadFunction(context, syncSource, '  function signInWithGoogle(', '\n  async function signOut(');
  return { context, saved };
}

test('Google opens its popup directly in the user click and does not redirect on success', async () => {
  let opened = false;
  const account = { uid: 'member' };
  const { context, saved } = setupGoogle({
    signInWithPopup: () => { opened = true; return Promise.resolve({ user: account }); },
    signInWithRedirect: () => assert.fail('Should not redirect after popup success'),
  });
  const result = context.signInWithGoogle();
  assert.equal(opened, true);
  assert.deepEqual(await result, account);
  assert.equal(saved.size, 0);
});

test('blocked popups report an error instead of starting the failing same-tab redirect', async () => {
  let redirectStarted = false;
  const { context, saved } = setupGoogle({
    signInWithPopup: async () => { throw { code: 'auth/popup-blocked' }; },
    signInWithRedirect: async () => { redirectStarted = true; },
  });
  await assert.rejects(context.signInWithGoogle(), { code: 'auth/popup-blocked' });
  assert.equal(redirectStarted, false);
  assert.equal(saved.size, 0);
});

test('unsupported popup environments report an error instead of redirecting in the same tab', async () => {
  let redirectStarted = false;
  const { context } = setupGoogle({
    signInWithPopup: async () => { throw { code: 'auth/operation-not-supported-in-this-environment' }; },
    signInWithRedirect: async () => { redirectStarted = true; },
  });
  await assert.rejects(context.signInWithGoogle(), { code: 'auth/operation-not-supported-in-this-environment' });
  assert.equal(redirectStarted, false);
});

test('closing a Google popup does not start an unwanted redirect', async () => {
  const { context } = setupGoogle({
    signInWithPopup: async () => { throw { code: 'auth/popup-closed-by-user' }; },
    signInWithRedirect: () => assert.fail('Cancellation must not restart sign-in'),
  });
  await assert.rejects(context.signInWithGoogle(), { code: 'auth/popup-closed-by-user' });
});

test('synchronous sign-in failures restore retry controls and duplicate clicks are ignored', async () => {
  let attempts = 0;
  const context = vm.createContext({
    accountSignInPending: false, clearManualLogoutState: () => {},
    loginError: { textContent: '' }, profileAccountError: { textContent: '' },
    googleSignInText: { textContent: '' }, appleSignInText: { textContent: '' },
    syncLoginConsentButtons: () => {}, t: (key) => key,
    window: { itinerarySync: { signInWithGoogle: () => { attempts += 1; throw new Error('SDK unavailable'); } } },
    getAccountSignInError: () => 'Please try again.', console: { error: () => {} },
  });
  loadFunction(context, appSource, 'function beginAccountSignIn(', '\ngoogleSignInBtn.addEventListener(');
  context.beginAccountSignIn('google');
  context.beginAccountSignIn('google');
  assert.equal(attempts, 1);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(context.accountSignInPending, false);
  assert.equal(context.googleSignInText.textContent, 'Continue with Google');
  assert.equal(context.loginError.textContent, 'Please try again.');
});

test('a stalled Google popup releases the attempt for retry without starting a redirect', async () => {
  const { context, timers } = setupTimeout();
  const google = setupGoogle({
    signInWithPopup: () => new Promise(() => {}),
    signInWithRedirect: () => assert.fail('Timeout must not trigger another sign-in'),
  });
  google.context.withSignInTimeout = context.withSignInTimeout;
  const pending = google.context.signInWithGoogle();
  const rejection = assert.rejects(pending, { code: 'auth/timeout' });
  for (const callback of timers.values()) callback();
  await rejection;
  assert.equal(timers.size, 0);
});

test('automatic restoration processes a pending redirect even with an existing guest session', async () => {
  const restored = [];
  const account = { uid: 'google-member', anonymous: false };
  const context = vm.createContext({
    loginError: { textContent: '' }, googleSignInText: { textContent: '' },
    accountSignInPending: false, syncLoginConsentButtons: () => {},
    sessionStorage: { getItem: () => null }, MANUAL_LOGOUT_KEY: 'logout',
    URLSearchParams, requestedTripId: '', state: {},
    document: { body: { classList: { add: () => {} } } },
    window: { location: { search: '?trip=invited-trip' }, itinerarySync: {
      authenticate: async () => {}, completeGoogleRedirect: async () => account,
      getCurrentUser: () => ({ uid: 'old-guest', anonymous: true }),
    } },
    finishAccountSignIn: async (user) => { restored.push(user); },
    console: { error: () => {} },
  });
  loadFunction(context, appSource, 'async function initializeAccountGate(', '\nfunction closeLoginLegalPanel(');
  await context.initializeAccountGate();
  assert.deepEqual(restored, [account]);
  assert.equal(context.state.activeTripId, 'invited-trip');
  assert.equal(context.accountSignInPending, false);
});