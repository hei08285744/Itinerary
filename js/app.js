const STORAGE_KEY = 'itinerary-app-data';
const USER_PROFILE_KEY = 'mytinerary-user-profile';
const USER_PROFILES_KEY = 'mytinerary-user-profiles';
const OWNER_TRIPS_KEY = 'mytinerary-owner-trips';

const TRAVELER_PERSONALITIES = [
  { id: 'explorer', name: 'Explorer' },
  { id: 'foodie', name: 'Foodie' },
  { id: 'culture', name: 'Culture Seeker' },
  { id: 'beach', name: 'Beach Lover' },
  { id: 'night', name: 'Night Owl' },
  { id: 'photographer', name: 'Photographer' },
  { id: 'adventurer', name: 'Adventurer' },
  { id: 'relaxer', name: 'Slow Traveler' },
];

const TRAVELER_AVATAR_ART = {
  explorer: '<path d="M23 34Q27 18 48 17Q69 16 76 35L70 82Q51 91 31 80Z" fill="#f58ca0"/><path d="M23 34Q29 13 51 15Q70 16 76 35Q61 27 49 27Q35 28 23 34Z" fill="#050505"/><path d="M39 51h5M57 51h5M45 64h12" stroke="#171717" stroke-width="2.6" stroke-linecap="round"/>',
  foodie: '<path d="M27 27Q47 14 66 24Q83 35 77 61Q71 82 46 84Q25 83 19 62Q14 42 27 27Z" fill="#55c77d"/><path d="M20 55Q14 35 28 24Q42 13 59 18Q41 29 20 55Z" fill="#050505"/><circle cx="43" cy="49" r="2.4" fill="#15271a"/><circle cx="60" cy="47" r="2.4" fill="#15271a"/><path d="M45 61Q52 68 60 60" fill="none" stroke="#15271a" stroke-width="2.6" stroke-linecap="round"/>',
  culture: '<g transform="rotate(12 50 50)"><path d="M31 20Q55 12 72 29Q84 45 72 70Q62 87 39 78Q20 70 20 48Q21 29 31 20Z" fill="#ffad55"/><path d="M31 20Q53 10 72 29L69 42Q58 31 42 28Z" fill="#050505"/><circle cx="42" cy="48" r="2.3" fill="#171717"/><circle cx="59" cy="51" r="2.3" fill="#171717"/><path d="M45 62Q52 66 59 61" fill="none" stroke="#171717" stroke-width="2.5" stroke-linecap="round"/></g>',
  beach: '<path d="M17 41Q25 20 45 24Q61 28 65 44Q68 56 83 59Q75 81 55 82Q36 83 29 67Q25 57 17 41Z" fill="#79d8e9"/><path d="M17 41Q25 17 48 22Q62 25 68 40Q52 35 42 44Q30 55 29 67Q24 55 17 41Z" fill="#050505"/><circle cx="42" cy="48" r="2.3" fill="#102126"/><circle cx="56" cy="46" r="2.3" fill="#102126"/><path d="M43 57Q50 62 57 56" fill="none" stroke="#102126" stroke-width="2.5" stroke-linecap="round"/>',
  night: '<path d="M18 43L29 27L38 34L48 18L57 32L72 23L79 45L73 76Q53 89 31 79Q19 68 18 43Z" fill="#3499ed"/><path d="M18 43L29 27L38 34L48 18L57 32L72 23L79 45Q60 38 47 43Q33 48 18 43Z" fill="#050505"/><path d="M37 53h5M57 53h5M44 66Q51 62 58 66" stroke="#10243a" stroke-width="2.6" stroke-linecap="round" fill="none"/>',
  photographer: '<path d="M25 36Q20 25 32 20Q43 11 51 23Q62 13 70 24Q83 29 76 42Q87 52 75 61Q76 78 60 78Q49 88 39 78Q22 81 22 66Q11 56 22 47Q14 40 25 36Z" fill="#f56350"/><circle cx="42" cy="48" r="2.4" fill="#28120e"/><circle cx="59" cy="47" r="2.4" fill="#28120e"/><path d="M44 61Q51 65 58 60" fill="none" stroke="#28120e" stroke-width="2.5" stroke-linecap="round"/>',
  adventurer: '<g fill="#f5a8b8"><ellipse cx="50" cy="25" rx="12" ry="20"/><ellipse cx="50" cy="75" rx="12" ry="20"/><ellipse cx="25" cy="50" rx="20" ry="12"/><ellipse cx="75" cy="50" rx="20" ry="12"/><ellipse cx="32" cy="32" rx="12" ry="19" transform="rotate(-45 32 32)"/><ellipse cx="68" cy="32" rx="12" ry="19" transform="rotate(45 68 32)"/><ellipse cx="32" cy="68" rx="12" ry="19" transform="rotate(45 32 68)"/><ellipse cx="68" cy="68" rx="12" ry="19" transform="rotate(-45 68 68)"/></g><circle cx="50" cy="50" r="23" fill="#fac9d2"/><circle cx="42" cy="48" r="2.2" fill="#31191e"/><circle cx="58" cy="48" r="2.2" fill="#31191e"/><path d="M43 59Q50 65 57 59" fill="none" stroke="#31191e" stroke-width="2.5" stroke-linecap="round"/>',
  relaxer: '<path d="M32 20L68 20L80 43L72 78Q50 91 28 78L20 43Z" fill="#f3c64f"/><path d="M32 20H68L80 43Q68 38 64 28Q52 36 36 28Q31 39 20 43Z" fill="#050505"/><path d="M38 51l5 2M62 51l-5 2M43 65Q50 59 57 65" stroke="#352b0e" stroke-width="2.6" stroke-linecap="round" fill="none"/>',
};

function getDefaultAvatarId(name = '') {
  const hash = [...name].reduce((total, character) => total + character.charCodeAt(0), 0);
    return createDicebearAvatarId({
    ...DICEBEAR_LORELEI_DEFAULTS,
    seed: name && /^[a-zA-Z0-9_-]{1,40}$/.test(name) ? name : `Traveler-${hash}`,
  });
}

const CUSTOM_AVATAR_PALETTES = {
  background: ['#f9bd00', '#f1543f', '#10a58b', '#2875d7', '#973bc8', '#e6426c'],
  skin: ['#f8d9bd', '#eebd98', '#d89a73', '#a96f54'],
  hair: ['#171717', '#694433', '#c17d43', '#d6b85c', '#77849b', '#a35454'],
};
const CUSTOM_AVATAR_STARTERS = [
  { name: 'Sunny', config: { background: '#f3c64f', skin: '#f8d9bd', hair: '#171717', style: 'curls', expression: 'smile', glasses: 'none' } },
  { name: 'Bookish', config: { background: '#8ca9e8', skin: '#eebd98', hair: '#694433', style: 'bob', expression: 'neutral', glasses: 'round' } },
  { name: 'Daydream', config: { background: '#c4a2d8', skin: '#d89a73', hair: '#171717', style: 'waves', expression: 'grin', glasses: 'none' } },
  { name: 'Bold', config: { background: '#7dc8c0', skin: '#a96f54', hair: '#171717', style: 'crop', expression: 'smile', glasses: 'square' } },
];
const DICEBEAR_VARIANTS = {
  hair: ['hat', ...Array.from({ length: 63 }, (_, index) => `variant${String(index + 1).padStart(2, '0')}`)],
  mouth: Array.from({ length: 30 }, (_, index) => `variant${String(index + 1).padStart(2, '0')}`),
  facialHair: ['off', 'on'],
  glasses: ['none', ...Array.from({ length: 11 }, (_, index) => `variant${String(index + 1).padStart(2, '0')}`)],
  accessory: ['none', 'hand', 'handPhone', 'ok', 'okLongArm', 'point', 'pointLongArm', 'waveLongArm', 'waveLongArms', 'waveOkLongArms', 'wavePointLongArms'],
  clothes: Array.from({ length: 25 }, (_, index) => `variant${String(index + 1).padStart(2, '0')}`),
  clothesGraphic: ['none', 'electric', 'galaxy', 'saturn'],
};
const DICEBEAR_HAIR_PICKER_VARIANTS = ['hat', ...DICEBEAR_VARIANTS.hair.slice(1, 32)];
const DICEBEAR_OPTIONAL_FEATURES = [];
const DICEBEAR_LORELEI_DEFAULTS = {
  seed: 'Dara',
  background: 'f3c64f',
  hair: 'variant01',
  mouth: 'variant01',
  facialHair: 'off',
  glasses: 'none',
  accessory: 'none',
  clothes: 'variant01',
  clothesGraphic: 'none',
};
const CUSTOM_AVATAR_STYLES = {
  curls: {
    back: 'M22 48C13 43 17 31 26 27C27 14 41 13 48 18C57 10 71 17 73 26C85 31 83 45 77 51L73 72H27Z',
    front: 'M22 39C18 24 30 16 39 20C45 11 56 15 59 20C69 15 79 25 76 39C67 34 65 30 61 26C53 33 39 34 30 28Z',
  },
  bob: {
    back: 'M20 48C17 25 29 15 49 15C70 15 82 29 79 51L75 75Q50 88 25 75Z',
    front: 'M21 41C17 24 30 15 48 16C67 14 81 28 77 43C69 38 65 31 61 27C51 35 38 36 26 31Z',
  },
  waves: {
    back: 'M22 47C12 38 20 25 28 27C25 14 43 12 49 20C55 10 72 16 72 27C85 25 86 42 77 49L73 76Q50 87 27 76Z',
    front: 'M22 41C16 28 26 17 38 20C43 12 56 15 60 22C70 17 80 27 77 41C68 36 66 31 61 27C53 35 38 35 27 31Z',
  },
  crop: {
    back: 'M22 47C19 26 31 16 50 16C69 16 81 28 78 48L73 66H27Z',
    front: 'M22 39C19 24 31 16 49 16C66 15 79 25 77 40C69 36 63 31 60 27C49 33 37 34 25 30Z',
  },
  long: {
    back: 'M20 47C16 25 30 14 50 14C70 14 84 28 80 50L76 88H24Z',
    front: 'M21 40C17 23 31 14 49 15C69 14 82 27 77 41C67 37 64 31 60 26C51 34 37 35 25 31Z',
  },
};

function getCustomAvatarConfig(avatarId) {
  if (typeof avatarId !== 'string' || !avatarId.startsWith('custom-avatar:')) return null;
  try {
    const config = JSON.parse(decodeURIComponent(avatarId.slice('custom-avatar:'.length)));
    const isPaletteColor = (palette, value) => CUSTOM_AVATAR_PALETTES[palette].includes(value);
    return {
      background: isPaletteColor('background', config.background) ? config.background : CUSTOM_AVATAR_PALETTES.background[0],
      skin: isPaletteColor('skin', config.skin) ? config.skin : CUSTOM_AVATAR_PALETTES.skin[0],
      hair: isPaletteColor('hair', config.hair) ? config.hair : CUSTOM_AVATAR_PALETTES.hair[0],
      style: Object.hasOwn(CUSTOM_AVATAR_STYLES, config.style) ? config.style : 'curls',
      expression: ['smile', 'neutral', 'grin'].includes(config.expression) ? config.expression : 'smile',
      glasses: ['none', 'round', 'square'].includes(config.glasses) ? config.glasses : 'none',
    };
  } catch (error) {
    return null;
  }
}

function createCustomAvatarId(config) {
  return `custom-avatar:${encodeURIComponent(JSON.stringify(getCustomAvatarConfig(`custom-avatar:${encodeURIComponent(JSON.stringify(config))}`)))}`;
}

function createDicebearAvatarId(config) {
  const normalized = getDicebearAvatarConfig(`dicebear-lorelei:${encodeURIComponent(JSON.stringify(config))}`)
    || { ...DICEBEAR_LORELEI_DEFAULTS };
  return `dicebear-lorelei:${encodeURIComponent(JSON.stringify(normalized))}`;
}

function getDicebearAvatarConfig(avatarId) {
  if (typeof avatarId !== 'string' || !avatarId.startsWith('dicebear-lorelei:')) return null;
  try {
    const config = JSON.parse(decodeURIComponent(avatarId.slice('dicebear-lorelei:'.length)));
    if (typeof config.seed !== 'string' || !/^[a-zA-Z0-9_-]{1,40}$/.test(config.seed)) return null;
    const backgrounds = CUSTOM_AVATAR_PALETTES.background.map((color) => color.slice(1));
    const normalized = { ...DICEBEAR_LORELEI_DEFAULTS, ...config };
    return {
      seed: config.seed,
      background: backgrounds.includes((config.background || '').toLowerCase())
        ? config.background.toLowerCase()
        : backgrounds[0],
      ...Object.fromEntries(Object.entries(DICEBEAR_VARIANTS).map(([part, variants]) => [
        part,
        variants.includes(normalized[part]) ? normalized[part] : DICEBEAR_LORELEI_DEFAULTS[part],
      ])),
      ...Object.fromEntries(DICEBEAR_OPTIONAL_FEATURES.map((part) => [
        part,
        ['random', 'off', 'on'].includes(normalized[part]) ? normalized[part] : 'random',
      ])),
    };
  } catch (error) {
    return null;
  }
}

function getTravelerAvatar(avatarId, name = '') {
  if (getDicebearAvatarConfig(avatarId)) return { id: avatarId, name: 'Notionists avatar' };
  return { id: getDefaultAvatarId(name), name: 'Notionists avatar' };
}

function getTravelerAvatarDataUri(avatarId, name = '') {
  const dicebear = getDicebearAvatarConfig(avatarId);
  if (dicebear) {
    const params = new URLSearchParams({
      seed: dicebear.seed,
      backgroundColor: dicebear.background,
      borderRadius: '50',
      hairVariant: dicebear.hair,
      mouthVariant: dicebear.mouth,
      clothesVariant: dicebear.clothes,
    });
    params.set('beardProbability', dicebear.facialHair === 'on' ? '100' : '0');
    params.set('glassesProbability', dicebear.glasses === 'none' ? '0' : '100');
    if (dicebear.glasses !== 'none') params.set('glassesVariant', dicebear.glasses);
    params.set('gestureProbability', dicebear.accessory === 'none' ? '0' : '100');
    if (dicebear.accessory !== 'none') params.set('gestureVariant', dicebear.accessory);
    params.set('clothesGraphicProbability', dicebear.clothesGraphic === 'none' ? '0' : '100');
    if (dicebear.clothesGraphic !== 'none') params.set('clothesGraphicVariant', dicebear.clothesGraphic);
    return `https://api.dicebear.com/10.x/notionists/svg?${params.toString()}`;
  }
  return getTravelerAvatarDataUri(getDefaultAvatarId(name));
}

function setTravelerAvatarImage(image, avatarId, name = '') {
  image.src = getTravelerAvatarDataUri(avatarId, name);
}

// Fixed Google Maps API key (restrict it to your domain via HTTP referrer restrictions in Google Cloud Console).
const GOOGLE_MAPS_API_KEY = window.FIREBASE_CONFIG?.apiKey || '';

const state = loadState();
if (!Array.isArray(state.packingItems)) state.packingItems = [];
if (!Array.isArray(state.packingGuidance)) state.packingGuidance = [];
const userProfile = loadUserProfile();
const tripOwnership = loadTripOwnership();
const ownedTripIds = tripOwnership.tripIds;
let ownershipUid = tripOwnership.uid;
let requestedTripId = new URLSearchParams(window.location.search).get('trip');
if (/^[a-zA-Z0-9_-]{8,80}$/.test(requestedTripId || '')) state.activeTripId = requestedTripId;
let selectedDayIndex = 0;
const weatherCache = {};
const destinationTimeZoneCache = {};
let weatherRequestId = 0;
let destinationClockTimer = null;
let currentDestinationCity = '';
let currentDestinationTimeZone = '';
let collaborationStarted = false;
let applyingRemoteState = false;
let cloudSaveTimer = null;
let localSaveRevision = 0;
let syncedSaveRevision = 0;
let saveRevisionTripId = '';
let aiPlansRemaining = null;
let aiPlansUnlimited = false;
let pendingAIRoutePreview = null;
let pendingAICreatePreview = null;
let pendingAIActivitySuggestions = null;
let pendingAIReferencePlaceList = null;
let activeAIHistoryPreviewId = '';
let aiReferencePlaces = [];
let tripPinTargetId = '';
let activeAccessMembers = {};
let activeOnlineMembers = {};
let activeTripPinEnabled = false;
let creatingTripDraft = false;
let newTripDraft = null;

const tripNameInput = document.getElementById('tripName');
const tripDestinationInput = document.getElementById('tripDestination');
const tripStartDateInput = document.getElementById('tripStartDate');
const tripEndDateInput = document.getElementById('tripEndDate');
const themeButtons = document.querySelectorAll('[data-theme-option]');
const mapStatus = document.getElementById('mapStatus');
const mapLegend = document.getElementById('mapLegend');
const tripMapEl = document.getElementById('tripMap');
const activityForm = document.getElementById('activityForm');
const itineraryDays = document.getElementById('itineraryDays');
const emptyState = document.getElementById('emptyState');
const addActivityBtn = document.getElementById('addActivityBtn');
const aiPlanBtn = document.getElementById('aiPlanBtn');
const aiPlanUsageBadge = document.getElementById('aiPlanUsageBadge');
const aitineraryAssistantDock = document.getElementById('aitineraryAssistantDock');
const hideAitineraryBtn = document.getElementById('hideAitineraryBtn');
const showAitineraryBtn = document.getElementById('showAitineraryBtn');
const aiPlannerModal = document.getElementById('aiPlannerModal');
const aiPlannerWorkspace = document.getElementById('aitineraryWorkspace');
const aiPlannerPanel = aiPlannerModal.querySelector('.ai-planner-modal');
const aiPlannerForm = document.getElementById('aiPlannerForm');
const aiPlannerContext = document.querySelector('.ai-planner-context');
const closeAIPlannerBtn = document.getElementById('closeAIPlannerBtn');
const generateAIPlanBtn = document.getElementById('generateAIPlanBtn');
const aiPlannerDestination = document.getElementById('aiPlannerDestination');
const aiPlannerStartDate = document.getElementById('aiPlannerStartDate');
const aiPlannerEndDate = document.getElementById('aiPlannerEndDate');
const aiPlannerPreferences = document.getElementById('aiPlannerPreferences');
function resizeAIPlannerPreferences() {
  aiPlannerPreferences.style.height = 'auto';
  aiPlannerPreferences.style.height = `${Math.min(aiPlannerPreferences.scrollHeight, 132)}px`;
}
aiPlannerPreferences.addEventListener('input', resizeAIPlannerPreferences);
const aiPlacesFileInput = document.getElementById('aiPlacesFileInput');
const aiPlacesFileSummary = document.getElementById('aiPlacesFileSummary');
const aiPlacesFileName = document.getElementById('aiPlacesFileName');
const removeAIPlacesFileBtn = document.getElementById('removeAIPlacesFileBtn');
const aiPlannerStatus = document.getElementById('aiPlannerStatus');
const aiPlannerUsageRemaining = document.getElementById('aiPlannerUsageRemaining');
const aiPlannerUsageReset = document.getElementById('aiPlannerUsageReset');
const aiPlannerUid = document.getElementById('aiPlannerUid');
const aiPlannerAccessLevel = document.getElementById('aiPlannerAccessLevel');
const aiThinkingIndicator = document.getElementById('aiThinkingIndicator');
const aiSearchHistory = document.getElementById('aiSearchHistory');
const aiSearchHistoryList = document.getElementById('aiSearchHistoryList');
const aiPlannerDetailsTitle = document.getElementById('aiPlannerDetailsTitle');
const aiPlannerDescription = document.getElementById('aiPlannerDescription');
const aiRoutePreview = document.getElementById('aiRoutePreview');
const aiRoutePreviewList = document.getElementById('aiRoutePreviewList');
const aiRoutePreviewSummary = document.getElementById('aiRoutePreviewSummary');
const applyAIRouteBtn = document.getElementById('applyAIRouteBtn');
const aiPreviewTitle = document.getElementById('aiPreviewTitle');
const activityModalOverlay = document.getElementById('activityModalOverlay');
const closeActivityModalBtn = document.getElementById('closeActivityModalBtn');
const activityLocationInput = document.getElementById('activityLocation');
const activityRatingInput = document.getElementById('activityRating');
const activityDescriptionInput = document.getElementById('activityDescription');
const activityMapProviderInput = document.getElementById('activityMapProvider');
const activityWebsiteInput = document.getElementById('activityWebsite');
const activityExpenseInput = document.getElementById('activityExpense');
const activityExpenseCurrencyInput = document.getElementById('activityExpenseCurrency');
const activityPaymentMethodInput = document.getElementById('activityPaymentMethod');
const activityCardNetworkField = document.getElementById('activityCardNetworkField');
const activityCardNetworkInput = document.getElementById('activityCardNetwork');
const activityCardMarkupField = document.getElementById('activityCardMarkupField');
const activityCardMarkupInput = document.getElementById('activityCardMarkup');
const activityCardRateHint = document.getElementById('activityCardRateHint');
const activityPaidByInput = document.getElementById('activityPaidBy');
const activityBillMemberInput = document.getElementById('activityBillMember');
const activitySettledInput = document.getElementById('activitySettled');
const locationSuggestions = document.getElementById('locationSuggestions');
const activityCategoryInput = document.getElementById('activityCategory');
const flightDetails = document.getElementById('flightDetails');
const shoppingDetails = document.getElementById('shoppingDetails');
let activityDatePicker = null;
const shoppingNameInput = document.getElementById('shoppingNameInput');
const shoppingImageInput = document.getElementById('shoppingImageInput');
const shoppingProductUrlInput = document.getElementById('shoppingProductUrlInput');
const shoppingImagePreview = document.getElementById('shoppingImagePreview');
const shoppingImageStatus = document.getElementById('shoppingImageStatus');
const shoppingItemList = document.getElementById('shoppingItemList');
let shoppingItemsDraft = [];
const AITINERARY_LAUNCHER_HIDDEN_KEY = 'mytinerary-aitinerary-launcher-hidden';
const MAX_AI_PLACES_FILE_BYTES = 2 * 1024 * 1024;
const placeLookupStatus = document.getElementById('placeLookupStatus');

const currencyFromInput = document.getElementById('currencyFrom');
const currencyToInput = document.getElementById('currencyTo');
const currencySwapBtn = document.getElementById('currencySwapBtn');
const currencyAmountInput = document.getElementById('currencyAmount');
const currencyResult = document.getElementById('currencyResult');
const currencyRateStatus = document.getElementById('currencyRateStatus');
const spendingSummaryTotal = document.getElementById('spendingSummaryTotal');
const spendingHeatmap = document.getElementById('spendingHeatmap');
const spendingCategoryBreakdown = document.getElementById('spendingCategoryBreakdown');
const spendingMetrics = document.getElementById('spendingMetrics');
const spendingInsight = document.getElementById('spendingInsight');
const billCategoryInput = document.getElementById('billCategory');
const expenseList = document.getElementById('expenseList');
const memberOwesSummary = document.getElementById('memberOwesSummary');
const billTabs = document.getElementById('billTabs');
const billDateTabs = document.getElementById('billDateTabs');
const expenseTotalBar = document.getElementById('expenseTotalBar');
const expenseTotalLabel = document.getElementById('expenseTotalLabel');
const expenseTotalAmount = document.getElementById('expenseTotalAmount');
const expenseTotalConverted = document.getElementById('expenseTotalConverted');
const settlementLog = document.getElementById('settlementLog');
const walletPaymentActivity = document.getElementById('walletPaymentActivity');
const walletPaymentActivityTitle = document.getElementById('walletPaymentActivityTitle');
const walletPaymentPrevBtn = document.getElementById('walletPaymentPrevBtn');
const walletPaymentNextBtn = document.getElementById('walletPaymentNextBtn');
const addExpenseBtn = document.getElementById('addExpenseBtn');
const expenseModalOverlay = document.getElementById('expenseModalOverlay');
const closeExpenseModalBtn = document.getElementById('closeExpenseModalBtn');
const expenseForm = document.getElementById('expenseForm');
const removeExpenseBtn = document.getElementById('removeExpenseBtn');
// Receipt upload/scan elements removed per request
let receiptScanStatus = document.getElementById('receiptScanStatus');
const billMemberInput = document.getElementById('billMember');
const billPaidByInput = document.getElementById('billPaidBy');
const billSettledInput = document.getElementById('billSettled');
const billExpenseCurrencyInput = document.getElementById('billExpenseCurrency');
const billPaymentMethodInput = document.getElementById('billPaymentMethod');
const billCardNetworkField = document.getElementById('billCardNetworkField');
const billCardNetworkInput = document.getElementById('billCardNetwork');
const billCardMarkupField = document.getElementById('billCardMarkupField');
const billCardMarkupInput = document.getElementById('billCardMarkup');
const billCardRateHint = document.getElementById('billCardRateHint');
const splitBillModalOverlay = document.getElementById('splitBillModalOverlay');
const closeSplitBillModalBtn = document.getElementById('closeSplitBillModalBtn');
const cancelSplitBillBtn = document.getElementById('cancelSplitBillBtn');
const applySplitBillBtn = document.getElementById('applySplitBillBtn');
const splitBillMemberOptions = document.getElementById('splitBillMemberOptions');
let currentExchangeRate = null;
const expenseConversionRates = {};
const CARD_MARKUP_BY_NETWORK = {
  visa: 1.95,
  mastercard: 1.95,
  amex: 2,
  unionpay: 1,
};
const CARD_NETWORK_LABELS = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  amex: 'American Express',
  unionpay: 'UnionPay',
};

function getCardMarkupForNetwork(network) {
  return CARD_MARKUP_BY_NETWORK[network] ?? CARD_MARKUP_BY_NETWORK.visa;
}

function getCardNetworkLabel(network) {
  return CARD_NETWORK_LABELS[network] ?? CARD_NETWORK_LABELS.visa;
}

// Shows/hides the card network + markup fields depending on the chosen payment method.
function toggleCardFields(methodSelect, networkField, markupField, rateHint) {
  const isCard = methodSelect.value === 'card';
  networkField.classList.toggle('hidden', !isCard);
  markupField.classList.toggle('hidden', !isCard);
  rateHint.classList.toggle('hidden', !isCard);
}

activityPaymentMethodInput.addEventListener('change', () => (
  toggleCardFields(activityPaymentMethodInput, activityCardNetworkField, activityCardMarkupField, activityCardRateHint)
));
billPaymentMethodInput.addEventListener('change', () => (
  toggleCardFields(billPaymentMethodInput, billCardNetworkField, billCardMarkupField, billCardRateHint)
));
activityCardNetworkInput.addEventListener('change', () => {
  activityCardMarkupInput.value = getCardMarkupForNetwork(activityCardNetworkInput.value);
});
billCardNetworkInput.addEventListener('change', () => {
  billCardMarkupInput.value = getCardMarkupForNetwork(billCardNetworkInput.value);
});
let editingActivityId = null;
let editingBillId = null;
let selectedBillMember = 'all';
let selectedBillDate = 'all';
let highlightedOwedMember = '';
let isDebtSetoffActive = false;
let splittingBillId = null;
let currentPlaceAddress = '';
let currentPlaceId = '';
let currentPlaceCoordinates = null;
let currentNaverPlaceName = '';
let currentNaverUrl = '';
let currentGoogleReviewCount = 0;
let currentPlaceWebsite = '';
let currentPlaceOpeningHours = null;
let currentPlaceOpeningHoursEnabled = false;
let currentAttachmentBase64 = '';
let currentAttachmentFileType = '';
let currentAttachmentFileName = '';
let currentAttachmentStoragePath = '';
let activitySubmissionId = 0;

const routeList = document.getElementById('routeList');
const routeStatus = document.getElementById('routeStatus');
const routeModeSelect = document.getElementById('routeMode');
const routeModeButtons = document.querySelectorAll('[data-route-mode]');
const savedRoutePanel = document.getElementById('savedRoutePanel');
const savedRoutePlatform = document.getElementById('savedRoutePlatform');
const spotASelect = document.getElementById('spotASelect');
const spotBSelect = document.getElementById('spotBSelect');
const spotAChoice = document.getElementById('spotAChoice');
const spotBChoice = document.getElementById('spotBChoice');
const spotAChoiceName = document.getElementById('spotAChoiceName');
const spotBChoiceName = document.getElementById('spotBChoiceName');
const spotASuggestions = document.getElementById('spotASuggestions');
const spotBSuggestions = document.getElementById('spotBSuggestions');
const spotRouteStatus = document.getElementById('spotRouteStatus');
const spotRouteResult = document.getElementById('spotRouteResult');
const spotFareGrid = document.getElementById('spotFareGrid');
const saveSuggestedRouteBtn = document.getElementById('saveSuggestedRouteBtn');
const routeSheetHandle = document.getElementById('routeSheetHandle');
const routePlanningPanel = document.getElementById('routePlanningPanel');
const routePlanningList = document.getElementById('routePlanningList');
const mapRequestRouteBtn = document.getElementById('mapRequestRouteBtn');

const topBarTripName = document.getElementById('topBarTripName');
const topBarDestination = document.getElementById('topBarDestination');
const topBarBonVoyage = document.getElementById('topBarBonVoyage');
const itineraryBannerDestination = document.getElementById('itineraryBannerDestination');
const settingsBtn = document.getElementById('settingsBtn');
const itineraryProfileBtn = document.getElementById('itineraryProfileBtn');
const itineraryUserPhoto = document.getElementById('itineraryUserPhoto');
const itineraryUserInitial = document.getElementById('itineraryUserInitial');
const tripMemberStrip = document.getElementById('tripMemberStrip');
const tripMemberAvatars = document.getElementById('tripMemberAvatars');
const itineraryWelcomeLabel = document.getElementById('itineraryWelcomeLabel');
const itineraryWelcomeName = document.getElementById('itineraryWelcomeName');
const itineraryUserWelcome = document.querySelector('.itinerary-user-welcome');
const desktopNavBottom = document.querySelector('.desktop-nav-bottom');
const mobileTravelerWelcomeSlot = document.getElementById('mobileTravelerWelcomeSlot');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const tripSettings = document.getElementById('tripSettings');
const dayStrip = document.getElementById('dayStrip');
const scheduleConflictAlerts = document.getElementById('scheduleConflictAlerts');
const appViews = document.querySelectorAll('[data-app-view]');
const appTabs = document.querySelectorAll('[data-app-tab]');
const appTabBar = document.querySelector('.app-tab-bar');
const appTabIndicator = document.querySelector('.app-tab-indicator');
const desktopTabSearchInput = document.getElementById('desktopTabSearchInput');
const desktopTabSearchResults = document.getElementById('desktopTabSearchResults');
const desktopHelpBtn = document.getElementById('desktopHelpBtn');
const desktopSettingsBtn = document.getElementById('desktopSettingsBtn');
const desktopHelpModal = document.getElementById('desktopHelpModal');
const closeDesktopHelpBtn = document.getElementById('closeDesktopHelpBtn');
const desktopHelpAI = document.getElementById('desktopHelpAI');
const desktopAccountBtn = document.getElementById('desktopAccountBtn');
const desktopAccountLabel = document.getElementById('desktopAccountLabel');
const desktopUpgradeBtn = document.getElementById('desktopUpgradeBtn');
const desktopUpgradeLearnMoreBtn = document.getElementById('desktopUpgradeLearnMoreBtn');
const desktopUpgradeDetails = document.getElementById('desktopUpgradeDetails');
const desktopUpgradeStatus = document.getElementById('desktopUpgradeStatus');

function placeTravelerWelcomeForViewport() {
  if (!itineraryUserWelcome || !desktopNavBottom || !mobileTravelerWelcomeSlot) return;
  const target = window.matchMedia('(min-width: 960px)').matches
    ? desktopNavBottom
    : mobileTravelerWelcomeSlot;
  if (itineraryUserWelcome.parentElement !== target) target.appendChild(itineraryUserWelcome);
}

placeTravelerWelcomeForViewport();
window.matchMedia('(min-width: 960px)').addEventListener('change', placeTravelerWelcomeForViewport);
window.addEventListener('resize', placeTravelerWelcomeForViewport, { passive: true });
const profileTripName = document.getElementById('profileTripName');
const profileTicket = document.querySelector('.profile-identity');
const profileTicketFruit = document.querySelector('.profile-ticket-blueberries');
const profileTripNameFallback = document.getElementById('profileTripNameFallback');
const profileDestination = document.getElementById('profileDestination');
const profileRouteOriginCode = document.getElementById('profileRouteOriginCode');
const profileRouteOriginName = document.getElementById('profileRouteOriginName');
const profileRouteDestinationCode = document.getElementById('profileRouteDestinationCode');
const profileTripDates = document.getElementById('profileTripDates');
const profileTripQr = document.getElementById('profileTripQr');
const profileTripQrLarge = document.getElementById('profileTripQrLarge');
const profileQrModal = document.getElementById('profileQrModal');
const openProfileQrBtn = document.getElementById('openProfileQrBtn');
const closeProfileQrBtn = document.getElementById('closeProfileQrBtn');
const profileDayCount = document.getElementById('profileDayCount');
const profileMemberCount = document.getElementById('profileMemberCount');
const profileItemCount = document.getElementById('profileItemCount');
const greetingScript = document.getElementById('greetingScript');
const greetingTitle = document.getElementById('greetingTitle');
const greetingSub = document.getElementById('greetingSub');
const todayDate = document.getElementById('todayDate');
const todayLocation = document.getElementById('todayLocation');
const todayBadge = document.querySelector('.today-badge');
const todayTime = document.getElementById('todayTime');
const todayTimeMeta = document.getElementById('todayTimeMeta');
const todayTimeLocation = document.getElementById('todayTimeLocation');
const todayWeatherDescription = document.getElementById('todayWeatherDescription');
const todayTemperature = document.getElementById('todayTemperature');
const todayWeatherIcon = document.getElementById('todayWeatherIcon');
const languageSelect = document.getElementById('languageSelect');
const targetCurrencySelect = document.getElementById('targetCurrencySelect');
const cityPeriods = document.getElementById('cityPeriods');
const addCityBtn = document.getElementById('addCityBtn');
const profileImportItineraryInput = document.getElementById('profileImportItineraryInput');
const itineraryDownloadTripBtn = document.getElementById('itineraryDownloadTripBtn');
const itineraryShareTripBtn = document.getElementById('itineraryShareTripBtn');
const itineraryTripActions = document.getElementById('itineraryTripActions');
const itineraryTripActionsToggle = document.getElementById('itineraryTripActionsToggle');
const newTripBtn = document.getElementById('newTripBtn');
const profileTripLibrary = document.getElementById('profileTripLibrary');
const tripRemoveDialog = document.getElementById('tripRemoveDialog');
const tripRemoveTitle = document.getElementById('tripRemoveTitle');
const tripRemoveMessage = document.getElementById('tripRemoveMessage');
const tripRemoveSlider = document.getElementById('tripRemoveSlider');
const tripRemoveSliderThumb = document.getElementById('tripRemoveSliderThumb');
const tripRemoveSliderFill = document.getElementById('tripRemoveSliderFill');
const tripRemoveSliderLabel = document.getElementById('tripRemoveSliderLabel');
const tripRemoveStatus = document.getElementById('tripRemoveStatus');
const cancelTripRemove = document.getElementById('cancelTripRemove');
const collaborationStatus = document.getElementById('collaborationStatus');
const collaborationStatusText = document.getElementById('collaborationStatusText');
const shareTripBtn = document.getElementById('shareTripBtn');
const shareTripBtnText = document.getElementById('shareTripBtnText');
const tripPrivacySettings = document.getElementById('tripPrivacySettings');
const tripPinEnabledInput = document.getElementById('tripPinEnabled');
const tripOwnerPinField = document.getElementById('tripOwnerPinField');
const tripOwnerPinInput = document.getElementById('tripOwnerPin');
const tripPrivacyStatus = document.getElementById('tripPrivacyStatus');
const tripAccessModal = document.getElementById('tripAccessModal');
const tripAccessForm = document.getElementById('tripAccessForm');
const tripAccessKicker = document.getElementById('tripAccessKicker');
const tripAccessTitle = document.getElementById('tripAccessTitle');
const tripAccessDescription = document.getElementById('tripAccessDescription');
const tripMemberNameField = document.getElementById('tripMemberNameField');
const tripMemberNameLabel = document.getElementById('tripMemberNameLabel');
const tripMemberNameInput = document.getElementById('tripMemberNameInput');
const tripPinLabel = document.getElementById('tripPinLabel');
const tripJoinPinField = document.getElementById('tripJoinPinField');
const tripPinInput = document.getElementById('tripPinInput');
const tripPinDigits = [...document.querySelectorAll('#tripPinDigits > span')];
const tripAccessError = document.getElementById('tripAccessError');
const tripAccessSubmitBtn = document.getElementById('tripAccessSubmitBtn');
const exitSharedTripBtn = document.getElementById('exitSharedTripBtn');
const closeTripAccessBtn = document.getElementById('closeTripAccessBtn');
const shoppingHaulList = document.getElementById('shoppingHaulList');
const shoppingHaulCount = document.getElementById('shoppingHaulCount');
const shoppingHaulProgress = document.getElementById('shoppingHaulProgress');
const shoppingHaulForm = document.getElementById('shoppingHaulForm');
const shoppingHaulActivity = document.getElementById('shoppingHaulActivity');
const shoppingHaulName = document.getElementById('shoppingHaulName');
const shoppingHaulImage = document.getElementById('shoppingHaulImage');
const shoppingHaulUrl = document.getElementById('shoppingHaulUrl');
const shoppingHaulImagePreview = document.getElementById('shoppingHaulImagePreview');
const shoppingHaulImageStatus = document.getElementById('shoppingHaulImageStatus');
const shoppingHaulModal = document.getElementById('shoppingHaulModal');
const openShoppingHaulFormBtn = document.getElementById('openShoppingHaulFormBtn');
const closeShoppingHaulFormBtn = document.getElementById('closeShoppingHaulFormBtn');
const removeShoppingHaulItemBtn = document.getElementById('removeShoppingHaulItemBtn');
const shoppingHaulSubmitBtn = document.getElementById('shoppingHaulSubmitBtn');
const shoppingHaulModalTitle = document.getElementById('shoppingHaulModalTitle');
const shoppingHaulTotal = document.getElementById('shoppingHaulTotal');
const shoppingHaulDone = document.getElementById('shoppingHaulDone');
const shoppingHaulRemaining = document.getElementById('shoppingHaulRemaining');
const shoppingHaulPercent = document.getElementById('shoppingHaulPercent');
const packingAssistantForm = document.getElementById('packingAssistantForm');
const packingDestinationInput = document.getElementById('packingDestination');
const packingPassportCountryInput = document.getElementById('packingPassportCountry');
const packingRequestInput = document.getElementById('packingRequest');
const generatePackingListBtn = document.getElementById('generatePackingListBtn');
const packingAssistantStatus = document.getElementById('packingAssistantStatus');
const packingGuidance = document.getElementById('packingGuidance');
const packingChecklist = document.getElementById('packingChecklist');
const packingProgressCount = document.getElementById('packingProgressCount');
const packingProgress = document.querySelector('.packing-progress');
const packingProgressFill = document.getElementById('packingProgressFill');
const packingItemForm = document.getElementById('packingItemForm');
const packingNewItemInput = document.getElementById('packingNewItem');
let editingShoppingItem = null;
let editingShoppingActivity = null;
let shoppingProductLookupId = 0;
let shoppingHaulProductLookupId = 0;
const memberNameInput = document.getElementById('memberNameInput');
const addMemberBtn = document.getElementById('addMemberBtn');
const memberList = document.getElementById('memberList');
const userProfileModal = document.getElementById('userProfileModal');
const loginGate = document.getElementById('loginGate');
const googleSignInBtn = document.getElementById('googleSignInBtn');
const googleSignInText = document.getElementById('googleSignInText');
const guestSignInBtn = document.getElementById('guestSignInBtn');
const loginError = document.getElementById('loginError');
const loginConsent = document.getElementById('loginConsent');
const legalPanel = document.getElementById('legalPanel');
const termsContent = document.getElementById('termsContent');
const privacyContent = document.getElementById('privacyContent');
const closeLegalPanelBtn = document.getElementById('closeLegalPanel');
const acceptLegalPanelBtn = document.getElementById('acceptLegalPanel');
const profileAccountStatus = document.getElementById('profileAccountStatus');
const profileAccountHint = document.getElementById('profileAccountHint');
const profileGoogleLoginBtn = document.getElementById('profileGoogleLoginBtn');
const profileLogoutBtn = document.getElementById('profileLogoutBtn');
const profileAccountError = document.getElementById('profileAccountError');
const userProfileForm = document.getElementById('userProfileForm');
const profileSetupWizard = document.getElementById('profileSetupWizard');
const profileSetupForm = document.getElementById('profileSetupForm');
const profileSetupNameInput = document.getElementById('profileSetupNameInput');
const profileSetupAvatarGrid = document.getElementById('profileSetupAvatarGrid');
const profileSetupAvatarPreview = document.getElementById('profileSetupAvatarPreview');
const profileSetupPersonalityStep = document.getElementById('profileSetupPersonalityStep');
const profileSetupAvatarSubtitle = document.getElementById('profileSetupAvatarSubtitle');
const profileSetupHabitsStep = document.getElementById('profileSetupHabitsStep');
const profileSetupCompleteStep = document.getElementById('profileSetupCompleteStep');
const userProfileTitle = document.getElementById('userProfileTitle');
const userProfileDescription = document.getElementById('userProfileDescription');
const userNameInput = document.getElementById('userNameInput');
const travelerAvatarGrid = document.getElementById('travelerAvatarGrid');
const profileSetupProgress = document.getElementById('profileSetupProgress');
const profileSetupStepLabel = document.getElementById('profileSetupStepLabel');
const profileSetupProgressFill = document.getElementById('profileSetupProgressFill');
const profileSetupNameStep = document.getElementById('profileSetupNameStep');
const profileSetupBackBtn = document.getElementById('profileSetupBackBtn');
const profileSetupNextBtn = document.getElementById('profileSetupNextBtn');
const userProfileError = document.getElementById('userProfileError');
const profileFontOptions = document.getElementById('profileFontOptions');
const conflictResolutionToggle = document.getElementById('conflictResolutionToggle');
let selectedProfileAvatarId = userProfile.avatarId;
let selectedTravelerPersonality = userProfile.travelerPersonality;
let profileSetupStep = 1;

const TRANSLATIONS = {
  en: {
    removingTrip: 'Removing trip…',
    removeTripTitle: 'Remove this trip?',
    removeTripOwnedMessage: 'Are you sure you want to remove “{name}”? This permanently deletes the trip and removes access for everyone.',
    removeTripSharedMessage: 'Are you sure you want to remove “{name}” from your list? You will leave this shared trip.',
    slideToDeleteTrip: 'Slide to delete',
    slideToLeaveTrip: 'Slide to leave',
    cancel: 'Cancel',
    tripRemoveError: 'Could not remove this trip. Please try again.',
    tripDetails: 'Trip Details', tripName: 'Trip Name', destination: 'Destination', theme: 'Theme', settings: 'Settings', language: 'Language', targetCurrency: 'Target currency',
    travelerProfile: 'Traveler profile', travelerProfileHint: 'Design your avatar and choose the traveler personality that feels most like you.', travelerPersonality: 'Traveler personality', yourName: 'Your name', saveProfile: 'Save profile', selectFont: 'Select font', conflictResolutionAssistance: 'Conflict-resolution assistance',
    startDate: 'Start Date', endDate: 'End Date', saveClose: 'Save & Close', today: 'TODAY',
    addItem: 'Add Item', aiPlan: 'Aitinerary', clearDay: 'Clear Day', tripMap: 'Map', route: 'Route', suggestedRoute: 'Suggested route · Google Maps', suggestedRouteCard: 'Suggested route', bestTravelMode: 'Best travel mode', spotA: 'Spot A', spotB: 'Spot B', saveRoute: 'Save route', savedRoutes: 'Saved routes',
    addItem: 'Add Item', aiPlan: 'Aitinerary', clearDay: 'Clear Day', tripMap: 'Map', route: 'Route', suggestedRoute: 'Suggested route · Google Maps', suggestedRouteCard: 'Suggested route', bestTravelMode: 'Best travel mode', spotA: 'Spot A', spotB: 'Spot B', saveRoute: 'Save route', savedRoutes: 'Saved routes', routePlanning: 'Route planning',
    travelMode: 'Travel Mode', driving: 'Driving', automobile: 'Car', walking: 'Walk', bicycling: 'Bicycle', transit: 'Transit', mapPlatform: 'Map platform', routeDirections: 'Route details', followRouteOnMap: 'Follow the suggested route on the map',
    publicTransportRoute: 'Public transport route', suggestedTransitRoute: 'Suggested public transport route', rideCount: '{count} rides', rideCountSingular: '{count} ride', transferCount: '{count} transfers', transferCountSingular: '{count} transfer', scheduledNotLive: 'Scheduled times · not live arrivals', liveArrivalFeed: 'Live arrival feed', totalTime: 'Total time', fareUnavailable: 'Not provided',
    stopCount: '{count} stops', stopCountSingular: '{count} stop', board: 'Board', getOff: 'Get off', showStops: 'Show stops', hideStops: 'Hide stops', nextDeparture: 'Next', showStationOnMap: 'Show station on map', departureInMinutes: 'Departs in {minutes} min', scheduledDepartureReached: 'Scheduled departure time reached',
    routeUnavailable: 'The map provider did not return a verified service. Check live bus or rail directions in {provider}.', viewProvider: 'View in {provider}', to: 'to',
    transitEstimateUnavailable: 'Live transit details unavailable; showing an estimate.', noVerifiedTransit: 'No verified public transport service', checkNaverTransit: 'Check live service in Naver Maps',
    distance: 'Distance', eta: 'ETA', fare: 'Fare', bus: 'Bus', subway: 'Subway', train: 'Train', tram: 'Tram', lightRail: 'Light rail', ferry: 'Ferry', cableCar: 'Cable car',
    platform: 'Platform', stationEntrance: 'Station entrance', stationExit: 'Station exit', nearestCar: 'Best car position', detailsNotProvided: 'Not provided by the route provider; follow station signs.', resetMapNorth: 'Reset map north',
    hideSpotSelectors: 'Hide route stops', showSpotSelectors: 'Show route stops',
    itinerary: 'Itinerary', profile: 'Profile', cart: 'Cart', packingTab: 'Trip prep', tripProfile: 'Trip profile', editTrip: 'Edit trip', tripFiles: 'Trip Files', tripFilesHint: 'Load another saved itinerary to replace this trip.', loadAnotherTrip: 'Load another trip', trips: 'Trips', currentTrip: 'Current trip', removeSavedTrip: 'Remove saved trip', removeSavedTripConfirm: 'Remove this saved trip?', days: 'Days', items: 'Items', wallet: 'Wallet', tripBudget: 'Trip budget', totalSpent: 'Total spent', budgetLeft: 'Budget left', currencyExchange: 'Currency Exchange', bills: 'Bills', billsRateNote: 'Credit card amounts apply your entered markup over the European Central Bank (ECB) reference rate.', addExpense: '+ Add Expense',
    multipleCities: 'Multiple cities', addCity: '+ Add city', city: 'City', remove: 'Remove', editItem: 'Edit Item', saveItem: 'Save Item',
    members: 'Trip members', addMember: '+ Add', memberPlaceholder: 'e.g. Alex', shoppingHaul: 'Shopping Haul', shoppingHaulKicker: 'Shopping haul', shoppingHaulHint: 'Keep every shopping target in one place.', targetItems: 'Target items',
    packingKicker: 'TRIP PREP', packingTitle: 'Packing list', packingHint: 'Build a checklist that fits your destination and trip.', packingDestination: 'Destination', packingDestinationPlaceholder: 'Where are you going?', packingPassportCountry: 'Passport country', packingVisaHint: '(for visa guidance)', packingPassportPlaceholder: 'e.g. Canada', packingAsk: 'Ask', packingRequestPlaceholder: 'Ask for a packing list, local essentials, weather gear…', packingGenerate: 'Ask Aitinerary for packing suggestions', packingChecklist: 'Your checklist', packingChecklistHint: 'Check items as you pack', packingAddLabel: 'Add an item to your packing list', packingAddPlaceholder: 'Add your own item…', packingAddButton: 'Add item', packingDisclaimer: 'Visa, entry, and electrical advice can change. Confirm requirements for your passport with official sources before you travel.',
    exportItinerary: 'Download trip', importItinerary: 'Load itinerary', newTrip: 'New trip', sharedTrip: 'Shared trip', shareTrip: 'Share trip',
  },
  zh: {
    removingTrip: '正在移除行程…',
    removeTripTitle: '要移除此行程嗎？',
    removeTripOwnedMessage: '確定要移除「{name}」嗎？此操作會永久刪除行程，並撤銷所有人的存取權。',
    removeTripSharedMessage: '確定要將「{name}」從清單移除嗎？你將離開此共享行程。',
    slideToDeleteTrip: '滑動以刪除',
    slideToLeaveTrip: '滑動以離開',
    cancel: '取消',
    tripRemoveError: '目前無法移除此行程，請再試一次。',
    tripDetails: '行程詳情', tripName: '行程名稱', destination: '目的地', theme: '主題', settings: '設定', language: '語言', targetCurrency: '目標貨幣',
    travelerProfile: '旅人個人檔案', travelerProfileHint: '設計你的頭像，並選擇最符合你的旅人性格。', travelerPersonality: '旅人性格', yourName: '你的姓名', saveProfile: '儲存個人檔案', selectFont: '選擇字體', conflictResolutionAssistance: '行程衝突協助',
    startDate: '開始日期', endDate: '結束日期', saveClose: '儲存並關閉', today: '今天',
    addItem: '新增項目', aiPlan: 'Aitinerary', clearDay: '清除當天', tripMap: '地圖', route: '路線', suggestedRoute: '建議路線 · Google 地圖', suggestedRouteCard: '建議路線', bestTravelMode: '最佳交通方式', spotA: '地點 A', spotB: '地點 B', saveRoute: '儲存路線', savedRoutes: '已儲存路線',
    addItem: '新增項目', aiPlan: 'Aitinerary', clearDay: '清除當天', tripMap: '地圖', route: '路線', suggestedRoute: '建議路線 · Google 地圖', suggestedRouteCard: '建議路線', bestTravelMode: '最佳交通方式', spotA: '地點 A', spotB: '地點 B', saveRoute: '儲存路線', savedRoutes: '已儲存路線', routePlanning: '路線規劃',
    travelMode: '交通方式', driving: '開車', automobile: '汽車', walking: '步行', bicycling: '自行車', transit: '大眾運輸', mapPlatform: '地圖平台', routeDirections: '路線詳情', followRouteOnMap: '請依照地圖上的建議路線行駛',
    publicTransportRoute: '大眾運輸路線', suggestedTransitRoute: '建議大眾運輸路線', rideCount: '{count} 段車程', transferCount: '{count} 次轉乘', transferCountSingular: '{count} 次轉乘', scheduledNotLive: '班次時間 · 非即時到站', liveArrivalFeed: '即時到站資訊', totalTime: '總時間', fareUnavailable: '未提供',
    stopCount: '{count} 站', stopCountSingular: '{count} 站', board: '上車', getOff: '下車', showStops: '顯示沿途車站', hideStops: '隱藏沿途車站', nextDeparture: '即將', showStationOnMap: '在地圖上顯示車站', departureInMinutes: '{minutes} 分鐘後發車', scheduledDepartureReached: '已到預定發車時間',
    routeUnavailable: '地圖服務未提供可驗證的班次，請在 {provider} 查看即時公車或鐵路路線。', viewProvider: '在 {provider} 查看', to: '至',
    transitEstimateUnavailable: '無法取得即時大眾運輸資訊，以下為估算路線。', noVerifiedTransit: '沒有可驗證的大眾運輸班次', checkNaverTransit: '請在 Naver Maps 查看即時班次',
    distance: '距離', eta: '預計時間', fare: '車資', bus: '公車', subway: '地鐵', train: '火車', tram: '路面電車', lightRail: '輕軌', ferry: '渡輪', cableCar: '纜車',
    platform: '月台', stationEntrance: '車站入口', stationExit: '車站出口', nearestCar: '建議車廂位置', detailsNotProvided: '路線服務未提供此資訊，請依照車站指示。', resetMapNorth: '將地圖恢復朝北',
    hideSpotSelectors: '隱藏路線地點', showSpotSelectors: '顯示路線地點',
    itinerary: '行程', profile: '個人檔案', cart: '購物車', packingTab: '旅程準備', tripProfile: '行程檔案', editTrip: '編輯行程', tripFiles: '行程檔案', tripFilesHint: '載入另一個已儲存的行程以取代目前行程。', loadAnotherTrip: '載入其他行程', trips: '行程', currentTrip: '目前行程', removeSavedTrip: '移除已儲存行程', removeSavedTripConfirm: '要移除這個已儲存行程嗎？', days: '天', items: '項目', wallet: '錢包', tripBudget: '旅程預算', totalSpent: '已支出', budgetLeft: '剩餘預算', currencyExchange: '貨幣兌換', bills: '帳單', billsRateNote: '信用卡金額會在歐洲央行（ECB）參考匯率上，加計你輸入的加成％。', addExpense: '+ 新增支出',
    multipleCities: '多城市行程', addCity: '+ 新增城市', city: '城市', remove: '移除', editItem: '編輯項目', saveItem: '儲存項目',
    members: '同行成員', addMember: '+ 新增', memberPlaceholder: '例如：小明', shoppingHaul: '購物清單', shoppingHaulKicker: '購物整理', shoppingHaulHint: '把所有想買的商品集中在這裡。', targetItems: '目標商品',
    packingKicker: '出發準備', packingTitle: '行李清單', packingHint: '依照目的地和旅程建立專屬清單。', packingDestination: '目的地', packingDestinationPlaceholder: '你要去哪裡？', packingPassportCountry: '護照簽發國家／地區', packingVisaHint: '（提供簽證參考）', packingPassportPlaceholder: '例如：加拿大', packingAsk: '詢問', packingRequestPlaceholder: '詢問行李清單、當地必需品或天氣裝備…', packingGenerate: '詢問 Aitinerary 行李建議', packingChecklist: '你的清單', packingChecklistHint: '打包時勾選已完成項目', packingAddLabel: '新增行李清單項目', packingAddPlaceholder: '新增自訂項目…', packingAddButton: '新增項目', packingDisclaimer: '簽證、入境和電器資訊可能變動。出發前請向官方來源確認符合護照身分的最新規定。',
    exportItinerary: '下載行程', importItinerary: '載入行程', newTrip: '新行程', sharedTrip: '共享行程', shareTrip: '分享行程',
  },
};

function t(key) {
  return TRANSLATIONS[state.language || 'en'][key] || TRANSLATIONS.en[key] || key;
}

function transitText(key, values = {}) {
  return t(key).replace(/\{(\w+)\}/g, (placeholder, name) => values[name] ?? placeholder);
}

function localizeTransitVehicle(vehicle = '') {
  const normalized = String(vehicle).trim().toLowerCase();
  const koreanKeys = {
    '버스': 'bus',
    '시내버스': 'bus',
    '간선버스': 'bus',
    '지선버스': 'bus',
    '광역버스': 'bus',
    '마을버스': 'bus',
    '지하철': 'subway',
    '도시철도': 'subway',
    '전철': 'subway',
    '기차': 'train',
    '열차': 'train',
    '철도': 'train',
    '트램': 'tram',
    '노면전차': 'tram',
    '경전철': 'lightRail',
    '페리': 'ferry',
    '여객선': 'ferry',
    '케이블카': 'cableCar',
  };
  if (koreanKeys[normalized]) return t(koreanKeys[normalized]);
  const keys = {
    bus: 'bus',
    subway: 'subway',
    metro: 'subway',
    train: 'train',
    rail: 'train',
    tram: 'tram',
    'light rail': 'lightRail',
    light_rail: 'lightRail',
    metro_rail: 'lightRail',
    heavy_rail: 'train',
    commuter_train: 'train',
    ferry: 'ferry',
    'cable car': 'cableCar',
  };
  return keys[normalized] ? t(keys[normalized]) : (vehicle || t('transit'));
}

function isRailTransitVehicle(vehicle = '') {
  return /subway|metro|train|rail|tram|지하철|도시철도|전철|기차|열차|철도|트램|노면전차|경전철/i.test(String(vehicle));
}

function localizeTransitRailText(value = '') {
  let text = String(value).trim();
  const eungamName = state.language === 'zh' ? '鷹岩' : 'Eungam';
  text = text
    .replace(/응암\s*(?:방면|방향)/g, state.language === 'zh' ? '鷹岩站' : 'Eungam Station')
    .replace(/응암역?/g, state.language === 'zh' ? '鷹岩站' : 'Eungam Station');
  if (text === '응암') text = eungamName;
  const knownLines = state.language === 'zh'
    ? [
        ['수인분당선', '水仁盆唐線'],
        ['경의중앙선', '京義中央線'],
        ['신분당선', '新盆唐線'],
        ['공항철도', '機場鐵道'],
        ['경춘선', '京春線'],
        ['분당선', '盆唐線'],
        ['우이신설선', '牛耳新設線'],
        ['의정부경전철', '議政府輕電鐵'],
        ['용인경전철', '龍仁輕電鐵'],
        ['외선순환', '外線循環'],
        ['내선순환', '內線循環'],
        ['방향', '方向'],
        ['방면', '方向'],
      ]
    : [
        ['수인분당선', 'Suin-Bundang Line'],
        ['경의중앙선', 'Gyeongui-Jungang Line'],
        ['신분당선', 'Shinbundang Line'],
        ['공항철도', 'Airport Railroad'],
        ['경춘선', 'Gyeongchun Line'],
        ['분당선', 'Bundang Line'],
        ['우이신설선', 'Ui-Sinseol Line'],
        ['의정부경전철', 'Uijeongbu Light Rail'],
        ['용인경전철', 'Yongin EverLine'],
        ['외선순환', 'counterclockwise circulation'],
        ['내선순환', 'clockwise circulation'],
        ['방향', 'direction'],
        ['방면', 'direction'],
      ];
  const localized = knownLines.reduce((result, [source, translated]) => result.replaceAll(source, translated), text)
    .replace(/([0-9]+)호선/g, state.language === 'zh' ? '$1號線' : 'Line $1');
  return localized
    .replace(/버스정류장|정류장/g, state.language === 'zh' ? '公車站' : ' bus stop')
    .replace(/출구/g, state.language === 'zh' ? '號出口' : ' Exit')
    .replace(/역/g, state.language === 'zh' ? '站' : ' Station')
    .replace(/버스/g, state.language === 'zh' ? '公車' : 'Bus');
}

function formatTransitAccessValue(value) {
  if (!value) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  return value.name || value.text || value.displayName || value.number || '';
}

function formatTransitFare(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (value.text || value.displayName) return value.text || value.displayName;
  if (!value.currencyCode || (value.units == null && value.nanos == null)) return '';
  const amount = Number(value.units || 0) + Number(value.nanos || 0) / 1e9;
  try {
    return new Intl.NumberFormat(state.language === 'zh' ? 'zh-TW' : 'en', {
      style: 'currency',
      currency: value.currencyCode,
    }).format(amount);
  } catch {
    return `${amount} ${value.currencyCode}`;
  }
}

function formatTransitMinutes(durationText = '') {
  const text = String(durationText);
  const hours = Number(text.match(/(\d+)\s*h/i)?.[1]) || 0;
  const minutes = Number(text.match(/(\d+)\s*m/i)?.[1]) || 0;
  const totalMinutes = hours * 60 + minutes;
  if (totalMinutes) return state.language === 'zh' ? `${totalMinutes} 分鐘` : `${totalMinutes} minutes`;
  return text;
}

function resetMapNorth() {
  if (!map) return;
  if (isLeafletMapProvider() && window.L) {
    const routeBounds = mapViewMode === 'route' && typeof suggestedPolyline?.getBounds === 'function'
      ? suggestedPolyline.getBounds()
      : null;
    if (routeBounds?.isValid()) {
      map.fitBounds(routeBounds, { padding: [60, 60], animate: true });
      return;
    }
    const markerPoints = markers.map((marker) => marker.getLatLng?.()).filter(Boolean);
    if (markerPoints.length) {
      map.fitBounds(L.latLngBounds(markerPoints), { padding: [48, 48], animate: true });
      return;
    }
    map.setView(map.getCenter(), map.getZoom(), { animate: true });
    return;
  }
  if (activeMapProvider === 'google') map.setHeading(0);
}

function applyTranslations() {
  const language = state.language || 'en';
  if (mapRequestRouteBtn) {
    const routeActionLabel = language === 'zh' ? '顯示路線' : 'Show route';
    mapRequestRouteBtn.title = routeActionLabel;
    mapRequestRouteBtn.setAttribute('aria-label', routeActionLabel);
  }
  document.documentElement.lang = language === 'zh' ? 'zh-Hant' : 'en';
  renderCityPeriods();
  applyLocalizedDateTimePickers();
  if (activityDatePicker) {
    activityDatePicker.set('locale', getActivityDateLocale());
    activityDatePicker.set('altFormat', language === 'zh' ? 'Y年n月j日' : 'm/d/Y');
    const confirmButton = activityDatePicker.calendarContainer.querySelector('.flatpickr-confirm');
    if (confirmButton) confirmButton.textContent = language === 'zh' ? '套用' : 'Apply';
  }
  languageSelect.value = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  const northResetButton = document.getElementById('mapToggleLegendBtn');
  if (northResetButton) {
    northResetButton.title = t('resetMapNorth');
    northResetButton.setAttribute('aria-label', northResetButton.title);
  }
  if (collaborationStatus?.dataset.status) updateCollaborationStatus(collaborationStatus.dataset.status);
  settingsBtn.setAttribute('aria-label', language === 'zh' ? '編輯行程' : 'Edit trip');
  renderMembers();
  updateAIPlanUsage();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load saved itinerary', e);
  }
  return {
    tripName: '',
    tripDestination: '',
    tripStartDate: '',
    tripEndDate: '',
    multipleCities: false,
    cities: [],
    members: [],
    language: 'en',
    departureFlight: '',
    returnFlight: '',
    geocodeCache: {},
    activities: [],
    bills: [],
    routeFees: {},
    settlementLogs: [],
    walletBudget: 0,
    theme: 'cobalt',
    savedRoutes: [],
    aiSearchHistory: [],
    walletTargetCurrency: 'HKD',
    conflictResolutionAssistance: true,
    fontFamily: '',
    fontSize: 15,
  };
}

function loadTripOwnership() {
  try {
    const saved = JSON.parse(localStorage.getItem(OWNER_TRIPS_KEY) || '{}');
    const tripIds = Array.isArray(saved.tripIds) ? saved.tripIds : [];
    return {
      uid: typeof saved.uid === 'string' ? saved.uid : '',
      tripIds: new Set(tripIds.filter((tripId) => /^[a-zA-Z0-9_-]{8,80}$/.test(tripId))),
    };
  } catch (error) {
    return { uid: '', tripIds: new Set() };
  }
}

function startCleanAccountProfile(account) {
  const language = state.language || 'en';
  const theme = state.theme || 'cobalt';
  const activeTripId = requestedTripId || createTripId();
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, {
    tripName: '', tripDestination: '', tripStartDate: '', tripEndDate: '', multipleCities: false,
    cities: [], members: [], memberProfiles: {}, language, departureFlight: '', returnFlight: '', geocodeCache: {},
    activities: [], bills: [], routeFees: {}, settlementLogs: [], walletBudget: 0, packingItems: [], packingGuidance: [], theme,
    savedRoutes: [], aiSearchHistory: [], walletTargetCurrency: 'HKD', tripLibrary: [], activeTripId,
  });
  ownedTripIds.clear();
  ownershipUid = account?.uid || '';
  localStorage.removeItem(OWNER_TRIPS_KEY);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  userProfile.name = '';
  userProfile.avatarId = getDefaultAvatarId('Traveler');
  userProfile.travelerPersonality = TRAVELER_PERSONALITIES[0].id;
  userProfile.planningHabit = '';
  userProfile.setupComplete = false;
  userProfile.uid = account?.uid || '';
  localStorage.removeItem(USER_PROFILE_KEY);
  init(true);
}

function saveTripOwnership() {
  localStorage.setItem(OWNER_TRIPS_KEY, JSON.stringify({ uid: ownershipUid, tripIds: [...ownedTripIds] }));
}

function setTripOwnership(tripId, isOwner, uid) {
  if (!uid || ownershipUid !== uid) {
    ownedTripIds.clear();
    ownershipUid = uid || '';
  }
  if (isOwner) ownedTripIds.add(tripId);
  else ownedTripIds.delete(tripId);
  saveTripOwnership();
  renderTripLibrary();
  if (shareTripBtn) shareTripBtn.classList.remove('hidden');
}

async function refreshTripLibraryOwnership() {
  if (!window.itinerarySync?.getOwnedTrips) return;
  const tripIds = [...new Set((state.tripLibrary || []).map((trip) => trip.id).filter(Boolean))];
  if (!tripIds.length) return;
  try {
    const result = await window.itinerarySync.getOwnedTrips(tripIds);
    if (!result.uid || ownershipUid !== result.uid) {
      ownedTripIds.clear();
      ownershipUid = result.uid || '';
    }
    ownedTripIds.clear();
    (result.ownedTripIds || []).forEach((tripId) => ownedTripIds.add(tripId));
    saveTripOwnership();
    renderTripLibrary();
    if (shareTripBtn) shareTripBtn.classList.remove('hidden');
  } catch (error) {
    console.error('Could not refresh trip ownership', error);
  }
}

async function reconcileTripLibraryFromCloud() {
  const account = window.itinerarySync?.getCurrentUser?.();
  if (!account || account.anonymous || !window.itinerarySync?.getAccessibleTrips) return false;
  try {
    const result = await window.itinerarySync.getAccessibleTrips();
    const cloudTrips = Array.isArray(result.trips) ? result.trips : [];
    const cloudEntries = cloudTrips.map((trip) => ({
      id: trip.id,
      savedAt: trip.updatedAt ? new Date(trip.updatedAt).toISOString() : new Date().toISOString(),
      data: trip.state || {},
    }));
    const activeStillAvailable = cloudEntries.some((trip) => trip.id === state.activeTripId) 
      || (requestedTripId && state.activeTripId === requestedTripId);
    ownedTripIds.clear();
    cloudTrips.filter((trip) => trip.owner).forEach((trip) => ownedTripIds.add(trip.id));
    ownershipUid = result.uid || '';
    saveTripOwnership();
    state.tripLibrary = cloudEntries;
    if (activeStillAvailable) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderTripLibrary();
      return false;
    }
    const fallback = cloudEntries[0];
    const language = state.language || 'en';
    const theme = state.theme || 'cobalt';
    Object.keys(state).forEach((key) => delete state[key]);
    if (fallback) {
      Object.assign(state, fallback.data, { tripLibrary: cloudEntries, activeTripId: fallback.id });
    } else {
      Object.assign(state, {
        tripName: '', tripDestination: '', tripStartDate: '', tripEndDate: '', multipleCities: false,
        cities: [], members: [], memberProfiles: {}, language, departureFlight: '', returnFlight: '', geocodeCache: {},
        activities: [], bills: [], routeFees: {}, settlementLogs: [], walletBudget: 0, theme,
        savedRoutes: [], aiSearchHistory: [], walletTargetCurrency: 'HKD', tripLibrary: [], activeTripId: createTripId(),
      });
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    init(true);
    return true;
  } catch (error) {
    console.error('Could not refresh account trips', error);
    return false;
  }
}

function loadUserProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(USER_PROFILE_KEY) || '{}');
    const name = typeof saved.name === 'string' ? saved.name.trim().slice(0, 40) : '';
    return {
      name,
      avatarId: getTravelerAvatar(saved.avatarId, name).id,
      travelerPersonality: TRAVELER_PERSONALITIES.some((personality) => personality.id === saved.travelerPersonality)
        ? saved.travelerPersonality
        : TRAVELER_PERSONALITIES[0].id,
      planningHabit: saved.planningHabit || '',
      setupComplete: typeof saved.setupComplete === 'boolean' ? saved.setupComplete : Boolean(name),
      uid: typeof saved.uid === 'string' ? saved.uid : '',
    };
  } catch (error) {
    return {
      name: '',
      avatarId: getDefaultAvatarId('Traveler'),
      travelerPersonality: TRAVELER_PERSONALITIES[0].id,
      planningHabit: '',
      setupComplete: false,
      uid: '',
    };
  }
}

function persistUserProfile() {
  const uid = window.itinerarySync?.getUid?.() || userProfile.uid;
  if (uid) {
    userProfile.uid = uid;
    try {
      const profiles = JSON.parse(localStorage.getItem(USER_PROFILES_KEY) || '{}');
      profiles[uid] = { ...userProfile };
      localStorage.setItem(USER_PROFILES_KEY, JSON.stringify(profiles));
    } catch (error) {
      console.error('Could not save account profile', error);
    }
  }
  localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(userProfile));
}

function renderTripMemberAvatars() {
  if (!tripMemberAvatars) return;
  tripMemberAvatars.innerHTML = '';
  
  // Render every member of the trip (including ourselves so the owner is always visible here)
  const currentUserName = userProfile.name || (state.language === 'zh' ? '旅人' : 'Traveler');
  const memberNames = [...new Set([...(state.members || []), currentUserName].filter((name) => name))];
  
  memberNames.forEach((name) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'trip-member-avatar-wrapper';

    const image = document.createElement('img');
    image.className = 'trip-member-avatar';
    
    const isMe = name.trim().toLowerCase() === userProfile.name.trim().toLowerCase();
    const avatarId = isMe ? userProfile.avatarId : state.memberProfiles?.[name];
    image.alt = name;
    image.title = name;
    wrapper.appendChild(image);
    setTravelerAvatarImage(image, avatarId, name);

    // Resolve owner credentials either by ownershipUid or local owned flag
    const accessMember = Object.entries(activeAccessMembers).find(([, member]) => member?.name === name);
    const isMeOwner = isMe && ownedTripIds.has(state.activeTripId);
    const isPartnerOwner = accessMember && accessMember[0] === ownershipUid;
    const isOwner = isMeOwner || isPartnerOwner || (name === state.members[0]); // fallback first member as owner

    // Check if the current member is online
    const memberPresence = Object.values(activeOnlineMembers || {}).find(
      (user) => user.name && user.name.trim().toLowerCase() === name.trim().toLowerCase()
    );
    const isOnline = isMe || !!memberPresence;

    if (isOnline) {
      const dot = document.createElement('span');
      dot.className = 'online-indicator';
      wrapper.appendChild(dot);

      // Only allow tapping other online members (not ourselves) to send emojis
      if (!isMe) {
        image.style.cursor = 'pointer';
        image.addEventListener('click', (event) => {
          event.stopPropagation();
          // Remove any open pickers
          document.querySelectorAll('.emoji-picker-popover').forEach((el) => el.remove());

          // Create a secure custom emoji popover
          const picker = document.createElement('div');
          picker.className = 'emoji-picker-popover';

          const emojiSet = ['👋', '❤️', '👍', '😂', '🎉', '🔥'];
          emojiSet.forEach((emoji) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'emoji-picker-btn';
            btn.textContent = emoji;
            window.MorphiconsIcons?.render(btn);
            btn.addEventListener('click', async (e) => {
              e.stopPropagation();
              picker.remove();

              if (window.itinerarySync && typeof window.itinerarySync.sendPresenceEmoji === 'function') {
                await window.itinerarySync.sendPresenceEmoji(emoji, name);
              }
            });
            picker.appendChild(btn);
          });

          wrapper.appendChild(picker);
        });
      }
    }

    // Render incoming speech bubble above this online member's avatar
    const now = Date.now();
    
    // Check if this specific member sent an emoji targeted to us OR targeted to everyone
    const hasIncomingEmoji = memberPresence && memberPresence.emoji && memberPresence.emojiTime 
      && (now - memberPresence.emojiTime) < 5000 
      && (!memberPresence.emojiTarget || memberPresence.emojiTarget.trim().toLowerCase() === userProfile.name.trim().toLowerCase());

    if (hasIncomingEmoji) {
      const bubble = document.createElement('div');
      bubble.className = 'speech-bubble';
      bubble.textContent = memberPresence.emoji;
      wrapper.appendChild(bubble);

      // Fade/Auto remove
      setTimeout(() => {
        bubble.remove();
      }, 5000);
    }

    tripMemberAvatars.appendChild(wrapper);
  });
  if (memberNames.length > 2) {
    const overflowBadge = document.createElement('span');
    overflowBadge.className = 'trip-member-avatar-overflow';
    overflowBadge.textContent = `+${memberNames.length - 2}`;
    overflowBadge.setAttribute('role', 'img');
    overflowBadge.setAttribute('aria-label', `${memberNames.length - 2} more trip members`);
    tripMemberAvatars.appendChild(overflowBadge);
  }
  // The strip is visible if there is at least one trip member (our list includes ourselves now)
  tripMemberStrip.classList.toggle('hidden', memberNames.length === 0);
}

function renderUserProfile() {
  const name = userProfile.name || (state.language === 'zh' ? '旅人' : 'Traveler');
  const initial = name.trim().slice(0, 1).toUpperCase() || 'T';
  itineraryWelcomeLabel.textContent = state.language === 'zh' ? '歡迎回來，' : 'Welcome back,';
  itineraryWelcomeName.textContent = name;
  itineraryUserInitial.textContent = initial;
  [itineraryUserPhoto].forEach((image) => {
    setTravelerAvatarImage(image, userProfile.avatarId, name);
    image.alt = `${name} - ${getTravelerAvatar(userProfile.avatarId, name).name}`;
    image.classList.remove('hidden');
  });
  itineraryUserInitial.classList.add('hidden');

  // Render our own speech bubble if we sent an emoji recently
  let myUid = '';
  try {
    myUid = window.itinerarySync?.getUid?.() || '';
  } catch (error) {
    myUid = '';
  }
  const myPresence = myUid ? activeOnlineMembers[myUid] : null;
  const now = Date.now();
  if (myPresence && myPresence.emoji && myPresence.emojiTime && (now - myPresence.emojiTime) < 5000) {
    const existingBubble = itineraryProfileBtn.querySelector('.speech-bubble');
    if (!existingBubble) {
      const bubble = document.createElement('div');
      bubble.className = 'speech-bubble';
      bubble.textContent = myPresence.emoji;
      itineraryProfileBtn.appendChild(bubble);
      setTimeout(() => {
        bubble.remove();
      }, 5000);
    } else {
      existingBubble.textContent = myPresence.emoji;
    }
  }

  renderTripMemberAvatars();
}

function renderTravelerAvatarGrid(targetGrid = travelerAvatarGrid) {
  if (!targetGrid) return;
  targetGrid.classList.add('traveler-avatar-grid-single');
  targetGrid.innerHTML = '';
  const customAvatar = getCustomAvatarConfig(selectedProfileAvatarId);
  let loreleiDraft = getDicebearAvatarConfig(selectedProfileAvatarId) || { ...DICEBEAR_LORELEI_DEFAULTS };
  let updateLoreleiPreview = () => {};
  let updateCustomPreview = () => {};
  let selectedLoreleiOption = null;
  const customDraft = customAvatar || {
    background: CUSTOM_AVATAR_PALETTES.background[0],
    skin: CUSTOM_AVATAR_PALETTES.skin[0],
    hair: CUSTOM_AVATAR_PALETTES.hair[0],
    style: 'curls',
    expression: 'smile',
    glasses: 'none',
  };
  let customOption;
  customOption = document.createElement('button');
  customOption.type = 'button';
  customOption.className = 'traveler-avatar-option traveler-avatar-custom-option';
  customOption.dataset.avatarId = 'custom';
  customOption.setAttribute('role', 'radio');
  customOption.setAttribute('aria-checked', String(Boolean(customAvatar)));
  customOption.classList.toggle('selected', Boolean(customAvatar));
  customOption.hidden = true;
  const customImage = document.createElement('img');
  customImage.src = getTravelerAvatarDataUri(createCustomAvatarId(customDraft));
  customImage.alt = '';
  const customLabel = document.createElement('span');
  customLabel.textContent = 'Create your own';
  customOption.append(customImage, customLabel);
  customOption.addEventListener('click', () => {
    selectedLoreleiOption = null;
    selectedProfileAvatarId = createCustomAvatarId(customDraft);
    targetGrid.querySelectorAll('.traveler-avatar-option').forEach((option) => {
      const selected = option === customOption;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-checked', String(selected));
    });
    updateCustomPreview();
    updateLoreleiPreview();
  });
  targetGrid.appendChild(customOption);

  const currentDylanId = getDicebearAvatarConfig(selectedProfileAvatarId)
    ? createDicebearAvatarId(loreleiDraft)
    : createDicebearAvatarId(DICEBEAR_LORELEI_DEFAULTS);
  selectedProfileAvatarId = currentDylanId;
  const dylanOption = document.createElement('button');
  dylanOption.type = 'button';
  dylanOption.className = 'traveler-avatar-option traveler-avatar-lorelei-option selected';
  dylanOption.dataset.avatarId = currentDylanId;
  dylanOption.setAttribute('role', 'radio');
  dylanOption.setAttribute('aria-label', 'Your avatar');
  dylanOption.setAttribute('aria-checked', 'true');
  const dylanOptionImage = document.createElement('img');
  setTravelerAvatarImage(dylanOptionImage, currentDylanId);
  dylanOptionImage.alt = '';
  const dylanOptionLabel = document.createElement('span');
  dylanOptionLabel.textContent = 'Your avatar';
  dylanOption.append(dylanOptionImage, dylanOptionLabel);
  dylanOption.addEventListener('click', () => {
    selectedLoreleiOption = dylanOption;
    selectedProfileAvatarId = dylanOption.dataset.avatarId;
    loreleiDraft = getDicebearAvatarConfig(selectedProfileAvatarId) || { ...DICEBEAR_LORELEI_DEFAULTS };
    updateCustomPreview();
    updateLoreleiPreview();
  });
  selectedLoreleiOption = dylanOption;
  targetGrid.appendChild(dylanOption);

  let editor = targetGrid.nextElementSibling;
  if (!editor?.classList.contains('avatar-creator')) {
    editor = document.createElement('section');
    editor.className = 'avatar-creator';
    editor.setAttribute('aria-label', 'Custom avatar creator');
    targetGrid.insertAdjacentElement('afterend', editor);
  }
  if (editor.nextElementSibling?.classList.contains('avatar-lorelei-creator')) {
    editor.nextElementSibling.remove();
  }
  editor.innerHTML = '';
  const preview = document.createElement('div');
  preview.className = 'avatar-creator-preview';
  const previewImage = document.createElement('img');
  previewImage.alt = 'Custom avatar preview';
  preview.appendChild(previewImage);
  const controls = document.createElement('div');
  controls.className = 'avatar-creator-controls';
  const starterSection = document.createElement('div');
  starterSection.className = 'avatar-creator-starters';
  const starterHeading = document.createElement('span');
  starterHeading.className = 'avatar-swatch-title';
  starterHeading.textContent = 'Starter faces';
  const starterList = document.createElement('div');
  starterList.className = 'avatar-starter-list';
  CUSTOM_AVATAR_STARTERS.forEach((starter) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'avatar-starter-option';
    button.setAttribute('aria-label', `${starter.name} avatar`);
    button.setAttribute('aria-pressed', 'false');
    const image = document.createElement('img');
    image.alt = '';
    image.src = getTravelerAvatarDataUri(createCustomAvatarId(starter.config));
    const name = document.createElement('span');
    name.textContent = starter.name;
    button.append(image, name);
    button.addEventListener('click', () => {
      Object.assign(customDraft, starter.config);
      selectedProfileAvatarId = createCustomAvatarId(customDraft);
      targetGrid.querySelectorAll('.traveler-avatar-option').forEach((option) => {
        const selected = option === customOption;
        option.classList.toggle('selected', selected);
        option.setAttribute('aria-checked', String(selected));
      });
      updateCustomPreview();
    });
    starterList.appendChild(button);
  });
  starterSection.append(starterHeading, starterList);
  const selectControls = document.createElement('div');
  selectControls.className = 'avatar-creator-selects';
  [
    ['style', 'Hairstyle', [['curls', 'Curly'], ['bob', 'Bob'], ['waves', 'Wavy'], ['crop', 'Short'], ['long', 'Long']]],
    ['expression', 'Expression', [['smile', 'Smile'], ['neutral', 'Neutral'], ['grin', 'Grin']]],
    ['glasses', 'Glasses', [['none', 'None'], ['round', 'Round'], ['square', 'Square']]],
  ].forEach(([key, labelText, options]) => {
    const label = document.createElement('label');
    label.className = 'avatar-creator-select-label';
    const labelContent = document.createElement('span');
    labelContent.textContent = labelText;
    const select = document.createElement('select');
    select.dataset.avatarPart = key;
    options.forEach(([value, text]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = text;
      select.appendChild(option);
    });
    select.value = customDraft[key];
    label.append(labelContent, select);
    selectControls.appendChild(label);
  });
  controls.append(starterSection, selectControls);
  const swatchGroups = document.createElement('div');
  swatchGroups.className = 'avatar-creator-swatches';
  [
    ['background', 'Circle color'],
    ['skin', 'Skin tone'],
    ['hair', 'Hair color'],
  ].forEach(([key, labelText]) => {
    const group = document.createElement('div');
    group.className = 'avatar-swatch-group';
    const title = document.createElement('span');
    title.className = 'avatar-swatch-title';
    title.textContent = labelText;
    const swatches = document.createElement('div');
    swatches.className = 'avatar-swatch-list';
    CUSTOM_AVATAR_PALETTES[key].forEach((color) => {
      const swatch = document.createElement('button');
      swatch.type = 'button';
      swatch.className = 'avatar-color-swatch';
      swatch.style.setProperty('--swatch-color', color);
      swatch.dataset.avatarPart = key;
      swatch.dataset.color = color;
      swatch.setAttribute('aria-label', `${labelText}: ${color}`);
      swatch.setAttribute('aria-pressed', String(customDraft[key] === color));
      swatch.classList.toggle('selected', customDraft[key] === color);
      swatches.appendChild(swatch);
    });
    group.append(title, swatches);
    swatchGroups.appendChild(group);
  });
  controls.appendChild(swatchGroups);
  editor.append(preview, controls);

  const loreleiEditor = document.createElement('section');
  loreleiEditor.className = 'avatar-creator avatar-lorelei-creator';
  loreleiEditor.setAttribute('aria-label', 'Notionists avatar editor');
  const loreleiPreview = document.createElement('div');
  loreleiPreview.className = 'avatar-creator-preview';
  const loreleiPreviewImage = document.createElement('img');
  loreleiPreviewImage.alt = 'Notionists avatar preview';
  loreleiPreview.appendChild(loreleiPreviewImage);
  const customizationToggle = document.createElement('button');
  customizationToggle.type = 'button';
  customizationToggle.className = 'avatar-preview-edit';
  customizationToggle.setAttribute('aria-label', 'Customize avatar');
  customizationToggle.setAttribute('aria-expanded', 'false');
  customizationToggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 5 4 4M4 20l4.2-.8L19 8.4a2.1 2.1 0 0 0-3-3L5.2 16.2 4 20Z"/><path d="M13.5 6.5 17.5 10.5"/></svg>';
  loreleiPreview.appendChild(customizationToggle);
  const avatarSetupStep = targetGrid.closest('#profileSetupPersonalityStep');
  if (avatarSetupStep) {
    const customizeCue = document.createElement('span');
    customizeCue.className = 'avatar-customize-cue';
    customizeCue.setAttribute('aria-hidden', 'true');
    customizeCue.textContent = 'Click me!';
    loreleiPreview.appendChild(customizeCue);
  }
  const loreleiControls = document.createElement('div');
  loreleiControls.className = 'avatar-creator-controls';

  const personalitySection = document.createElement('div');
  personalitySection.className = 'avatar-personality-section';
  const personalityTitle = document.createElement('span');
  personalityTitle.className = 'avatar-swatch-title';
  personalityTitle.textContent = 'Traveler personality';
  const personalityPills = document.createElement('div');
  personalityPills.className = 'avatar-personality-pills';
  TRAVELER_PERSONALITIES.forEach((personality) => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'avatar-personality-pill';
    pill.dataset.travelerPersonality = personality.id;
    pill.setAttribute('aria-pressed', String(personality.id === selectedTravelerPersonality));
    pill.textContent = personality.name;
    pill.addEventListener('click', () => {
      selectedTravelerPersonality = personality.id;
      personalityPills.querySelectorAll('.avatar-personality-pill').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === pill));
      });
    });
    personalityPills.appendChild(pill);
  });
  personalitySection.append(personalityTitle, personalityPills);

  const randomizeButton = document.createElement('button');
  randomizeButton.type = 'button';
  randomizeButton.className = 'avatar-randomize-all';
  randomizeButton.setAttribute('aria-label', 'Randomize all avatar features');
  randomizeButton.title = 'Randomize all';
  randomizeButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17 3h4v4M3 7h2.5a5 5 0 0 1 4.2 2.3l4.6 7.4a5 5 0 0 0 4.2 2.3H21m0 0-4-4m4 4-4 4M3 17h2.5a5 5 0 0 0 3.7-1.7M14.3 8.7A5 5 0 0 1 18 7h3m0 0-4-4m4 4-4 4"/></svg>';

  const createFeatureSection = (title, feature, options, labelForOption = (value) => value) => {
    const section = document.createElement('div');
    section.className = 'avatar-feature-section';
    const sectionTitle = document.createElement('span');
    sectionTitle.className = 'avatar-swatch-title';
    sectionTitle.textContent = title;
    const tiles = document.createElement('div');
    tiles.className = 'avatar-feature-tiles';
    options.forEach((value) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'avatar-feature-tile';
      tile.dataset.avatarFeature = feature;
      tile.dataset.avatarValue = value;
      tile.setAttribute('aria-label', `${title}: ${labelForOption(value)}`);
      tile.setAttribute('aria-pressed', String(loreleiDraft[feature] === value));
      const tileImage = document.createElement('img');
      tileImage.alt = '';
      tileImage.loading = 'lazy';
      const tileLabel = document.createElement('span');
      tileLabel.textContent = labelForOption(value);
      tile.append(tileImage, tileLabel);
      setTravelerAvatarImage(tileImage, createDicebearAvatarId({ ...loreleiDraft, [feature]: value }));
      tile.addEventListener('click', () => {
        loreleiDraft[feature] = value;
        selectedProfileAvatarId = createDicebearAvatarId(loreleiDraft);
        if (selectedLoreleiOption) {
          selectedLoreleiOption.dataset.avatarId = selectedProfileAvatarId;
          setTravelerAvatarImage(selectedLoreleiOption.querySelector('img'), selectedProfileAvatarId);
        }
        targetGrid.querySelectorAll('.traveler-avatar-option').forEach((option) => {
          const selected = option.dataset.avatarId === selectedProfileAvatarId;
          option.classList.toggle('selected', selected);
          option.setAttribute('aria-checked', String(selected));
        });
        updateCustomPreview();
        updateLoreleiPreview();
      });
      tiles.appendChild(tile);
    });
    section.append(sectionTitle, tiles);
    return section;
  };

  const facialHairSection = createFeatureSection('Beard', 'facialHair', DICEBEAR_VARIANTS.facialHair, (value) => (
    value === 'on' ? 'On' : 'Off'
  ));
  const glassesSection = createFeatureSection('Glasses', 'glasses', DICEBEAR_VARIANTS.glasses, (value) => (
    value === 'none' ? 'None' : `Style ${value.slice(-2)}`
  ));
  const accessoriesSection = createFeatureSection('Gesture', 'accessory', DICEBEAR_VARIANTS.accessory, (value) => (
    value === 'none' ? 'None' : value.replace(/([A-Z])/g, ' $1')
  ));
  const moodSection = createFeatureSection('Expression', 'mouth', DICEBEAR_VARIANTS.mouth, (value) => (
    `Expression ${value.slice(-2)}`
  ));
  const hairFeatureSection = createFeatureSection('Hair style', 'hair', DICEBEAR_HAIR_PICKER_VARIANTS, (value) => (
    value === 'hat' ? 'Hat' : `Style ${value.slice(-2)}`
  ));
  const outfitSection = createFeatureSection('Outfit', 'clothes', DICEBEAR_VARIANTS.clothes, (value) => (
    `Outfit ${value.slice(-2)}`
  ));
  const combineFeatureSections = (...sections) => {
    const combined = document.createElement('div');
    combined.className = 'avatar-feature-panel-content';
    combined.append(...sections);
    return combined;
  };

  const createColorSection = (title, feature, colors) => {
    const section = document.createElement('div');
    section.className = 'avatar-feature-section avatar-color-feature-section';
    section.setAttribute('aria-label', title);
    const sectionTitle = document.createElement('span');
    sectionTitle.className = 'avatar-swatch-title';
    sectionTitle.textContent = title;
    const swatches = document.createElement('div');
    swatches.className = 'avatar-swatch-list';
    colors.forEach((color) => {
      const swatch = document.createElement('button');
      swatch.type = 'button';
      swatch.className = 'avatar-color-swatch avatar-lorelei-color-swatch';
      swatch.style.setProperty('--swatch-color', color);
      swatch.dataset.loreleiColor = color.slice(1);
      swatch.dataset.avatarColorPart = feature;
      swatch.setAttribute('aria-label', `${title}: ${color}`);
      swatches.appendChild(swatch);
    });
    section.append(sectionTitle, swatches);
    return section;
  };

  const featureBrowser = document.createElement('div');
  featureBrowser.className = 'avatar-feature-browser';
  const featureNavigation = document.createElement('div');
  featureNavigation.className = 'avatar-feature-navigation';
  const featureTabs = document.createElement('div');
  featureTabs.className = 'avatar-feature-tabs';
  featureTabs.setAttribute('role', 'tablist');
  featureTabs.setAttribute('aria-label', 'Avatar features');
  const featurePanels = document.createElement('div');
  featurePanels.className = 'avatar-feature-panels';
  const featureDefinitions = [
    {
      id: 'hair',
      label: 'Hair',
      panel: combineFeatureSections(
        hairFeatureSection,
      ),
    },
    {
      id: 'face',
      label: 'Face',
      panel: combineFeatureSections(
        facialHairSection,
        glassesSection,
      ),
    },
    {
      id: 'accessories',
      label: 'Accessories',
      panel: combineFeatureSections(
        accessoriesSection,
        createFeatureSection('Clothing graphic', 'clothesGraphic', DICEBEAR_VARIANTS.clothesGraphic, (value) => (
          value === 'none' ? 'None' : value
        )),
      ),
    },
    { id: 'expression', label: 'Expression', panel: moodSection },
    { id: 'outfit', label: 'Outfit', panel: outfitSection },
    { id: 'background', label: 'Background', panel: createColorSection('Circle background', 'background', CUSTOM_AVATAR_PALETTES.background) },
  ];
  featureDefinitions.forEach((definition, index) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'avatar-feature-tab';
    tab.id = `avatar-feature-tab-${definition.id}`;
    tab.dataset.avatarTab = definition.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `avatar-feature-panel-${definition.id}`);
    tab.setAttribute('aria-selected', String(index === 0));
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.textContent = definition.label;
    const panel = definition.panel;
    panel.id = `avatar-feature-panel-${definition.id}`;
    panel.dataset.avatarPanel = definition.id;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.hidden = index !== 0;
    tab.addEventListener('click', () => {
      featureTabs.querySelectorAll('.avatar-feature-tab').forEach((item) => {
        const active = item === tab;
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
      });
      featurePanels.querySelectorAll('[data-avatar-panel]').forEach((item) => {
        item.hidden = item !== panel;
      });
    });
    featureTabs.appendChild(tab);
    featurePanels.appendChild(panel);
  });
  featureNavigation.append(featureTabs, randomizeButton);
  featureBrowser.append(featureNavigation, featurePanels);

  const customizationPanel = document.createElement('div');
  customizationPanel.className = 'avatar-customization-panel';
  customizationPanel.id = `${targetGrid.id || 'travelerAvatarGrid'}CustomizationPanel`;
  customizationPanel.hidden = true;
  customizationPanel.append(featureBrowser, personalitySection);
  const profileDetails = targetGrid.closest('form')?.querySelector('.traveler-profile-edit-fields');
  if (profileDetails) profileDetails.hidden = true;
  customizationToggle.setAttribute('aria-controls', customizationPanel.id);
  customizationToggle.addEventListener('click', () => {
    const isExpanded = customizationToggle.getAttribute('aria-expanded') === 'true';
    const isOpening = !isExpanded;
    customizationToggle.setAttribute('aria-expanded', String(!isExpanded));
    customizationToggle.setAttribute('aria-label', isExpanded ? 'Customize avatar' : 'Close avatar customization');
    customizationPanel.hidden = isExpanded;
    if (profileDetails) profileDetails.hidden = isExpanded;
    if (avatarSetupStep) {
      const subtitle = isOpening
        ? 'Choose colors, features, and a traveler style to make it yours.'
        : 'Choose an avatar, then tap the pencil to make it yours.';
      avatarSetupStep.classList.toggle('is-customizing', isOpening);
      profileSetupAvatarSubtitle.textContent = subtitle;
      userProfileDescription.textContent = subtitle;
    }
    if (isOpening && window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const target = avatarSetupStep ? loreleiEditor : customizationPanel;
      window.gsap.fromTo(
        target,
        { autoAlpha: 0.85, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.22, ease: 'power2.out', clearProps: 'opacity,visibility,transform' },
      );
    }
  });
  loreleiControls.append(customizationPanel);
  loreleiEditor.append(loreleiPreview, loreleiControls);
  editor.insertAdjacentElement('afterend', loreleiEditor);

  updateCustomPreview = () => {
    previewImage.src = getTravelerAvatarDataUri(createCustomAvatarId(customDraft));
    customImage.src = previewImage.src;
    customOption.setAttribute('aria-checked', String(getCustomAvatarConfig(selectedProfileAvatarId) !== null));
    customOption.classList.toggle('selected', getCustomAvatarConfig(selectedProfileAvatarId) !== null);
    editor.querySelectorAll('.avatar-creator-select-label select').forEach((select) => {
      select.value = customDraft[select.dataset.avatarPart];
    });
    starterList.querySelectorAll('.avatar-starter-option').forEach((button, index) => {
      const selected = Object.entries(CUSTOM_AVATAR_STARTERS[index].config)
        .every(([key, value]) => customDraft[key] === value);
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    editor.querySelectorAll('.avatar-color-swatch').forEach((swatch) => {
      const selected = customDraft[swatch.dataset.avatarPart] === swatch.dataset.color;
      swatch.classList.toggle('selected', selected);
      swatch.setAttribute('aria-pressed', String(selected));
    });
    editor.hidden = Boolean(getDicebearAvatarConfig(selectedProfileAvatarId));
  };
  updateLoreleiPreview = () => {
    loreleiEditor.querySelectorAll('[data-lorelei-part]').forEach((control) => {
      const part = control.dataset.loreleiPart;
      control.value = loreleiDraft[part];
    });
    loreleiEditor.querySelectorAll('.avatar-lorelei-color-swatch').forEach((swatch) => {
      const selected = loreleiDraft[swatch.dataset.avatarColorPart] === swatch.dataset.loreleiColor;
      swatch.classList.toggle('selected', selected);
      swatch.setAttribute('aria-pressed', String(selected));
    });
    loreleiEditor.querySelectorAll('.avatar-feature-tile[data-avatar-feature]').forEach((tile) => {
      const selected = loreleiDraft[tile.dataset.avatarFeature] === tile.dataset.avatarValue;
      tile.classList.toggle('selected', selected);
      tile.setAttribute('aria-pressed', String(selected));
    });
    const avatarId = createDicebearAvatarId(loreleiDraft);
    setTravelerAvatarImage(loreleiPreviewImage, avatarId);
    loreleiEditor.hidden = !getDicebearAvatarConfig(selectedProfileAvatarId);
    if (profileSetupAvatarPreview && getDicebearAvatarConfig(selectedProfileAvatarId)) {
      let profilePreviewImage = profileSetupAvatarPreview.querySelector('img');
      if (!profilePreviewImage) {
        profilePreviewImage = document.createElement('img');
        profilePreviewImage.alt = '';
        profileSetupAvatarPreview.replaceChildren(profilePreviewImage);
      }
      setTravelerAvatarImage(profilePreviewImage, avatarId);
    }
  };
  randomizeButton.addEventListener('click', () => {
    const randomValues = new Uint32Array(1);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(randomValues);
    const randomIndex = (values) => {
      if (!values.length) return undefined;
      if (window.crypto?.getRandomValues) {
        window.crypto.getRandomValues(randomValues);
        return values[randomValues[0] % values.length];
      }
      return values[Math.floor(Math.random() * values.length)];
    };
    loreleiDraft.seed = window.crypto?.getRandomValues
      ? [...randomValues].map((value) => value.toString(36)).join('').slice(0, 10)
      : Math.random().toString(36).slice(2, 12);
    loreleiDraft.hair = randomIndex(DICEBEAR_HAIR_PICKER_VARIANTS);
    loreleiDraft.mouth = randomIndex(DICEBEAR_VARIANTS.mouth);
    loreleiDraft.facialHair = randomIndex(DICEBEAR_VARIANTS.facialHair);
    loreleiDraft.glasses = randomIndex(DICEBEAR_VARIANTS.glasses);
    loreleiDraft.accessory = randomIndex(DICEBEAR_VARIANTS.accessory);
    loreleiDraft.clothes = randomIndex(DICEBEAR_VARIANTS.clothes);
    loreleiDraft.clothesGraphic = randomIndex(DICEBEAR_VARIANTS.clothesGraphic);
    loreleiDraft.background = randomIndex(CUSTOM_AVATAR_PALETTES.background.map((color) => color.slice(1)));
    selectedProfileAvatarId = createDicebearAvatarId(loreleiDraft);
    if (selectedLoreleiOption) {
      selectedLoreleiOption.dataset.avatarId = selectedProfileAvatarId;
      setTravelerAvatarImage(selectedLoreleiOption.querySelector('img'), selectedProfileAvatarId);
    }
    loreleiEditor.querySelectorAll('.avatar-feature-tile[data-avatar-feature]').forEach((tile) => {
      setTravelerAvatarImage(tile.querySelector('img'), createDicebearAvatarId({
        ...loreleiDraft,
        [tile.dataset.avatarFeature]: tile.dataset.avatarValue,
      }));
    });
    targetGrid.querySelectorAll('.traveler-avatar-option').forEach((option) => {
      const selected = option.dataset.avatarId === selectedProfileAvatarId;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-checked', String(selected));
    });
    updateCustomPreview();
    updateLoreleiPreview();
  });
  editor.addEventListener('change', (event) => {
    const part = event.target.dataset.avatarPart;
    if (!part || !['style', 'expression', 'glasses'].includes(part)) return;
    customDraft[part] = event.target.value;
    selectedProfileAvatarId = createCustomAvatarId(customDraft);
    targetGrid.querySelectorAll('.traveler-avatar-option').forEach((option) => {
      const selected = option === customOption;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-checked', String(selected));
    });
    updateCustomPreview();
  });
  editor.addEventListener('click', (event) => {
    const swatch = event.target.closest('.avatar-color-swatch');
    if (!swatch) return;
    customDraft[swatch.dataset.avatarPart] = swatch.dataset.color;
    selectedProfileAvatarId = createCustomAvatarId(customDraft);
    targetGrid.querySelectorAll('.traveler-avatar-option').forEach((option) => {
      const selected = option === customOption;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-checked', String(selected));
    });
    updateCustomPreview();
  });
  loreleiEditor.addEventListener('click', (event) => {
    const swatch = event.target.closest('.avatar-lorelei-color-swatch');
    if (!swatch) return;
    loreleiDraft[swatch.dataset.avatarColorPart] = swatch.dataset.loreleiColor;
    selectedProfileAvatarId = createDicebearAvatarId(loreleiDraft);
    if (selectedLoreleiOption) {
      selectedLoreleiOption.dataset.avatarId = selectedProfileAvatarId;
      setTravelerAvatarImage(selectedLoreleiOption.querySelector('img'), selectedProfileAvatarId);
    }
    targetGrid.querySelectorAll('.traveler-avatar-option').forEach((option) => {
      const selected = option.dataset.avatarId === selectedProfileAvatarId;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-checked', String(selected));
    });
    updateCustomPreview();
    updateLoreleiPreview();
  });
  updateCustomPreview();
  updateLoreleiPreview();
}

function openUserProfileModal() {
  userProfileModal.dataset.firstRun = 'true';
  profileSetupStep = 1;
  profileSetupPersonalityStep.classList.remove('is-customizing');
  profileSetupAvatarSubtitle.textContent = 'Choose an avatar, then tap the pencil to make it yours.';
  userProfileModal.classList.add('is-onboarding');
  profileSetupWizard.classList.remove('hidden');
  profileSetupNameInput.value = userProfile.name;
  selectedProfileAvatarId = userProfile.avatarId;
  selectedTravelerPersonality = userProfile.travelerPersonality;
  renderTravelerAvatarGrid(profileSetupAvatarGrid);
  const existingHabit = profileSetupForm.querySelector(`input[name="planningHabit"][value="${userProfile.planningHabit}"]`);
  if (existingHabit) existingHabit.checked = true;
  userProfileError.textContent = '';
  renderProfileSetupStep();
  userProfileModal.classList.remove('hidden');
  document.body.classList.add('user-profile-pending');
  profileSetupWizard.classList.remove('is-name-input-focused');
  // Ensure account action buttons reflect current sign-in state
  try { renderAccountControls(window.itinerarySync?.getCurrentUser?.()); } catch (e) { /* ignore */ }
}

function renderProfileSetupStep() {
  const isFirstRun = userProfileModal.dataset.firstRun === 'true';
  if (!isFirstRun) return;
  const steps = [
    { title: 'First, what is your name?', description: 'Your travel companions will see this name.' },
    { title: 'Design your avatar', description: 'Choose an avatar, then tap the pencil to make it yours.' },
    { title: 'How do you plan?', description: 'Tell us how you usually keep track of things.' },
    { title: "You're all set!", description: 'Your traveler profile is ready. Let’s start planning your next trip.' },
  ];
  const step = steps[profileSetupStep - 1];
  profileSetupWizard.classList.toggle('is-name-step', profileSetupStep === 1);
  profileSetupNameStep.classList.toggle('hidden', profileSetupStep !== 1);
  profileSetupPersonalityStep.classList.toggle('hidden', profileSetupStep !== 2);
  profileSetupHabitsStep.classList.toggle('hidden', profileSetupStep !== 3);
  profileSetupCompleteStep.classList.toggle('hidden', profileSetupStep !== 4);
  profileSetupStepLabel.textContent = `STEP ${profileSetupStep} OF 4`;
  profileSetupProgressFill.style.width = `${(profileSetupStep / 4) * 100}%`;
  userProfileTitle.textContent = step.title;
  userProfileDescription.textContent = step.description;
  profileSetupBackBtn.disabled = false;
  profileSetupBackBtn.textContent = profileSetupStep === 1 ? 'Back to login' : 'Back';
  profileSetupNextBtn.textContent = profileSetupStep === 4 ? "Let's start" : 'Next';
  profileSetupNameInput.required = profileSetupStep === 1;
}

function renderAccountControls(account = window.itinerarySync?.getCurrentUser?.()) {
  const isGoogleAccount = Boolean(account && !account.anonymous);
  profileAccountStatus.textContent = isGoogleAccount ? 'Google account' : 'Guest';
  profileAccountHint.textContent = isGoogleAccount
    ? 'Your identity and shared-trip access are available across devices.'
    : 'Guest trips are available on this device only.';
  profileGoogleLoginBtn.classList.toggle('hidden', isGoogleAccount);
  profileLogoutBtn.classList.toggle('hidden', !isGoogleAccount);
  desktopAccountLabel.textContent = isGoogleAccount ? 'Log out' : 'Log in';
  desktopAccountBtn.setAttribute('aria-label', isGoogleAccount ? 'Log out' : 'Log in');
  desktopAccountBtn.dataset.accountAction = isGoogleAccount ? 'logout' : 'login';
}

function finishAccountSignIn(account) {
  if (!account) return false;
  let accountProfile = null;
  try {
    accountProfile = JSON.parse(localStorage.getItem(USER_PROFILES_KEY) || '{}')[account.uid] || null;
  } catch (error) {
    console.error('Could not load account profile', error);
  }
  if (accountProfile) {
    Object.assign(userProfile, accountProfile, { uid: account.uid });
    localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(userProfile));
  } else if (userProfile.uid === account.uid) {
    persistUserProfile();
  } else if (!userProfile.uid && userProfile.setupComplete && userProfile.name && !account.anonymous) {
    userProfile.uid = account.uid;
    persistUserProfile();
  } else {
    startCleanAccountProfile(account);
  }
  loginGate.classList.add('hidden');
  document.body.classList.remove('login-pending');
  renderAccountControls(account);
  renderUserProfile();
  if (!userProfile.setupComplete) openUserProfileModal();
  else if (!collaborationStarted) initializeCollaboration();
  return true;
}

async function initializeAccountGate() {
  loginError.textContent = '';
  try {
    // Reuse any session restored by Firebase, including a persistent guest session.
    const preCheckUser = window.itinerarySync?.getCurrentUser?.();
    if (preCheckUser) {
      window.__IS_AUTHENTICATED__ = true;
      finishAccountSignIn(preCheckUser);
      return;
    }

    // Call authenticate synchronously to let the Firebase SDK restore the state 
    // from indexDB/cookies BEFORE calling any fallback behaviors
    await window.itinerarySync.authenticate();

    const redirectAccount = await window.itinerarySync.completeGoogleRedirect();
    if (redirectAccount) {
      // Re-evaluate and restore the requested trip ID from history URL recovered from localStorage
      requestedTripId = new URLSearchParams(window.location.search).get('trip');
      if (requestedTripId && /^[a-zA-Z0-9_-]{8,80}$/.test(requestedTripId)) {
        state.activeTripId = requestedTripId;
        document.body.classList.add('trip-access-pending');
      }
      finishAccountSignIn(redirectAccount);
      return;
    }
    
    // Firebase restores guests as anonymous users; keep those sessions active too.
    const currentRestoredUser = window.itinerarySync.getCurrentUser();
    if (currentRestoredUser) {
      window.__IS_AUTHENTICATED__ = true;
      finishAccountSignIn(currentRestoredUser);
      return;
    }

    const account = window.itinerarySync.getCurrentUser();
    if (account) {
      window.__IS_AUTHENTICATED__ = true;
      finishAccountSignIn(account);
    }
  } catch (error) {
    loginError.textContent = 'Could not connect to sign in. Check your connection and try again.';
  }
}

function closeLoginLegalPanel() {
  legalPanel.classList.add('hidden');
}

document.querySelectorAll('[data-legal-panel]').forEach((button) => {
  button.addEventListener('click', () => {
    const showTerms = button.dataset.legalPanel === 'terms';
    termsContent.classList.toggle('hidden', !showTerms);
    privacyContent.classList.toggle('hidden', showTerms);
    legalPanel.setAttribute('aria-labelledby', showTerms ? 'legalTitle' : 'legalTitlePrivacy');
    legalPanel.classList.remove('hidden');
    closeLegalPanelBtn.focus();
  });
});

loginConsent.addEventListener('change', () => {
  googleSignInBtn.disabled = !loginConsent.checked;
  guestSignInBtn.disabled = !loginConsent.checked;
  loginError.textContent = '';
});

closeLegalPanelBtn.addEventListener('click', closeLoginLegalPanel);
acceptLegalPanelBtn.addEventListener('click', () => {
  loginConsent.checked = true;
  googleSignInBtn.disabled = false;
  guestSignInBtn.disabled = false;
  closeLoginLegalPanel();
  googleSignInBtn.focus();
});

legalPanel.addEventListener('click', (event) => {
  if (event.target === legalPanel) closeLoginLegalPanel();
});

googleSignInBtn.addEventListener('click', () => {
  loginError.textContent = '';
  
  // Call signInWithGoogle IMMEDIATELY in the click thread.
  // We do NOT disable the button or use "await" before calling it, to satisfy Apple's strict popup security rules.
  const loginPromise = window.itinerarySync.signInWithGoogle();
  
  googleSignInBtn.disabled = true;
  googleSignInText.textContent = 'Opening Google…';
  
  loginPromise.then((account) => {
    if (account) finishAccountSignIn(account);
  }).catch((error) => {
    const popupIssue = error?.code === 'auth/popup-blocked'
      || error?.code === 'auth/cancelled-popup-request';
    loginError.textContent = popupIssue
      ? 'Allow the Google sign-in window, then try again.'
      : error?.code === 'auth/popup-closed-by-user'
        ? 'Google sign-in was closed. Please try again.'
        : 'Could not complete Google sign-in. Please try again.';
  }).finally(() => {
    googleSignInBtn.disabled = false;
    googleSignInText.textContent = 'Continue with Google';
  });
});

guestSignInBtn.addEventListener('click', async () => {
  guestSignInBtn.disabled = true;
  loginError.textContent = '';
  try {
    requestedTripId = '';
    const guestUrl = new URL(window.location.href);
    guestUrl.searchParams.delete('trip');
    window.history.replaceState(null, '', guestUrl);
    const account = await window.itinerarySync.startFreshGuestSession();
    if (!account?.anonymous) throw new Error('Could not start a fresh guest session');
    startCleanAccountProfile(account);
    finishAccountSignIn(account);
  } catch (error) {
    console.error('Guest sign-in failed', error?.code || error);
    loginError.textContent = 'Could not start a guest session. Please try again.';
  } finally {
    guestSignInBtn.disabled = false;
  }
});

profileGoogleLoginBtn.addEventListener('click', () => {
  profileAccountError.textContent = '';
  
  // Call signInWithGoogle IMMEDIATELY in the click thread.
  // We do NOT disable the button or use "await" before calling it, to satisfy Apple's strict popup security rules.
  const loginPromise = window.itinerarySync.signInWithGoogle();
  
  profileGoogleLoginBtn.disabled = true;
  
  loginPromise.then(async (account) => {
    renderAccountControls(account);
    const switchedTrip = await reconcileTripLibraryFromCloud();
    if (switchedTrip) await connectActiveTrip();
  }).catch((error) => {
    profileAccountError.textContent = error?.code === 'auth/popup-closed-by-user'
      ? 'Google sign-in was closed.'
      : 'Could not complete Google sign-in. Please try again.';
  }).finally(() => {
    profileGoogleLoginBtn.disabled = false;
  });
});

profileLogoutBtn.addEventListener('click', async () => {
  profileLogoutBtn.disabled = true;
  profileAccountError.textContent = '';
  try {
    await window.itinerarySync.signOut();
    window.location.reload();
  } catch (error) {
    profileAccountError.textContent = 'Could not log out. Please try again.';
    profileLogoutBtn.disabled = false;
  }
});

profileSetupBackBtn.addEventListener('click', async () => {
  if (profileSetupStep === 1) {
    profileSetupBackBtn.disabled = true;
    userProfileError.textContent = '';
    try {
      await window.itinerarySync.signOut();
      userProfileModal.classList.add('hidden');
      userProfileModal.classList.remove('is-onboarding');
      document.body.classList.remove('user-profile-pending');
      document.body.classList.add('login-pending');
      window.__IS_AUTHENTICATED__ = false;
      loginGate.classList.remove('hidden');
      loginError.textContent = '';
      googleSignInBtn.focus();
    } catch (error) {
      userProfileError.textContent = 'Could not return to sign in. Please try again.';
      profileSetupBackBtn.disabled = false;
    }
    return;
  }
  profileSetupStep -= 1;
  userProfileError.textContent = '';
  renderProfileSetupStep();
  if (profileSetupStep === 1) profileSetupNameInput.focus();
  else if (profileSetupStep === 2) profileSetupAvatarGrid.querySelector('.selected')?.focus();
  else if (profileSetupStep === 3) profileSetupHabitsStep.querySelector('input:checked')?.focus();
  else profileSetupNextBtn.focus();
});

profileSetupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  userProfileError.textContent = '';
  if (profileSetupStep === 1) {
    if (!profileSetupNameInput.value.trim()) {
      userProfileError.textContent = 'Enter your name to continue.';
      profileSetupNameInput.focus();
      return;
    }
    profileSetupStep = 2;
    renderProfileSetupStep();
    profileSetupAvatarGrid.querySelector('.selected')?.focus();
    return;
  }
  if (profileSetupStep === 2) {
    profileSetupStep = 3;
    renderProfileSetupStep();
    profileSetupHabitsStep.querySelector('input:checked')?.focus();
    return;
  }
  if (profileSetupStep === 3) {
    const planningHabit = profileSetupForm.querySelector('input[name="planningHabit"]:checked')?.value;
    if (!planningHabit) {
      userProfileError.textContent = 'Choose the planning style that fits you best.';
      profileSetupHabitsStep.querySelector('input')?.focus();
      return;
    }
    profileSetupStep = 4;
    renderProfileSetupStep();
    profileSetupNextBtn.focus();
    return;
  }

  const planningHabit = profileSetupForm.querySelector('input[name="planningHabit"]:checked')?.value;
  const name = profileSetupNameInput.value.trim().slice(0, 40);
  userProfile.name = name;
  userProfile.avatarId = getTravelerAvatar(selectedProfileAvatarId, name).id;
  userProfile.travelerPersonality = selectedTravelerPersonality;
  userProfile.planningHabit = planningHabit;
  userProfile.setupComplete = true;
  userProfile.uid = window.itinerarySync?.getUid?.() || userProfile.uid;
  try {
    persistUserProfile();
  } catch (error) {
    userProfileError.textContent = 'Could not save your profile. Try again.';
    return;
  }
  if (!state.memberProfiles || typeof state.memberProfiles !== 'object') state.memberProfiles = {};
  state.memberProfiles[name] = userProfile.avatarId;
  saveState();
  renderUserProfile();
  userProfileModal.classList.add('hidden');
  document.body.classList.remove('user-profile-pending');
  if (!collaborationStarted) initializeCollaboration();
});

userProfileForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = userNameInput.value.trim().slice(0, 40);
  if (!name) {
    document.getElementById('profileEditError').textContent = 'Enter your name.';
    return;
  }
  const previousName = userProfile.name;
  userProfile.name = name;
  userProfile.avatarId = getTravelerAvatar(selectedProfileAvatarId, name).id;
  userProfile.travelerPersonality = selectedTravelerPersonality;
  userProfile.setupComplete = true;
  userProfile.uid = window.itinerarySync?.getUid?.() || userProfile.uid;
  try {
    persistUserProfile();
  } catch (error) {
    document.getElementById('profileEditError').textContent = 'Could not save your profile. Try again.';
    return;
  }
  if (!state.memberProfiles || typeof state.memberProfiles !== 'object') state.memberProfiles = {};
  if (previousName && previousName !== name) delete state.memberProfiles[previousName];
  state.memberProfiles[name] = userProfile.avatarId;
  saveState();
  renderUserProfile();
  document.getElementById('profileEditError').textContent = '';
  const customizationToggle = userProfileForm.querySelector('.avatar-preview-edit');
  const customizationPanel = userProfileForm.querySelector('.avatar-customization-panel');
  const profileDetails = userProfileForm.querySelector('.traveler-profile-edit-fields');
  if (customizationToggle) {
    customizationToggle.setAttribute('aria-expanded', 'false');
    customizationToggle.setAttribute('aria-label', 'Customize avatar');
  }
  if (customizationPanel) customizationPanel.hidden = true;
  if (profileDetails) profileDetails.hidden = true;
  if (!collaborationStarted) initializeCollaboration();
});

itineraryProfileBtn.addEventListener('click', () => {
  userNameInput.value = userProfile.name;
  selectedProfileAvatarId = userProfile.avatarId;
  selectedTravelerPersonality = userProfile.travelerPersonality;
  renderTravelerAvatarGrid();
  document.getElementById('profileEditError').textContent = '';
  setActiveAppView('profile');
});

conflictResolutionToggle.checked = state.conflictResolutionAssistance !== false;
conflictResolutionToggle.addEventListener('change', () => {
  state.conflictResolutionAssistance = conflictResolutionToggle.checked;
  saveState();
  render();
});

// Initialize font controls and apply saved preferences
function applyFontSettings() {
  const family = state.fontFamily || getComputedStyle(document.documentElement).getPropertyValue('--app-font-family').trim() || '';
  const size = (state.fontSize || state.fontSize === 0) ? state.fontSize : (state.fontSize = 15);
  if (family) document.documentElement.style.setProperty('--app-font-family', family);
  document.documentElement.style.setProperty('--app-font-size', `${size}px`);
}

// Apply the unified title class to headings and kicker elements so they match Traveler profile
function applyTitleStyling() {
  const selectors = 'h1,h2,h3,.trip-access-kicker';
  document.querySelectorAll(selectors).forEach((el) => {
    if (!el.classList.contains('app-title')) el.classList.add('app-title');
  });
}

if (profileFontOptions) {
  profileFontOptions.querySelectorAll('.font-option').forEach((btn) => {
    const font = btn.dataset.font;
    // set sample display
    const sample = btn.querySelector('.font-sample');
    if (sample) sample.style.fontFamily = font;
    btn.addEventListener('click', () => {
      profileFontOptions.querySelectorAll('.font-option').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.fontFamily = font;
      saveState();
      // apply immediately to the CSS variable so fallbacks update; then try to load font face
      document.documentElement.style.setProperty('--app-font-family', font);
        // re-apply title styling so any dynamic elements pick up the new font variables
        applyTitleStyling();
      // attempt to load primary font name via Font Loading API for a smoother switch
      try {
        const primary = (font.split(',')[0] || '').replace(/^["']|["']$/g, '').trim();
        if (primary && document.fonts && document.fonts.load) {
          document.fonts.load(`16px "${primary}"`).then(() => applyFontSettings()).catch(() => applyFontSettings());
        } else {
          applyFontSettings();
        }
      } catch (e) {
        applyFontSettings();
      }
    });
  });
  // initial selection
  (function initFontSelection() {
    const current = state.fontFamily || '';
    let matched = false;
    profileFontOptions.querySelectorAll('.font-option').forEach((b, i) => {
      const f = b.dataset.font || '';
      if (!matched && current && f.indexOf(current) !== -1) {
        b.classList.add('selected'); matched = true;
      }
    });
    if (!matched) {
      const first = profileFontOptions.querySelector('.font-option');
      if (first) first.classList.add('selected');
    }
  })();
}

// apply on load
applyFontSettings();
applyTitleStyling();

// Day-pill visibility control
(function initDayPillToggle() {
  const toggle = document.getElementById('dayPillToggle');
  const legend = document.getElementById('mapLegend');
  if (!toggle || !legend) return;

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    legend.hidden = isExpanded;
    toggle.setAttribute('aria-expanded', String(!isExpanded));
    const label = isExpanded ? 'Expand day pills' : 'Collapse day pills';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  });
})();

// Map compass reset control
(function initMapCompassReset() {
  const mapStage = document.querySelector('.map-stage');
  const toggleLegendBtn = document.getElementById('mapToggleLegendBtn');
  const mapLegend = document.getElementById('mapLegend');
  if (!mapStage) return;

  if (toggleLegendBtn && mapLegend) {
    toggleLegendBtn.title = t('resetMapNorth');
    toggleLegendBtn.setAttribute('aria-label', t('resetMapNorth'));
    toggleLegendBtn.removeAttribute('aria-pressed');
    toggleLegendBtn.addEventListener('click', () => {
      resetMapNorth();
      if (mapStage) {
        mapStage.classList.remove('map-compass-reset');
        void mapStage.offsetWidth;
        mapStage.classList.add('map-compass-reset');
        setTimeout(() => mapStage.classList.remove('map-compass-reset'), 420);
      }
    });
  }
})();

function saveState() {
  if (creatingTripDraft) return;
  syncCurrentTripToLibrary();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (!collaborationStarted || applyingRemoteState || !window.itinerarySync?.isConfigured()) return;
  clearTimeout(cloudSaveTimer);
  const tripId = state.activeTripId;
  if (saveRevisionTripId !== tripId) {
    saveRevisionTripId = tripId;
    localSaveRevision = 0;
    syncedSaveRevision = 0;
  }
  const saveRevision = ++localSaveRevision;
  const snapshot = createTripSnapshot();
  cloudSaveTimer = setTimeout(async () => {
    if (state.activeTripId !== tripId) return;
    const saved = await window.itinerarySync.save(tripId, snapshot);
    if (saved) syncedSaveRevision = Math.max(syncedSaveRevision, saveRevision);
  }, 350);
}

function createTripId() {
  return `trip-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

function createTripSnapshot() {
  const snapshot = { ...state };
  delete snapshot.tripLibrary;
  delete snapshot.activeTripId;
  return snapshot;
}

function syncCurrentTripToLibrary() {
  if (!Array.isArray(state.tripLibrary)) state.tripLibrary = [];
  if (!state.activeTripId) state.activeTripId = createTripId();
  const snapshot = { id: state.activeTripId, savedAt: new Date().toISOString(), data: createTripSnapshot() };
  const index = state.tripLibrary.findIndex((trip) => trip.id === state.activeTripId);
  if (index >= 0) state.tripLibrary[index] = snapshot;
  else state.tripLibrary.unshift(snapshot);
}

function updateCollaborationStatus(status) {
  if (!collaborationStatus || !collaborationStatusText) return;
  const labels = state.language === 'zh'
    ? { 'not-configured': '需要設定 Firebase', connecting: '連線中…', saving: '儲存中…', online: '已連線', locked: '需要密碼', error: '同步無法使用', update: '有更新版本可供檢視 (請重新整理頁面)' }
    : { 'not-configured': 'Firebase setup required', connecting: 'Connecting…', saving: 'Saving…', online: 'Connected', locked: 'PIN required', error: 'Sync unavailable', update: 'Updates available (Refresh to view)' };
  collaborationStatus.dataset.status = status;
  collaborationStatusText.textContent = labels[status] || labels.error;
  if (shareTripBtn) {
    shareTripBtn.disabled = !ownedTripIds.has(state.activeTripId)
      || status === 'not-configured' || status === 'locked' || status === 'error';
  }
}

function applyRemoteTrip(remoteState) {
  if (!remoteState || typeof remoteState !== 'object') return;
  if (saveRevisionTripId === state.activeTripId && localSaveRevision > syncedSaveRevision) return;
  
  // To avoid interrupting the current user's active session, disrupting inputs or jumping pages,
  // we do not force-merge the remote state automatically if other members are online/modifying.
  // Instead, block immediate sync override and notify the user with a non-intrusive indicator/status update.
  const activeOnlineUids = Object.keys(activeOnlineMembers || {});
  const currentUid = window.itinerarySync?.getUid?.() || '';
  const otherMembersActive = activeOnlineUids.filter(uid => uid !== currentUid).length > 0;
  
  if (otherMembersActive) {
    updateCollaborationStatus('update');
    return;
  }

  applyingRemoteState = true;
  const tripLibrary = state.tripLibrary || [];
  const activeTripId = state.activeTripId;
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, remoteState, { tripLibrary, activeTripId });
  if (!creatingTripDraft) syncCurrentTripToLibrary();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  init();
  applyingRemoteState = false;
}

async function connectActiveTrip() {
  if (!collaborationStarted || !window.itinerarySync) return false;
  const shareUrl = new URL(window.location.href);
  shareUrl.searchParams.set('trip', state.activeTripId);
  window.history.replaceState(null, '', shareUrl);
  const connected = await window.itinerarySync.connect({
    tripId: state.activeTripId,
    initialState: createTripSnapshot(),
    memberName: userProfile.name,
    onRemoteState: applyRemoteTrip,
    onStatus: updateCollaborationStatus,
    onPresence: (presenceUsers) => {
      activeOnlineMembers = presenceUsers || {};
      renderTripMemberAvatars();
      // Ensure the online indicator on the user profiles (or top bar) also displays as online/green.
      const existingIndicator = itineraryProfileBtn.querySelector('.online-indicator-large');
      if (!existingIndicator) {
        const dot = document.createElement('span');
        dot.className = 'online-indicator-large';
        itineraryProfileBtn.appendChild(dot);
      }
    },
    onAccessRequired: (access) => {
      activeTripPinEnabled = access.pinEnabled === true;
      openTripAccessModal('join');
    },
    onAccessResolved: (access) => {
      setTripOwnership(state.activeTripId, access.owner === true, access.uid);
      activeTripPinEnabled = access.pinEnabled === true;
      tripPinEnabledInput.checked = activeTripPinEnabled;
      tripOwnerPinInput.value = '';
      tripOwnerPinField.classList.toggle('hidden', !activeTripPinEnabled);
      tripPrivacySettings.classList.toggle('hidden', access.owner !== true);
      activeAccessMembers = access.owner && access.accessMembers ? access.accessMembers : {};
      renderMembers();
    },
    onAccessRevoked: () => {
      setTripOwnership(state.activeTripId, false, window.itinerarySync.getUid());
      openTripAccessModal('join');
    },
    onConnectionError: (error) => {
      if (String(error?.code || '').includes('not-found')) {
        tripAccessError.textContent = getTripAccessError(error);
      }
    },
  });
  if (connected) {
    document.body.classList.remove('trip-access-pending');
    tripAccessModal.classList.add('hidden');
  }
  return connected;
}

function getActiveTripShareUrl() {
  const shareUrl = new URL(`/share/${encodeURIComponent(state.activeTripId)}`, window.location.origin);
  const flight = [...(state.activities || [])]
    .filter((activity) => activity.category === 'flight' && activity.flightDeparture?.trim() && activity.flightArrival?.trim())
    .sort((left, right) => `${left.date || ''}T${left.time || ''}`.localeCompare(`${right.date || ''}T${right.time || ''}`))[0];
  const days = getTripDays();
  const originCode = flight ? getExplicitAirportCode(flight.flightDeparture) : '';
  const destinationCode = flight ? getExplicitAirportCode(flight.flightArrival) : '';
  const variant = [...String(state.activeTripId || state.tripName || 'trip')]
    .reduce((total, character) => total + character.charCodeAt(0), 0) % 5;
  if (originCode && destinationCode) {
    shareUrl.searchParams.set('o', originCode);
    shareUrl.searchParams.set('d', destinationCode);
  }
  if (days[0]) shareUrl.searchParams.set('s', days[0]);
  if (days.at(-1)) shareUrl.searchParams.set('e', days.at(-1));
  shareUrl.searchParams.set('f', String(variant));
  shareUrl.searchParams.set('n', state.tripName || state.tripDestination || 'Shared trip');
  shareUrl.searchParams.set('v', String(Date.now()));
  return shareUrl;
}

async function copyActiveTripLink() {
  const shareUrl = getActiveTripShareUrl();
  try {
    await navigator.clipboard.writeText(shareUrl.toString());
    if (shareTripBtnText) {
      shareTripBtnText.textContent = state.language === 'zh' ? '已複製連結' : 'Link copied';
      setTimeout(() => { shareTripBtnText.textContent = 'PIN'; }, 1800);
    }
  } catch (error) {
    window.prompt(state.language === 'zh' ? '複製此行程連結' : 'Copy this trip link', shareUrl.toString());
  }
}

async function shareActiveTripLink() {
  const shareUrl = getActiveTripShareUrl();
  const shareData = {
    title: state.tripName || 'Mytinerary',
    text: state.language === 'zh' ? '加入我的共享行程' : 'Join my shared trip',
    url: shareUrl.toString(),
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }
    await navigator.clipboard.writeText(shareData.url);
    const originalTitle = itineraryShareTripBtn.title;
    itineraryShareTripBtn.title = state.language === 'zh' ? '連結已複製' : 'Link copied';
    setTimeout(() => { itineraryShareTripBtn.title = originalTitle; }, 1800);
  } catch (error) {
    if (error?.name !== 'AbortError') {
      window.prompt(state.language === 'zh' ? '複製此行程連結' : 'Copy this trip link', shareData.url);
    }
  }
}

function updateTripPinDigits() {
  const pinLength = tripPinInput.value.length;
  tripPinDigits.forEach((digit, index) => {
    digit.textContent = index < pinLength ? '•' : '';
    digit.classList.toggle('is-filled', index < pinLength);
    digit.classList.toggle('is-active', index === Math.min(pinLength, 3));
  });
}

tripPinInput.addEventListener('input', () => {
  tripPinInput.value = tripPinInput.value.replace(/\D/g, '').slice(0, 4);
  updateTripPinDigits();
});

function openTripAccessModal(mode, targetTripId = state.activeTripId) {
  const joining = mode === 'join';
  const creating = mode === 'create';
  const editing = mode === 'edit';
  tripPinTargetId = targetTripId;
  tripAccessModal.dataset.mode = mode;
  tripAccessKicker.textContent = state.language === 'zh' ? '私人共享' : 'Private sharing';
  tripAccessTitle.textContent = joining
    ? (state.language === 'zh' ? '加入共享行程' : 'Join shared trip')
    : creating
      ? (state.language === 'zh' ? '設定新行程密碼' : 'Secure your new trip')
      : editing
        ? (state.language === 'zh' ? '變更行程密碼' : 'Change trip PIN')
      : (state.language === 'zh' ? '分享此行程' : 'Share this trip');
  tripAccessDescription.textContent = joining
    ? activeTripPinEnabled
      ? (state.language === 'zh' ? '首次加入請輸入擁有者提供的目前 4 位數密碼。曾加入的成員請使用相同的 Google 帳戶登入，無需再次輸入密碼。' : 'First time here? Enter the current 4-digit PIN from the owner. Returning members should sign in with the same Google account and will not need the PIN again.')
      : (state.language === 'zh' ? '此行程未啟用密碼保護。確認你的旅人名稱即可加入。' : 'This trip does not require a PIN. Confirm your traveler name to join.')
    : creating
      ? (state.language === 'zh' ? '為新行程設定 4 位數密碼。設定後即可將連結和密碼分享給朋友。' : 'Set a 4-digit PIN for this new trip. Then share the link and PIN with your friends.')
      : editing
        ? (state.language === 'zh' ? '輸入新的 4 位數密碼。現有成員仍可存取行程。' : 'Enter a new 4-digit PIN. Existing members will keep access.')
      : (state.language === 'zh' ? '設定 4 位數密碼。朋友需要連結和密碼才能加入。' : 'Set a 4-digit PIN. Your friend will need the link and PIN to join.');
  tripMemberNameLabel.textContent = state.language === 'zh' ? '你的名字' : 'Your name';
  tripPinLabel.textContent = state.language === 'zh' ? '4 位數密碼' : '4-digit PIN';
  tripAccessSubmitBtn.textContent = joining
    ? (state.language === 'zh' ? '加入行程' : 'Join trip')
    : creating
      ? (state.language === 'zh' ? '建立密碼並複製連結' : 'Create PIN & copy link')
      : editing
        ? (state.language === 'zh' ? '更新密碼' : 'Update PIN')
      : (state.language === 'zh' ? '設定密碼並複製連結' : 'Set PIN & copy link');
  tripMemberNameField.classList.toggle('hidden', !joining);
  const pinRequired = !joining || activeTripPinEnabled;
  tripJoinPinField.classList.toggle('hidden', joining && !pinRequired);
  exitSharedTripBtn.classList.toggle('hidden', !joining);
  tripMemberNameInput.required = joining;
  tripPinInput.required = pinRequired;
  if (joining && userProfile.name && !tripMemberNameInput.value.trim()) tripMemberNameInput.value = userProfile.name;
  closeTripAccessBtn.classList.toggle('hidden', creating || joining);
  tripPinInput.value = '';
  updateTripPinDigits();
  tripAccessError.classList.remove('is-success');
  tripAccessError.textContent = '';
  tripAccessModal.classList.remove('hidden');
  if (joining) document.body.classList.add('trip-access-pending');
  setTimeout(() => (joining ? tripMemberNameInput : tripPinInput).focus(), 0);
}

function getTripAccessError(error) {
  const code = String(error?.code || '');
  if (code.includes('resource-exhausted')) return state.language === 'zh' ? '嘗試次數過多，請在 15 分鐘後再試。' : 'Too many attempts. Try again in 15 minutes.';
  if (code.includes('already-exists')) return state.language === 'zh' ? '此名稱已被使用，請選擇其他名稱。' : 'That traveler name is already in use. Choose another.';
  if (code.includes('permission-denied')) {
    if (tripAccessModal.dataset.mode === 'edit') return state.language === 'zh' ? '只有行程擁有者可以變更密碼。' : 'Only the trip owner can change this PIN.';
    return state.language === 'zh' ? '密碼不正確。請向行程擁有者索取目前的密碼。' : 'That PIN does not match. Ask the trip owner for the current PIN.';
  }
  if (code.includes('not-found')) return state.language === 'zh' ? '此行程不存在或已被擁有者刪除。' : 'This trip no longer exists or was deleted by its owner.';
  return state.language === 'zh' ? '目前無法加入行程，請再試一次。' : 'Could not open this trip. Please try again.';
}

tripAccessForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const pin = tripPinInput.value.trim();
  const joining = tripAccessModal.dataset.mode === 'join';
  if ((!joining || activeTripPinEnabled) && !/^\d{4}$/.test(pin)) {
    tripAccessError.textContent = state.language === 'zh' ? '請輸入 4 位數密碼。' : 'Enter a 4-digit PIN.';
    return;
  }
  const editing = tripAccessModal.dataset.mode === 'edit';
  const memberName = tripMemberNameInput.value.trim().slice(0, 40);
  if (joining && !memberName) {
    tripAccessError.textContent = state.language === 'zh' ? '請輸入你的名字。' : 'Enter your name.';
    return;
  }
  tripAccessSubmitBtn.disabled = true;
  tripAccessError.textContent = '';
  try {
    if (joining) {
      await window.itinerarySync.joinTrip(state.activeTripId, pin, memberName, userProfile.avatarId);
      await connectActiveTrip();
    } else {
      await window.itinerarySync.setTripPin(tripPinTargetId || state.activeTripId, pin);
      tripAccessError.classList.add('is-success');
      if (editing) {
        tripAccessError.textContent = state.language === 'zh' ? '密碼已更新。' : 'PIN updated.';
        setTimeout(() => tripAccessModal.classList.add('hidden'), 700);
      } else {
        await copyActiveTripLink();
        tripAccessError.textContent = state.language === 'zh' ? `連結已複製。請將密碼 ${pin} 另外傳給朋友。` : `Link copied. Send PIN ${pin} to your friend separately.`;
      }
      if (tripAccessModal.dataset.mode === 'create') closeTripAccessBtn.classList.remove('hidden');
    }
  } catch (error) {
    tripAccessError.classList.remove('is-success');
    tripAccessError.textContent = getTripAccessError(error);
  } finally {
    tripAccessSubmitBtn.disabled = false;
  }
});

closeTripAccessBtn.addEventListener('click', () => {
  if (tripAccessModal.dataset.mode === 'create' && !tripAccessError.classList.contains('is-success')) return;
  tripAccessModal.classList.add('hidden');
  document.body.classList.remove('trip-access-pending');
});

exitSharedTripBtn.addEventListener('click', () => {
  const exitedTripId = state.activeTripId;
  window.itinerarySync?.disconnect?.();
  ownedTripIds.delete(exitedTripId);
  saveTripOwnership();
  const remainingTrips = (state.tripLibrary || []).filter((trip) => trip.id !== exitedTripId);
  const fallbackTrip = remainingTrips[0];
  const language = state.language || 'en';
  const theme = state.theme || 'cobalt';
  Object.keys(state).forEach((key) => delete state[key]);
  if (fallbackTrip?.data) {
    Object.assign(state, fallbackTrip.data, { tripLibrary: remainingTrips, activeTripId: fallbackTrip.id });
  } else {
    Object.assign(state, {
      tripName: '', tripDestination: '', tripStartDate: '', tripEndDate: '', multipleCities: false,
      cities: [], members: [], memberProfiles: {}, language, departureFlight: '', returnFlight: '', geocodeCache: {},
      activities: [], bills: [], routeFees: {}, walletBudget: 0, theme, savedRoutes: [], aiSearchHistory: [],
      tripLibrary: [], activeTripId: createTripId(),
    });
  }
  activeAccessMembers = {};
  tripAccessModal.classList.add('hidden');
  document.body.classList.remove('trip-access-pending');
  const cleanUrl = new URL(window.location.href);
  cleanUrl.searchParams.delete('trip');
  window.history.replaceState(null, '', cleanUrl);
  saveState();
  init(true);
  setActiveAppView('itinerary');
});

function initializeCollaboration() {
  collaborationStarted = true;
  if (requestedTripId) document.body.classList.add('trip-access-pending');
  (async () => {
    if (!requestedTripId) await reconcileTripLibraryFromCloud();
    await connectActiveTrip();
    await reconcileTripLibraryFromCloud();
    await refreshTripLibraryOwnership();
  })();
}

function init(skipCollaboration = false) {
  if (!TRANSLATIONS[state.language]) state.language = 'en';
  tripNameInput.value = state.tripName || '';
  tripDestinationInput.value = state.tripDestination || '';
  tripStartDateInput.value = state.tripStartDate || '';
  tripEndDateInput.value = state.tripEndDate || '';
  state.theme = 'cobalt';
  applyTheme();
  setAitineraryLauncherHidden(localStorage.getItem(AITINERARY_LAUNCHER_HIDDEN_KEY) === 'true', false);
  if (!state.geocodeCache) state.geocodeCache = {};
  if (!state.bills) state.bills = [];
  if (!state.routeFees) state.routeFees = {};
  if (!Array.isArray(state.settlementLogs)) state.settlementLogs = [];
  if (!isFinite(Number(state.walletBudget))) state.walletBudget = 0;
  if (!Array.isArray(state.savedRoutes)) state.savedRoutes = [];
  if (!Array.isArray(state.aiSearchHistory)) state.aiSearchHistory = [];
  if (!state.walletTargetCurrency) state.walletTargetCurrency = 'HKD';
  if (typeof state.conflictResolutionAssistance !== 'boolean') state.conflictResolutionAssistance = true;
  if (!Array.isArray(state.cities)) state.cities = [];
  if (!Array.isArray(state.members)) state.members = [];
  if (!state.memberProfiles || typeof state.memberProfiles !== 'object') state.memberProfiles = {};
  if (!Array.isArray(state.activities)) state.activities = [];
  if (!Array.isArray(state.tripLibrary)) state.tripLibrary = [];
  if (!state.activeTripId) state.activeTripId = createTripId();
  if (!state.cities.length && (state.tripDestination || state.tripStartDate || state.tripEndDate)) {
    state.cities = [{ destination: state.tripDestination, startDate: state.tripStartDate, endDate: state.tripEndDate }];
  }
  if (state.multipleCities && state.cities[0]) {
    state.tripDestination = state.cities[0].destination || '';
    state.tripStartDate = state.cities[0].startDate || '';
    state.tripEndDate = state.cities[0].endDate || '';
  }
  state.multipleCities = state.cities.length > 1;
  if (!creatingTripDraft) syncCurrentTripToLibrary();
  renderCityPeriods();
  renderMembers();
  selectedDayIndex = closestDayIndexToToday();
  render();
  loadTripMapProvider();
  if (collaborationStarted && !creatingTripDraft && !skipCollaboration) connectActiveTrip();
}

languageSelect.addEventListener('change', () => {
  state.language = languageSelect.value === 'zh' ? 'zh' : 'en';
  const refreshTransitRoute = mapViewMode === 'route' && routeModeSelect.value === 'TRANSIT';
  saveState();
  render();
  if (refreshTransitRoute && mapsApiLoaded) requestSuggestedRoute();
});

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    state.theme = button.dataset.themeOption;
    applyTheme();
    saveState();
  });
});

function applyTheme() {
  document.documentElement.dataset.theme = state.theme || 'joy';
  themeButtons.forEach((button) => {
    const isSelected = button.dataset.themeOption === state.theme;
    button.classList.toggle('is-selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });
  if (map && activeMapProvider === 'google') map.setOptions({ styles: getTravelMapStyles(state.theme) });
}

function cancelNewTripDraft() {
  creatingTripDraft = false;
  newTripDraft = null;
  tripSettings.classList.add('hidden');
  settingsBtn.setAttribute('aria-expanded', 'false');
  tripNameInput.value = state.tripName || '';
  tripDestinationInput.value = state.tripDestination || '';
  tripStartDateInput.value = state.tripStartDate || '';
  tripEndDateInput.value = state.tripEndDate || '';
  memberNameInput.value = '';
  renderMembers();
  renderCityPeriods();
}

settingsBtn.addEventListener('click', () => {
  if (document.body.dataset.activeView === 'profile') {
    if (creatingTripDraft && !tripSettings.classList.contains('hidden')) {
      cancelNewTripDraft();
      return;
    }
    newTripBtn.click();
    return;
  }
  tripSettings.classList.toggle('hidden');
  settingsBtn.setAttribute('aria-expanded', String(!tripSettings.classList.contains('hidden')));
});

closeSettingsBtn.addEventListener('click', async () => {
  if (!tripPrivacySettings.classList.contains('hidden')) {
    const enabled = tripPinEnabledInput.checked;
    const pin = tripOwnerPinInput.value.trim();
    if (enabled && !activeTripPinEnabled && !/^\d{4}$/.test(pin)) {
      tripPrivacyStatus.textContent = 'Enter a 4-digit PIN before enabling protection.';
      tripOwnerPinInput.focus();
      return;
    }
    if (enabled !== activeTripPinEnabled || (enabled && pin)) {
      if (enabled && !/^\d{4}$/.test(pin)) {
        tripPrivacyStatus.textContent = 'Enter exactly 4 digits, or leave it blank to keep the current PIN.';
        tripOwnerPinInput.focus();
        return;
      }
      closeSettingsBtn.disabled = true;
      tripPrivacyStatus.textContent = 'Saving privacy settings…';
      try {
        await window.itinerarySync.setTripPin(state.activeTripId, pin, enabled);
        activeTripPinEnabled = enabled;
        tripOwnerPinInput.value = '';
        tripPrivacyStatus.textContent = enabled ? 'PIN protection enabled.' : 'PIN protection disabled.';
      } catch (error) {
        tripPrivacyStatus.textContent = getTripAccessError(error);
        closeSettingsBtn.disabled = false;
        return;
      }
      closeSettingsBtn.disabled = false;
    }
  }
  tripSettings.classList.add('hidden');
  settingsBtn.setAttribute('aria-expanded', 'false');
  if (!creatingTripDraft || !newTripDraft) return;
  const tripLibrary = state.tripLibrary || [];
  const committedTrip = newTripDraft;
  creatingTripDraft = false;
  newTripDraft = null;
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, committedTrip, { tripLibrary });
  saveState();
  selectedDayIndex = 0;
  const scrollPosition = window.scrollY;
  init(true);
  setActiveAppView('profile');
  requestAnimationFrame(() => window.scrollTo(0, scrollPosition));
  await connectActiveTrip();
});

tripPinEnabledInput.addEventListener('change', () => {
  tripOwnerPinField.classList.toggle('hidden', !tripPinEnabledInput.checked);
  tripPrivacyStatus.textContent = tripPinEnabledInput.checked
    ? (activeTripPinEnabled ? 'Leave blank to keep the current PIN, or enter 4 digits to change it.' : 'Enter a 4-digit PIN, then save the trip.')
    : 'New members will be able to join without a PIN after you save.';
  if (tripPinEnabledInput.checked) tripOwnerPinInput.focus();
});

tripOwnerPinInput.addEventListener('input', () => {
  tripOwnerPinInput.value = tripOwnerPinInput.value.replace(/\D/g, '').slice(0, 4);
});

appTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    if (tab.dataset.appTab === 'aitinerary') openAIPlanner();
    else {
      if (tab.dataset.appTab === 'profile') prepareTravelerProfileEditor();
      setActiveAppView(tab.dataset.appTab);
    }
  });
});

const searchableTabAliases = {
  itinerary: ['plan', 'schedule', 'trip'],
  map: ['maps', 'places', 'route'],
  wallet: ['bills', 'budget', 'expenses', 'money', 'trip analysis'],
  shopping: ['cart', 'shopping list', 'buy'],
  aitinerary: ['ai', 'ai chat', 'assistant', 'planner'],
  profile: ['account', 'settings', 'traveler']
};

function prepareTravelerProfileEditor() {
  userNameInput.value = userProfile.name;
  selectedProfileAvatarId = userProfile.avatarId;
  selectedTravelerPersonality = userProfile.travelerPersonality;
  renderTravelerAvatarGrid();
  document.getElementById('profileEditError').textContent = '';
}

function getTabSearchMatches(query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return [];
  return [...appTabs].filter((tab) => {
    if (getComputedStyle(tab).display === 'none') return false;
    const label = tab.textContent.trim().toLocaleLowerCase();
    const aliases = searchableTabAliases[tab.dataset.appTab] || [];
    return label.includes(normalizedQuery) || aliases.some((alias) => alias.includes(normalizedQuery));
  });
}

function closeTabSearchResults() {
  desktopTabSearchResults.classList.add('hidden');
  desktopTabSearchResults.replaceChildren();
  desktopTabSearchInput.setAttribute('aria-expanded', 'false');
  desktopTabSearchInput.removeAttribute('aria-activedescendant');
}

function renderTabSearchResults() {
  const matches = getTabSearchMatches(desktopTabSearchInput.value);
  desktopTabSearchResults.replaceChildren();
  if (!matches.length) {
    if (desktopTabSearchInput.value.trim()) {
      const emptyState = document.createElement('p');
      emptyState.className = 'desktop-tab-search-empty';
      emptyState.textContent = 'No matching tabs';
      desktopTabSearchResults.append(emptyState);
      desktopTabSearchResults.classList.remove('hidden');
      desktopTabSearchInput.setAttribute('aria-expanded', 'true');
    } else {
      closeTabSearchResults();
    }
    return matches;
  }

  matches.forEach((tab, index) => {
    const result = document.createElement('button');
    result.type = 'button';
    result.id = `desktopTabSearchResult-${index}`;
    result.className = 'desktop-tab-search-result';
    result.setAttribute('role', 'option');
    result.setAttribute('aria-selected', 'false');
    const icon = tab.querySelector('svg')?.cloneNode(true);
    const label = document.createElement('span');
    label.textContent = tab.textContent.trim();
    if (icon) result.append(icon);
    result.append(label);
    result.addEventListener('click', () => {
      tab.click();
      desktopTabSearchInput.value = '';
      closeTabSearchResults();
      desktopTabSearchInput.blur();
    });
    desktopTabSearchResults.append(result);
  });
  desktopTabSearchResults.classList.remove('hidden');
  desktopTabSearchInput.setAttribute('aria-expanded', 'true');
  return matches;
}

desktopTabSearchInput.addEventListener('input', renderTabSearchResults);
desktopTabSearchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeTabSearchResults();
    desktopTabSearchInput.blur();
    return;
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    const firstResult = desktopTabSearchResults.querySelector('.desktop-tab-search-result');
    firstResult?.click();
  }
});
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLocaleLowerCase() === 'k' && window.matchMedia('(min-width: 960px)').matches) {
    event.preventDefault();
    desktopTabSearchInput.focus();
    desktopTabSearchInput.select();
  }
});
document.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.desktop-tab-search')) closeTabSearchResults();
});

desktopSettingsBtn.addEventListener('click', () => {
  setActiveAppView('profile');
  requestAnimationFrame(() => {
    document.getElementById('profileSettingsTitle')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
desktopAccountBtn.addEventListener('click', () => {
  const isGoogleAccount = desktopAccountBtn.dataset.accountAction === 'logout';
  if (isGoogleAccount) profileLogoutBtn.click();
  else {
    setActiveAppView('profile');
    requestAnimationFrame(() => profileGoogleLoginBtn.click());
  }
});
desktopUpgradeBtn.addEventListener('click', () => {
  desktopUpgradeStatus.textContent = 'Mytinerary Pro is coming soon.';
});
desktopUpgradeLearnMoreBtn.addEventListener('click', () => {
  const isExpanded = desktopUpgradeLearnMoreBtn.getAttribute('aria-expanded') === 'true';
  desktopUpgradeLearnMoreBtn.setAttribute('aria-expanded', String(!isExpanded));
  desktopUpgradeDetails.hidden = isExpanded;
});
desktopHelpBtn.addEventListener('click', () => {
  desktopHelpModal.classList.remove('hidden');
  closeDesktopHelpBtn.focus();
});
closeDesktopHelpBtn.addEventListener('click', () => desktopHelpModal.classList.add('hidden'));
desktopHelpModal.addEventListener('click', (event) => {
  if (event.target === desktopHelpModal) desktopHelpModal.classList.add('hidden');
});
desktopHelpModal.querySelectorAll('[data-help-view]').forEach((button) => {
  button.addEventListener('click', () => {
    setActiveAppView(button.dataset.helpView);
    desktopHelpModal.classList.add('hidden');
  });
});
desktopHelpAI.addEventListener('click', () => {
  desktopHelpModal.classList.add('hidden');
  openAIPlanner();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !desktopHelpModal.classList.contains('hidden')) {
    desktopHelpModal.classList.add('hidden');
    desktopHelpBtn.focus();
  }
});

profileTripName.addEventListener('click', () => {
  setActiveAppView('itinerary');
  tripSettings.classList.remove('hidden');
});

function closeProfileQr() {
  profileQrModal.classList.add('hidden');
  openProfileQrBtn.focus();
}

openProfileQrBtn.addEventListener('click', () => {
  renderProfileTripQr();
  profileQrModal.classList.remove('hidden');
  closeProfileQrBtn.focus();
});

closeProfileQrBtn.addEventListener('click', closeProfileQr);
profileQrModal.addEventListener('click', (event) => {
  if (event.target === profileQrModal) closeProfileQr();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !profileQrModal.classList.contains('hidden')) closeProfileQr();
});

function setActiveAppView(viewName) {
  if (viewName === 'aitinerary'
    && aiPlannerPanel.parentElement !== aiPlannerWorkspace) {
    openAIPlanner();
    return;
  }
  document.body.dataset.activeView = viewName;
  const isProfileView = viewName === 'profile';
  settingsBtn.setAttribute('aria-label', isProfileView
    ? (state.language === 'zh' ? '新增行程' : 'Add trip')
    : (state.language === 'zh' ? '編輯行程' : 'Edit trip'));
  const settingsLabel = settingsBtn.querySelector('.new-trip-label');
  if (settingsLabel) settingsLabel.textContent = isProfileView ? 'New' : 'Edit';
  appViews.forEach((view) => {
    view.classList.toggle('app-view-hidden', view.dataset.appView !== viewName);
  });
  appTabs.forEach((tab) => {
    const isActive = tab.dataset.appTab === viewName;
    tab.classList.toggle('is-active', isActive);
    tab.toggleAttribute('aria-current', isActive);
  });
  updateAppTabIndicator();
  // Show Aitinerary only on the itinerary view
  try {
    const shouldShowAitinerary = viewName === 'itinerary';
    if (aitineraryAssistantDock) {
      aitineraryAssistantDock.classList.toggle('hidden', !shouldShowAitinerary);
      // Ensure the restore button (small version) is also fully hidden when not on itinerary
      if (!shouldShowAitinerary && showAitineraryBtn) {
        showAitineraryBtn.style.display = 'none';
      } else if (showAitineraryBtn) {
        showAitineraryBtn.style.display = '';
      }
    }
  } catch (e) { /* ignore when elements not present */ }
  if (viewName === 'map' && mapsApiLoaded) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (isLeafletMapProvider()) map.invalidateSize({ animate: false });
        else google.maps.event.trigger(map, 'resize');
        updateMapMarkers();
      });
    });
  }
}

function updateAppTabIndicator() {
  const activeTab = document.querySelector('.app-tab.is-active');
  if (!activeTab) return;
  const barBounds = appTabBar.getBoundingClientRect();
  const tabBounds = activeTab.getBoundingClientRect();
  appTabBar.style.setProperty('--active-tab-x', `${tabBounds.left - barBounds.left + tabBounds.width / 2}px`);
  appTabIndicator.innerHTML = activeTab.querySelector('svg').outerHTML;
}

window.addEventListener('resize', updateAppTabIndicator);

let nameInputViewportBaseline = window.visualViewport?.height || window.innerHeight;

function updateKeyboardViewportHeight() {
  const visualViewport = window.visualViewport;
  const viewportHeight = visualViewport?.height || window.innerHeight;
  const nameFieldFocused = document.activeElement?.id === 'profileSetupNameInput';

  if (nameFieldFocused) {
    profileSetupWizard.classList.toggle('is-name-input-focused', viewportHeight < nameInputViewportBaseline - 80);
  } else {
    nameInputViewportBaseline = viewportHeight;
    profileSetupWizard.classList.remove('is-name-input-focused');
  }

  document.documentElement.style.setProperty('--app-visual-height', `${Math.round(viewportHeight)}px`);
  document.documentElement.style.setProperty('--app-visual-offset-top', `${Math.round(visualViewport?.offsetTop || 0)}px`);
}

function keepPopupFieldVisible(event) {
  const field = event.target.closest('#tripSettings input, #tripSettings select, #tripAccessModal input');
  if (!field) return;
  requestAnimationFrame(() => {
    field.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}

updateKeyboardViewportHeight();
window.visualViewport?.addEventListener('resize', updateKeyboardViewportHeight);
window.visualViewport?.addEventListener('scroll', updateKeyboardViewportHeight);
document.getElementById('profileSetupNameInput')?.addEventListener('focus', () => {
  nameInputViewportBaseline = window.visualViewport?.height || window.innerHeight;
  profileSetupWizard.classList.add('is-name-input-focused');
});
document.getElementById('profileSetupNameInput')?.addEventListener('blur', () => {
  profileSetupWizard.classList.remove('is-name-input-focused');
  requestAnimationFrame(updateKeyboardViewportHeight);
});
document.addEventListener('focusin', keepPopupFieldVisible);

setActiveAppView('itinerary');

addMemberBtn.addEventListener('click', addMember);
memberNameInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addMember();
  }
});

function addMember() {
  const name = memberNameInput.value.trim();
  if (!name) return;
  const trip = getTripSettingsState();
  if (!Array.isArray(trip.members)) trip.members = [];
  if (!trip.members.includes(name)) trip.members.push(name);
  if (!trip.memberProfiles || typeof trip.memberProfiles !== 'object') trip.memberProfiles = {};
  if (!trip.memberProfiles[name]) trip.memberProfiles[name] = getDefaultAvatarId(name);
  memberNameInput.value = '';
  if (creatingTripDraft) renderMembers();
  else {
    saveState();
    render();
  }
  memberNameInput.focus();
}

function getTripSettingsState() {
  return creatingTripDraft && newTripDraft ? newTripDraft : state;
}

function renderMembers() {
  if (!memberList) return;
  memberList.innerHTML = '';
  const trip = getTripSettingsState();
  (trip.members || []).forEach((name, index) => {
    const chip = document.createElement('span');
    chip.className = 'member-chip';
    chip.textContent = name;
    const accessMember = Object.entries(activeAccessMembers).find(([, member]) => member?.name === name);
    const isTripOwner = accessMember?.[0] === ownershipUid;
    if ((creatingTripDraft || ownedTripIds.has(state.activeTripId)) && !isTripOwner) {
      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.innerHTML = '<span class="cross-glyph" aria-hidden="true">×</span>';
      removeButton.title = t('remove');
      removeButton.addEventListener('click', async () => {
        const confirmed = confirm(trip.language === 'zh'
          ? `確定要將 ${name} 移出此行程嗎？`
          : `Remove ${name} from this trip?`);
        if (!confirmed) return;
        removeButton.disabled = true;
        try {
          if (!creatingTripDraft && accessMember) {
            await window.itinerarySync.removeTripMember(state.activeTripId, accessMember[0]);
            delete activeAccessMembers[accessMember[0]];
          } else {
            trip.members.splice(index, 1);
            if (trip.memberProfiles) delete trip.memberProfiles[name];
            if (creatingTripDraft) renderMembers();
            else {
              saveState();
              render();
            }
          }
        } catch (error) {
          console.error('Could not remove trip member', error);
          removeButton.disabled = false;
        }
      });
      chip.appendChild(removeButton);
    }
    memberList.appendChild(chip);
  });
}

tripNameInput.addEventListener('input', () => {
  const trip = getTripSettingsState();
  trip.tripName = tripNameInput.value;
  if (creatingTripDraft) return;
  saveState();
  render();
});

tripDestinationInput.addEventListener('input', () => {
  const trip = getTripSettingsState();
  trip.tripDestination = tripDestinationInput.value;
  syncPrimaryCity(trip);
  if (creatingTripDraft) return;
  setDefaultWalletCurrencies(trip.tripDestination);
  saveState();
  render();
});

tripDestinationInput.addEventListener('change', () => {
  if (!creatingTripDraft) loadTripMapProvider();
});

tripStartDateInput.addEventListener('input', () => {
  const trip = getTripSettingsState();
  trip.tripStartDate = tripStartDateInput.value;
  syncPrimaryCity(trip);
  if (creatingTripDraft) return;
  saveState();
  selectedDayIndex = 0;
  render();
});

tripEndDateInput.addEventListener('input', () => {
  const trip = getTripSettingsState();
  trip.tripEndDate = tripEndDateInput.value;
  syncPrimaryCity(trip);
  if (creatingTripDraft) return;
  saveState();
  render();
});

addCityBtn.addEventListener('click', () => {
  const trip = getTripSettingsState();
  if (!trip.cities.length) syncPrimaryCity(trip);
  trip.multipleCities = true;
  trip.cities.push({ destination: '', startDate: '', endDate: '' });
  if (creatingTripDraft) renderCityPeriods();
  else {
    saveState();
    render();
  }
});

function downloadItinerary() {
  const exportData = { ...state, exportedAt: new Date().toISOString(), formatVersion: 1 };
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const filename = `${(state.tripName || 'itinerary').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'itinerary'}.json`;
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

itineraryDownloadTripBtn.addEventListener('click', downloadItinerary);
itineraryShareTripBtn.addEventListener('click', shareActiveTripLink);

if (itineraryTripActions && itineraryTripActionsToggle) {
  const setTripActionsExpanded = (expanded) => {
    itineraryTripActionsToggle.setAttribute('aria-expanded', String(expanded));
    const label = expanded ? 'Collapse trip actions' : 'Expand trip actions';
    itineraryTripActionsToggle.setAttribute('aria-label', label);
    itineraryTripActionsToggle.title = label;

    window.clearTimeout(itineraryTripActions.collapseTimer);
    window.clearTimeout(itineraryTripActions.transitionTimer);
    if (expanded) {
      itineraryTripActions.hidden = false;
      itineraryTripActions.inert = false;
      itineraryTripActions.setAttribute('aria-hidden', 'false');
      itineraryTripActions.transitionTimer = window.setTimeout(() => {
        if (itineraryTripActionsToggle.getAttribute('aria-expanded') === 'true') {
          itineraryTripActions.classList.remove('is-collapsed');
        }
      }, 20);
      return;
    }

    itineraryTripActions.inert = true;
    itineraryTripActions.setAttribute('aria-hidden', 'true');
    itineraryTripActions.classList.add('is-collapsed');
    if (itineraryTripActions.hidden) return;
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 180;
    itineraryTripActions.collapseTimer = window.setTimeout(() => {
      if (itineraryTripActionsToggle.getAttribute('aria-expanded') === 'false') {
        itineraryTripActions.hidden = true;
      }
    }, duration);
  };

  const initiallyExpanded = !window.matchMedia('(max-width: 640px)').matches;
  itineraryTripActions.hidden = !initiallyExpanded;
  itineraryTripActions.inert = !initiallyExpanded;
  itineraryTripActions.setAttribute('aria-hidden', String(!initiallyExpanded));
  if (!initiallyExpanded) itineraryTripActions.classList.add('is-collapsed');
  itineraryTripActionsToggle.setAttribute('aria-expanded', String(initiallyExpanded));
  const initialLabel = initiallyExpanded ? 'Collapse trip actions' : 'Expand trip actions';
  itineraryTripActionsToggle.setAttribute('aria-label', initialLabel);
  itineraryTripActionsToggle.title = initialLabel;
  itineraryTripActionsToggle.addEventListener('click', () => {
    setTripActionsExpanded(itineraryTripActionsToggle.getAttribute('aria-expanded') !== 'true');
  });
}

newTripBtn.addEventListener('click', () => {
  saveState();
  const language = state.language || 'en';
  const theme = state.theme || 'joy';
  creatingTripDraft = true;
  newTripDraft = {
    tripName: '', tripDestination: '', tripStartDate: '', tripEndDate: '', multipleCities: false,
    cities: [], members: [], memberProfiles: {}, language, departureFlight: '', returnFlight: '', geocodeCache: {},
    activities: [], bills: [], routeFees: {}, walletBudget: 0, theme, savedRoutes: [],
    aiSearchHistory: [],
    activeTripId: createTripId(),
  };
  tripNameInput.value = '';
  tripDestinationInput.value = '';
  tripStartDateInput.value = '';
  tripEndDateInput.value = '';
  memberNameInput.value = '';
  renderMembers();
  renderCityPeriods();
  tripSettings.classList.remove('hidden');
  settingsBtn.setAttribute('aria-expanded', 'true');
});

profileImportItineraryInput.addEventListener('change', () => loadItineraryFile(profileImportItineraryInput));

async function loadItineraryFile(input) {
  const file = input.files[0];
  input.value = '';
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!imported || typeof imported !== 'object' || !Array.isArray(imported.activities)) {
      throw new Error('Invalid itinerary file');
    }
    const message = state.language === 'zh'
      ? '載入檔案會覆蓋目前行程，確定要繼續嗎？'
      : 'Loading this file will replace the current itinerary. Continue?';
    if (!confirm(message)) return;
    const tripLibrary = state.tripLibrary || [];
    Object.keys(state).forEach((key) => delete state[key]);
    Object.assign(state, imported);
    delete state.exportedAt;
    delete state.formatVersion;
    if (!Array.isArray(state.activities)) state.activities = [];
    if (!Array.isArray(state.bills)) state.bills = [];
    if (!Array.isArray(state.members)) state.members = [];
    if (!Array.isArray(state.cities)) state.cities = [];
    if (!state.geocodeCache) state.geocodeCache = {};
    if (!state.routeFees) state.routeFees = {};
    state.tripLibrary = tripLibrary;
    state.activeTripId = createTripId();
    state.multipleCities = state.cities.length > 1;
    saveState();
    init();
  } catch (error) {
    alert(state.language === 'zh' ? '無法載入行程檔案。' : 'Could not load this itinerary file.');
  }
}

function syncPrimaryCity(trip = state) {
  if (!Array.isArray(trip.cities)) trip.cities = [];
  trip.cities[0] = {
    destination: trip.tripDestination || '',
    startDate: trip.tripStartDate || '',
    endDate: trip.tripEndDate || '',
  };
}

function renderCityPeriods() {
  const trip = getTripSettingsState();
  const enabled = Boolean(trip.multipleCities && trip.cities.length > 1);
  cityPeriods.classList.toggle('hidden', !enabled);
  if (!enabled) {
    cityPeriods.innerHTML = '';
    return;
  }

  cityPeriods.innerHTML = trip.cities.slice(1).map((city, index) => `
    <div class="city-period" data-city-index="${index + 1}">
      <div class="city-period-heading">
        <strong>${t('city')} ${index + 2}</strong>
        <button type="button" class="remove-city-btn" data-remove-city="${index + 1}">${t('remove')}</button>
      </div>
      <label>
        ${t('destination')}
        <input type="text" data-city-field="destination" value="${escapeAttribute(city.destination || '')}" placeholder="e.g. Kyoto">
      </label>
      <div class="city-period-dates">
        <label>${t('startDate')}<input type="date" data-city-field="startDate" value="${city.startDate || ''}"></label>
        <label>${t('endDate')}<input type="date" data-city-field="endDate" value="${city.endDate || ''}"></label>
      </div>
    </div>
  `).join('');
}

function escapeAttribute(value) {
  return String(value).replace(/[&"<>]/g, (character) => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[character]));
}

cityPeriods.addEventListener('input', (event) => {
  const field = event.target.dataset.cityField;
  const period = event.target.closest('.city-period');
  if (!field || !period) return;
  const index = Number(period.dataset.cityIndex);
  getTripSettingsState().cities[index][field] = event.target.value;
  if (!creatingTripDraft) saveState();
});

cityPeriods.addEventListener('change', (event) => {
  if (!event.target.dataset.cityField) return;
  if (creatingTripDraft) return;
  render();
  loadTripMapProvider();
});

cityPeriods.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove-city]');
  if (!button) return;
  const trip = getTripSettingsState();
  trip.cities.splice(Number(button.dataset.removeCity), 1);
  if (trip.cities.length <= 1) trip.multipleCities = false;
  if (creatingTripDraft) renderCityPeriods();
  else {
    saveState();
    render();
  }
});

activityForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const date = document.getElementById('activityDate').value;
  if (!date) return;
  const submissionId = ++activitySubmissionId;
  
  // Prompt user to type dynamic location name if address is selected/filled but location remains blank!
  const hasFullAddress = activityDescriptionInput.value.trim().length > 0;
  const isLocationBlank = activityLocationInput.value.trim().length === 0;
  if (hasFullAddress && isLocationBlank) {
    placeLookupStatus.textContent = state.language === 'zh'
      ? '請輸入該地點名稱，以便系統定位！'
      : 'Please type the location name to assist the system in locating the spot.';
    activityLocationInput.focus();
    return;
  }

  if (getMapProviderForDate(date) === 'naver') {
    // If we resolved via Naver pasted URL, we already have exact Korean details, skip Google suggestion warning!
    if (currentNaverUrl) {
      // Skip the warning and allow submitting
    } else {
      const localizedLocation = activityLocationInput.value.trim();
      const localizedAddress = activityDescriptionInput.value.trim() || currentPlaceAddress;
      const hasUnlocalizedText = (localizedLocation && !/[가-힣]/.test(localizedLocation))
        || (localizedAddress && !/[가-힣]/.test(localizedAddress));
      if (hasUnlocalizedText && !currentPlaceId) {
        if (localizedLocation && !/[가-힣]/.test(localizedLocation)) {
          const requestId = ++placeLookupRequestId;
          placeLookupStatus.textContent = state.language === 'zh' ? '正在轉換搜尋字詞為韓文…' : 'Translating the search to Korean…';
          const translated = await retryGooglePlacesInKorean(localizedLocation, requestId);
          if (submissionId !== activitySubmissionId || document.getElementById('activityDate').value !== date) return;
          if (translated) return;
        }
        placeLookupStatus.textContent = state.language === 'zh'
          ? '請先從 Google 建議中選擇地點，以轉換為韓文名稱與地址。'
          : 'Choose a place from the Google suggestions to convert its name and address to Korean.';
        return;
      }
    }
  }
  const time = document.getElementById('activityTime').value;
  const enteredTitle = document.getElementById('activityTitle').value.trim();
  const category = document.getElementById('activityCategory').value;
  const activityTime = category === 'hotel' ? (time || '08:00') : time;
  const location = document.getElementById('activityLocation').value.trim();
  const rating = document.getElementById('activityRating').value.trim();
  const description = document.getElementById('activityDescription').value.trim();
  const rawExpense = activityExpenseInput.value.trim();
  const expenseCurrency = activityExpenseCurrencyInput.value || getCurrencyForDestination(getCityForDate(date));
  const expense = normalizeExpenseValue(rawExpense, expenseCurrency);
  const remarks = document.getElementById('activityRemarks').value.trim();

  const existingActivity = editingActivityId
    ? state.activities.find((item) => item.id === editingActivityId)
    : null;
  const title = enteredTitle || existingActivity?.title || location || (state.language === 'zh' ? '未命名項目' : 'Untitled item');

  let datesToCreate = [date];
  let checkIn = '';
  let checkOut = '';
  if (category === 'hotel') {
    const selectedHotelDates = activityDatePicker?.selectedDates
      .map((selectedDate) => activityDatePicker.formatDate(selectedDate, 'Y-m-d'))
      .sort() || [];
    if (selectedHotelDates.length > 1) {
      [checkIn, checkOut] = [selectedHotelDates[0], selectedHotelDates[selectedHotelDates.length - 1]];
    } else if (existingActivity?.hotelStayStart && existingActivity?.hotelStayEnd) {
      checkIn = existingActivity.hotelStayStart;
      checkOut = existingActivity.hotelStayEnd;
    } else if (existingActivity?.checkIn && existingActivity?.checkOut) {
      checkIn = existingActivity.checkIn;
      checkOut = existingActivity.checkOut;
    } else {
      checkIn = selectedHotelDates[0] || date;
    }

    if (checkOut) {
      const start = new Date(checkIn + 'T00:00:00');
      const end = new Date(checkOut + 'T00:00:00');
      let cursor = new Date(start);
      datesToCreate = [];
      while (cursor <= end) {
        datesToCreate.push(toISODate(cursor));
        cursor.setDate(cursor.getDate() + 1);
      }
    } else {
      datesToCreate = [checkIn];
    }
  }

  const hotelStayId = category === 'hotel'
    ? (existingActivity?.hotelStayId || `hotel-stay-${existingActivity?.id || Date.now().toString(36)}`)
    : '';
  const activityData = {
    date: category === 'hotel' && existingActivity && datesToCreate.length > 1
      ? existingActivity.date
      : datesToCreate[0] || date,
    checkIn,
    checkOut,
    hotelStayStart: category === 'hotel' ? (checkOut ? checkIn : existingActivity?.hotelStayStart || checkIn) : '',
    hotelStayEnd: category === 'hotel' ? (checkOut || existingActivity?.hotelStayEnd || checkIn) : '',
    hotelStayId,
    time: activityTime, title, category, location, rating, description, expense, remarks,
    paidBy: activityPaidByInput.value,
    billMember: activityBillMemberInput.value,
    settled: Boolean(existingActivity?.settled),
    settledMembers: existingActivity?.settledMembers || [],
    paymentMethod: activityPaymentMethodInput.value,
    cardNetwork: activityPaymentMethodInput.value === 'card' ? activityCardNetworkInput.value : '',
    cardMarkup: activityPaymentMethodInput.value === 'card' ? Number(activityCardMarkupInput.value) || 0 : 0,
    address: activityDescriptionInput.value.trim() || currentPlaceAddress,
    placeId: currentPlaceId,
    naverPlaceName: currentNaverPlaceName,
    latitude: currentPlaceCoordinates?.lat,
    longitude: currentPlaceCoordinates?.lng,
    googleReviewCount: currentGoogleReviewCount,
    mapProvider: activityMapProviderInput.value || getMapProviderForDate(date),
    koreaCoordinateSource: getMapProviderForDate(date) === 'naver' ? 'korea-localized' : '',
    naverUrl: currentNaverUrl || existingActivity?.naverUrl || '',
    website: activityWebsiteInput.value.trim() || currentPlaceWebsite,
    openingHours: currentPlaceOpeningHours,
    enableOpeningHours: currentPlaceOpeningHoursEnabled,
    attachmentBase64: currentAttachmentBase64,
    attachmentStoragePath: currentAttachmentStoragePath,
    attachmentFileType: currentAttachmentFileType,
    attachmentFileName: currentAttachmentFileName,
    shoppingItems: category === 'shopping' ? shoppingItemsDraft : [],
    upfrontPaymentTitle: document.getElementById('activityUpfrontPaymentTitle').value.trim(),
    bookingDetails: document.getElementById('activityBookingDetails').value.trim(),
    contactDetails: document.getElementById('activityContactDetails').value.trim(),
    flightNumber: document.getElementById('flightNumber').value.trim(),
    flightDeparture: document.getElementById('flightDeparture').value.trim(),
    flightArrival: document.getElementById('flightArrival').value.trim(),
    flightArrivalDate: document.getElementById('flightArrivalDate').value,
    flightArrivalTime: document.getElementById('flightArrivalTime').value,
    departureTerminal: document.getElementById('departureTerminal').value.trim(),
    departureGate: document.getElementById('departureGate').value.trim(),
    arrivalTerminal: document.getElementById('arrivalTerminal').value.trim(),
    arrivalGate: document.getElementById('arrivalGate').value.trim(),
  };
  let savedActivity;
  if (editingActivityId) {
    const activity = state.activities.find((item) => item.id === editingActivityId);
    if (activity) {
      const editedDate = category === 'hotel' && datesToCreate.length > 1
        ? activity.date
        : datesToCreate[0] || date;
      Object.assign(activity, activityData, { date: editedDate, hotelStayId });
      savedActivity = activity;

      if (category === 'hotel' && datesToCreate.length > 1) {
        const stayStart = activityData.hotelStayStart;
        const stayEnd = activityData.hotelStayEnd;
        const relatedHotelCards = state.activities.filter((item) => (
          item !== activity
          && item.category === 'hotel'
          && (item.hotelStayId === hotelStayId
            || (item.title === activity.title
              && item.location === activity.location
              && (item.hotelStayStart || item.checkIn) === stayStart
              && (item.hotelStayEnd || item.checkOut || stayStart) === stayEnd))
        ));
        relatedHotelCards.forEach((item) => { item.hotelStayId = hotelStayId; });
        const existingStayDates = new Set([activity, ...relatedHotelCards].map((item) => item.date));
        datesToCreate.forEach((stayDate, index) => {
          if (existingStayDates.has(stayDate)) return;
          state.activities.push({
            id: `${hotelStayId}-${stayDate}`,
            date: stayDate,
            checkIn: stayDate,
            checkOut: '',
            hotelStayStart: stayStart,
            hotelStayEnd: stayEnd,
            hotelStayId,
            time: '08:00',
            title,
            category: 'hotel',
            location,
            mapProvider: activityData.mapProvider,
            address: activityData.address,
            placeId: activityData.placeId,
            naverPlaceName: activityData.naverPlaceName,
            latitude: activityData.latitude,
            longitude: activityData.longitude,
            naverUrl: activityData.naverUrl,
            website: activityData.website,
            rating,
            description,
            remarks,
            enableOpeningHours: activityData.enableOpeningHours,
            openingHours: activityData.openingHours,
          });
          existingStayDates.add(stayDate);
        });
      }
    }
  } else {
    // Create an independent card for each date in the range
    datesToCreate.forEach((targetDate, index) => {
      const isPrimaryCard = category !== 'hotel' || index === 0;
      const card = {
        id: (Date.now() + index).toString(36) + Math.random().toString(36).slice(2),
        ...(isPrimaryCard ? activityData : {
          date: targetDate,
          checkIn: targetDate,
          checkOut: '',
          hotelStayStart: checkIn,
          hotelStayEnd: checkOut || checkIn,
          time: activityTime,
          title,
          category,
          location,
          mapProvider: activityData.mapProvider,
        }),
      };
      if (index === 0) {
        savedActivity = card;
      }
      state.activities.push(card);
    });
  }
  const savedDayIndex = getTripDays().indexOf(savedActivity?.date);
  if (savedDayIndex >= 0) selectedDayIndex = savedDayIndex;
  saveState();
  activityForm.reset();
  shoppingItemsDraft = [];
  editingActivityId = null;
  closeActivityModal();
  render();
});

addActivityBtn.addEventListener('click', () => {
  openActivityModal();
});

aiPlanBtn.addEventListener('click', openAIPlanner);
document.querySelector('.ai-prompt-starters')?.addEventListener('click', (event) => {
  const starter = event.target.closest('[data-ai-prompt]');
  if (!starter) return;
  aiPlannerPreferences.value = starter.dataset.aiPrompt;
  resizeAIPlannerPreferences();
  aiPlannerPreferences.focus();
});
hideAitineraryBtn.addEventListener('click', () => setAitineraryLauncherHidden(true));
showAitineraryBtn.addEventListener('click', () => setAitineraryLauncherHidden(false));
closeAIPlannerBtn.addEventListener('click', closeAIPlanner);
applyAIRouteBtn.addEventListener('click', applyAIRoutePreview);
aiPlannerModal.addEventListener('click', (event) => {
  if (event.target === aiPlannerModal) closeAIPlanner();
});

function clearAIPlacesFile() {
  aiReferencePlaces = [];
  aiPlacesFileInput.value = '';
  aiPlacesFileName.textContent = '';
  aiPlacesFileSummary.classList.add('hidden');
}

function normalizeAIReferencePlaces(data) {
  let entries = [];
  if (Array.isArray(data)) {
    entries = data;
  } else if (data && typeof data === 'object') {
    const listKeys = ['places', 'savedPlaces', 'locations', 'items', 'activities', 'features'];
    const listKey = listKeys.find((key) => Array.isArray(data[key]));
    if (listKey) entries = data[listKey];
  }

  const seen = new Set();
  return entries.map((entry) => {
    if (typeof entry === 'string') return { name: entry.trim() };
    if (!entry || typeof entry !== 'object') return null;
    const properties = entry.properties && typeof entry.properties === 'object' ? entry.properties : entry;
    const normalizedProperties = Object.fromEntries(Object.entries(properties).map(([key, value]) => [
      key.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ''), value,
    ]));
    const getValue = (...keys) => keys.map((key) => normalizedProperties[key]).find((value) => value !== undefined && value !== null && value !== '');
    const locationValue = String(getValue('location', 'place', 'venue') || '').trim();
    const name = getValue('name', 'title', 'placename', 'locationname') || locationValue;
    const coordinates = Array.isArray(entry.geometry?.coordinates) ? entry.geometry.coordinates : [];
    return {
      name: typeof name === 'string' ? name.trim() : '',
      address: String(getValue('address', 'streetaddress', 'fulladdress') || locationValue || '').trim(),
      notes: String(getValue('notes', 'note', 'description', 'remarks', 'comment', 'comments') || '').trim(),
      category: inferActivityCategory(getValue('category', 'type', 'types')),
      date: String(getValue('date', 'visitdate') || '').trim(),
      longitude: Number.isFinite(Number(getValue('longitude', 'lng', 'lon') ?? coordinates[0])) ? Number(getValue('longitude', 'lng', 'lon') ?? coordinates[0]) : undefined,
      latitude: Number.isFinite(Number(getValue('latitude', 'lat') ?? coordinates[1])) ? Number(getValue('latitude', 'lat') ?? coordinates[1]) : undefined,
    };
  }).filter((place) => {
    if (!place?.name) return false;
    const key = `${place.name}|${place.address}`.toLocaleLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function readAIReferencePlacesFile(file) {
  const extension = file.name.split('.').pop()?.toLocaleLowerCase();
  if (extension === 'json') return JSON.parse(await file.text());
  if (!['csv', 'xls', 'xlsx', 'xlsm', 'ods'].includes(extension)) throw new Error('unsupported-file-type');
  if (!window.XLSX) throw new Error('spreadsheet-reader-unavailable');
  const workbook = window.XLSX.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) return [];
  return window.XLSX.utils.sheet_to_json(workbook.Sheets[firstSheetName], { defval: '', raw: false });
}

function inferActivityCategory(placeTypes, fallback = 'other') {
  const values = Array.isArray(placeTypes) ? placeTypes : [placeTypes];
  const normalized = values
    .flatMap((value) => String(value || '').toLocaleLowerCase().split(/[,/|]+/))
    .map((value) => value.replace(/[_-]+/g, ' ').trim())
    .filter(Boolean);
  const appCategory = normalized.find((value) => ['flight', 'sight', 'meal', 'transport', 'hotel', 'shopping', 'other'].includes(value));
  if (appCategory) return appCategory;
  const matches = (keywords) => normalized.some((value) => keywords.some((keyword) => value.includes(keyword)));
  if (matches(['airport', 'airline', 'flight'])) return 'flight';
  if (matches(['lodging', 'hotel', 'hostel', 'motel', 'resort', 'guest house', 'accommodation', '호텔', '숙박', '리조트', '펜션'])) return 'hotel';
  if (matches(['restaurant', 'cafe', 'coffee', 'bakery', 'bar', 'food', 'meal', 'dining', 'ramen', 'sushi', '음식점', '카페', '식당', '한식', '일식', '중식', '양식'])) return 'meal';
  if (matches(['store', 'shopping', 'mall', 'market', 'supermarket', 'department store', 'boutique', '쇼핑', '백화점', '시장', '마트'])) return 'shopping';
  if (matches(['transit', 'station', 'bus', 'train', 'subway', 'taxi', 'car rental', 'transport', '교통', '지하철', '기차역', '버스'])) return 'transport';
  if (matches(['tourist attraction', 'museum', 'gallery', 'park', 'landmark', 'temple', 'church', 'place of worship', 'zoo', 'aquarium', 'amusement', '관광', '박물관', '미술관', '공원', '궁', '사찰'])) return 'sight';
  return fallback;
}

aiPlacesFileInput.addEventListener('change', async () => {
  const file = aiPlacesFileInput.files?.[0];
  if (!file) return;
  aiPlannerStatus.textContent = '';
  try {
    if (file.size > MAX_AI_PLACES_FILE_BYTES) throw new Error(state.language === 'zh' ? '附件不可超過 2 MB。' : 'The attachment must be 2 MB or smaller.');
    const places = normalizeAIReferencePlaces(await readAIReferencePlacesFile(file));
    if (!places.length) throw new Error(state.language === 'zh' ? '附件中找不到可辨識的地點清單。' : 'No recognizable place list was found in the attachment.');
    aiReferencePlaces = places;
    aiPlacesFileName.textContent = state.language === 'zh'
      ? `${file.name} · ${places.length} 個地點`
      : `${file.name} · ${places.length} places`;
    aiPlacesFileSummary.classList.remove('hidden');
    aiPlannerStatus.textContent = state.language === 'zh' ? '地點清單已附加，Aitinerary 會在規劃時分析。' : 'Place list attached. Aitinerary will analyze it with your request.';
  } catch (error) {
    clearAIPlacesFile();
    if (error instanceof SyntaxError) {
      aiPlannerStatus.textContent = state.language === 'zh' ? '無法讀取檔案，請選擇有效的 JSON。' : 'Could not read the file. Choose valid JSON.';
    } else if (error.message === 'unsupported-file-type') {
      aiPlannerStatus.textContent = state.language === 'zh' ? '請選擇 JSON、CSV、XLS、XLSX、XLSM 或 ODS 檔案。' : 'Choose a JSON, CSV, XLS, XLSX, XLSM, or ODS file.';
    } else if (error.message === 'spreadsheet-reader-unavailable') {
      aiPlannerStatus.textContent = state.language === 'zh' ? '試算表讀取器載入失敗，請重新整理後再試。' : 'The spreadsheet reader did not load. Refresh and try again.';
    } else {
      aiPlannerStatus.textContent = error.message;
    }
  }
});

removeAIPlacesFileBtn.addEventListener('click', () => {
  clearAIPlacesFile();
  aiPlannerStatus.textContent = state.language === 'zh' ? '已移除地點清單。' : 'Place list removed.';
});

async function openAIPlanner() {
  aiPlannerDestination.value = state.tripDestination || '';
  aiPlannerStartDate.value = state.tripStartDate || '';
  aiPlannerEndDate.value = state.tripEndDate || '';
  aiPlannerStatus.textContent = '';
  clearAIPlacesFile();
  aiPlannerDestination.readOnly = false;
  aiPlannerStartDate.readOnly = false;
  aiPlannerEndDate.readOnly = false;
  setAitineraryAskButton(false);
  aiPlannerPanel.setAttribute('aria-modal', 'false');
  aiPlannerWorkspace.appendChild(aiPlannerPanel);
  aiPlannerModal.classList.add('hidden');
  aiPlannerContext.open = false;
  setActiveAppView('aitinerary');
  if (window.matchMedia('(min-width: 960px)').matches) aiPlannerPreferences.focus();
  renderAISearchHistory();
  await refreshAIUsageStatus();
}

aiPlannerForm.addEventListener('invalid', (event) => {
  if (event.target.closest('.ai-planner-context')) aiPlannerContext.open = true;
}, true);

async function refreshAIUsageStatus() {
  aiPlannerUsageRemaining.textContent = state.language === 'zh' ? '正在檢查額度…' : 'Checking usage…';
  aiPlannerUid.textContent = state.language === 'zh' ? '正在檢查…' : 'Checking…';
  aiPlannerAccessLevel.textContent = state.language === 'zh' ? '正在檢查權限…' : 'Checking access…';
  try {
    if (!window.itinerarySync?.isConfigured()) throw new Error('Firebase is not configured');
    const uid = await window.itinerarySync.authenticate();
    aiPlannerUid.textContent = uid || window.itinerarySync.getUid() || 'Unavailable';
    aiPlannerUid.title = aiPlannerUid.textContent;
    const getUsage = firebase.app().functions('asia-east2').httpsCallable('getAIUsageStatus');
    const result = await getUsage();
    setAIUsage(result.data || {});
  } catch (error) {
    console.error('AI usage lookup failed', error);
    aiPlannerUsageRemaining.textContent = state.language === 'zh' ? '每日最多 5 次' : '5 plans per day';
    aiPlannerUsageReset.textContent = state.language === 'zh' ? '無法載入即時剩餘額度' : 'Live usage unavailable';
    aiPlannerUid.textContent = window.itinerarySync?.getUid?.() || 'Unavailable';
    aiPlannerAccessLevel.textContent = state.language === 'zh' ? '無法確認權限' : 'Access unavailable';
  }
}

function setAIUsage(usage) {
  aiPlansUnlimited = usage.unlimited === true;
  aiPlansRemaining = Number.isInteger(usage.remaining) ? usage.remaining : null;
  aiPlannerAccessLevel.textContent = aiPlansUnlimited
    ? (state.language === 'zh' ? '無限測試帳號' : 'Unlimited tester')
    : (state.language === 'zh' ? '標準額度' : 'Standard access');
  aiPlannerAccessLevel.classList.toggle('is-unlimited', aiPlansUnlimited);
  updateAIPlanUsage();
}

function closeAIPlanner() {
  if (generateAIPlanBtn.disabled) return;
  clearAIRoutePreview();
  setActiveAppView('itinerary');
  aiPlanBtn.focus();
}

function setAIThinking(isThinking) {
  aiPlannerForm.setAttribute('aria-busy', String(isThinking));
  aiThinkingIndicator.classList.toggle('hidden', !isThinking);
  aiPlannerDetailsTitle.classList.toggle('is-thinking', isThinking);
}

function setAitineraryAskButton(isThinking) {
  generateAIPlanBtn.classList.toggle('is-thinking', isThinking);
  generateAIPlanBtn.setAttribute('aria-label', isThinking
    ? (state.language === 'zh' ? 'Aitinerary 思考中' : 'Aitinerary is thinking')
    : (state.language === 'zh' ? '詢問 Aitinerary' : 'Ask Aitinerary'));
}

function setAitineraryLauncherHidden(isHidden, persist = true) {
  aitineraryAssistantDock.classList.toggle('is-collapsed', isHidden);
  aiPlanBtn.tabIndex = isHidden ? -1 : 0;
  hideAitineraryBtn.tabIndex = isHidden ? -1 : 0;
  showAitineraryBtn.tabIndex = isHidden ? 0 : -1;
  if (persist) localStorage.setItem(AITINERARY_LAUNCHER_HIDDEN_KEY, String(isHidden));
}

function clearAIRoutePreview() {
  pendingAIRoutePreview = null;
  pendingAICreatePreview = null;
  pendingAIActivitySuggestions = null;
  pendingAIReferencePlaceList = null;
  activeAIHistoryPreviewId = '';
  aiRoutePreviewList.innerHTML = '';
  aiRoutePreviewSummary.textContent = '';
  aiRoutePreview.classList.add('hidden');
  applyAIRouteBtn.classList.add('hidden');
}

function getAIHistoryLabel(action) {
  const labels = state.language === 'zh'
    ? { 'create-plan': '新行程', 'recommend-activities': '活動建議', 'optimize-route': '路線優化' }
    : { 'create-plan': 'New trip', 'recommend-activities': 'Activity ideas', 'optimize-route': 'Route update' };
  return labels[action] || labels['create-plan'];
}

function saveAISearchHistory(action) {
  if (!Array.isArray(state.aiSearchHistory)) state.aiSearchHistory = [];
  const data = action === 'optimize-route'
    ? pendingAIRoutePreview
    : action === 'recommend-activities'
      ? pendingAIActivitySuggestions
      : pendingAICreatePreview;
  if (!data || (Array.isArray(data) && !data.length)) return;
  const prompt = aiPlannerPreferences.value.trim();
  const entry = {
    id: `ai-history-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`,
    action,
    prompt,
    destination: aiPlannerDestination.value.trim(),
    startDate: aiPlannerStartDate.value,
    endDate: aiPlannerEndDate.value,
    createdAt: new Date().toISOString(),
    data: JSON.parse(JSON.stringify(data)),
  };
  state.aiSearchHistory = [entry, ...state.aiSearchHistory].slice(0, 5);
  saveState();
  renderAISearchHistory();
}

function openAISearchHistoryEntry(entry) {
  if (activeAIHistoryPreviewId === entry.id && !aiRoutePreview.classList.contains('hidden')) {
    clearAIRoutePreview();
    return;
  }
  clearAIRoutePreview();
  aiPlannerDestination.value = entry.destination || '';
  aiPlannerStartDate.value = entry.startDate || '';
  aiPlannerEndDate.value = entry.endDate || '';
  aiPlannerPreferences.value = entry.prompt || '';
  resizeAIPlannerPreferences();
  if (entry.action === 'optimize-route' && Array.isArray(entry.data)) {
    pendingAIRoutePreview = JSON.parse(JSON.stringify(entry.data));
    renderAIRoutePreview();
  } else if (entry.action === 'recommend-activities' && Array.isArray(entry.data)) {
    pendingAIActivitySuggestions = JSON.parse(JSON.stringify(entry.data));
    renderAIActivitySuggestions();
  } else if (entry.data?.activities?.length) {
    pendingAICreatePreview = JSON.parse(JSON.stringify(entry.data));
    renderAICreatePreview();
  } else {
    aiPlannerStatus.textContent = state.language === 'zh' ? '此歷史預覽已無法開啟。' : 'This saved preview is no longer available.';
    return;
  }
  activeAIHistoryPreviewId = entry.id;
  aiPlannerStatus.textContent = state.language === 'zh' ? '已開啟最近的 Aitinerary 預覽。確認後即可套用。' : 'Recent Aitinerary preview opened. Review it before applying.';
}

function renderAISearchHistory() {
  const history = Array.isArray(state.aiSearchHistory) ? state.aiSearchHistory : [];
  aiSearchHistoryList.innerHTML = '';
  aiSearchHistory.classList.toggle('hidden', !history.length);
  history.forEach((entry) => {
    const row = document.createElement('div');
    row.className = 'ai-search-history-item';
    const openButton = document.createElement('button');
    openButton.type = 'button';
    openButton.className = 'ai-search-history-open';
    const copy = document.createElement('span');
    const title = document.createElement('strong');
    title.textContent = entry.prompt || getAIHistoryLabel(entry.action);
    const meta = document.createElement('small');
    const date = new Date(entry.createdAt);
    meta.textContent = `${getAIHistoryLabel(entry.action)} · ${Number.isNaN(date.getTime()) ? '' : date.toLocaleString(state.language === 'zh' ? 'zh-TW' : 'en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}`;
    copy.append(title, meta);
    const arrow = document.createElement('span');
    arrow.className = 'ai-search-history-arrow';
    arrow.textContent = '›';
    openButton.append(copy, arrow);
    openButton.addEventListener('click', () => openAISearchHistoryEntry(entry));
    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'ai-search-history-remove';
    removeButton.innerHTML = '<span class="cross-glyph" aria-hidden="true">×</span>';
    removeButton.setAttribute('aria-label', state.language === 'zh' ? '刪除此 Aitinerary 歷史' : 'Delete this Aitinerary history');
    removeButton.addEventListener('click', () => {
      state.aiSearchHistory = state.aiSearchHistory.filter((item) => item.id !== entry.id);
      saveState();
      renderAISearchHistory();
    });
    row.append(openButton, removeButton);
    aiSearchHistoryList.appendChild(row);
  });
}

function requestRouteLeg(origin, destination, mode, departureTime = null) {
  return new Promise((resolve) => {
    if (!directionsService || !window.google?.maps) {
      resolve(null);
      return;
    }
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      resolve(result);
    };
    const timeoutId = setTimeout(() => finish(null), 7000);
    const request = { origin, destination, travelMode: google.maps.TravelMode[mode] };
    if (mode === 'DRIVING' && departureTime instanceof Date && departureTime > new Date()) {
      request.drivingOptions = { departureTime };
    }
    directionsService.route(request, (result, status) => {
      if (status !== 'OK' || !result.routes.length) {
        finish(null);
        return;
      }
      const leg = result.routes[0].legs[0];
      const duration = leg.duration_in_traffic || leg.duration;
      finish({
        mode,
        distanceMeters: Number(leg.distance?.value) || 0,
        distance: leg.distance?.text || '',
        durationSeconds: Number(duration?.value) || 0,
        duration: duration?.text || '',
      });
    });
  });
}

function verifyAIActivityPlace(activity, destination) {
  return new Promise((resolve) => {
    if (!placesService || !window.google?.maps?.places) {
      resolve(null);
      return;
    }
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeoutId);
      resolve(result);
    };
    const timeoutId = setTimeout(() => finish(null), 5000);
    const queryParts = [activity.location || activity.title, activity.address, destination]
      .filter((value, index, values) => value && values.indexOf(value) === index);
    const request = { query: queryParts.join(', ') };
    if (Number.isFinite(activity.latitude) && Number.isFinite(activity.longitude)) {
      request.location = { lat: activity.latitude, lng: activity.longitude };
      request.radius = 5000;
    }
    placesService.textSearch(request, (results, status) => {
      if (status !== google.maps.places.PlacesServiceStatus.OK || !results?.[0]) {
        finish(null);
        return;
      }
      const place = results[0];
      const rating = Number(place.rating) || 0;
      const reviewCount = Number(place.user_ratings_total) || 0;
      const latitude = place.geometry?.location?.lat();
      const longitude = place.geometry?.location?.lng();
      const keepNormalLocale = !isKoreaDestination(destination) && activeMapProvider === 'naver';
      const location = keepNormalLocale
        ? (activity.location || activity.title || place.name)
        : (place.name || activity.location);
      const address = keepNormalLocale
        ? (activity.address || activity.description || place.formatted_address || '')
        : (place.formatted_address || activity.address || '');
      finish({
        ...activity,
        location,
        address,
        rating: rating || '',
        placeId: place.place_id || '',
        placeTypes: place.types || [],
        latitude: Number.isFinite(latitude) ? latitude : activity.latitude,
        longitude: Number.isFinite(longitude) ? longitude : activity.longitude,
        category: inferActivityCategory(place.types, inferActivityCategory(activity.category)),
        googleReviewCount: reviewCount,
        googleMapsUrl: place.place_id ? `https://www.google.com/maps/search/?api=1&query_place_id=${encodeURIComponent(place.place_id)}&query=${encodeURIComponent(location)}` : '',
        googlePlaceReason: rating
          ? `Google rating ${rating.toFixed(1)}${reviewCount ? ` from ${reviewCount.toLocaleString()} reviews` : ''}`
          : 'Place verified on Google Maps',
      });
    });
  });
}

async function verifyAIKoreaActivityPlace(activity, destination) {
  const query = [activity.address || activity.location, activity.title, destination].filter(Boolean).join(' ');
  const fallback = {
    ...activity,
    mapProvider: 'naver',
    naverUrl: `https://map.naver.com/p/search/${encodeURIComponent(activity.address || activity.location || activity.title || query)}`,
  };
  const googleVerifiedPlace = await verifyAIActivityPlace(activity, destination);
  const hasKoreanGoogleDetails = /[가-힣]/.test(googleVerifiedPlace?.location || '')
    && /[가-힣]/.test(googleVerifiedPlace?.address || '');
  if (hasKoreanGoogleDetails && Number.isFinite(googleVerifiedPlace?.latitude) && Number.isFinite(googleVerifiedPlace?.longitude)) {
    return {
      ...googleVerifiedPlace,
      mapProvider: 'naver',
      naverPlaceName: googleVerifiedPlace.location || activity.location || '',
      naverUrl: '',
      googleMapsUrl: '',
      koreaCoordinateSource: 'google-places',
      googlePlaceReason: state.language === 'zh' ? '已使用 Google Places 驗證地點，並在 Naver Maps 顯示' : 'Place verified with Google Places and shown in Naver Maps',
    };
  }
  if (!window.itinerarySync?.isConfigured()) return fallback;
  try {
    await window.itinerarySync.authenticate();
    const searchKoreaPlaces = firebase.app().functions('asia-east2').httpsCallable('searchKoreaPlaces');
    const result = await searchKoreaPlaces({
      query,
      preferredName: googleVerifiedPlace?.location || '',
      latitude: googleVerifiedPlace?.latitude ?? activity.latitude,
      longitude: googleVerifiedPlace?.longitude ?? activity.longitude,
    });
    const place = result.data?.places?.[0];
    const localizedName = result.data?.preferredName || place?.naverPlaceName || place?.name || '';
    const localizedAddress = result.data?.localizedAddress || place?.address || '';
    if (!localizedName || !localizedAddress) return googleVerifiedPlace ? {
      ...activity,
      latitude: googleVerifiedPlace.latitude,
      longitude: googleVerifiedPlace.longitude,
      googlePlaceId: googleVerifiedPlace.googlePlaceId || '',
      googlePlaceRating: googleVerifiedPlace.googlePlaceRating ?? null,
      googlePlaceReviewCount: googleVerifiedPlace.googlePlaceReviewCount || 0,
      mapProvider: 'naver',
      naverPlaceName: activity.location || '',
      naverUrl: '',
      googleMapsUrl: '',
      koreaCoordinateSource: 'google-places',
    } : fallback;
    return {
      ...activity,
      ...googleVerifiedPlace,
      location: localizedName || activity.location,
      address: localizedAddress || activity.address || '',
      description: activity.description || localizedAddress || place.description || '',
      category: inferActivityCategory(place?.category, inferActivityCategory(activity.category)),
      latitude: Number.isFinite(googleVerifiedPlace?.latitude) ? googleVerifiedPlace.latitude : place?.latitude,
      longitude: Number.isFinite(googleVerifiedPlace?.longitude) ? googleVerifiedPlace.longitude : place?.longitude,
      mapProvider: 'naver',
      naverPlaceName: localizedName,
      naverUrl: place?.naverUrl || fallback.naverUrl,
      googleMapsUrl: '',
      koreaCoordinateSource: googleVerifiedPlace ? 'google-places' : 'nominatim',
      googlePlaceReason: googleVerifiedPlace
        ? (state.language === 'zh' ? '已使用 Google Places 驗證並轉換為韓文地點資料' : 'Verified with Google Places and localized to Korean')
        : (state.language === 'zh' ? '已使用韓國地圖資料驗證' : 'Verified with Korea map data'),
    };
  } catch (error) {
    console.error('Korea AI place verification failed', error);
    return fallback;
  }
}

function getAttachedReferencePlace(activity) {
  const normalizeName = (value) => String(value || '').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const activityNames = [activity.location, activity.title].map(normalizeName).filter(Boolean);
  return aiReferencePlaces.find((place) => {
    const placeName = normalizeName(place.name);
    return activityNames.some((name) => name === placeName || (name.length > 5 && placeName.length > 5 && (name.includes(placeName) || placeName.includes(name))));
  }) || null;
}

async function verifyAIActivityPlaces(activities, destination) {
  const verified = [];
  const batchSize = 6;
  for (let index = 0; index < activities.length; index += batchSize) {
    const batch = activities.slice(index, index + batchSize);
    const results = await Promise.all(batch.map((activity) => {
      const attachedPlace = getAttachedReferencePlace(activity);
      if (isKoreaDestination(destination)) return verifyAIKoreaActivityPlace(attachedPlace ? {
        ...activity,
        location: attachedPlace.name,
        address: attachedPlace.address || activity.address || '',
        description: attachedPlace.notes || activity.description || '',
        latitude: attachedPlace.latitude,
        longitude: attachedPlace.longitude,
      } : activity, destination);
      if (!attachedPlace) return verifyAIActivityPlace(activity, destination);
      return Promise.resolve({
        ...activity,
        location: attachedPlace.name,
        address: attachedPlace.address || activity.address || '',
        googlePlaceReason: state.language === 'zh' ? '來自附加的地點清單' : 'From attached saved places',
      });
    }));
    verified.push(...results.filter(Boolean));
    const processed = Math.min(index + batch.length, activities.length);
    aiPlannerStatus.textContent = state.language === 'zh'
      ? `正在驗證地點 ${processed} / ${activities.length}…`
      : `Verifying places ${processed} / ${activities.length}…`;
  }
  return verified;
}

async function verifyAttachedReferencePlaces(destination) {
  const verified = await Promise.all(aiReferencePlaces.map(async (place) => {
    const query = [place.name, place.address, destination].filter(Boolean).join(', ');
    const referenceActivity = {
      title: place.name,
      location: place.name,
      address: place.address || '',
      description: place.notes || '',
      category: inferActivityCategory(place.category),
      latitude: place.latitude,
      longitude: place.longitude,
    };
    const verifiedPlace = isKoreaDestination(destination)
      ? await verifyAIKoreaActivityPlace(referenceActivity, destination)
      : await verifyAIActivityPlace(referenceActivity, destination);
    return {
      ...verifiedPlace,
      title: verifiedPlace?.title || place.name,
      location: verifiedPlace?.location || place.name,
      address: verifiedPlace?.address || place.address || '',
      description: place.notes || '',
      category: inferActivityCategory(verifiedPlace?.placeTypes, inferActivityCategory(place.category)),
      googleMapsUrl: isKoreaDestination(destination) ? '' : (verifiedPlace?.googleMapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`),
      naverUrl: verifiedPlace?.naverUrl || '',
      googlePlaceReason: verifiedPlace?.googlePlaceReason || (state.language === 'zh' ? '來自附件地點清單' : 'From attached saved-place list'),
    };
  }));
  return verified;
}

function verifyAIDailyMeals(activities, startDate, endDate) {
  const cursor = new Date(`${startDate}T00:00:00`);
  const lastDate = new Date(`${endDate}T00:00:00`);
  while (cursor <= lastDate) {
    const date = toISODate(cursor);
    const mealTimes = activities
      .filter((activity) => activity.date === date && activity.category === 'meal')
      .map((activity) => activity.time || '');
    const hasBreakfast = mealTimes.some((time) => time >= '06:00' && time <= '10:30');
    const hasLunch = mealTimes.some((time) => time >= '11:00' && time <= '15:00');
    const hasDinner = mealTimes.some((time) => time >= '17:00' && time <= '22:30');
    if (!hasBreakfast || !hasLunch || !hasDinner) {
      const missingMeals = [
        !hasBreakfast ? (state.language === 'zh' ? '早餐' : 'breakfast') : '',
        !hasLunch ? (state.language === 'zh' ? '午餐' : 'lunch') : '',
        !hasDinner ? (state.language === 'zh' ? '晚餐' : 'dinner') : '',
      ].filter(Boolean).join(', ');
      const firstActivity = activities.find((activity) => activity.date === date);
      if (firstActivity) {
        firstActivity.planningWarning = state.language === 'zh'
          ? `此日缺少已驗證的${missingMeals}，套用後請補上或重新詢問 Aitinerary。`
          : `This day is missing a verified ${missingMeals}; add it after applying or ask Aitinerary to revise the plan.`;
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }
}

async function verifyAIDailyReachability(activities, destination, validateSuggestedOnly = false, mapProvider = '') {
  const sorted = activities.slice().sort((first, second) => first.date.localeCompare(second.date) || first.time.localeCompare(second.time));
  sorted.forEach((activity) => { activity.driveFromPrevious = null; });
  const routeChecks = sorted.slice(1).map((activity, index) => {
    const previous = sorted[index];
    const shouldValidateLeg = !validateSuggestedOnly || previous._aiSuggestion || activity._aiSuggestion;
    if (previous.date !== activity.date || !shouldValidateLeg) return null;
    return { previous, activity };
  }).filter(Boolean);

  const batchSize = 4;
  for (let index = 0; index < routeChecks.length; index += batchSize) {
    const batch = routeChecks.slice(index, index + batchSize);
    const results = await Promise.all(batch.map(({ previous, activity }) => {
      if ((mapProvider || getMapProviderForDate(activity.date)) === 'naver') return null;
      const origin = previous.address || `${previous.location}, ${destination}`;
      const target = activity.address || `${activity.location}, ${destination}`;
      const departureTime = new Date(`${previous.date}T${previous.time || '09:00'}:00`);
      return requestRouteLeg(origin, target, 'DRIVING', departureTime);
    }));
    const koreaChecks = batch.map((check, resultIndex) => ({ ...check, resultIndex }))
      .filter(({ activity }) => (mapProvider || getMapProviderForDate(activity.date)) === 'naver');
    if (koreaChecks.length) {
      const koreaStops = [...new Map(koreaChecks.flatMap(({ previous, activity }) => [previous, activity])
        .map((activity) => [activity.id, activity])).values()];
      const koreaRoutes = await requestKoreaRoutes('legs', koreaStops, koreaChecks.map(({ previous, activity }) => ({
        fromId: previous.id,
        toId: activity.id,
      })));
      koreaChecks.forEach(({ previous, activity, resultIndex }) => {
        const leg = koreaRoutes?.legs?.find((candidate) => candidate.fromId === previous.id && candidate.toId === activity.id);
        if (!leg) return;
        results[resultIndex] = {
          ...leg,
          durationSeconds: leg.durationMinutes * 60,
          duration: `${leg.durationMinutes} min`,
          distance: `${(leg.distanceMeters / 1000).toFixed(1)} km`,
        };
      });
    }
    batch.forEach(({ previous, activity }, resultIndex) => {
      const warningTarget = validateSuggestedOnly && previous._aiSuggestion && !activity._aiSuggestion ? previous : activity;
      const leg = results[resultIndex];
      if (!leg || !leg.durationSeconds) {
        warningTarget.reachabilityWarning = state.language === 'zh'
          ? `無法驗證從 ${previous.location} 前往此處的交通時間，請在套用前確認。`
          : `Travel time from ${previous.location} could not be verified; check it before applying.`;
      } else {
        warningTarget.driveFromPrevious = leg;
        if (leg.durationSeconds > 3600) {
          warningTarget.reachabilityWarning = state.language === 'zh'
            ? `從 ${previous.location} 駕車約 ${leg.duration}；可考慮換成較近地點。`
            : `About ${leg.duration} by car from ${previous.location}; consider a closer alternative.`;
        } else if (leg.durationSeconds > 1800) {
          warningTarget.reachabilityWarning = state.language === 'zh'
            ? `從上一站駕車約 ${leg.duration}，屬較長移動。`
            : `About ${leg.duration} by car from the previous stop, a longer transfer.`;
        }
      }
    });
  }
  return sorted;
}

async function getAIRouteEvidence(from, to) {
  if (getMapProviderForDate(to.date) === 'naver') {
    const result = await requestKoreaRoutes('legs', [from, to], [{ fromId: from.id, toId: to.id }]);
    const leg = result?.legs?.[0];
    if (!leg) {
      return {
        mode: '', distanceMeters: 0, distance: '', duration: '',
        reason: state.language === 'zh' ? 'OpenStreetMap 暫時無法驗證此路段，請確認活動的韓文道路地址。' : 'OpenStreetMap could not verify this leg. Check the Korean road addresses.',
      };
    }
    return {
      ...leg,
      distance: `${(leg.distanceMeters / 1000).toFixed(1)} km`,
      duration: `${leg.durationMinutes} min`,
      reason: state.language === 'zh'
        ? `OSRM 預估駕車 ${(leg.distanceMeters / 1000).toFixed(1)} 公里，約 ${leg.durationMinutes} 分鐘。`
        : `OSRM estimates ${(leg.distanceMeters / 1000).toFixed(1)} km by car, about ${leg.durationMinutes} minutes.`,
    };
  }
  const city = getCityForDate(to.date) || state.tripDestination;
  const origin = city ? `${from.location}, ${city}` : from.location;
  const destination = city ? `${to.location}, ${city}` : to.location;
  const walking = await requestRouteLeg(origin, destination, 'WALKING');
  if (walking && walking.distanceMeters <= 2000) {
    return {
      ...walking,
      reason: state.language === 'zh'
        ? `兩站位於相近區域，步行 ${walking.distance}（約 ${walking.duration}）可減少折返。`
        : `Same-area stops: ${walking.distance} on foot (about ${walking.duration}), reducing backtracking.`,
    };
  }
  const driving = await requestRouteLeg(origin, destination, 'DRIVING');
  if (driving) {
    return {
      ...driving,
      reason: state.language === 'zh'
        ? `兩站距離較遠，駕車 ${driving.distance}（約 ${driving.duration}）比步行更實際。`
        : `The stops are farther apart: ${driving.distance} by car (about ${driving.duration}) is more practical than walking.`,
    };
  }
  if (walking) {
    return {
      ...walking,
      reason: state.language === 'zh'
        ? `可用步行路線為 ${walking.distance}（約 ${walking.duration}）；請確認是否符合你的步調。`
        : `A walking route is available for ${walking.distance} (about ${walking.duration}); check that it suits your pace.`,
    };
  }
  return {
    mode: '', distanceMeters: 0, distance: '', duration: '',
    reason: state.language === 'zh' ? 'Google Maps 暫時無法驗證此路段，套用前請先確認路線。' : 'Google Maps could not verify this leg; check it before applying.',
  };
}

async function buildAIRoutePreview(optimizedActivities) {
  const currentById = new Map(state.activities.map((activity) => [activity.id, activity]));
  const preview = optimizedActivities
    .map((optimized) => {
      const current = currentById.get(optimized.id);
      return current ? {
        id: current.id,
        date: current.date,
        title: current.title,
        location: current.location,
        address: current.address || current.description || '',
        originalTime: current.time || '',
        time: optimized.time,
        aiReason: optimized.routeNote || '',
        evidence: null,
      } : null;
    })
    .filter(Boolean)
    .sort((first, second) => first.date.localeCompare(second.date) || first.time.localeCompare(second.time));
  let previous = null;
  for (const item of preview) {
    if (previous && previous.date === item.date) item.evidence = await getAIRouteEvidence(previous, item);
    previous = item;
  }
  return preview;
}

function renderAIRoutePreview() {
  aiRoutePreviewList.innerHTML = '';
  if (!pendingAIRoutePreview?.length) return;
  const dayCount = new Set(pendingAIRoutePreview.map((item) => item.date)).size;
  const verifiedLegs = pendingAIRoutePreview.filter((item) => item.evidence?.distance).length;
  aiPreviewTitle.textContent = 'Suggested route';
  applyAIRouteBtn.textContent = state.language === 'zh' ? '套用路線' : 'Apply route';
  aiRoutePreviewSummary.textContent = `${dayCount} ${dayCount === 1 ? 'day' : 'days'} · ${verifiedLegs} verified legs`;
  let renderedDate = '';
  pendingAIRoutePreview.forEach((item, index) => {
    if (item.date !== renderedDate) {
      renderedDate = item.date;
      const dateHeading = document.createElement('h4');
      dateHeading.textContent = new Date(`${item.date}T00:00:00`).toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      aiRoutePreviewList.appendChild(dateHeading);
    }
    const row = document.createElement('article');
    row.className = 'ai-route-preview-item';
    const order = document.createElement('span');
    order.className = 'ai-route-preview-order';
    order.textContent = String(index + 1);
    const content = document.createElement('div');
    const heading = document.createElement('div');
    heading.className = 'ai-route-preview-item-heading';
    const title = document.createElement('strong');
    title.textContent = item.location || item.title;
    const timing = document.createElement('span');
    timing.textContent = item.originalTime && item.originalTime !== item.time ? `${item.originalTime} → ${item.time}` : item.time;
    heading.append(title, timing);
    content.appendChild(heading);
    const reason = document.createElement('p');
    reason.textContent = item.evidence?.reason || item.aiReason || (state.language === 'zh' ? '當天建議起點。' : 'Suggested starting point for the day.');
    content.appendChild(reason);
    if (item.evidence?.distance) {
      const metrics = document.createElement('div');
      metrics.className = 'ai-route-preview-metrics';
      const modeLabel = item.evidence.mode === 'WALKING' ? (state.language === 'zh' ? '步行' : 'Walk') : (state.language === 'zh' ? '駕車' : 'Drive');
      [modeLabel, item.evidence.distance, item.evidence.duration].forEach((value) => {
        const metric = document.createElement('span');
        metric.textContent = value;
        metrics.appendChild(metric);
      });
      content.appendChild(metrics);
    }
    row.append(order, content);
    aiRoutePreviewList.appendChild(row);
  });
  aiRoutePreview.classList.remove('hidden');
  applyAIRouteBtn.classList.remove('hidden');
}

function renderAICreatePreview() {
  aiRoutePreviewList.innerHTML = '';
  if (!pendingAICreatePreview?.activities.length) return;
  const activities = pendingAICreatePreview.activities;
  const dayCount = new Set(activities.map((activity) => activity.date)).size;
  aiPreviewTitle.textContent = 'Suggested itinerary';
  applyAIRouteBtn.textContent = state.language === 'zh' ? '新增為新旅程' : 'Add as new trip';
  aiRoutePreviewSummary.textContent = `${dayCount} ${dayCount === 1 ? 'day' : 'days'} · ${activities.length} stops`;
  let renderedDate = '';
  activities.forEach((activity, index) => {
    if (activity.date !== renderedDate) {
      renderedDate = activity.date;
      const dateHeading = document.createElement('h4');
      dateHeading.textContent = new Date(`${activity.date}T00:00:00`).toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      aiRoutePreviewList.appendChild(dateHeading);
    }
    const row = document.createElement('article');
    row.className = 'ai-route-preview-item ai-create-preview-item';
    const order = document.createElement('span');
    order.className = 'ai-route-preview-order';
    order.textContent = String(index + 1);
    const content = document.createElement('div');
    const heading = document.createElement('div');
    heading.className = 'ai-route-preview-item-heading';
    const title = document.createElement('strong');
    title.textContent = activity.title;
    const timing = document.createElement('span');
    timing.textContent = activity.time || '--:--';
    heading.append(title, timing);
    const location = document.createElement('p');
    location.className = 'ai-create-preview-location';
    location.textContent = activity.location || activity.description || '';
    const reason = document.createElement('p');
    reason.textContent = activity.remarks || activity.description || (state.language === 'zh' ? 'Aitinerary 建議的行程停靠點。' : 'Aitinerary-selected stop for this itinerary.');
    const metrics = document.createElement('div');
    metrics.className = 'ai-route-preview-metrics';
    const category = document.createElement('span');
    category.textContent = activity.category || 'other';
    metrics.appendChild(category);
    if (activity.driveFromPrevious?.duration) {
      const driveTime = document.createElement('span');
      driveTime.textContent = `${state.language === 'zh' ? '駕車' : 'Drive'} ${activity.driveFromPrevious.duration}`;
      metrics.appendChild(driveTime);
    }
    if (activity.reachabilityWarning) {
      const warning = document.createElement('p');
      warning.className = 'ai-reachability-warning';
      warning.textContent = activity.reachabilityWarning;
      content.append(heading, location, reason, warning, metrics);
    } else {
      content.append(heading, location, reason, metrics);
    }
    if (activity.planningWarning) {
      const warning = document.createElement('p');
      warning.className = 'ai-reachability-warning';
      warning.textContent = activity.planningWarning;
      content.appendChild(warning);
    }
    if (activity.googlePlaceReason) {
      const placeEvidence = document.createElement('span');
      placeEvidence.textContent = activity.googlePlaceReason;
      metrics.appendChild(placeEvidence);
    }
    row.append(order, content);
    aiRoutePreviewList.appendChild(row);
  });
  aiRoutePreview.classList.remove('hidden');
  applyAIRouteBtn.classList.remove('hidden');
}

function renderAIActivitySuggestions() {
  aiRoutePreviewList.innerHTML = '';
  if (!pendingAIActivitySuggestions?.length) return;
  aiPreviewTitle.textContent = 'Fun stops for this trip';
  applyAIRouteBtn.textContent = state.language === 'zh' ? '新增活動' : 'Add activities';
  aiRoutePreviewSummary.textContent = `${pendingAIActivitySuggestions.length} ideas · review before adding`;
  pendingAIActivitySuggestions.forEach((activity, index) => {
    const row = document.createElement('article');
    row.className = 'ai-route-preview-item ai-suggestion-preview-item';
    const order = document.createElement('span');
    order.className = 'ai-route-preview-order';
    order.textContent = String(index + 1);
    const content = document.createElement('div');
    const heading = document.createElement('div');
    heading.className = 'ai-route-preview-item-heading';
    const title = document.createElement('strong');
    title.textContent = activity.title;
    const timing = document.createElement('span');
    timing.textContent = `${activity.date} · ${activity.time || '--:--'}`;
    heading.append(title, timing);
    const location = document.createElement('p');
    location.className = 'ai-create-preview-location';
    location.textContent = activity.location;
    const meta = document.createElement('div');
    meta.className = 'ai-suggestion-meta';
    if (activity.rating) {
      const rating = document.createElement('span');
      rating.className = 'ai-suggestion-rating';
      rating.textContent = `★ ${Number(activity.rating).toFixed(1)}${activity.googleReviewCount ? ` · ${Number(activity.googleReviewCount).toLocaleString()} reviews` : ''}`;
      meta.appendChild(rating);
    }
    const vibe = document.createElement('p');
    vibe.className = 'ai-suggestion-vibe';
    vibe.textContent = activity.visitorVibe || activity.reviewReason || activity.whyFavorite || activity.remarks;
    content.append(heading, location);
    if (meta.childElementCount) content.appendChild(meta);
    if (vibe.textContent) content.appendChild(vibe);
    if (activity.reachabilityWarning) {
      const warning = document.createElement('p');
      warning.className = 'ai-reachability-warning';
      warning.textContent = activity.reachabilityWarning;
      content.appendChild(warning);
    }
    row.append(order, content);
    aiRoutePreviewList.appendChild(row);
  });
  aiRoutePreview.classList.remove('hidden');
  applyAIRouteBtn.classList.remove('hidden');
}

function renderAIReferencePlaceList() {
  aiRoutePreviewList.innerHTML = '';
  if (!pendingAIReferencePlaceList?.length) return;
  aiPreviewTitle.textContent = state.language === 'zh' ? '附件中的已儲存地點' : 'Saved places from attachment';
  aiRoutePreviewSummary.textContent = state.language === 'zh'
    ? `${pendingAIReferencePlaceList.length} 個地點`
    : `${pendingAIReferencePlaceList.length} places`;
  pendingAIReferencePlaceList.forEach((place, index) => {
    const row = document.createElement('article');
    row.className = 'ai-route-preview-item ai-suggestion-preview-item';
    const order = document.createElement('span');
    order.className = 'ai-route-preview-order';
    order.textContent = String(index + 1);
    const content = document.createElement('div');
    const heading = document.createElement('div');
    heading.className = 'ai-route-preview-item-heading';
    const title = document.createElement('strong');
    title.textContent = place.location || place.title;
    heading.appendChild(title);
    const address = document.createElement('p');
    address.className = 'ai-create-preview-location';
    address.textContent = place.address || (state.language === 'zh' ? '附件未提供地址' : 'No address in attachment');
    const details = document.createElement('p');
    details.textContent = place.description || '';
    content.append(heading, address);
    if (details.textContent) content.appendChild(details);
    const metrics = document.createElement('div');
    metrics.className = 'ai-route-preview-metrics';
    const evidence = document.createElement('span');
    evidence.textContent = place.googlePlaceReason || (state.language === 'zh' ? '來自附件' : 'From attachment');
    metrics.appendChild(evidence);
    const actions = document.createElement('div');
    actions.className = 'ai-reference-place-actions';
    const mapUrl = place.naverUrl || place.googleMapsUrl;
    if (mapUrl) {
      const mapsLink = document.createElement('a');
      mapsLink.className = 'ai-reference-place-button ai-reference-map-button';
      mapsLink.href = mapUrl;
      mapsLink.target = '_blank';
      mapsLink.rel = 'noopener noreferrer';
      const mapIcon = document.createElement('i');
      mapIcon.dataset.lucide = 'map-pin';
      mapIcon.setAttribute('aria-hidden', 'true');
      mapsLink.append(mapIcon, document.createTextNode(place.naverUrl ? 'Naver Maps' : (state.language === 'zh' ? 'Google 地圖' : 'Google Maps')));
      actions.appendChild(mapsLink);
    }
    // Add a Google -> Naver cross-reference pill: copies name/address and opens Naver search
    if (!place.naverUrl && (place.location || place.address || place.name || place.googleMapsUrl)) {
      const crossLink = document.createElement('button');
      crossLink.type = 'button';
      crossLink.className = 'ai-reference-place-button ai-reference-google-to-naver';
      crossLink.title = state.language === 'zh'
        ? '從 Google 擷取名稱與地址並在 Naver 地圖搜尋' : 'Copy Google name/address and search on Naver Maps';
      const crossIcon = document.createElement('i');
      crossIcon.dataset.lucide = 'globe';
      crossIcon.setAttribute('aria-hidden', 'true');
      crossLink.append(crossIcon, document.createTextNode(state.language === 'zh' ? 'Google → Naver' : 'Google → Naver'));
      crossLink.addEventListener('click', () => {
        const query = (place.address || place.formatted_address || place.location || place.name || '').trim();
        if (!query) return;
        const naverSearch = `https://map.naver.com/v5/search/${encodeURIComponent(query)}`;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(query);
        } catch (e) {
          // ignore clipboard failures
        }
        window.open(naverSearch, '_blank', 'noopener');
      });
      actions.appendChild(crossLink);
    }
    const addButton = document.createElement('button');
    addButton.className = 'ai-reference-place-button ai-reference-add-button';
    addButton.type = 'button';
    const addIcon = document.createElement('i');
    addIcon.dataset.lucide = 'calendar-plus';
    addIcon.setAttribute('aria-hidden', 'true');
    const tripDays = getTripDays();
    const activityDate = tripDays[selectedDayIndex] || tripDays[0] || state.tripStartDate || aiPlannerStartDate.value;
    const isAlreadyAdded = state.activities.some((activity) => activity.date === activityDate
      && String(activity.location || '').toLocaleLowerCase() === String(place.location || '').toLocaleLowerCase());
    addButton.disabled = isAlreadyAdded || !activityDate;
    addButton.append(addIcon, document.createTextNode(isAlreadyAdded
      ? (state.language === 'zh' ? '已新增' : 'Added')
      : (state.language === 'zh' ? '新增活動' : 'Add activity')));
    addButton.addEventListener('click', () => {
      const activity = createAIActivity({
        ...place,
        date: activityDate,
        time: '',
        title: place.title || place.location,
        remarks: place.description || '',
      }, index);
      if (!state.tripDestination) state.tripDestination = aiPlannerDestination.value.trim();
      if (!state.tripStartDate) state.tripStartDate = aiPlannerStartDate.value || activityDate;
      if (!state.tripEndDate) state.tripEndDate = aiPlannerEndDate.value || activityDate;
      state.activities.push(activity);
      saveState();
      render();
      addButton.disabled = true;
      addButton.replaceChildren();
      const addedIcon = document.createElement('i');
      addedIcon.dataset.lucide = 'check';
      addedIcon.setAttribute('aria-hidden', 'true');
      addButton.append(addedIcon, document.createTextNode(state.language === 'zh' ? '已新增' : 'Added'));
      window.MorphiconsIcons?.render(addButton);
      aiPlannerStatus.textContent = state.language === 'zh'
        ? `${place.location || place.title} 已新增至 ${activityDate}。`
        : `${place.location || place.title} added to ${activityDate}.`;
    });
    actions.appendChild(addButton);
    content.append(metrics, actions);
    row.append(order, content);
    aiRoutePreviewList.appendChild(row);
  });
  aiRoutePreview.classList.remove('hidden');
  applyAIRouteBtn.classList.add('hidden');
  window.MorphiconsIcons?.render(aiRoutePreviewList);
}

function applyOptimizedActivityOrder(activities, routePreview) {
  const previewById = new Map(routePreview.map((item, index) => [item.id, { ...item, order: index }]));
  activities.forEach((activity) => {
    delete activity.aiRouteNote;
    const preview = previewById.get(activity.id);
    if (preview) activity.time = preview.time;
  });
  activities.sort((first, second) => (
    (first.date || '').localeCompare(second.date || '')
    || (first.time || '').localeCompare(second.time || '')
    || (previewById.get(first.id)?.order ?? Number.MAX_SAFE_INTEGER)
      - (previewById.get(second.id)?.order ?? Number.MAX_SAFE_INTEGER)
  ));
}

function applyAIRoutePreview() {
  if (pendingAICreatePreview?.activities.length) {
    const { destination, startDate, endDate, activities } = pendingAICreatePreview;
    saveState();
    const tripLibrary = state.tripLibrary || [];
    const aiSearchHistory = state.aiSearchHistory || [];
    const language = state.language || 'en';
    const theme = state.theme || 'joy';
    const walletTargetCurrency = state.walletTargetCurrency || 'HKD';
    Object.keys(state).forEach((key) => delete state[key]);
    Object.assign(state, {
      tripName: `${destination} Aitinerary`, tripDestination: destination,
      tripStartDate: startDate, tripEndDate: endDate, multipleCities: false,
      cities: [], members: [], language, departureFlight: '', returnFlight: '', geocodeCache: {},
      activities: activities.map((activity, index) => createAIActivity(activity, index, destination)), bills: [], routeFees: {}, settlementLogs: [],
      walletBudget: 0, walletTargetCurrency, theme, savedRoutes: [], aiSearchHistory, tripLibrary,
      activeTripId: createTripId(),
    });
    saveState();
    selectedDayIndex = 0;
    aiPlannerPreferences.value = '';
    resizeAIPlannerPreferences();
    clearAIRoutePreview();
    aiPlannerModal.classList.add('hidden');
    setActiveAppView('itinerary');
    init();
    return;
  }
  if (pendingAIActivitySuggestions?.length) {
    state.activities.push(...pendingAIActivitySuggestions.map(createAIActivity));
    saveState();
    render();
    clearAIRoutePreview();
    aiPlannerStatus.textContent = state.language === 'zh'
      ? '活動已加入。你可以在提示中要求 Aitinerary 再優化路線。'
      : 'Activities added. You can ask Aitinerary to optimize the route next.';
    return;
  }
  if (!pendingAIRoutePreview?.length) return;
  applyOptimizedActivityOrder(state.activities, pendingAIRoutePreview);
  saveState();
  render();
  clearAIRoutePreview();
  aiPlannerStatus.textContent = state.language === 'zh' ? '最佳路線已套用至目前行程。' : 'The best route has been applied to this trip.';
}

function updateAIPlanUsage() {
  if (aiPlansUnlimited) {
    aiPlanBtn.title = state.language === 'zh' ? '此帳號已啟用開發測試無限額度。' : 'Unlimited Aitinerary usage is enabled for this development tester.';
    aiPlanUsageBadge.textContent = state.language === 'zh' ? '無限' : 'Unlimited';
    aiPlannerUsageRemaining.textContent = state.language === 'zh' ? '無限測試額度' : 'Unlimited tester access';
    aiPlannerUsageReset.textContent = state.language === 'zh' ? '開發測試帳號不計入每日額度' : 'Development calls do not use the daily quota';
    return;
  }
  if (!Number.isInteger(aiPlansRemaining)) return;
  aiPlanBtn.title = state.language === 'zh'
    ? `今天還可產生 ${aiPlansRemaining} 次行程；於 UTC 00:00 重設。`
    : `${aiPlansRemaining} Aitinerary plans remaining today; resets at 00:00 UTC.`;
  aiPlanUsageBadge.textContent = state.language === 'zh' ? `剩 ${aiPlansRemaining} 次` : `${aiPlansRemaining} left`;
  aiPlannerUsageRemaining.textContent = state.language === 'zh'
    ? `今天剩餘 ${aiPlansRemaining} / 5 次`
    : `${aiPlansRemaining} of 5 plans remaining`;
  aiPlannerUsageReset.textContent = state.language === 'zh' ? '每日 UTC 00:00 重設' : 'Resets daily at 00:00 UTC';
}

function createAIActivity(activity, index, destination = '') {
  return {
    id: `${Date.now().toString(36)}ai${index}${Math.random().toString(36).slice(2, 6)}`,
    date: activity.date,
    time: activity.time || '',
    title: activity.title,
    category: inferActivityCategory(activity.placeTypes, inferActivityCategory(activity.category)),
    location: activity.location || '',
    rating: activity.rating || '',
    description: activity.description || '',
    expense: '',
    remarks: activity.remarks || '',
    aiRecommendationNote: activity.visitorVibe || activity.reviewReason || activity.whyFavorite || '',
    paidBy: '',
    billMember: '',
    settled: false,
    settledMembers: [],
    paymentMethod: 'cash',
    cardNetwork: '',
    cardMarkup: 0,
    address: activity.address || activity.description || '',
    placeId: activity.placeId || '',
    latitude: Number.isFinite(activity.latitude) ? activity.latitude : undefined,
    longitude: Number.isFinite(activity.longitude) ? activity.longitude : undefined,
    googleReviewCount: Number(activity.googleReviewCount) || 0,
    mapProvider: isKoreaDestination(destination || getCityForDate(activity.date)) ? 'naver' : 'google',
    naverPlaceName: activity.naverPlaceName || '',
    naverUrl: activity.naverUrl || '',
    shoppingItems: [],
    upfrontPaymentTitle: '',
    bookingDetails: '',
    contactDetails: '',
    flightNumber: '',
    flightDeparture: '',
    flightArrival: '',
    flightArrivalDate: '',
    flightArrivalTime: '',
    departureTerminal: '',
    departureGate: '',
    arrivalTerminal: '',
    arrivalGate: '',
  };
}

function isSavedPlaceListRequest(prompt) {
  if (!aiReferencePlaces.length) return false;
  const normalized = String(prompt || '').toLocaleLowerCase();
  const requestsListing = /\b(list|show|display|extract|identify|find)\b/.test(normalized)
    || /(列出|顯示|展示|提取|識別|找出)/.test(normalized);
  const mentionsPlaces = /\b(place|places|location|locations|saved list|json|attachment|attached)\b/.test(normalized)
    || /(地點|位置|清單|列表|附件)/.test(normalized);
  return requestsListing && mentionsPlaces;
}

function isRouteOptimizationRequest(prompt) {
  const normalized = String(prompt || '').toLocaleLowerCase();
  return /\b(optimi[sz]e|reorder|rearrange|route|routing|travel time|backtrack|efficient order)\b/.test(normalized)
    || /(優化|最佳化|重新排序|重排行程|路線|交通時間|移動時間|減少折返|順路)/.test(normalized);
}

function requestTravelTimeMatrix(origins, destinations, mode) {
  return new Promise((resolve) => {
    if (!window.google?.maps?.DistanceMatrixService || !origins.length || !destinations.length) {
      resolve([]);
      return;
    }
    const service = new google.maps.DistanceMatrixService();
    const request = {
      origins: origins.map((activity) => activity.address || `${activity.location}, ${getCityForDate(activity.date)}`),
      destinations: destinations.map((activity) => activity.address || `${activity.location}, ${getCityForDate(activity.date)}`),
      travelMode: google.maps.TravelMode[mode] || google.maps.TravelMode.DRIVING,
      unitSystem: google.maps.UnitSystem.METRIC,
    };
    const firstActivity = origins.slice().sort((first, second) => (first.time || '').localeCompare(second.time || ''))[0];
    const departureTime = new Date(`${firstActivity.date}T${firstActivity.time || '09:00'}:00`);
    if (mode === 'DRIVING' && departureTime > new Date()) request.drivingOptions = { departureTime };
    if (mode === 'TRANSIT' && departureTime > new Date()) request.transitOptions = { departureTime };
    service.getDistanceMatrix(request, (response, status) => {
      if (status !== 'OK' || !response?.rows) {
        resolve([]);
        return;
      }
      const legs = [];
      response.rows.forEach((row, fromIndex) => {
        row.elements.forEach((element, toIndex) => {
          if (origins[fromIndex].id === destinations[toIndex].id || element.status !== 'OK' || !element.duration?.value) return;
          legs.push({
            fromId: origins[fromIndex].id,
            toId: destinations[toIndex].id,
            durationMinutes: Math.max(1, Math.round(element.duration.value / 60)),
            distanceMeters: Number(element.distance?.value) || 0,
            mode,
          });
        });
      });
      resolve(legs);
    });
  });
}

async function requestKoreaRoutes(mode, stops, pairs = [], travelMode = 'DRIVING') {
  if (!window.itinerarySync?.isConfigured()) return null;
  const stopRevisions = new Map(stops.map((activity) => [activity.id, getActivityLocationRevision(activity)]));
  try {
    await window.itinerarySync.authenticate();
    const getKoreaRoutes = firebase.app().functions('asia-east2').httpsCallable('getKoreaRoutes');
    const result = await getKoreaRoutes({
      mode,
      travelMode,
      stops: stops.map((activity) => {
        const cached = state.geocodeCache[`korea:${activity.address || activity.location}`];
        return {
          id: activity.id,
          title: activity.title,
          location: activity.location,
          address: activity.address || activity.description || '',
          city: getCityForDate(activity.date) || state.tripDestination,
          latitude: Number.isFinite(activity.latitude) ? activity.latitude : cached?.lat,
          longitude: Number.isFinite(activity.longitude) ? activity.longitude : cached?.lng,
        };
      }),
      pairs,
    });
    const data = result.data || null;
    (data?.stops || []).forEach((stop) => {
      const activity = stops.find((candidate) => candidate.id === stop.id);
      if (!activity || getActivityLocationRevision(activity) !== stopRevisions.get(stop.id)
        || !Number.isFinite(stop.latitude) || !Number.isFinite(stop.longitude)) return;
      state.geocodeCache[`korea:${activity.address || activity.location}`] = {
        lat: stop.latitude,
        lng: stop.longitude,
      };
      activity.latitude = stop.latitude;
      activity.longitude = stop.longitude;
      if (stop.address) {
        activity.address = stop.address;
        activity.description = stop.address;
      }
    });
    if (data?.stops?.length) saveState();
    return data;
  } catch (error) {
    console.error('Korea route lookup failed', error);
    return null;
  }
}

function getActivityLocationRevision(activity) {
  return [
    activity?.date,
    activity?.title,
    activity?.location,
    activity?.address,
    activity?.description,
    activity?.koreaCoordinateSource,
  ].map((value) => String(value || '')).join('\u0000');
}

async function buildAITravelTimeMatrix(activities) {
  const mode = routeModeSelect.value || 'DRIVING';
  const byDate = new Map();
  activities.forEach((activity) => {
    if (!byDate.has(activity.date)) byDate.set(activity.date, []);
    byDate.get(activity.date).push(activity);
  });
  const legs = [];
  for (const dayActivities of byDate.values()) {
    if (dayActivities.length < 2) continue;
    if (getMapProviderForDate(dayActivities[0].date) === 'naver') {
      const result = await requestKoreaRoutes('matrix', dayActivities, [], mode);
      legs.push(...(Array.isArray(result?.legs) ? result.legs : []));
      continue;
    }
    if (!mapsApiLoaded || !window.google?.maps?.DistanceMatrixService) continue;
    const chunks = [];
    for (let index = 0; index < dayActivities.length; index += 10) chunks.push(dayActivities.slice(index, index + 10));
    for (const origins of chunks) {
      for (const destinations of chunks) {
        legs.push(...await requestTravelTimeMatrix(origins, destinations, mode));
      }
    }
  }
  return legs;
}

function optimizeRouteOrder(activities, travelTimeLegs) {
  const legCosts = new Map(travelTimeLegs.map((leg) => [`${leg.fromId}:${leg.toId}`, Number(leg.durationMinutes) || Infinity]));
  const getCost = (from, to) => legCosts.get(`${from.id}:${to.id}`) ?? Infinity;
  const routeCost = (route, start = null, end = null) => {
    const stops = [start, ...route, end].filter(Boolean);
    return stops.slice(1).reduce((total, stop, index) => total + getCost(stops[index], stop), 0);
  };
  const nearestNeighbor = (stops, start = null, firstStop = null) => {
    const remaining = stops.slice();
    const route = [];
    let current = start;
    if (!current) {
      const firstIndex = firstStop ? remaining.findIndex((stop) => stop.id === firstStop.id) : 0;
      current = remaining.splice(Math.max(0, firstIndex), 1)[0];
    }
    if (!start && current) route.push(current);
    while (remaining.length) {
      let nearestIndex = 0;
      let nearestCost = getCost(current, remaining[0]);
      for (let index = 1; index < remaining.length; index += 1) {
        const cost = getCost(current, remaining[index]);
        if (cost < nearestCost) {
          nearestCost = cost;
          nearestIndex = index;
        }
      }
      current = remaining.splice(nearestIndex, 1)[0];
      route.push(current);
    }
    return route;
  };
  const refineWithTwoOpt = (initialRoute, start = null, end = null) => {
    let route = initialRoute.slice();
    let improved = true;
    const firstReversibleIndex = start ? 0 : 1;
    while (improved) {
      improved = false;
      const currentCost = routeCost(route, start, end);
      for (let first = firstReversibleIndex; first < route.length - 1 && !improved; first += 1) {
        for (let last = first + 1; last < route.length; last += 1) {
          const candidate = [
            ...route.slice(0, first),
            ...route.slice(first, last + 1).reverse(),
            ...route.slice(last + 1),
          ];
          if (routeCost(candidate, start, end) < currentCost) {
            route = candidate;
            improved = true;
            break;
          }
        }
      }
    }
    return route;
  };
  const optimizeSegment = (segment, start, end) => {
    if (segment.length < 2) return segment;
    const startCandidates = start ? [null] : segment;
    return startCandidates.reduce((bestRoute, firstStop) => {
      const candidate = refineWithTwoOpt(nearestNeighbor(segment, start, firstStop), start, end);
      return !bestRoute || routeCost(candidate, start, end) < routeCost(bestRoute, start, end)
        ? candidate
        : bestRoute;
    }, null);
  };
  const byDate = new Map();
  activities.forEach((activity) => {
    if (!byDate.has(activity.date)) byDate.set(activity.date, []);
    byDate.get(activity.date).push(activity);
  });
  const optimized = [];
  [...byDate.keys()].sort().forEach((date) => {
    const day = byDate.get(date).slice().sort((first, second) => (first.time || '').localeCompare(second.time || ''));
    const timeSlots = day.map((activity) => activity.time || '');
    const ordered = [];
    let segment = [];
    let previousAnchor = null;
    day.forEach((activity) => {
      if (activity.category !== 'flight') {
        segment.push(activity);
        return;
      }
      ordered.push(...optimizeSegment(segment, previousAnchor, activity), activity);
      segment = [];
      previousAnchor = activity;
    });
    ordered.push(...optimizeSegment(segment, previousAnchor, null));
    optimized.push(...ordered.map((activity, index) => ({
      ...activity,
      time: activity.category === 'flight' ? activity.time : timeSlots[index],
    })));
  });
  return optimized;
}

aiPlannerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const startDate = aiPlannerStartDate.value;
  const endDate = aiPlannerEndDate.value;
  const tripLength = Math.floor((Date.parse(`${endDate}T00:00:00Z`) - Date.parse(`${startDate}T00:00:00Z`)) / 86400000) + 1;
  if (!Number.isFinite(tripLength) || tripLength < 1 || tripLength > 14) {
    aiPlannerStatus.textContent = state.language === 'zh' ? '請選擇 1 至 14 天的日期範圍。' : 'Choose a date range between 1 and 14 days.';
    return;
  }
  const currentActivities = state.activities.filter((activity) => activity.id && activity.date && activity.title && activity.location);
  const plannerMapProvider = isKoreaDestination(aiPlannerDestination.value.trim()) ? 'naver' : 'google';
  clearAIRoutePreview();
  generateAIPlanBtn.disabled = true;
  closeAIPlannerBtn.disabled = true;
  aiPlannerStatus.textContent = state.language === 'zh' ? 'Aitinerary 正在理解你的要求並選擇合適的操作。' : 'Aitinerary is interpreting your request and choosing the right action.';
  setAIThinking(true);
  setAitineraryAskButton(true);
  try {
    if (isSavedPlaceListRequest(aiPlannerPreferences.value)) {
      aiPlannerStatus.textContent = state.language === 'zh' ? '正在整理附件中的所有地點…' : 'Preparing every place from the attachment…';
      pendingAIReferencePlaceList = await verifyAttachedReferencePlaces(aiPlannerDestination.value.trim());
      renderAIReferencePlaceList();
      aiPlannerStatus.textContent = state.language === 'zh'
        ? `已列出附件中的全部 ${pendingAIReferencePlaceList.length} 個地點。`
        : `Listed all ${pendingAIReferencePlaceList.length} places from the attachment.`;
      return;
    }
    if (!window.itinerarySync?.isConfigured()) throw new Error('Firebase is not configured');
    await window.itinerarySync.authenticate();
    const travelTimeLegs = isRouteOptimizationRequest(aiPlannerPreferences.value) && currentActivities.length >= 2
      ? await buildAITravelTimeMatrix(currentActivities)
      : [];
    if (travelTimeLegs.length) {
      const mapServiceName = plannerMapProvider === 'naver' ? 'Naver-compatible Korea route' : 'Google Maps';
      aiPlannerStatus.textContent = state.language === 'zh'
        ? `已比較 ${travelTimeLegs.length} 條${plannerMapProvider === 'naver' ? '韓國地圖' : ' Google Maps'}移動時間，正在優化旅遊體驗…`
        : `Compared ${travelTimeLegs.length} ${mapServiceName} travel times. Optimizing the travel experience…`;
    }
    const generateItinerary = firebase.app().functions('asia-east2').httpsCallable('generateItinerary');
    const result = await generateItinerary({
      mode: 'assistant',
      destination: aiPlannerDestination.value.trim(),
      startDate,
      endDate,
      preferences: aiPlannerPreferences.value.trim(),
      language: state.language || 'en',
      mapProvider: plannerMapProvider,
      activities: currentActivities,
      referencePlaces: aiReferencePlaces,
      travelTimeLegs,
    });
    setAIUsage(result.data?.usage || {});
    const action = result.data?.action || 'create-plan';
    if (action === 'optimize-route') {
      let optimizedActivities = Array.isArray(result.data?.optimizedActivities) ? result.data.optimizedActivities : [];
      if (optimizedActivities.length < 2) throw new Error('No optimized route returned');
      const currentById = new Map(currentActivities.map((activity) => [activity.id, activity]));
      optimizedActivities = optimizeRouteOrder(optimizedActivities.map((activity) => ({
        ...currentById.get(activity.id),
        ...activity,
      })), travelTimeLegs).map((activity) => ({
        id: activity.id,
        time: activity.time,
        routeNote: activity.routeNote,
      }));
      aiPlannerStatus.textContent = plannerMapProvider === 'naver'
        ? (state.language === 'zh' ? '正在用韓國地圖驗證距離與交通時間。' : 'Verifying distances and travel times with Korea map data.')
        : (state.language === 'zh' ? '正在用 Google Maps 驗證距離與交通時間。' : 'Verifying distances and travel times with Google Maps.');
      pendingAIRoutePreview = await buildAIRoutePreview(optimizedActivities);
      renderAIRoutePreview();
      saveAISearchHistory(action);
    } else if (action === 'recommend-activities') {
      const suggestions = Array.isArray(result.data?.recommendedActivities) ? result.data.recommendedActivities : [];
      aiPlannerStatus.textContent = plannerMapProvider === 'naver'
        ? (state.language === 'zh' ? '正在用韓國地圖驗證推薦地點。' : 'Verifying recommendations with Korea map data.')
        : (state.language === 'zh' ? '正在用 Google Maps 驗證推薦地點。' : 'Verifying recommendations with Google Maps.');
      const verifiedSuggestions = await verifyAIActivityPlaces(suggestions, aiPlannerDestination.value.trim());
      const existingActivities = currentActivities.map((activity) => ({ ...activity }));
      const taggedSuggestions = verifiedSuggestions.map((activity) => ({ ...activity, _aiSuggestion: true }));
      const reachableActivities = await verifyAIDailyReachability([...existingActivities, ...taggedSuggestions], aiPlannerDestination.value.trim(), true);
      pendingAIActivitySuggestions = reachableActivities
        .filter((activity) => activity._aiSuggestion)
        .map((activity) => {
          const suggestion = { ...activity };
          delete suggestion._aiSuggestion;
          return suggestion;
        });
      if (!pendingAIActivitySuggestions.length) throw new Error('No recommendations returned');
      renderAIActivitySuggestions();
      saveAISearchHistory(action);
    } else {
      const generatedActivities = Array.isArray(result.data?.activities) ? result.data.activities : [];
      aiPlannerStatus.textContent = plannerMapProvider === 'naver'
        ? (state.language === 'zh' ? '正在用韓國地圖驗證每個地點。' : 'Verifying every place with Korea map data.')
        : (state.language === 'zh' ? '正在用 Google Maps 驗證每個地點。' : 'Verifying every place with Google Maps.');
      let verifiedActivities = await verifyAIActivityPlaces(generatedActivities, aiPlannerDestination.value.trim());
      verifyAIDailyMeals(verifiedActivities, startDate, endDate);
      const routableActivities = verifiedActivities.map((activity, index) => ({ ...activity, id: `ai-route-${index}` }));
      aiPlannerStatus.textContent = state.language === 'zh' ? '正在使用最近鄰與 2-opt 比較每日路線。' : 'Optimizing each day with nearest-neighbor and 2-opt.';
      const generatedTravelTimeLegs = await buildAITravelTimeMatrix(routableActivities);
      if (generatedTravelTimeLegs.length) verifiedActivities = optimizeRouteOrder(routableActivities, generatedTravelTimeLegs);
      const activities = await verifyAIDailyReachability(verifiedActivities, aiPlannerDestination.value.trim(), false, plannerMapProvider);
      if (!activities.length) throw new Error('No activities returned');
      pendingAICreatePreview = {
        destination: aiPlannerDestination.value.trim(),
        startDate,
        endDate,
        activities: activities.slice().sort((first, second) => first.date.localeCompare(second.date) || first.time.localeCompare(second.time)),
      };
      renderAICreatePreview();
      saveAISearchHistory('create-plan');
    }
    aiPlannerStatus.textContent = state.language === 'zh' ? '預覽已產生。確認內容後再套用。' : 'Preview ready. Review it before applying anything.';
  } catch (error) {
    console.error('AI itinerary generation failed', error);
    const rateLimited = error.code === 'functions/resource-exhausted';
    const localProcessingError = !String(error.code || '').startsWith('functions/');
    if (rateLimited) {
      aiPlansRemaining = 0;
      updateAIPlanUsage();
    }
    aiPlannerStatus.textContent = rateLimited
      ? (state.language === 'zh' ? '今天的 5 次 Aitinerary 規劃已用完，將於 UTC 00:00 重設。' : 'Today’s 5 Aitinerary plans are used. The limit resets at 00:00 UTC.')
      : localProcessingError && error.message
        ? (state.language === 'zh' ? `預覽處理失敗：${error.message}` : `Could not prepare the preview: ${error.message}`)
      : (state.language === 'zh' ? '無法產生行程。請確認 Firebase Functions 與 Vertex AI 已啟用。' : 'Could not generate the plan. Check Firebase Functions and Vertex AI access.');
  } finally {
    setAIThinking(false);
    generateAIPlanBtn.disabled = false;
    closeAIPlannerBtn.disabled = false;
    setAitineraryAskButton(false);
  }
});

closeActivityModalBtn.addEventListener('click', () => {
  closeActivityModal();
});

activityModalOverlay.addEventListener('click', (e) => {
  if (e.target === activityModalOverlay) {
    closeActivityModal();
  }
});

document.getElementById('activityToggleOpeningHours').addEventListener('click', () => {
  currentPlaceOpeningHoursEnabled = !currentPlaceOpeningHoursEnabled;
  updateOpeningHoursUI();
});

// Attachment Event Listeners
const fileInput = document.getElementById('activityAttachmentFileInput');
document.getElementById('activityAddAttachmentBtn').addEventListener('click', () => {
  fileInput.click();
});
// Upload attachment to Firebase Storage (if Firebase configured) or fallback to DataURL for local-only use.
async function uploadAttachmentFile(file) {
  if (!file) throw new Error('No file');
  // Enforce client size limit
  if (file.size > 8 * 1024 * 1024) {
    throw new Error(state.language === 'zh' ? '請上傳小於 8MB 的檔案。' : 'Please upload a file smaller than 8MB.');
  }

  // If Firebase Storage is available and configured, upload and return download URL.
  try {
    if (window.itinerarySync && window.itinerarySync.isConfigured && window.itinerarySync.isConfigured()) {
      // Ensure Firebase app is initialized & authenticated
      await window.itinerarySync.authenticate();
      if (!window.firebase?.storage) throw new Error('Firebase Storage unavailable');
      const storage = window.firebase.storage();
      const basePath = `attachments/${state.activeTripId || 'unsaved'}`;
      const safeName = `${Date.now().toString(36)}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const ref = storage.ref(`${basePath}/${safeName}`);
      const uploadTaskSnapshot = await ref.put(file);
      const downloadUrl = await ref.getDownloadURL();
      return { downloadUrl, storagePath: uploadTaskSnapshot.ref.fullPath };
    }
  } catch (err) {
    console.warn('Storage upload failed, falling back to client DataURL', err);
  }

  // Fallback: read as DataURL (not recommended for large files or cloud sync)
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = function(event) {
      resolve({ downloadUrl: event.target.result, storagePath: '' });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

fileInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    // show temporary UI feedback
    const addBtn = document.getElementById('activityAddAttachmentBtn');
    const prevText = addBtn?.textContent;
    if (addBtn) addBtn.textContent = state.language === 'zh' ? '上傳中…' : 'Uploading…';
    const result = await uploadAttachmentFile(file);
    currentAttachmentBase64 = result.downloadUrl || '';
    currentAttachmentFileType = file.type;
    currentAttachmentFileName = file.name;
    currentAttachmentStoragePath = result.storagePath || '';
    updateOpeningHoursUI();
    if (addBtn) addBtn.textContent = prevText;
  } catch (err) {
    alert(err.message || (state.language === 'zh' ? '上傳失敗' : 'Upload failed'));
    fileInput.value = '';
    const addBtn = document.getElementById('activityAddAttachmentBtn');
    if (addBtn) addBtn.textContent = state.language === 'zh' ? '上傳檔案 (PDF/影像)' : 'Upload File (PDF/Image)';
  }
});

document.getElementById('activityDeleteAttachmentBtn').addEventListener('click', () => {
  currentAttachmentBase64 = '';
  currentAttachmentFileType = '';
  currentAttachmentFileName = '';
  fileInput.value = '';
  updateOpeningHoursUI();
});

// modal enlargement triggers
const attachmentViewerModal = document.getElementById('attachmentViewerModal');
const closeAttachmentViewerBtn = document.getElementById('closeAttachmentViewerBtn');
const attachmentViewerContent = document.getElementById('attachmentViewerContent');

function closeAttachmentViewer() {
  attachmentViewerModal.classList.add('hidden');
  attachmentViewerModal.style.display = 'none';
  attachmentViewerContent.innerHTML = '';
}

closeAttachmentViewerBtn.addEventListener('click', closeAttachmentViewer);
attachmentViewerModal.addEventListener('click', (e) => {
  if (e.target === attachmentViewerModal) closeAttachmentViewer();
});

function enlargeAttachment(base64, type, name) {
  attachmentViewerContent.innerHTML = '';
  if (!base64) return;
  
  if (type.startsWith('image/')) {
    const img = document.createElement('img');
    img.src = base64;
    img.style.maxWidth = '100%';
    img.style.maxHeight = '70vh';
    img.style.objectFit = 'contain';
    img.style.borderRadius = '12px';
    img.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
    attachmentViewerContent.appendChild(img);
  } else if (type === 'application/pdf') {
    const iframe = document.createElement('iframe');
    iframe.src = base64;
    iframe.style.width = '100%';
    iframe.style.height = '70vh';
    iframe.style.border = 'none';
    iframe.style.borderRadius = '12px';
    attachmentViewerContent.appendChild(iframe);
  } else {
    // fallback view download link
    const link = document.createElement('a');
    link.href = base64;
    link.download = name || 'attachment';
    link.className = 'btn-primary';
    link.textContent = state.language === 'zh' ? '下載附件' : 'Download Attachment';
    attachmentViewerContent.appendChild(link);
  }
  
  const titleEl = document.getElementById('attachmentViewerTitle');
  if (titleEl) titleEl.textContent = name || (state.language === 'zh' ? '查看附件' : 'Attachment Viewer');
  
  attachmentViewerModal.classList.remove('hidden');
  attachmentViewerModal.style.display = 'flex';
}

function openActivityModal(activity = null) {
  editingActivityId = activity?.id || null;
  currentPlaceAddress = activity?.address || '';
  currentPlaceId = activity?.placeId || '';
  currentPlaceCoordinates = Number.isFinite(activity?.latitude) && Number.isFinite(activity?.longitude)
    ? { lat: activity.latitude, lng: activity.longitude }
    : null;
  currentNaverPlaceName = activity?.naverPlaceName || getLegacyNaverSearchName(activity?.naverUrl) || '';
  currentNaverUrl = activity?.naverUrl || '';
  currentGoogleReviewCount = Number(activity?.googleReviewCount) || 0;
  currentPlaceWebsite = activity?.website || '';
  currentPlaceOpeningHours = activity?.openingHours || null;
  currentPlaceOpeningHoursEnabled = Boolean(activity?.enableOpeningHours);
  // Attachment state fields
  currentAttachmentBase64 = activity?.attachmentBase64 || '';
  currentAttachmentFileType = activity?.attachmentFileType || '';
  currentAttachmentFileName = activity?.attachmentFileName || '';
  currentAttachmentStoragePath = activity?.attachmentStoragePath || '';
  
  shoppingItemsDraft = activity?.shoppingItems ? activity.shoppingItems.map((item) => ({ ...item })) : [];
  activityForm.reset();
  populateExpenseCurrencyOptions(activityExpenseCurrencyInput, getExpenseCurrency(activity?.expense) || getCurrencyForDestination(getCityForDate(activity?.date || getTripDays()[selectedDayIndex])));
  populatePayerOptions(activityPaidByInput, activity?.paidBy || '');
  populateMemberOptions(activityBillMemberInput, activity?.billMember || '');
  updateActivityExpenseHint(activity?.date || getTripDays()[selectedDayIndex]);
  document.getElementById('activityModalTitle').textContent = editingActivityId ? t('editItem') : t('addItem').replace(/^\+ /, '');
  document.getElementById('activitySubmitBtn').textContent = editingActivityId ? t('saveItem') : t('addItem');
  toggleFlightDetails(activity?.category || 'flight');
  toggleShoppingDetails(activity?.category || 'flight');
  toggleBookingDetails(activity?.category || 'flight');
  renderShoppingEditor();
  const days = getTripDays();
  const selectedDate = days[selectedDayIndex];

  // Initialize datepicker based on the activity category (or select single mode if creating new)
  const initialCategory = activity?.category || 'other';
  initActivityDatePicker(initialCategory === 'hotel' ? 'range' : 'single');

  if (activity) {
    document.getElementById('activityDate').value = activity.date || '';
    document.getElementById('activityTime').value = activity.time || '';
    document.getElementById('activityTitle').value = activity.title || '';
    document.getElementById('activityCategory').value = activity.category || 'other';
    if (activity.category === 'hotel') {
      if (activity.checkIn) {
        activityDatePicker.setDate([activity.checkIn, activity.checkOut].filter(Boolean));
      } else {
        activityDatePicker.setDate([activity.date].filter(Boolean));
      }
    } else {
      activityDatePicker.setDate([activity.date].filter(Boolean));
    }
    document.getElementById('activityLocation').value = activity.location || '';
    document.getElementById('activityRating').value = activity.rating || '';
    document.getElementById('activityDescription').value = activity.address || activity.description || '';
    activityMapProviderInput.value = activity.mapProvider || getMapProviderForDate(activity.date);
    document.getElementById('activityUpfrontPaymentTitle').value = activity.upfrontPaymentTitle || '';
    document.getElementById('activityBookingDetails').value = activity.bookingDetails || '';
    document.getElementById('activityContactDetails').value = activity.contactDetails || '';
    document.getElementById('activityExpense').value = activity.expense || '';
    activityExpenseCurrencyInput.value = getExpenseCurrency(activity.expense) || activityExpenseCurrencyInput.value;
    activityPaidByInput.value = activity.paidBy || '';
    activityBillMemberInput.value = activity.billMember || '';
    activityPaymentMethodInput.value = activity.paymentMethod || 'cash';
    activityCardNetworkInput.value = activity.cardNetwork || 'visa';
    activityCardMarkupInput.value = activity.cardMarkup !== '' && isFinite(activity.cardMarkup)
      ? activity.cardMarkup
      : getCardMarkupForNetwork(activityCardNetworkInput.value);
    toggleCardFields(activityPaymentMethodInput, activityCardNetworkField, activityCardMarkupField, activityCardRateHint);
    document.getElementById('activityRemarks').value = activity.remarks || '';
    document.getElementById('flightNumber').value = activity.flightNumber || '';
    document.getElementById('flightDeparture').value = activity.flightDeparture || '';
    document.getElementById('flightArrival').value = activity.flightArrival || '';
    document.getElementById('flightArrivalDate').value = activity.flightArrivalDate || '';
    document.getElementById('flightArrivalTime').value = activity.flightArrivalTime || '';
    document.getElementById('departureTerminal').value = activity.departureTerminal || '';
    document.getElementById('departureGate').value = activity.departureGate || '';
    document.getElementById('arrivalTerminal').value = activity.arrivalTerminal || '';
    document.getElementById('arrivalGate').value = activity.arrivalGate || '';
  } else if (selectedDate) {
    activityDatePicker.setDate(selectedDate);
    activityMapProviderInput.value = getMapProviderForDate(selectedDate);
  }
  updatePlaceAutocompleteRestrictions(document.getElementById('activityDate').value);
  activityWebsiteInput.value = currentPlaceWebsite;
  placeLookupStatus.textContent = '';
  updateOpeningHoursUI();
  
  if (!activity) toggleCardFields(activityPaymentMethodInput, activityCardNetworkField, activityCardMarkupField, activityCardRateHint);
  activityModalOverlay.classList.remove('hidden');
  document.body.classList.add('activity-modal-open');
}

function toggleFlightDetails(category) {
  flightDetails.classList.toggle('hidden', category !== 'flight');
}

function toggleShoppingDetails(category) {
  shoppingDetails.classList.toggle('hidden', category !== 'shopping');
}

function toggleBookingDetails(category) {
  // Show booking details for all categories
  bookingDetails.classList.remove('hidden');
}

function initActivityDatePicker(mode = 'single') {
  const activityDateInput = document.getElementById('activityDate');
  if (!activityDateInput) return;
  if (typeof flatpickr === 'undefined') return;

  if (activityDatePicker) {
    activityDatePicker.destroy();
    activityDatePicker = null;
  }

  try {
    activityDatePicker = flatpickr(activityDateInput, {
      mode: mode,
      locale: getActivityDateLocale(),
      dateFormat: 'Y-m-d',
      altInput: true,
      altFormat: state.language === 'zh' ? 'Y年n月j日' : 'm/d/Y',
      allowInput: true,
      // Minimal SVG Chevrons matching Shadcn UI / Radix Lucide icons
      prevArrow: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg>`,
      nextArrow: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>`,
      plugins: (typeof confirmDate !== 'undefined') ? [new confirmDate({
        confirmIcon: '',
        confirmText: state.language === 'zh' ? '套用' : 'Apply',
        showAlways: true,
        theme: 'light'
      })] : [],
      onChange: (selectedDates, dateStr, instance) => {
        activityDateInput.dispatchEvent(new Event('change'));
      },
      onReady: function(selectedDates, dateStr, instance) {
        // Setup simple cancel event binding when confirmDate plugin renders
        setTimeout(() => {
          const confirmContainer = instance.calendarContainer.querySelector('.flatpickr-confirm');
          if (confirmContainer) {
            confirmContainer.addEventListener('click', (e) => {
              if (e.target.classList.contains('flatpickr-confirm') && e.offsetX < confirmContainer.offsetWidth / 2) {
                instance.close();
              } else if (window.getComputedStyle(e.target, '::before').content !== 'none' && e.target === confirmContainer) {
                // If clicked region matches our Cancel visual button region
                instance.close();
              }
            });
          }
        }, 0);
      }
    });
  } catch (e) {
    console.warn('flatpickr init failed on activityDate', e);
  }
}

function applyLocalizedDateTimePickers() {
  if (typeof flatpickr === 'undefined') return;
  const language = state.language || 'en';
  const locale = getActivityDateLocale();
  document.querySelectorAll('input[type="date"], input[type="time"]').forEach((input) => {
    input.lang = language === 'zh' ? 'zh-TW' : 'en';
  });

  const picker = document.getElementById('activityDate')?._flatpickr;
  if (!picker) return;
  picker.set('locale', locale);
  picker.set('altFormat', language === 'zh' ? 'Y年n月j日' : 'm/d/Y');
  if (picker.altInput) picker.altInput.lang = language === 'zh' ? 'zh-TW' : 'en';
  if (picker.selectedDates.length) picker.setDate(picker.selectedDates, false);
  else picker.clear(false);
  picker.redraw();
}

function getActivityDateLocale() {
  if (state.language !== 'zh') return 'default';
  return {
    weekdays: {
      shorthand: ['日', '一', '二', '三', '四', '五', '六'],
      longhand: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
    },
    months: {
      shorthand: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      longhand: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'],
    },
    firstDayOfWeek: 1,
    ordinal: () => '日',
    rangeSeparator: ' 至 ',
    weekAbbreviation: '週',
    scrollTitle: '使用滑鼠滾輪切換',
    toggleTitle: '點擊切換 12/24 小時制',
    yearAriaLabel: '年份',
    time_24hr: true,
  };
}

function handleCategoryDatePickerSwitch(category) {
  const activityDateInput = document.getElementById('activityDate');
  if (!activityDatePicker || !activityDateInput) return;

  const currentDates = activityDatePicker.selectedDates;
  const currentMode = activityDatePicker.config.mode;

  if (category === 'hotel') {
    if (currentMode !== 'range') {
      const savedDate = currentDates[0] ? activityDatePicker.formatDate(currentDates[0], 'Y-m-d') : '';
      initActivityDatePicker('range');
      if (savedDate) {
        activityDatePicker.setDate([savedDate]);
      }
    }
  } else {
    if (currentMode !== 'single') {
      const savedDate = currentDates[0] ? activityDatePicker.formatDate(currentDates[0], 'Y-m-d') : '';
      initActivityDatePicker('single');
      if (savedDate) {
        activityDatePicker.setDate(savedDate);
      }
    }
  }
}

function convertKoreanOpeningHoursToEnglish(text) {
  if (!text) return '';
  let res = text;
  
  // Replace weekday names
  res = res.replace(/월요일/g, 'Monday');
  res = res.replace(/화요일/g, 'Tuesday');
  res = res.replace(/수요일/g, 'Wednesday');
  res = res.replace(/목요일/g, 'Thursday');
  res = res.replace(/금요일/g, 'Friday');
  res = res.replace(/토요일/g, 'Saturday');
  res = res.replace(/일요일/g, 'Sunday');

  // Replace common labels
  res = res.replace(/휴무일/g, 'Closed');
  res = res.replace(/24시간 영업/g, 'Open 24 hours');
  res = res.replace(/매일/g, 'Everyday');
  
  // Replace AM/PM designators
  // '오전 8:40' -> '8:40 AM'
  res = res.replace(/오전\s*(\d{1,2}:\d{2})/g, '$1 AM');
  res = res.replace(/오후\s*(\d{1,2}:\d{2})/g, (match, time) => {
    return time + ' PM';
  });
  
  // General fallback for just '오전' or '오후'
  res = res.replace(/오전/g, 'AM');
  res = res.replace(/오후/g, 'PM');
  
  return res;
}

function getDayOpeningHours(weekdayTextArray, dateStr) {
  if (!weekdayTextArray || !weekdayTextArray.length || !dateStr) return null;
  const parts = dateStr.split('-');
  if (parts.length !== 3) return null;
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  const dateObj = new Date(year, month, day);
  
  const daysEnglish = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayEn = daysEnglish[dateObj.getDay()];
  
  for (const text of weekdayTextArray) {
    const englishConverted = convertKoreanOpeningHoursToEnglish(text);
    if (englishConverted.toLowerCase().includes(dayEn.toLowerCase())) {
      return englishConverted;
    }
  }
  const indexMap = [6, 0, 1, 2, 3, 4, 5];
  const gIndex = dateObj.getDay();
  const rawText = weekdayTextArray[indexMap[gIndex]] || weekdayTextArray[0];
  return convertKoreanOpeningHoursToEnglish(rawText);
}

function updateOpeningHoursUI() {
  const btn = document.getElementById('activityToggleOpeningHours');
  if (!btn) return;
  const textSpan = document.getElementById('openingHoursText');
  const iconSpan = document.getElementById('openingHoursIcon');
  const preview = document.getElementById('activityHoursPreview');
  const activityDateVal = document.getElementById('activityDate').value;
  
  if (currentPlaceOpeningHoursEnabled) {
    btn.style.background = 'var(--theme-success-bg, #e8f5e9)';
    btn.style.borderColor = 'var(--theme-success, #4caf50)';
    btn.style.color = 'var(--theme-success-dark, #2e7d32)';
    if (iconSpan) iconSpan.innerHTML = '<svg class="hours-clock-icon active" viewBox="0 0 24 24" style="width: 14px; height: 14px; fill: currentColor;"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z"/></svg>';
    if (textSpan) textSpan.textContent = state.language === 'zh' ? '已啟用營業時間' : 'Opening Hours Enabled';
  } else {
    btn.style.background = '';
    btn.style.borderColor = '';
    btn.style.color = '';
    if (iconSpan) iconSpan.innerHTML = '<svg class="hours-clock-icon" viewBox="0 0 24 24" style="width: 14px; height: 14px; fill: currentColor;"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z"/></svg>';
    if (textSpan) textSpan.textContent = state.language === 'zh' ? '啟用營業時間' : 'Enable Opening Hours';
  }

  if (currentPlaceOpeningHours && currentPlaceOpeningHours.length && activityDateVal) {
    const matchedText = getDayOpeningHours(currentPlaceOpeningHours, activityDateVal);
    if (matchedText) {
      preview.style.display = 'block';
      preview.textContent = matchedText;
    } else {
      preview.style.display = 'none';
    }
  } else {
    preview.style.display = 'none';
  }

  // Update attachment indicators
  const delBtn = document.getElementById('activityDeleteAttachmentBtn');
  const nameEl = document.getElementById('activityAttachmentFileName');
  if (currentAttachmentBase64) {
    if (delBtn) delBtn.style.display = 'inline-flex';
    if (nameEl) nameEl.textContent = currentAttachmentFileName || 'Uploaded attachment';
  } else {
    if (delBtn) delBtn.style.display = 'none';
    if (nameEl) nameEl.textContent = '';
  }
}

function renderShoppingEditor() {
  shoppingItemList.innerHTML = '';
  shoppingItemsDraft.forEach((item, index) => {
    const row = document.createElement('div');
    row.className = 'shopping-item-row';
    const image = item.image ? document.createElement('img') : null;
    if (image) {
      image.src = item.image;
      image.alt = item.name;
    }
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.innerHTML = '<span class="cross-glyph" aria-hidden="true">×</span>';
    remove.addEventListener('click', () => {
      shoppingItemsDraft.splice(index, 1);
      renderShoppingEditor();
    });
    if (image) row.appendChild(image);
    const name = item.url ? document.createElement('a') : document.createElement('span');
    name.className = 'shopping-item-name';
    if (item.url) {
      name.href = item.url;
      name.target = '_blank';
      name.rel = 'noopener noreferrer';
    }
    name.textContent = item.name;
    row.appendChild(name);
    row.appendChild(remove);
    shoppingItemList.appendChild(row);
  });
}

document.getElementById('addShoppingItemBtn').addEventListener('click', addShoppingItem);
shoppingNameInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    addShoppingItem();
  }
});

async function addShoppingItem() {
  if (!shoppingNameInput.value.trim() && shoppingProductUrlInput.value.trim()) {
    await autofillProductFromUrl({
      urlInput: shoppingProductUrlInput,
      nameInput: shoppingNameInput,
      imageInput: shoppingImageInput,
      previewElement: shoppingImagePreview,
      statusElement: shoppingImageStatus,
      lookupType: 'activity',
    });
  }
  const name = shoppingNameInput.value.trim();
  const image = shoppingImageInput.value.trim();
  const url = shoppingProductUrlInput.value.trim();
  if (!name) return;
  shoppingItemsDraft.push({ name, url, image, done: false });
  shoppingNameInput.value = '';
  shoppingImageInput.value = '';
  shoppingProductUrlInput.value = '';
  shoppingImagePreview.src = '';
  shoppingImagePreview.classList.add('hidden');
  shoppingImageStatus.textContent = '';
  renderShoppingEditor();
}

function updateShoppingImagePreview(imageInput, previewElement, statusElement) {
  const image = imageInput.value.trim();
  previewElement.classList.add('hidden');
  statusElement.textContent = '';
  if (!image) return;
  previewElement.onload = () => {
    previewElement.classList.remove('hidden');
    statusElement.textContent = 'Image ready';
  };
  previewElement.onerror = () => {
    statusElement.textContent = 'Image URL could not be loaded';
  };
  previewElement.src = image;
}

function normalizeProductUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    return new URL(trimmed).href;
  } catch (error) {
    try {
      return new URL(`https://${trimmed}`).href;
    } catch (fallbackError) {
      return '';
    }
  }
}

async function fetchProductMetadata(productUrl) {
  const response = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(productUrl)}`);
  if (!response.ok) throw new Error('Product lookup failed');
  const payload = await response.json();
  if (payload.status === 'fail') throw new Error(payload.message || 'Product lookup failed');
  const data = payload.data || {};
  return {
    name: data.title || data.publisher || '',
    image: data.image?.url || data.logo?.url || '',
  };
}

async function autofillProductFromUrl({ urlInput, nameInput, imageInput, previewElement, statusElement, lookupType }) {
  const productUrl = normalizeProductUrl(urlInput.value);
  if (!productUrl) {
    statusElement.textContent = urlInput.value.trim() ? 'Enter a valid product URL' : '';
    return;
  }

  urlInput.value = productUrl;
  const lookupId = lookupType === 'haul' ? ++shoppingHaulProductLookupId : ++shoppingProductLookupId;
  statusElement.textContent = 'Looking up product...';

  try {
    const product = await fetchProductMetadata(productUrl);
    const latestLookupId = lookupType === 'haul' ? shoppingHaulProductLookupId : shoppingProductLookupId;
    if (lookupId !== latestLookupId) return;

    if (product.name && !nameInput.value.trim()) nameInput.value = product.name;
    if (product.image && !imageInput.value.trim()) {
      imageInput.value = product.image;
      updateShoppingImagePreview(imageInput, previewElement, statusElement);
    } else {
      statusElement.textContent = product.name || product.image ? 'Product info added' : 'No product details found';
    }
  } catch (error) {
    statusElement.textContent = 'Product details could not be fetched';
  }
}

shoppingImageInput.addEventListener('input', () => {
  updateShoppingImagePreview(shoppingImageInput, shoppingImagePreview, shoppingImageStatus);
});

shoppingProductUrlInput.addEventListener('change', () => {
  autofillProductFromUrl({
    urlInput: shoppingProductUrlInput,
    nameInput: shoppingNameInput,
    imageInput: shoppingImageInput,
    previewElement: shoppingImagePreview,
    statusElement: shoppingImageStatus,
    lookupType: 'activity',
  });
});

shoppingHaulImage.addEventListener('input', () => {
  updateShoppingImagePreview(shoppingHaulImage, shoppingHaulImagePreview, shoppingHaulImageStatus);
});

shoppingHaulUrl.addEventListener('change', () => {
  autofillProductFromUrl({
    urlInput: shoppingHaulUrl,
    nameInput: shoppingHaulName,
    imageInput: shoppingHaulImage,
    previewElement: shoppingHaulImagePreview,
    statusElement: shoppingHaulImageStatus,
    lookupType: 'haul',
  });
});

activityCategoryInput.addEventListener('change', () => {
  toggleFlightDetails(activityCategoryInput.value);
  toggleShoppingDetails(activityCategoryInput.value);
  toggleBookingDetails(activityCategoryInput.value);
  handleCategoryDatePickerSwitch(activityCategoryInput.value);
  renderShoppingEditor();
});

function closeActivityModal() {
  activitySubmissionId += 1;
  placeLookupRequestId += 1;
  koreaPlaceLocalizationId += 1;
  activityModalOverlay.classList.add('hidden');
  document.body.classList.remove('activity-modal-open');
}

function updateActivityExpenseHint(date) {
  const currency = getCurrencyForDestination(getCityForDate(date));
  activityExpenseInput.placeholder = `e.g. 20 ${currency} or $20`;
}

function deleteActivity(id) {
  state.activities = state.activities.filter((a) => a.id !== id);
  state.settlementLogs = (state.settlementLogs || []).filter((log) => log.entryId !== id);
  saveState();
  render();
}

function formatTime(timeStr) {
  if (!timeStr) return '';
  const [hours, minutes] = timeStr.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${displayHour}:${String(minutes).padStart(2, '0')} ${period}`;
}

// Builds one ordered, de-duplicated itinerary from every configured city period.
function getTripDays() {
  const periods = state.multipleCities
    ? state.cities
    : [{ startDate: state.tripStartDate, endDate: state.tripEndDate }];
  const daySet = new Set();

  periods.forEach((period) => {
    if (!period.startDate || !period.endDate || period.startDate > period.endDate) return;
    let cursor = new Date(period.startDate + 'T00:00:00');
    const last = new Date(period.endDate + 'T00:00:00');
    while (cursor <= last) {
      daySet.add(toISODate(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
  });

  if (!daySet.size) {
    state.activities.map((activity) => activity.date).filter(Boolean).forEach((date) => daySet.add(date));
  }
  return [...daySet].sort();
}

function getCityDaySummaries(days) {
  const totals = new Map();
  days.forEach((date) => {
    const destination = getCityForDate(date).trim();
    if (!destination) return;
    totals.set(destination, (totals.get(destination) || 0) + 1);
  });
  return [...totals].map(([destination, dayCount]) => ({ destination, dayCount }));
}

function formatCityDaySummaries(days, fallbackDestination) {
  const totalDays = days.length;
  const summaries = getCityDaySummaries(days);
  if (!summaries.length) {
    return state.language === 'zh'
      ? `${fallbackDestination}共 ${totalDays} 天`
      : `${totalDays} day${totalDays > 1 ? 's' : ''} in ${fallbackDestination}`;
  }
  return summaries
    .map(({ destination, dayCount }) => (
      state.language === 'zh'
        ? `${destination} ${dayCount} 天`
        : `${dayCount} day${dayCount > 1 ? 's' : ''} in ${destination}`
    ))
    .join(state.language === 'zh' ? ' · ' : ' · ');
}

function isActivityOnDate(activity, date) {
  return activity.date === date;
}

function getCityForDate(date) {
  if (!date) return state.tripDestination || '';
  const singleDate = date.includes(' to ') ? date.split(' to ')[0] : date;
  const periods = state.multipleCities ? state.cities : [{
    destination: state.tripDestination,
    startDate: state.tripStartDate,
    endDate: state.tripEndDate,
  }];
  const matchingPeriod = periods.find((period) => (
    period.destination && period.startDate && period.endDate
    && singleDate >= period.startDate && singleDate <= period.endDate
  ));
  return matchingPeriod?.destination || state.tripDestination || '';
}

function isKoreaDestination(destination) {
  const normalized = String(destination || '').toLocaleLowerCase().replace(/[.,]/g, ' ');
  if (/(^|\s)(north korea|democratic people'?s republic of korea|dprk)(\s|$)/.test(normalized)) return false;
  return /(^|\s)(south korea|republic of korea|korea republic of|korea|kr)(\s|$)/.test(normalized)
    || /(대한민국|한국|서울|부산|제주|인천|대구|대전|광주|수원|경주|강릉|울산|전주|포항)/.test(normalized)
    || /(^|\s)(seoul|busan|jeju|incheon|daegu|daejeon|gwangju|suwon|gyeongju|gangneung|ulsan|jeonju|pohang)(\s|$)/.test(normalized);
}

function isJapanDestination(destination) {
  const normalized = String(destination || '').toLocaleLowerCase().replace(/[.,]/g, ' ');
  return /(^|\s)(japan|日本|日本国)(\s|$)/.test(normalized)
    || /(^|\s)(tokyo|kyoto|osaka|yokohama|sapporo|fukuoka|nagoya|hiroshima|nara|kobe|okinawa|hokkaido)(\s|$)/.test(normalized)
    || /(東京|京都|大阪|横浜|札幌|福岡|名古屋|広島|奈良|神戸|沖縄|北海道)/.test(normalized);
}

function getMapProviderForDate(date) {
  return isKoreaDestination(getCityForDate(date)) ? 'naver' : 'google';
}

function getMapCanvasProviderForDate(date) {
  const destination = getCityForDate(date);
  if (isKoreaDestination(destination)) return 'naver';
  if (isJapanDestination(destination)) return 'osm';
  return 'google';
}

function getTripMapProviderForState(tripState) {
  const destinations = tripState?.multipleCities
    ? (tripState.cities || []).map((city) => city.destination).filter(Boolean)
    : [tripState?.tripDestination].filter(Boolean);
  if (destinations.length && destinations.every(isKoreaDestination)) return 'naver';
  if (destinations.length && destinations.every(isJapanDestination)) return 'osm';
  return 'google';
}

function getTripMapProvider() {
  const selectedDate = getTripDays()[selectedDayIndex];
  return selectedDate ? getMapCanvasProviderForDate(selectedDate) : getTripMapProviderForState(state);
}

function toISODate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function closestDayIndexToToday() {
  const days = getTripDays();
  if (!days.length) return 0;
  const todayISO = toISODate(new Date());
  const index = days.indexOf(todayISO);
  return index >= 0 ? index : 0;
}

function selectDay(index) {
  const days = getTripDays();
  if (!days.length) return;
  selectedDayIndex = Math.max(0, Math.min(index, days.length - 1));
  mapViewMode = 'day';
  clearSuggestedRouteDisplay();
  render();
}

// Palette cycled per trip day so the day strip, itinerary, and map pins share a color per day.
const DAY_COLORS = ['#bd5d3a', '#4b6b8a', '#5c8a5c', '#8a5c46', '#8a5c8a', '#a68a3d', '#4d8a8a', '#8a4d6b'];

function getDayColor(index) {
  return DAY_COLORS[index % DAY_COLORS.length];
}

function renderDayStrip(days) {
  dayStrip.innerHTML = '';

  days.forEach((dateStr, index) => {
    const date = new Date(dateStr + 'T00:00:00');
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'day-card' + (index === selectedDayIndex ? ' selected' : '');
    card.setAttribute('aria-pressed', String(index === selectedDayIndex));
    card.setAttribute('aria-label', date.toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { dateStyle: 'full' }));
    card.style.borderTop = `3px solid ${getDayColor(index)}`;

    const badge = document.createElement('span');
    badge.className = 'day-badge';
    badge.textContent = `D${index + 1}`;
    card.appendChild(badge);

    const weekday = document.createElement('div');
    weekday.className = 'weekday';
    weekday.textContent = date.toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { weekday: 'short' });
    card.appendChild(weekday);

    const dayNumber = document.createElement('div');
    dayNumber.className = 'day-number';
    dayNumber.textContent = date.getDate();
    card.appendChild(dayNumber);

    const month = document.createElement('div');
    month.className = 'month';
    month.textContent = date.toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { month: 'short' });
    card.appendChild(month);

    card.addEventListener('click', () => selectDay(index));
    dayStrip.appendChild(card);
  });
}

async function loadTodayWeather(dateStr, city) {
  const requestId = ++weatherRequestId;
  currentDestinationCity = city || '';
  const timeZoneCacheKey = normalizeDestinationForTime(city).toLowerCase();
  currentDestinationTimeZone = destinationTimeZoneCache[timeZoneCacheKey] || '';
  todayTime.textContent = '--:--';
  todayTimeMeta.textContent = '—';
  todayTimeLocation.textContent = city ? `Time in ${city}` : 'Time in destination';
  todayWeatherDescription.textContent = state.language === 'zh' ? '天氣預報' : 'Forecast';
  todayTemperature.textContent = '—°C';
  todayWeatherIcon.dataset.morphiconsState = '';
  todayWeatherIcon.textContent = '☀';
  todayBadge.className = 'today-badge weather-default weather-text-light';
  if (!city) return;
  refreshDestinationClock();
  const cacheKey = `${city}|${dateStr}`;
  if (weatherCache[cacheKey]) {
    if (requestId === weatherRequestId) {
      currentDestinationTimeZone = weatherCache[cacheKey].timeZoneId || '';
      applyTodayWeather(weatherCache[cacheKey]);
    }
    return;
  }
  try {
    const coordinates = await geocodeCityForWeather(city);
    if (!coordinates || requestId !== weatherRequestId) return;
    currentDestinationTimeZone = coordinates.timeZoneId || '';
    if (currentDestinationTimeZone) destinationTimeZoneCache[timeZoneCacheKey] = currentDestinationTimeZone;
    refreshDestinationClock();
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coordinates.lat}&longitude=${coordinates.lng}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max&temperature_unit=celsius&timezone=auto&forecast_days=16`);
    if (!response.ok) throw new Error('Forecast unavailable');
    const data = await response.json();
    if (requestId !== weatherRequestId) return;
    const dates = data.daily?.time || [];
    const forecastIndex = dates.indexOf(dateStr);
    currentDestinationTimeZone = data.timezone || currentDestinationTimeZone || 'UTC';
    destinationTimeZoneCache[timeZoneCacheKey] = currentDestinationTimeZone;
    const localTime = {
      timeText: formatDestinationTime(new Date(), currentDestinationTimeZone),
      metaText: '',
      locationText: `Time in ${normalizeDestinationForTime(city) || city}`,
      timeZoneId: currentDestinationTimeZone,
    };
    if (forecastIndex < 0) {
      const unavailable = {
        description: state.language === 'zh' ? '預報尚未提供' : 'Forecast unavailable',
        degrees: '—',
        timeText: localTime.timeText,
        metaText: localTime.metaText,
        locationText: localTime.locationText,
        timeZoneId: localTime.timeZoneId,
      };
      weatherCache[cacheKey] = unavailable;
      if (requestId === weatherRequestId) applyTodayWeather(unavailable);
      return;
    }
    const degrees = data.daily?.temperature_2m_max?.[forecastIndex];
    const description = getOpenMeteoWeatherDescription(data.daily?.weather_code?.[forecastIndex]);
    const weather = {
      description,
      degrees: degrees ?? '—',
      timeText: localTime.timeText,
      metaText: localTime.metaText,
      locationText: localTime.locationText,
      timeZoneId: localTime.timeZoneId,
    };
    weatherCache[cacheKey] = weather;
    if (requestId === weatherRequestId) applyTodayWeather(weather);
  } catch (error) {
    if (requestId === weatherRequestId) {
      refreshDestinationClock();
      todayTimeMeta.textContent = '—';
      todayTimeLocation.textContent = city ? `Time in ${city}` : 'Time in destination';
      todayWeatherDescription.textContent = state.language === 'zh' ? '無法取得預報' : 'Weather unavailable';
      todayTemperature.textContent = '—°C';
    }
  }
}

function applyTodayWeather(weather) {
  const description = weather.description || (state.language === 'zh' ? '天氣預報' : 'Forecast');
  todayWeatherDescription.textContent = description;
  currentDestinationTimeZone = weather.timeZoneId || currentDestinationTimeZone;
  todayTime.textContent = currentDestinationTimeZone
    ? formatDestinationTime(new Date(), currentDestinationTimeZone)
    : weather.timeText || '--:--';
  todayTimeMeta.textContent = weather.metaText || '';
  todayTimeLocation.textContent = weather.locationText || 'Time in destination';
  todayTemperature.textContent = `${weather.degrees}°C`;
  const value = description.toLowerCase();
  const weatherClass = value.includes('rain') ? 'weather-rain'
    : value.includes('snow') ? 'weather-snow'
      : value.includes('cloud') ? 'weather-cloudy' : 'weather-sunny';
  todayWeatherIcon.dataset.morphiconsState = weatherClass;
  todayWeatherIcon.textContent = weatherClass === 'weather-rain' ? '☂'
    : weatherClass === 'weather-snow' ? '❄'
      : weatherClass === 'weather-cloudy' ? '☁' : '☀';
  const textTone = getWeatherTextTone(weatherClass);
  todayBadge.className = `today-badge ${weatherClass} weather-text-${textTone}`;
}

function refreshDestinationClock() {
  const city = currentDestinationCity;
  if (!city || !currentDestinationTimeZone) return;
  todayTime.textContent = formatDestinationTime(new Date(), currentDestinationTimeZone);
  todayTimeLocation.textContent = `Time in ${normalizeDestinationForTime(city) || city}`;
}

function getWeatherTextTone(weatherClass) {
  const theme = document.documentElement.dataset.theme || state.theme || 'joy';
  const darkTextThemes = {
    joy: ['weather-sunny', 'weather-cloudy', 'weather-snow'],
    violet: ['weather-snow'],
    cobalt: ['weather-sunny', 'weather-cloudy', 'weather-snow'],
    coffee: ['weather-sunny', 'weather-cloudy', 'weather-snow'],
  };
  return darkTextThemes[theme]?.includes(weatherClass) ? 'dark' : 'light';
}

function formatDestinationTime(value, timeZoneId = null) {
  if (!value) return '--:--';
  if (typeof value === 'string' && /AM|PM/i.test(value)) return value;
  if (typeof value === 'string' && /T\d{2}:\d{2}/.test(value)) {
    const match = value.match(/T(\d{2}):(\d{2})/);
    if (!match) return '--:--';
    const hour = Number(match[1]);
    const minute = Number(match[2]);
    const normalizedHour = hour % 12 === 0 ? 12 : hour % 12;
    const period = hour >= 12 ? 'PM' : 'AM';
    return `${normalizedHour}:${String(minute).padStart(2, '0')} ${period}`;
  }
  if (value instanceof Date && timeZoneId) {
    try {
      return new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZone: timeZoneId,
      }).format(value);
    } catch (error) {
      return '--:--';
    }
  }
  if (typeof value === 'number') {
    return formatDestinationTime(new Date(value * 1000), timeZoneId);
  }
  return '--:--';
}

function formatWeatherDate(value) {
  if (typeof value === 'string') return value;
  if (!value?.year || !value?.month || !value?.day) return '';
  return `${value.year}-${String(value.month).padStart(2, '0')}-${String(value.day).padStart(2, '0')}`;
}

function normalizeDestinationForTime(city) {
  const value = (city || '').trim();
  if (!value) return '';
  const lower = value.toLowerCase();
  if (lower.includes('south korea') || lower === 'korea' || lower === 'kr' || lower === 'republic of korea') return 'Seoul';
  if (lower.includes('north korea') || lower === 'dprk') return 'Pyongyang';
  if (lower.includes('japan') || lower === 'jp') return 'Tokyo';
  if (lower.includes('jeju')) return 'Jeju City';
  return value;
}

function geocodeCityForWeather(city) {
  const normalized = normalizeDestinationForTime(city);
  return fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(normalized || city)}&count=1&language=en&format=json`)
    .then((response) => response.ok ? response.json() : null)
    .then((data) => data?.results?.[0] ? {
      lat: data.results[0].latitude,
      lng: data.results[0].longitude,
      timeZoneId: data.results[0].timezone || '',
    } : null)
    .catch(() => null);
}

function getOpenMeteoWeatherDescription(code) {
  if (code === 0) return 'Sunny';
  if ([1, 2, 3].includes(code)) return 'Cloudy';
  if ([45, 48].includes(code)) return 'Foggy';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Forecast';
}

// Maps a destination name to a native-language traveler greeting, falling back to English.
const GREETINGS_BY_DESTINATION = [
  { keywords: ['italy', 'italia', 'rome', 'roma', 'venice', 'venezia', 'milan', 'florence'], greeting: 'Ciao, viaggiatore!', bonVoyage: 'Buon Viaggio' },
  { keywords: ['korea', 'seoul', 'busan', 'jeju'], greeting: '안녕, 여행자!', bonVoyage: '즐거운 여행' },
  { keywords: ['japan', 'tokyo', 'osaka', 'kyoto'], greeting: 'ようこそ、旅人!', bonVoyage: '良い旅を' },
  { keywords: ['france', 'paris', 'nice', 'lyon'], greeting: 'Bonjour, voyageur!', bonVoyage: 'Bon Voyage' },
  { keywords: ['spain', 'madrid', 'barcelona'], greeting: '¡Hola, viajero!', bonVoyage: 'Buen Viaje' },
  { keywords: ['germany', 'berlin', 'munich'], greeting: 'Hallo, Reisender!', bonVoyage: 'Gute Reise' },
  { keywords: ['china', 'beijing', 'shanghai'], greeting: '你好,旅行者!', bonVoyage: '一路顺风' },
  { keywords: ['taiwan', 'taipei'], greeting: '哈囉,旅人!', bonVoyage: '祝旅途愉快' },
  { keywords: ['thailand', 'bangkok', 'phuket'], greeting: 'สวัสดี นักเดินทาง!', bonVoyage: 'เดินทางปลอดภัย' },
  { keywords: ['vietnam', 'hanoi', 'saigon'], greeting: 'Xin chào, du khách!', bonVoyage: 'Chúc thượng lộ bình an' },
  { keywords: ['portugal', 'lisbon', 'porto'], greeting: 'Olá, viajante!', bonVoyage: 'Boa Viagem' },
  { keywords: ['netherlands', 'amsterdam'], greeting: 'Hallo, reiziger!', bonVoyage: 'Goede Reis' },
  { keywords: ['greece', 'athens', 'santorini'], greeting: 'Γεια σου, ταξιδιώτη!', bonVoyage: 'Καλό ταξίδι' },
];

function getGreetingScript(destination) {
  const value = (destination || '').toLowerCase();
  for (const entry of GREETINGS_BY_DESTINATION) {
    if (entry.keywords.some((keyword) => value.includes(keyword))) {
      return entry.greeting;
    }
  }
  return 'Hello, traveler!';
}

function getBonVoyagePhrase(destination) {
  const value = (destination || '').toLowerCase();
  for (const entry of GREETINGS_BY_DESTINATION) {
    if (entry.keywords.some((keyword) => value.includes(keyword))) {
      return entry.bonVoyage;
    }
  }
  return 'Bon Voyage';
}

function renderTopBar() {
  topBarTripName.textContent = state.tripName || 'My Trip';
  const destinations = state.multipleCities
    ? state.cities.map((city) => city.destination).filter(Boolean)
    : [state.tripDestination].filter(Boolean);
  const destinationLabel = destinations.join(' · ');
  topBarDestination.textContent = destinationLabel || (state.language === 'zh' ? '你的' : 'Your');
  itineraryBannerDestination.textContent = destinationLabel || (state.language === 'zh' ? '你的目的地' : 'Your destination');
  topBarBonVoyage.textContent = getBonVoyagePhrase(destinations[0] || state.tripDestination);
  greetingScript.textContent = getGreetingScript(state.tripDestination);
}

// --- Google Maps: dynamic script loading, geocoding cache, and colored day markers ---
let map = null;
let geocoder = null;
let placesService = null;
let directionsService = null;
let markers = [];
let activityInfoWindow = null;
let activeActivityInfoMarker = null;
let mapsApiLoaded = false;
let mapsApiLoading = false;
let placeAutocomplete = null;
let addressAutocomplete = null;
let legacyAutocompleteFallbackActive = false;
let modernPlacesLibrary = null;
let modernPlaceSuggestionsBound = false;
let modernPlaceSuggestionsLoading = false;
let modernPlaceSuggestionsTimer = null;
let modernPlaceSuggestionsRequestId = 0;
let modernPlaceSessionToken = null;
let modernPlacePredictions = new Map();
let legacyPlacePredictions = new Map();
let activePlaceSuggestionIndex = -1;
let placeSuggestionEventsBound = false;
let activeMapProvider = '';
let leafletMapResizeObserver = null;
let googleMapsLanguage = '';

function isLeafletMapProvider(provider = activeMapProvider) {
  return provider === 'naver' || provider === 'osm';
}

function loadTripMapProvider() {
  const provider = getTripMapProvider();
  if (provider === activeMapProvider && (mapsApiLoaded || mapsApiLoading)) return;
  mapMarkerRenderToken += 1;
  mapRenderToken += 1;
  if (isLeafletMapProvider() && typeof map?.remove === 'function') map.remove();
  leafletMapResizeObserver?.disconnect();
  leafletMapResizeObserver = null;
  activeMapProvider = provider;
  mapsApiLoaded = false;
  mapsApiLoading = false;
  map = null;
  geocoder = null;
  placesService = null;
  directionsService = null;
  tripMapEl.replaceChildren();
  if (isLeafletMapProvider(provider)) {
    loadLeafletMap();
  } else {
    loadGoogleMaps(GOOGLE_MAPS_API_KEY);
  }
}

function getJapanMapCenter(destination) {
  const normalized = String(destination || '').toLocaleLowerCase();
  if (/tokyo|東京/.test(normalized)) return { center: [35.6812, 139.7671], zoom: 11 };
  if (/kyoto|京都/.test(normalized)) return { center: [35.0116, 135.7681], zoom: 11 };
  if (/osaka|大阪/.test(normalized)) return { center: [34.6937, 135.5023], zoom: 11 };
  if (/yokohama|横浜/.test(normalized)) return { center: [35.4437, 139.638], zoom: 11 };
  if (/sapporo|札幌/.test(normalized)) return { center: [43.0618, 141.3545], zoom: 11 };
  if (/fukuoka|福岡/.test(normalized)) return { center: [33.5904, 130.4017], zoom: 11 };
  if (/nagoya|名古屋/.test(normalized)) return { center: [35.1815, 136.9066], zoom: 11 };
  if (/hiroshima|広島/.test(normalized)) return { center: [34.3853, 132.4553], zoom: 11 };
  if (/nara|奈良/.test(normalized)) return { center: [34.6851, 135.8048], zoom: 11 };
  if (/kobe|神戸/.test(normalized)) return { center: [34.6901, 135.1955], zoom: 11 };
  if (/okinawa|沖縄/.test(normalized)) return { center: [26.2124, 127.6809], zoom: 10 };
  return { center: [36.2048, 138.2529], zoom: 5 };
}

function loadLeafletMap() {
  if (!window.L) {
    mapStatus.textContent = state.language === 'zh' ? '無法載入地圖。' : 'The map could not load.';
    mapStatus.style.display = 'block';
    return;
  }
  mapsApiLoaded = true;
  mapsApiLoading = false;
  const activeDate = getTripDays()[selectedDayIndex];
  const destination = getCityForDate(activeDate) || state.tripDestination;
  const initialView = activeMapProvider === 'osm'
    ? getJapanMapCenter(destination)
    : { center: [36.5, 127.8], zoom: 7 };
  map = L.map(tripMapEl, { zoomControl: false }).setView(initialView.center, initialView.zoom);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);
  leafletMapResizeObserver = new ResizeObserver((entries) => {
    const bounds = entries[0]?.contentRect;
    if (!bounds || bounds.width < 1 || bounds.height < 1 || !isLeafletMapProvider()) return;
    map.invalidateSize({ animate: false, pan: false });
  });
  leafletMapResizeObserver.observe(tripMapEl);
  setTimeout(() => {
    if (isLeafletMapProvider() && map) map.invalidateSize({ animate: false, pan: false });
  }, 250);
  loadMapPlaceServices();
  tripMapEl.style.display = 'block';
  mapStatus.style.display = 'none';
  updateMapMarkers();
  renderSpotRouteSelectors(getTripDays());
  renderDayStrip(getTripDays());
}

function loadMapPlaceServices() {
  if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY' || GOOGLE_MAPS_API_KEY.length < 20) return;
  window.gm_authFailure = () => {
    restoreActivityLocationInput();
    placeLookupStatus.textContent = 'Google Places rejected this site. Add this website URL to the API key HTTP referrer restrictions.';
  };
  
  const targetLang = getGoogleMapsTargetLanguage();
  const initializePlaces = () => {
    if (!window.google?.maps?.places || !isLeafletMapProvider()) return;
    placesService = new google.maps.places.PlacesService(document.createElement('div'));
    geocoder = new google.maps.Geocoder();
    directionsService = new google.maps.DirectionsService();
    setupPlaceAutocomplete();
    if (mapViewMode === 'day') updateMapMarkers();
    else if (activeMapProvider === 'naver' && routeModeSelect.value === 'TRANSIT') requestSuggestedRoute();
  };
  if (window.google?.maps?.places) {
    googleMapsLanguage ||= targetLang;
    initializePlaces();
    return;
  }
  const reusableScript = document.getElementById('googleMapsApiScript');
  if (reusableScript) {
    reusableScript.addEventListener('load', initializePlaces, { once: true });
    return;
  }
  
  const script = document.createElement('script');
  script.id = 'googleMapsApiScript';
  googleMapsLanguage = targetLang;
  const regionParam = targetLang === 'ko' ? '&region=KR' : '';
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_API_KEY)}&libraries=places,geometry&language=${targetLang}${regionParam}`;
  script.async = true;
  script.addEventListener('load', initializePlaces, { once: true });
  script.addEventListener('error', () => {
    restoreActivityLocationInput();
    placeLookupStatus.textContent = 'Google Places could not load. Check the Maps JavaScript API and Places API key restrictions.';
  }, { once: true });
  document.head.appendChild(script);
}

const TRAVEL_MAP_PALETTES = {
  joy: {
    label: '#56635f', land: '#f3f0e8', poi: '#e3eedf', road: '#ffffff',
    roadStroke: '#dedbd2', highway: '#dceeb0', transit: '#d8e4e0', water: '#b9e3e8',
  },
  violet: {
    label: '#625e70', land: '#f2f0f8', poi: '#e8e5f4', road: '#ffffff',
    roadStroke: '#ddd8eb', highway: '#ded6fa', transit: '#e1def0', water: '#cdddea',
  },
  cobalt: {
    label: '#536c8d', land: '#eef4fa', poi: '#e2edf5', road: '#ffffff',
    roadStroke: '#ceddea', highway: '#d4e6f7', transit: '#dbe8f2', water: '#bcdcf0',
  },
  coffee: {
    label: '#666675', land: '#f5efe3', poi: '#e9e1ce', road: '#fffdf8',
    roadStroke: '#dfd2bd', highway: '#ead9af', transit: '#e3ddd2', water: '#c4dce3',
  },
};

function getTravelMapStyles(theme) {
  const palette = TRAVEL_MAP_PALETTES[theme] || TRAVEL_MAP_PALETTES.joy;
  return [
    { featureType: 'administrative', elementType: 'labels.text.fill', stylers: [{ color: palette.label }] },
    { featureType: 'landscape', elementType: 'geometry.fill', stylers: [{ color: palette.land }] },
    { featureType: 'poi', elementType: 'geometry.fill', stylers: [{ color: palette.poi }] },
    { featureType: 'poi', elementType: 'labels.text', stylers: [{ visibility: 'off' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: palette.road }] },
    { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: palette.roadStroke }] },
    { featureType: 'road.highway', elementType: 'geometry.fill', stylers: [{ color: palette.highway }] },
    { featureType: 'transit', elementType: 'geometry', stylers: [{ color: palette.transit }] },
    { featureType: 'water', elementType: 'geometry.fill', stylers: [{ color: palette.water }] },
  ];
}

function getGoogleMapsTargetLanguage() {
  const activeDate = (getTripDays() && getTripDays()[selectedDayIndex]) || '';
  const activeCity = getCityForDate(activeDate);
  return isKoreaDestination(activeCity) ? 'ko' : 'en';
}

function loadGoogleMaps(apiKey) {
  if (!apiKey) return;
  if (apiKey === 'YOUR_GOOGLE_MAPS_API_KEY' || apiKey.length < 20) {
    mapStatus.textContent = 'Set GOOGLE_MAPS_API_KEY in js/app.js to enable the map and Places features.';
    mapStatus.style.display = 'block';
    return;
  }

  const targetLang = getGoogleMapsTargetLanguage();
  if (window.google?.maps?.places) {
    mapsApiLoaded = true;
    mapsApiLoading = false;
    googleMapsLanguage ||= targetLang;
    window.__initTripMap?.();
    return;
  }
  const existingScript = document.getElementById('googleMapsApiScript');
  if (existingScript) {
    if (mapsApiLoaded || mapsApiLoading) return;
    mapsApiLoading = true;
    existingScript.addEventListener('load', () => window.__initTripMap?.(), { once: true });
    return;
  }
  if (mapsApiLoaded || mapsApiLoading) return;

  mapsApiLoading = true;
  mapStatus.textContent = 'Loading map…';

  window.gm_authFailure = () => {
    mapsApiLoaded = false;
    mapsApiLoading = false;
    restoreActivityLocationInput();
    mapStatus.textContent = 'Google Maps rejected this API key. Check billing, HTTP referrer restrictions, Maps JavaScript API, and Places API.';
    mapStatus.style.display = 'block';
    placeLookupStatus.textContent = 'Google Places is unavailable because the API key was rejected. You can still edit the location and address manually.';
  };

  window.__initTripMap = () => {
    if (activeMapProvider !== 'google') return;
    mapsApiLoaded = true;
    mapsApiLoading = false;
    map = new google.maps.Map(tripMapEl, {
      center: { lat: 20, lng: 0 },
      zoom: 2,
      disableDefaultUI: true,
      streetViewControl: false,
      fullscreenControl: false,
      mapTypeControl: false,
      keyboardShortcuts: false,
      clickableIcons: false,
      styles: getTravelMapStyles(state.theme),
    });
    geocoder = new google.maps.Geocoder();
    placesService = new google.maps.places.PlacesService(map);
    directionsService = new google.maps.DirectionsService();
    activityInfoWindow = new google.maps.InfoWindow({ maxWidth: 260 });
    setupPlaceAutocomplete();
    tripMapEl.style.display = 'block';
    updateMapMarkers();
    renderSpotRouteSelectors(getTripDays());
    renderDayStrip(getTripDays());
  };

  if (window.google?.maps && googleMapsLanguage === targetLang) {
    window.__initTripMap();
    return;
  }

  const script = document.createElement('script');
  script.id = 'googleMapsApiScript';
  googleMapsLanguage = targetLang;
  const regionParam = targetLang === 'ko' ? '&region=KR' : '';
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places,geometry&language=${targetLang}${regionParam}&callback=__initTripMap`;
  script.async = true;
  script.onerror = () => {
    mapsApiLoading = false;
    mapStatus.textContent = 'Failed to load Google Maps. Check your API key.';
    mapStatus.style.display = 'block';
    placeLookupStatus.textContent = 'Google Maps could not load. Enable Maps JavaScript API and check the API key restrictions.';
  };
  document.head.appendChild(script);
}

function restoreActivityLocationInput() {
  const restore = () => {
    activityLocationInput.disabled = false;
    activityLocationInput.classList.remove('gm-err-autocomplete');
    activityLocationInput.placeholder = 'Search a place or address';
  };
  restore();
  setTimeout(restore, 0);
}

async function setupModernPlaceSuggestions() {
  if (modernPlaceSuggestionsLoading || (modernPlaceSuggestionsBound && modernPlacesLibrary)) return;
  if (locationSuggestions.parentElement !== document.body) document.body.appendChild(locationSuggestions);
  if (!window.google?.maps?.importLibrary) {
    setupLegacyPlaceAutocomplete();
    return;
  }
  modernPlaceSuggestionsLoading = true;
  try {
    modernPlacesLibrary = await google.maps.importLibrary('places');
    if (!modernPlacesLibrary.AutocompleteSuggestion) {
      setupLegacyPlaceAutocomplete();
      if (!placeAutocomplete) placeLookupStatus.textContent = 'Google Autocomplete is unavailable. Enable Places API access for this key.';
      return;
    }
    if (!modernPlaceSuggestionsBound) {
      modernPlaceSuggestionsBound = true;
      activityLocationInput.addEventListener('input', requestModernPlaceSuggestions);
      activityLocationInput.addEventListener('keydown', handlePlaceSuggestionKeydown);
    }
    if (!placeSuggestionEventsBound) {
      placeSuggestionEventsBound = true;
      document.addEventListener('pointerdown', (event) => {
        if (!event.target.closest?.('.activity-location-field, .place-suggestions')) hidePlaceSuggestions();
      });
      document.addEventListener('scroll', positionPlaceSuggestions, true);
      window.addEventListener('resize', positionPlaceSuggestions);
      window.visualViewport?.addEventListener('resize', positionPlaceSuggestions);
    }
    if (activityLocationInput.value.trim().length >= 2) requestModernPlaceSuggestions();
  } catch (error) {
    console.error('Google Places suggestion library failed to load', error);
    setupLegacyPlaceAutocomplete();
    if (!placeAutocomplete) placeLookupStatus.textContent = 'Google Autocomplete could not load. Enable Places API access for this key.';
  } finally {
    modernPlaceSuggestionsLoading = false;
  }
}

function hidePlaceSuggestions() {
  locationSuggestions.hidden = true;
  activityLocationInput.setAttribute('aria-expanded', 'false');
  activityLocationInput.removeAttribute('aria-activedescendant');
  activePlaceSuggestionIndex = -1;
}

function renderPlaceSuggestions(predictions) {
  locationSuggestions.replaceChildren();
  modernPlacePredictions = new Map();
  predictions.forEach((prediction, index) => {
    const key = String(index);
    modernPlacePredictions.set(key, prediction);
    const option = document.createElement('button');
    option.type = 'button';
    option.id = `place-suggestion-${index}`;
    option.className = 'place-suggestion-option';
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', 'false');
    const primary = document.createElement('strong');
    primary.textContent = prediction.mainText?.text || prediction.text?.text || '';
    const secondaryText = prediction.secondaryText?.text || '';
    option.appendChild(primary);
    if (secondaryText) {
      const secondary = document.createElement('span');
      secondary.textContent = secondaryText;
      option.appendChild(secondary);
    }
    option.addEventListener('mousedown', (event) => event.preventDefault());
    option.addEventListener('click', () => selectModernPlaceSuggestion(prediction));
    locationSuggestions.appendChild(option);
  });
  locationSuggestions.hidden = predictions.length === 0;
  activityLocationInput.setAttribute('aria-expanded', String(predictions.length > 0));
  activityLocationInput.removeAttribute('aria-activedescendant');
  activePlaceSuggestionIndex = -1;
  if (predictions.length) {
    placeLookupStatus.textContent = '';
    requestAnimationFrame(positionPlaceSuggestions);
  }
}

function positionPlaceSuggestions() {
  if (locationSuggestions.hidden || !activityLocationInput.isConnected) return;
  const inputBounds = activityLocationInput.getBoundingClientRect();
  const viewportHeight = window.visualViewport?.height || window.innerHeight;
  const availableBelow = Math.max(0, viewportHeight - inputBounds.bottom - 8);
  const availableAbove = Math.max(0, inputBounds.top - 8);
  const openAbove = availableBelow < 160 && availableAbove > availableBelow;
  const available = openAbove ? availableAbove : availableBelow;
  const maxHeight = Math.min(288, Math.max(96, available));
  locationSuggestions.style.left = `${Math.max(8, inputBounds.left)}px`;
  locationSuggestions.style.width = `${Math.min(inputBounds.width, window.innerWidth - 16)}px`;
  locationSuggestions.style.maxHeight = `${maxHeight}px`;
  locationSuggestions.style.top = openAbove
    ? `${Math.max(8, inputBounds.top - Math.min(locationSuggestions.scrollHeight, maxHeight) - 6)}px`
    : `${inputBounds.bottom + 6}px`;
}

function handlePlaceSuggestionKeydown(event) {
  const options = [...locationSuggestions.querySelectorAll('[role="option"]')];
  if (event.key === 'Escape') {
    hidePlaceSuggestions();
    return;
  }
  if (!options.length || locationSuggestions.hidden) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    activePlaceSuggestionIndex = (activePlaceSuggestionIndex + direction + options.length) % options.length;
    options.forEach((option, index) => option.setAttribute('aria-selected', String(index === activePlaceSuggestionIndex)));
    activityLocationInput.setAttribute('aria-activedescendant', options[activePlaceSuggestionIndex].id);
  } else if (event.key === 'Enter' && activePlaceSuggestionIndex >= 0) {
    event.preventDefault();
    options[activePlaceSuggestionIndex].click();
  }
}

function requestModernPlaceSuggestions() {
  clearTimeout(modernPlaceSuggestionsTimer);
  const requestId = ++modernPlaceSuggestionsRequestId;
  const input = activityLocationInput.value.trim();
  hidePlaceSuggestions();
  locationSuggestions.replaceChildren();
  modernPlacePredictions.clear();
  legacyPlacePredictions.clear();
  if (input.length < 2 || !modernPlacesLibrary?.AutocompleteSuggestion) {
    hidePlaceSuggestions();
    locationSuggestions.replaceChildren();
    modernPlacePredictions.clear();
    return;
  }
  modernPlaceSuggestionsTimer = setTimeout(async () => {
    try {
      const isKorea = getMapProviderForDate(document.getElementById('activityDate').value) === 'naver';
      const request = {
        input,
        language: isKorea ? 'ko' : 'en',
        sessionToken: modernPlaceSessionToken
          || (modernPlacesLibrary.AutocompleteSessionToken
            ? (modernPlaceSessionToken = new modernPlacesLibrary.AutocompleteSessionToken())
            : undefined),
      };
      if (isKorea) request.includedRegionCodes = ['kr'];
      const result = await modernPlacesLibrary.AutocompleteSuggestion.fetchAutocompleteSuggestions(request);
      if (requestId !== modernPlaceSuggestionsRequestId || activityLocationInput.value.trim() !== input) return;
      const predictions = (result.suggestions || [])
        .map((suggestion) => suggestion.placePrediction)
        .filter((prediction) => prediction && (prediction.mainText?.text || prediction.text?.text));
      renderPlaceSuggestions(predictions);
      if (!predictions.length) {
        placeLookupStatus.textContent = isKorea && !/[가-힣]/.test(input)
          ? 'No Korean Google place suggestions are available. Try a Korean venue or neighborhood name.'
          : 'Google returned no place suggestions for this search.';
      }
    } catch (error) {
      if (requestId !== modernPlaceSuggestionsRequestId) return;
      console.error('Google Places autocomplete request failed', error);
      const errorCode = error?.code || error?.name || 'unknown error';
      placeLookupStatus.textContent = `Google Autocomplete failed (${errorCode}). Enable Places API (New) or check key restrictions.`;
    }
  }, 220);
}

async function selectModernPlaceSuggestion(prediction) {
  if (!prediction) return;
  clearTimeout(modernPlaceSuggestionsTimer);
  modernPlaceSuggestionsRequestId += 1;
  hidePlaceSuggestions();
  const requestId = ++placeLookupRequestId;
  placeLookupStatus.textContent = state.language === 'zh' ? '正在載入地點資料…' : 'Loading place details…';
  try {
    const place = prediction.toPlace();
    await place.fetchFields({
      fields: [
        'displayName', 'formattedAddress', 'addressComponents', 'location', 'id', 'types',
        'rating', 'userRatingCount', 'websiteURI', 'nationalPhoneNumber',
        'internationalPhoneNumber', 'regularOpeningHours',
      ],
    });
    if (requestId !== placeLookupRequestId) return;
    const location = place.location;
    const normalizedPlace = {
      name: place.displayName?.text || place.displayName || prediction.mainText?.text || prediction.text?.text || '',
      formatted_address: place.formattedAddress || '',
      address_components: (place.addressComponents || []).map((component) => ({
        long_name: component.longText || component.long_name || '',
        short_name: component.shortText || component.short_name || '',
        types: component.types || [],
      })),
      geometry: location ? { location: { lat: () => location.lat(), lng: () => location.lng() } } : null,
      place_id: place.id || prediction.placeId || '',
      types: place.types || [],
      rating: place.rating || '',
      user_ratings_total: place.userRatingCount || 0,
      website: place.websiteURI || '',
      formatted_phone_number: place.nationalPhoneNumber || '',
      international_phone_number: place.internationalPhoneNumber || '',
      opening_hours: { weekday_text: place.regularOpeningHours?.weekdayDescriptions || [] },
    };
    const cleanPlaceName = normalizedPlace.name.trim();
    currentPlaceAddress = getKoreanGoogleAddress(normalizedPlace) || normalizedPlace.formatted_address;
    activityLocationInput.value = cleanPlaceName;
    activityDescriptionInput.value = currentPlaceAddress;
    currentPlaceId = normalizedPlace.place_id;
    currentPlaceCoordinates = location ? { lat: location.lat(), lng: location.lng() } : null;
    currentGoogleReviewCount = Number(normalizedPlace.user_ratings_total) || 0;
    currentPlaceWebsite = normalizedPlace.website;
    activityWebsiteInput.value = currentPlaceWebsite;
    currentPlaceOpeningHours = normalizedPlace.opening_hours.weekday_text;
    currentPlaceOpeningHoursEnabled = currentPlaceOpeningHours.length > 0;
    activityRatingInput.value = normalizedPlace.rating;
    activityCategoryInput.value = inferActivityCategory(normalizedPlace.types, activityCategoryInput.value || 'other');
    toggleFlightDetails(activityCategoryInput.value);
    toggleShoppingDetails(activityCategoryInput.value);
    toggleBookingDetails(activityCategoryInput.value);
    document.getElementById('activityContactDetails').value = normalizedPlace.international_phone_number || normalizedPlace.formatted_phone_number;
    updateOpeningHoursUI();
    modernPlaceSessionToken = null;
    locationSuggestions.replaceChildren();
    modernPlacePredictions.clear();
    const isKoreaPlace = getMapProviderForDate(document.getElementById('activityDate').value) === 'naver';
    if (isKoreaPlace && (!/[가-힣]/.test(cleanPlaceName) || !/[가-힣]/.test(currentPlaceAddress))) {
      placeLookupStatus.textContent = state.language === 'zh' ? '正在轉換為韓文地點資料…' : 'Converting to Korean place details…';
      void localizeKoreaActivityPlace(normalizedPlace, cleanPlaceName, requestId);
    } else {
      if (isKoreaPlace) currentNaverPlaceName = cleanPlaceName;
      placeLookupStatus.textContent = '';
    }
  } catch (error) {
    console.error('Google place details request failed', error);
    placeLookupStatus.textContent = 'Could not load this place. Check Places API access and try again.';
  }
}

function selectLegacyPlaceSuggestion(prediction) {
  if (!placesService || !prediction?.place_id) return;
  const requestId = ++placeLookupRequestId;
  placeLookupStatus.textContent = state.language === 'zh' ? '正在載入地點資料…' : 'Loading place details…';
  placesService.getDetails({
    placeId: prediction.place_id,
    fields: [
      'name', 'formatted_address', 'address_components', 'rating', 'user_ratings_total',
      'place_id', 'types', 'geometry', 'formatted_phone_number',
      'international_phone_number', 'website', 'opening_hours',
    ],
  }, (place, status) => {
    if (requestId !== placeLookupRequestId) return;
    if (status !== google.maps.places.PlacesServiceStatus.OK || !place) {
      placeLookupStatus.textContent = 'Could not load this place. Check Places API access and try again.';
      return;
    }
    modernPlacePredictions.clear();
    hidePlaceSuggestions();
    locationSuggestions.replaceChildren();
    activityLocationInput.value = place.name || prediction.name || '';
    currentPlaceAddress = getKoreanGoogleAddress(place) || place.formatted_address || '';
    activityDescriptionInput.value = currentPlaceAddress;
    currentPlaceId = place.place_id || prediction.place_id || '';
    currentPlaceCoordinates = place.geometry?.location
      ? { lat: place.geometry.location.lat(), lng: place.geometry.location.lng() }
      : null;
    currentGoogleReviewCount = Number(place.user_ratings_total) || 0;
    currentPlaceWebsite = place.website || '';
    activityWebsiteInput.value = currentPlaceWebsite;
    currentPlaceOpeningHours = place.opening_hours?.weekday_text || null;
    currentPlaceOpeningHoursEnabled = Boolean(currentPlaceOpeningHours?.length);
    activityRatingInput.value = place.rating || '';
    activityCategoryInput.value = inferActivityCategory(place.types, activityCategoryInput.value || 'other');
    document.getElementById('activityContactDetails').value = place.international_phone_number || place.formatted_phone_number || '';
    updateOpeningHoursUI();
    toggleFlightDetails(activityCategoryInput.value);
    toggleShoppingDetails(activityCategoryInput.value);
    toggleBookingDetails(activityCategoryInput.value);
    modernPlaceSessionToken = null;
    placeLookupStatus.textContent = '';
    const isKoreaPlace = getMapProviderForDate(document.getElementById('activityDate').value) === 'naver';
    if (isKoreaPlace && (!/[가-힣]/.test(place.name || '') || !/[가-힣]/.test(currentPlaceAddress))) {
      placeLookupStatus.textContent = state.language === 'zh' ? '正在轉換為韓文地點資料…' : 'Converting to Korean place details…';
      void localizeKoreaActivityPlace(place, place.name, requestId);
    } else {
      if (isKoreaPlace) currentNaverPlaceName = place.name;
    }
  });
}

function setupPlaceAutocomplete() {
  if (placeAutocomplete || (modernPlaceSuggestionsBound && modernPlacesLibrary) || !window.google?.maps?.places) return;
  setupModernPlaceSuggestions();
}

function setupLegacyPlaceAutocomplete() {
  if (placeAutocomplete) return true;
  if (!window.google?.maps?.places?.Autocomplete) return false;
  const autocompleteOptions = {
    fields: ['name', 'formatted_address', 'address_components', 'rating', 'user_ratings_total', 'editorial_summary', 'place_id', 'types', 'geometry', 'formatted_phone_number', 'international_phone_number', 'website', 'opening_hours'],
  };
  if (getMapProviderForDate(document.getElementById('activityDate').value) === 'naver') {
    autocompleteOptions.componentRestrictions = { country: 'kr' };
  }
  try {
    placeAutocomplete = new google.maps.places.Autocomplete(activityLocationInput, autocompleteOptions);
  } catch (error) {
    console.warn('Google legacy Autocomplete is unavailable', error);
    return false;
  }
  legacyAutocompleteFallbackActive = true;
  placeLookupStatus.textContent = '';
  updatePlaceAutocompleteRestrictions(document.getElementById('activityDate').value);
  placeAutocomplete.addListener('place_changed', () => {
    const place = placeAutocomplete.getPlace();
    if (!place || !place.name) return;
    modernPlaceSuggestionsRequestId += 1;
    clearTimeout(modernPlaceSuggestionsTimer);
    placeLookupRequestId += 1;

    // Extract address details
    currentPlaceAddress = getKoreanGoogleAddress(place) || place.formatted_address || '';
    
    // Prevent duplicate address values in the Location name field from Google Places suggestions.
    // If the suggestion title name contains street level details (like "논현로" or "78번지"), but we are looking up a real venue,
    // we should NOT override the user's custom location name with a generic fallback unless the field was originally empty or exactly identical.
    let cleanPlaceName = place.name.trim();
    const isNameAddress = /^[가-힣0-9-\s]+(?:구|동|로|길|도|시)(?:\s+[0-9]+)?/.test(cleanPlaceName);

    if (isNameAddress && currentPlaceAddress) {
      // Keep the user's custom typed location name if they have already entered a distinct name or address in the input field!
      const currentLocInput = activityLocationInput.value.trim();
      const hasDistinctCustomName = currentLocInput && !currentLocInput.includes('구') && !currentLocInput.includes('로') && !currentLocInput.includes('동');
      if (hasDistinctCustomName) {
        cleanPlaceName = currentLocInput;
      } else {
        cleanPlaceName = '';
      }
    }
    
    activityLocationInput.value = cleanPlaceName;
    currentPlaceId = place.place_id || '';
    currentPlaceCoordinates = place.geometry?.location
      ? { lat: place.geometry.location.lat(), lng: place.geometry.location.lng() }
      : null;
    currentGoogleReviewCount = Number(place.user_ratings_total) || 0;
    currentPlaceWebsite = place.website || '';
    activityWebsiteInput.value = currentPlaceWebsite;
    currentPlaceOpeningHours = place.opening_hours?.weekday_text || null;
    currentPlaceOpeningHoursEnabled = Boolean(currentPlaceOpeningHours && currentPlaceOpeningHours.length);
    updateOpeningHoursUI();
    activityRatingInput.value = place.rating || '';
    activityDescriptionInput.value = currentPlaceAddress;
    activityCategoryInput.value = inferActivityCategory(place.types, activityCategoryInput.value || 'other');
    toggleFlightDetails(activityCategoryInput.value);
    toggleShoppingDetails(activityCategoryInput.value);
    toggleBookingDetails(activityCategoryInput.value);
    document.getElementById('activityContactDetails').value = place.international_phone_number || place.formatted_phone_number || '';
    placeLookupStatus.textContent = '';
    const isKoreaPlace = getMapProviderForDate(document.getElementById('activityDate').value) === 'naver';
    const hasGoogleKoreanName = /[가-힣]/.test(place.name || '');
    const hasGoogleKoreanAddress = /[가-힣]/.test(currentPlaceAddress);
    if (isKoreaPlace && (!hasGoogleKoreanName || !hasGoogleKoreanAddress)) {
      placeLookupStatus.textContent = state.language === 'zh' ? '正在轉換為韓文地點資料…' : 'Converting to Korean place details…';
      void localizeKoreaActivityPlace(place, place.name, placeLookupRequestId);
    } else {
      if (isKoreaPlace) currentNaverPlaceName = place.name;
    }
  });

  // Setup address input autocomplete mirroring location autocomplete fields & options
  addressAutocomplete = new google.maps.places.Autocomplete(activityDescriptionInput, autocompleteOptions);
  if (getMapProviderForDate(document.getElementById('activityDate').value) === 'naver') {
    addressAutocomplete.setComponentRestrictions({ country: 'kr' });
  }
  addressAutocomplete.addListener('place_changed', () => {
    const place = addressAutocomplete.getPlace();
    if (!place || !place.name) return;
    placeLookupRequestId += 1;
    
    // Extract address details
    currentPlaceAddress = getKoreanGoogleAddress(place) || place.formatted_address || '';
    
    // Keep user's custom venue/shop name in Location field if they typed one in first!
    let cleanPlaceName = place.name.trim();
    const isNameAddress = /^[가-힣0-9-\s]+(?:구|동|로|길|도|시)(?:\s+[0-9]+)?/.test(cleanPlaceName);
    if (isNameAddress && currentPlaceAddress) {
      const currentLocInput = activityLocationInput.value.trim();
      const hasDistinctCustomName = currentLocInput && currentLocInput !== 'Map Spot' && currentLocInput !== '地圖地點' && !/^[A-Za-z0-9-\s]*$/.test(currentLocInput);
      if (hasDistinctCustomName || (currentLocInput && !/^[가-힣0-9-\s]+(?:구|동|로|길|도|시)/.test(currentLocInput))) {
        cleanPlaceName = currentLocInput;
      } else {
        cleanPlaceName = '';
      }
    }
    
    activityLocationInput.value = cleanPlaceName;
    activityDescriptionInput.value = currentPlaceAddress;
    
    currentPlaceId = place.place_id || '';
    currentPlaceCoordinates = place.geometry?.location
      ? { lat: place.geometry.location.lat(), lng: place.geometry.location.lng() }
      : null;
    currentGoogleReviewCount = Number(place.user_ratings_total) || 0;
    currentPlaceWebsite = place.website || '';
    activityWebsiteInput.value = currentPlaceWebsite;
    currentPlaceOpeningHours = place.opening_hours?.weekday_text || null;
    currentPlaceOpeningHoursEnabled = Boolean(currentPlaceOpeningHours && currentPlaceOpeningHours.length);
    updateOpeningHoursUI();
    activityRatingInput.value = place.rating || '';
    activityCategoryInput.value = inferActivityCategory(place.types, activityCategoryInput.value || 'other');
    toggleFlightDetails(activityCategoryInput.value);
    toggleShoppingDetails(activityCategoryInput.value);
    toggleBookingDetails(activityCategoryInput.value);
    document.getElementById('activityContactDetails').value = place.international_phone_number || place.formatted_phone_number || '';
    placeLookupStatus.textContent = '';
    const isKoreaPlace = getMapProviderForDate(document.getElementById('activityDate').value) === 'naver';
    const hasGoogleKoreanName = /[가-힣]/.test(place.name || '');
    const hasGoogleKoreanAddress = /[가-힣]/.test(currentPlaceAddress);
    if (isKoreaPlace && (!hasGoogleKoreanName || !hasGoogleKoreanAddress)) {
      placeLookupStatus.textContent = state.language === 'zh' ? '正在轉換為韓文地點資料…' : 'Converting to Korean place details…';
      void localizeKoreaActivityPlace(place, place.name, placeLookupRequestId);
    } else {
      if (isKoreaPlace) currentNaverPlaceName = place.name;
    }
  });

  if (activityLocationInput.value.trim().length >= 2) {
    requestAnimationFrame(() => activityLocationInput.dispatchEvent(new Event('input', { bubbles: true })));
  }

  return true;
}

function updatePlaceAutocompleteRestrictions(date) {
  if (placeAutocomplete?.setComponentRestrictions) {
    if (getMapProviderForDate(date) === 'naver') {
      placeAutocomplete.setComponentRestrictions({ country: 'kr' });
    } else {
      placeAutocomplete.setComponentRestrictions({ country: [] });
    }
  }
  if (addressAutocomplete?.setComponentRestrictions) {
    if (getMapProviderForDate(date) === 'naver') {
      addressAutocomplete.setComponentRestrictions({ country: 'kr' });
    } else {
      addressAutocomplete.setComponentRestrictions({ country: [] });
    }
  }
}

function getKoreanGoogleAddress(place) {
  // If the suggestion name is already a clean address string (starts with road/metro patterns or contains street markers),
  // do not duplicate it as the primary "Location (shop name)" field to prevent double addresses.
  if (place?.name && /^[가-힣0-9-\s]+(?:구|동|로|길|도|시)\s+[0-9]+/.test(place.name.trim())) {
    // Attempt to extract of a cleaner location name if available in the address components, otherwise keep it clean.
  }
  const activityDate = document.getElementById('activityDate').value;
  if (getMapProviderForDate(activityDate) !== 'naver') return '';
  const formattedAddress = String(place?.formatted_address || '').trim();
  if (/[가-힣]/.test(formattedAddress)) {
    return formattedAddress.replace(/^(?:대한민국|한국)\s*/, '');
  }
  const components = Array.isArray(place?.address_components) ? place.address_components : [];
  const addressOrder = [
    'administrative_area_level_1', 'administrative_area_level_2', 'locality',
    'sublocality_level_1', 'sublocality_level_2', 'sublocality_level_3',
    'route', 'street_number', 'premise', 'subpremise', 'postal_code',
  ];
  const values = components
    .filter((component) => {
      const value = component.long_name || component.short_name || '';
      return /[가-힣]/.test(value) || component.types?.some((type) => type === 'street_number' || type === 'postal_code');
    })
    .map((component, index) => ({
      value: component.long_name || component.short_name || '',
      order: Math.min(...(component.types || []).map((type) => addressOrder.indexOf(type)).filter((position) => position >= 0), addressOrder.length + index),
    }))
    .sort((first, second) => first.order - second.order)
    .map((component) => component.value)
    .filter((value) => !/^(대한민국|한국)$/.test(value));
  return [...new Set(values)].join(' ');
}

async function localizeKoreaActivityPlace(place, fallbackName, requestId) {
  const activityDate = document.getElementById('activityDate').value;
  if (getMapProviderForDate(activityDate) !== 'naver' || !window.itinerarySync?.isConfigured()) return;
  const localizationId = ++koreaPlaceLocalizationId;
  const googleLocation = place?.geometry?.location;
  const latitude = googleLocation?.lat?.() ?? currentPlaceCoordinates?.lat;
  const longitude = googleLocation?.lng?.() ?? currentPlaceCoordinates?.lng;
  const city = getCityForDate(activityDate);
  const selectedPlaceName = place?.name || fallbackName;
  const hasGoogleKoreanName = /[가-힣]/.test(selectedPlaceName || '');
  const hasGoogleKoreanAddress = /[가-힣]/.test(currentPlaceAddress);
  const query = [...new Set([
    selectedPlaceName || place?.formatted_address || currentPlaceAddress,
    city,
  ].map((value) => String(value || '').trim()).filter(Boolean))].join(' ');
  try {
    await window.itinerarySync.authenticate();
    const searchKoreaPlaces = firebase.app().functions('asia-east2').httpsCallable('searchKoreaPlaces');
    const result = await searchKoreaPlaces({
      query,
      preferredName: selectedPlaceName || currentNaverPlaceName || '',
      latitude,
      longitude,
    });
    if (requestId !== placeLookupRequestId || localizationId !== koreaPlaceLocalizationId) return;
    const places = result.data?.places || [];
    const localizedPlace = places[0];
    const localizedName = result.data?.preferredName || localizedPlace?.naverPlaceName || localizedPlace?.name || '';
    const localizedAddress = result.data?.localizedAddress || localizedPlace?.address || '';
    if (!hasGoogleKoreanName && localizedName && /[가-힣]/.test(localizedName)) {
      activityLocationInput.value = localizedName;
      currentNaverPlaceName = localizedName;
    }
    if (!hasGoogleKoreanAddress && localizedAddress && /[가-힣]/.test(localizedAddress)) {
      currentPlaceAddress = localizedAddress;
      activityDescriptionInput.value = localizedAddress;
    }
    if (!currentPlaceCoordinates && Number.isFinite(localizedPlace?.latitude) && Number.isFinite(localizedPlace?.longitude)) {
      currentPlaceCoordinates = { lat: localizedPlace.latitude, lng: localizedPlace.longitude };
    }
    hidePlaceSuggestions();
    locationSuggestions.replaceChildren();
    placeLookupStatus.textContent = '';
  } catch (error) {
    console.error('Korea place localization failed', error);
  }
}

async function retryGooglePlacesInKorean(searchText, requestId) {
  const activityDate = document.getElementById('activityDate').value;
  if (getMapProviderForDate(activityDate) !== 'naver' || !window.itinerarySync?.isConfigured()) return false;
  try {
    await window.itinerarySync.authenticate();
    const translateKoreaPlaceQuery = firebase.app().functions('asia-east2').httpsCallable('translateKoreaPlaceQuery');
    const result = await translateKoreaPlaceQuery({
      query: searchText,
      city: getCityForDate(activityDate),
    });
    if (requestId !== placeLookupRequestId || activityLocationInput.value.trim() !== searchText) return false;
    const translatedQuery = String(result.data?.query || '').trim();
    if (!/[가-힣]/.test(translatedQuery)) return false;
    activityLocationInput.value = translatedQuery;
    activityLocationInput.dispatchEvent(new Event('input', { bubbles: true }));
    activityLocationInput.focus();
    activityLocationInput.setSelectionRange(translatedQuery.length, translatedQuery.length);
    placeLookupStatus.textContent = state.language === 'zh'
      ? '已轉換為韓文搜尋。請從 Google 建議中選擇正確地點。'
      : 'Search translated to Korean. Choose the correct place from the Google suggestions.';
    return true;
  } catch (error) {
    console.error('Korean Google place retry failed', error);
    return false;
  }
}

let placeLookupRequestId = 0;
let koreaPlaceLocalizationId = 0;

activityLocationInput.addEventListener('input', () => {
  // If the address field is currently populated/selected from a Google Suggestion, 
  // do not wipe it out when the user is typing/customizing the Location name!
  if (activityDescriptionInput.value.trim().length > 0) {
    placeLookupRequestId += 1;
    placeLookupStatus.textContent = '';
    return;
  }
  placeLookupRequestId += 1;
  placeLookupStatus.textContent = '';
  currentPlaceAddress = '';
  activityDescriptionInput.value = '';
  currentPlaceId = '';
  currentPlaceCoordinates = null;
  currentNaverPlaceName = '';
  currentNaverUrl = '';
  currentGoogleReviewCount = 0;
  currentPlaceWebsite = '';
  activityWebsiteInput.value = '';
  currentPlaceOpeningHours = null;
  currentPlaceOpeningHoursEnabled = false;
  updateOpeningHoursUI();
  koreaPlaceLocalizationId += 1;
});

document.getElementById('activityDate').addEventListener('change', (event) => {
  activitySubmissionId += 1;
  placeLookupRequestId += 1;
  koreaPlaceLocalizationId += 1;
  updateActivityExpenseHint(event.target.value);
  activityMapProviderInput.value = getMapProviderForDate(event.target.value);
  updatePlaceAutocompleteRestrictions(event.target.value);
  updateOpeningHoursUI();
});


function clearMarkers() {
  if (isLeafletMapProvider()) {
    markers.forEach((marker) => marker.remove());
    markers = [];
    activeActivityInfoMarker = null;
    return;
  }
  if (activityInfoWindow) activityInfoWindow.close();
  activeActivityInfoMarker = null;
  markers.forEach((marker) => marker.setMap(null));
  markers = [];
}

function createMapSpotDetails(activity, place = null) {
  const card = document.createElement('article');
  card.className = 'map-spot-details';
  const photo = place?.photos?.[0];
  if (photo) {
    const image = document.createElement('img');
    image.className = 'map-spot-photo';
    image.src = photo.getUrl({ maxWidth: 480, maxHeight: 240 });
    image.alt = place.name || activity.location || activity.title;
    card.appendChild(image);
  }
  const body = document.createElement('div');
  body.className = 'map-spot-body';
  const title = document.createElement('strong');
  title.textContent = place?.name || activity.location || activity.title;
  const activityTitle = document.createElement('span');
  activityTitle.textContent = activity.title;
  activityTitle.className = 'map-spot-activity';
  const time = document.createElement('small');
  time.className = 'map-spot-time';
  time.textContent = activity.time || '';
  const address = document.createElement('small');
  address.textContent = place?.formatted_address || activity.address || activity.description || '';
  body.append(title, activityTitle);
  if (time.textContent) body.appendChild(time);
  if (address.textContent) body.appendChild(address);
  if (photo) {
    const attribution = document.createElement('small');
    attribution.className = 'map-spot-attribution';
    attribution.textContent = 'Photo from Google Places';
    body.appendChild(attribution);
  }
  card.appendChild(body);
  return card;
}

function openMapSpotDetails(marker, activity) {
  if (!activityInfoWindow) return;
  activeActivityInfoMarker = marker;
  activityInfoWindow.setContent(createMapSpotDetails(activity));
  activityInfoWindow.open({ map, anchor: marker });
  if (!placesService) return;
  const city = getCityForDate(activity.date);
  const query = city ? `${activity.location}, ${city}` : activity.location;
  placesService.findPlaceFromQuery(
    { query, fields: ['place_id'] },
    (results, status) => {
      if (status !== google.maps.places.PlacesServiceStatus.OK || !results?.[0]?.place_id) return;
      placesService.getDetails(
        { placeId: results[0].place_id, fields: ['name', 'formatted_address', 'photos'] },
        (place, detailsStatus) => {
          if (detailsStatus !== google.maps.places.PlacesServiceStatus.OK || !place || activeActivityInfoMarker !== marker) return;
          activityInfoWindow.setContent(createMapSpotDetails(activity, place));
          activityInfoWindow.open({ map, anchor: marker });
        }
      );
    }
  );
}

function placeMarker(position, color, activity, dayIndex, stopNumber) {
  if (isLeafletMapProvider()) {
    const icon = L.divIcon({
      className: 'activity-map-marker',
      html: `<span style="--marker-color:${color}"><b>${stopNumber}</b></span>`,
      iconSize: [30, 36],
      iconAnchor: [15, 34],
      popupAnchor: [0, -30],
    });
    const marker = L.marker([position.lat, position.lng], { icon }).addTo(map);
    marker.bindPopup(createMapSpotDetails(activity));
    marker.bindTooltip(`Day ${dayIndex + 1} · Stop ${stopNumber} · ${activity.title}`);
    markers.push(marker);
    return marker;
  }
  const marker = new google.maps.Marker({
    position,
    map,
    title: `Day ${dayIndex + 1} · Stop ${stopNumber} · ${activity.title}`,
    icon: {
      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="38" height="46" viewBox="0 0 38 46"><path d="M19 2C9.6 2 2 9.6 2 19c0 12 17 25 17 25s17-13 17-25C36 9.6 28.4 2 19 2Z" fill="${color}" stroke="${getComputedStyle(document.documentElement).getPropertyValue('--theme-surface').trim() || '#fff'}" stroke-width="3"/><circle cx="19" cy="18" r="10" fill="none" stroke="rgba(255,255,255,.45)"/><text x="19" y="22" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" font-weight="700" fill="#fff">${stopNumber}</text></svg>`)}`,
      scaledSize: new google.maps.Size(38, 46),
      anchor: new google.maps.Point(19, 44),
    },
  });
  marker.addListener('click', () => openMapSpotDetails(marker, activity));
  markers.push(marker);
  return marker;
}

function updateMapMarkers() {
  if (activeMapProvider === 'naver') {
    updateKoreaMapMarkers();
    return;
  }
  if (activeMapProvider === 'osm') {
    updateOpenStreetMapMarkers();
    return;
  }
  if (!map || !geocoder) return;
  clearMarkers();
  const renderToken = ++mapMarkerRenderToken;

  const days = getTripDays();
  const selectedDate = days[selectedDayIndex];
  const locatable = state.activities
    .filter((activity) => selectedDate && activity.location && isActivityOnDate(activity, selectedDate))
    .sort((first, second) => (
      (first.time || (first.category === 'hotel' ? '08:00' : ''))
        .localeCompare(second.time || (second.category === 'hotel' ? '08:00' : ''))
    ));

  if (!locatable.length) {
    mapStatus.textContent = state.language === 'zh'
      ? '這一天尚未新增地點。'
      : 'Add a location to this day to see its pin here.';
    mapStatus.style.display = 'block';
    return;
  }
  mapStatus.style.display = 'none';

  const bounds = new google.maps.LatLngBounds();
  let failedCount = 0;

  locatable.forEach((activity, index) => {
    const dayIndex = selectedDayIndex;
    const color = getDayColor(dayIndex);
    const activityCity = getCityForDate(activity.date);
    const query = activityCity ? `${activity.location}, ${activityCity}` : activity.location;
    const cached = state.geocodeCache[query];

    if (cached) {
      placeMarker(cached, color, activity, dayIndex, index + 1);
      bounds.extend(cached);
      if (mapViewMode === 'day') map.fitBounds(bounds);
      return;
    }

    geocoder.geocode({ address: query }, (results, status) => {
      if (renderToken !== mapMarkerRenderToken || activeMapProvider !== 'google') return;
      if (status === 'OK' && results[0]) {
        const loc = results[0].geometry.location;
        const coords = { lat: loc.lat(), lng: loc.lng() };
        state.geocodeCache[query] = coords;
        saveState();
        placeMarker(coords, color, activity, dayIndex, index + 1);
        bounds.extend(coords);
        if (mapViewMode === 'day') map.fitBounds(bounds);
      } else {
        failedCount += 1;
        mapStatus.textContent = `Could not locate "${query}" (${status}). Make sure the Geocoding API is enabled for your Maps key.`;
        mapStatus.style.display = 'block';
      }
    });
  });
}

function updateOpenStreetMapMarkers() {
  if (!map || !window.L) return;
  clearMarkers();
  const renderToken = ++mapRenderToken;
  const days = getTripDays();
  const selectedDate = days[selectedDayIndex];
  const locatable = state.activities
    .filter((activity) => activity.location && isActivityOnDate(activity, selectedDate))
    .sort((first, second) => (
      (first.time || (first.category === 'hotel' ? '08:00' : ''))
        .localeCompare(second.time || (second.category === 'hotel' ? '08:00' : ''))
    ));
  if (!locatable.length) {
    mapStatus.textContent = state.language === 'zh' ? '這一天尚未新增地點。' : 'Add a location to this day to see its pin.';
    mapStatus.style.display = 'block';
    return;
  }

  const bounds = L.latLngBounds([]);
  let unresolvedCount = 0;
  const addLocation = (activity, coordinates) => {
    if (renderToken !== mapRenderToken || activeMapProvider !== 'osm') return;
    const dayIndex = days.indexOf(activity.date);
    const stopNumber = locatable.indexOf(activity) + 1;
    placeMarker(coordinates, getDayColor(dayIndex), activity, dayIndex, stopNumber);
    bounds.extend(coordinates);
    if (bounds.isValid()) map.fitBounds(bounds, { padding: [48, 48], maxZoom: 14 });
  };

  locatable.forEach((activity) => {
    const city = getCityForDate(activity.date);
    const query = city ? `${activity.location}, ${city}` : activity.location;
    const hasCoordinates = activity.latitude !== null && activity.latitude !== undefined && activity.latitude !== ''
      && activity.longitude !== null && activity.longitude !== undefined && activity.longitude !== ''
      && Number.isFinite(Number(activity.latitude)) && Number.isFinite(Number(activity.longitude));
    const coordinates = hasCoordinates
      ? { lat: Number(activity.latitude), lng: Number(activity.longitude) }
      : state.geocodeCache[query];
    if (coordinates) {
      addLocation(activity, coordinates);
      return;
    }
    if (!geocoder) {
      unresolvedCount += 1;
      return;
    }
    geocoder.geocode({ address: query }, (results, status) => {
      if (renderToken !== mapRenderToken || activeMapProvider !== 'osm') return;
      if (status === 'OK' && results?.[0]) {
        const location = results[0].geometry.location;
        const resolved = { lat: location.lat(), lng: location.lng() };
        state.geocodeCache[query] = resolved;
        saveState();
        addLocation(activity, resolved);
      } else {
        unresolvedCount += 1;
      }
      if (unresolvedCount) {
        mapStatus.textContent = state.language === 'zh'
          ? '部分地點尚未能定位，請從地點建議中選擇地址。'
          : 'Some locations could not be placed. Choose an address from the place suggestions.';
        mapStatus.style.display = 'block';
      }
    });
  });
  if (bounds.isValid()) mapStatus.style.display = 'none';
  else if (!geocoder) {
    mapStatus.textContent = state.language === 'zh'
      ? '請從地點建議中選擇地址以顯示地圖標記。'
      : 'Choose an address from the place suggestions to show map pins.';
    mapStatus.style.display = 'block';
  }
}

async function updateKoreaMapMarkers() {
  if (!map || !window.L) return;
  clearMarkers();
  const renderToken = ++mapRenderToken;
  const days = getTripDays();
  const selectedDate = days[selectedDayIndex];
  const locatable = state.activities
    .filter((activity) => activity.location && isActivityOnDate(activity, selectedDate))
    .sort((first, second) => (
      (first.time || (first.category === 'hotel' ? '08:00' : ''))
        .localeCompare(second.time || (second.category === 'hotel' ? '08:00' : ''))
    ));
  if (!locatable.length) {
    mapStatus.textContent = state.language === 'zh' ? '這一天尚未新增地點。' : 'Add a location to this day to see its pin here.';
    mapStatus.style.display = 'block';
    return;
  }
  mapStatus.style.display = 'none';
  const bounds = L.latLngBounds([]);
  const cachedMarkers = new Map();
  let searchKoreaPlaces = null;
  let searchKoreaPlacesPromise = null;
  const getKoreaPlaceSearcher = async () => {
    if (searchKoreaPlaces) return searchKoreaPlaces;
    if (!window.itinerarySync?.isConfigured()) return null;
    if (!searchKoreaPlacesPromise) {
      searchKoreaPlacesPromise = (async () => {
        try {
          await window.itinerarySync.authenticate();
          return firebase.app().functions('asia-east2').httpsCallable('searchKoreaPlaces');
        } catch (error) {
          console.error('Korea map authentication failed', error);
          return null;
        }
      })();
    }
    searchKoreaPlaces = await searchKoreaPlacesPromise;
    return searchKoreaPlaces;
  };
  locatable.forEach((activity, stopIndex) => {
    const latitude = Number(activity.latitude);
    const longitude = Number(activity.longitude);
    const coordinates = Number.isFinite(latitude) && Number.isFinite(longitude)
      ? { lat: latitude, lng: longitude }
      : state.geocodeCache[`korea:${activity.address || activity.location}`];
    if (!coordinates) return;
    const dayIndex = days.indexOf(activity.date);
    const marker = placeMarker(coordinates, getDayColor(dayIndex), activity, dayIndex, stopIndex + 1);
    cachedMarkers.set(activity, marker);
    bounds.extend([coordinates.lat, coordinates.lng]);
  });
  if (bounds.isValid()) map.fitBounds(bounds, { padding: [40, 40] });

  for (const [stopIndex, activity] of locatable.entries()) {
    if (mapViewMode !== 'day' || renderToken !== mapRenderToken) return;
    const dayIndex = days.indexOf(activity.date);
    const cacheKey = `korea:${activity.address || activity.location}`;
    const latitude = Number(activity.latitude);
    const longitude = Number(activity.longitude);
    const activityCoordinates = Number.isFinite(latitude) && Number.isFinite(longitude)
      ? { lat: latitude, lng: longitude }
      : null;
    let cached = activityCoordinates || state.geocodeCache[cacheKey];
    let marker = cachedMarkers.get(activity);
    const needsGoogleVerification = placesService && !['google-places', 'korea-localized'].includes(activity.koreaCoordinateSource);
    if (!cached || !activity.naverPlaceName || needsGoogleVerification) {
      const locationRevisionAtStart = getActivityLocationRevision(activity);
      const enrichmentIsStale = () => mapViewMode !== 'day'
        || renderToken !== mapRenderToken
        || !state.activities.includes(activity)
        || getActivityLocationRevision(activity) !== locationRevisionAtStart;
      try {
        const city = getCityForDate(activity.date);
        const googleQuery = [activity.location || activity.naverPlaceName, city].filter(Boolean).join(' ');
        const googlePlace = needsGoogleVerification ? await findGoogleKoreaPlace(googleQuery) : null;
        if (enrichmentIsStale()) continue;
        const googleLocation = googlePlace?.geometry?.location;
        let place = null;
        if (googleLocation) {
          place = {
            latitude: googleLocation.lat(),
            longitude: googleLocation.lng(),
            address: googlePlace.formatted_address || activity.address || '',
            name: googlePlace.name || activity.location,
            naverPlaceName: googlePlace.name || activity.naverPlaceName || activity.location,
          };
          activity.placeId = googlePlace.place_id || activity.placeId || '';
          activity.rating = Number(googlePlace.rating) || activity.rating || '';
          activity.googleReviewCount = Number(googlePlace.user_ratings_total) || activity.googleReviewCount || 0;
          activity.category = inferActivityCategory(googlePlace.types, activity.category || 'other');
          activity.koreaCoordinateSource = 'google-places';
        } else {
          const query = [activity.address || activity.location, activity.title, city].filter(Boolean).join(' ');
          const search = await getKoreaPlaceSearcher();
          if (enrichmentIsStale()) continue;
          if (search) {
            const result = await search({ query });
            if (enrichmentIsStale()) continue;
            place = result.data?.places?.[0];
            if (place) activity.koreaCoordinateSource = 'nominatim';
          }
        }
        if (Number.isFinite(place?.latitude) && Number.isFinite(place?.longitude)) {
          cached = { lat: place.latitude, lng: place.longitude };
          state.geocodeCache[cacheKey] = cached;
          activity.latitude = place.latitude;
          activity.longitude = place.longitude;
          if (place.address) {
            activity.address = place.address;
            activity.description = place.address;
            state.geocodeCache[`korea:${place.address}`] = cached;
          }
          if (place.naverPlaceName || place.name) activity.naverPlaceName = place.naverPlaceName || place.name;
          if (!activity.naverUrl && place.naverUrl) activity.naverUrl = place.naverUrl;
          saveState();
        }
      } catch (error) {
        console.error('Korea map geocoding failed', error);
      }
    }
    if (mapViewMode !== 'day' || renderToken !== mapRenderToken) return;
    if (cached) {
      if (marker) marker.setLatLng([cached.lat, cached.lng]);
      else marker = placeMarker(cached, getDayColor(dayIndex), activity, dayIndex, stopIndex + 1);
      bounds.extend([cached.lat, cached.lng]);
    }
  }
  if (bounds.isValid()) map.fitBounds(bounds, { padding: [40, 40] });
  else {
    mapStatus.textContent = state.language === 'zh' ? '無法從地點名稱定位。請加入城市或更完整的地點名稱。' : 'Could not locate these place names. Add the city or a more complete place name.';
    mapStatus.style.display = 'block';
  }
}

function findGoogleKoreaPlace(query) {
  if (!placesService || !window.google?.maps?.places) return Promise.resolve(null);
  return new Promise((resolve) => {
    let settled = false;
    const finish = (place) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      resolve(place);
    };
    const timeout = setTimeout(() => finish(null), 6000);
    placesService.textSearch({ query }, (results, status) => {
      if (status !== google.maps.places.PlacesServiceStatus.OK || !results?.length) {
        finish(null);
        return;
      }
      const nonAdministrative = results.find((place) => !(place.types || []).every((type) => [
        'locality', 'political', 'administrative_area_level_1', 'administrative_area_level_2', 'country',
      ].includes(type)));
      finish(nonAdministrative || results[0]);
    });
  });
}

let suggestedMarkers = [];
let suggestedPolyline = null;
let googleRouteLines = [];
let googleRouteOptions = [];
let selectedGoogleRouteIndex = 0;
let googleRouteSelectHandler = null;
let transitCountdownTimer = null;
let activeTransitCountdown = null;
let selectedTransitStationMarker = null;
let currentSuggestedRoute = null;
let googleTransitRouteUsesCurrentTime = false;
let mapViewMode = 'day';
let mapRenderToken = 0;
let mapMarkerRenderToken = 0;

function getRouteModeStyle(mode) {
  const themeStyles = getComputedStyle(document.documentElement);
  const themeAccent = themeStyles.getPropertyValue('--theme-accent').trim() || '#2f69c7';
  const themeAccentSoft = themeStyles.getPropertyValue('--theme-accent-soft').trim() || '#cce9ff';
  return {
    DRIVING: { color: themeAccent, casingColor: themeAccentSoft, opacity: 0.96, weight: 6 },
    WALKING: { color: '#23875a', casingColor: '#d8f3e5', opacity: 0.96, weight: 5, dashArray: '2 8' },
    BICYCLING: { color: '#d17818', casingColor: '#ffedcf', opacity: 0.96, weight: 5, dashArray: '10 6' },
    TRANSIT: { color: '#2867d8', casingColor: '#dce8ff', opacity: 0.97, weight: 7 },
  }[mode] || { color: themeAccent, casingColor: themeAccentSoft, opacity: 0.96, weight: 6 };
}

function addStyledRouteLine(layer, path, mode, color = '') {
  document.querySelector('.map-stage')?.setAttribute('data-route-mode', mode.toLowerCase());
  const style = getRouteModeStyle(mode);
  const lineColor = color || style.color;
  L.polyline(path, {
    color: style.casingColor,
    opacity: 0.9,
    weight: style.weight + 5,
    lineCap: 'round',
    lineJoin: 'round',
    dashArray: style.dashArray,
  }).addTo(layer);
  return L.polyline(path, {
    color: lineColor,
    opacity: style.opacity,
    weight: style.weight,
    lineCap: 'round',
    lineJoin: 'round',
    dashArray: style.dashArray,
  }).addTo(layer);
}

function addRouteSummaryLabel(layer, path, mode, distance, duration) {
  if (!layer || !Array.isArray(path) || path.length < 2) return;
  const modeLabels = state.language === 'zh'
    ? { DRIVING: '駕車', WALKING: '步行', BICYCLING: '自行車' }
    : { DRIVING: 'Car', WALKING: 'Walk', BICYCLING: 'Bicycle' };
  const content = document.createElement('div');
  content.className = 'route-map-summary';
  const heading = document.createElement('div');
  heading.className = 'route-map-summary-heading';
  const modeDot = document.createElement('span');
  modeDot.className = 'route-map-summary-dot';
  const modeLabel = document.createElement('strong');
  modeLabel.textContent = modeLabels[mode] || mode;
  heading.append(modeDot, modeLabel);
  const metrics = document.createElement('div');
  metrics.className = 'route-map-summary-metrics';
  [[state.language === 'zh' ? '距離' : 'Distance', distance], [state.language === 'zh' ? '時間' : 'ETA', duration]].forEach(([label, value]) => {
    const metric = document.createElement('span');
    const metricLabel = document.createElement('small');
    metricLabel.textContent = label;
    const metricValue = document.createElement('b');
    metricValue.textContent = value;
    metric.append(metricLabel, metricValue);
    metrics.appendChild(metric);
  });
  content.append(heading, metrics);
  L.tooltip({
    permanent: true,
    direction: 'top',
    offset: [0, -8],
    className: `route-map-summary-label is-${mode.toLowerCase()}`,
  })
    .setLatLng(path[Math.floor(path.length / 2)])
    .setContent(content)
    .addTo(layer);
}

function addRouteEndpointMarkers(layer, start, end) {
  if (!window.L || !layer || !start || !end) return;
  const createIcon = (label, className) => L.divIcon({
    className: `route-endpoint-marker ${className}`,
    html: `<span><b>${label}</b></span>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    tooltipAnchor: [0, -22],
  });
  L.marker([start.lat, start.lng], { icon: createIcon('A', 'is-start'), zIndexOffset: 1200 }).addTo(layer);
  L.marker([end.lat, end.lng], { icon: createIcon('B', 'is-end'), zIndexOffset: 1200 }).addTo(layer);
}

function clearSuggestedRouteDisplay() {
  clearGoogleRouteLines();
  googleRouteOptions = [];
  routePlanningList.innerHTML = '';
  routePlanningPanel.classList.add('hidden');
  clearSuggestedGeometry();
}

function clearGoogleRouteLines() {
  googleRouteLines.forEach((line) => {
    if (typeof line.remove === 'function') line.remove();
    else line.setMap(null);
  });
  googleRouteLines = [];
}

function getGoogleRoutePoints(route) {
  route = route?.route || route;
  let points = route?.overview_path || route?.legs?.[0]?.steps?.flatMap((step) => step.path || []) || [];
  if (!points.length && route?.polyline?.encodedPolyline && window.google?.maps?.geometry?.encoding) {
    points = google.maps.geometry.encoding.decodePath(route.polyline.encodedPolyline);
  }
  return points.map((point) => ({ lat: point.lat(), lng: point.lng() }));
}

function getTransitRouteColor(route, fallback = '') {
  const steps = (route?.legs || []).flatMap((leg) => leg.steps || []);
  const color = steps.find((step) => step.transitDetails?.transitLine?.color || step.transit?.line?.color)
    ?.transitDetails?.transitLine?.color
    || steps.find((step) => step.transit?.line?.color)?.transit?.line?.color;
  return color || fallback;
}

function drawGoogleRouteOptions(routes, mode, selectedIndex = 0) {
  document.querySelector('.map-stage')?.setAttribute('data-route-mode', mode.toLowerCase());
  clearGoogleRouteLines();
  if (suggestedPolyline) {
    if (typeof suggestedPolyline.remove === 'function') suggestedPolyline.remove();
    else suggestedPolyline.setMap(null);
    suggestedPolyline = null;
  }
  googleRouteOptions = routes;
  selectedGoogleRouteIndex = Math.min(selectedIndex, routes.length - 1);
  const style = getRouteModeStyle(mode);
  routes.forEach((route, index) => {
    if (index !== selectedGoogleRouteIndex) return;
    const routeSteps = mode === 'TRANSIT'
      ? (route.legs || []).flatMap((leg) => leg.steps || [])
      : [];
    const segments = routeSteps.map((step) => {
      const encodedPath = step.polyline?.encodedPolyline;
      const rawPath = step.path || (encodedPath && window.google?.maps?.geometry?.encoding
        ? google.maps.geometry.encoding.decodePath(encodedPath)
        : []);
      const path = rawPath.map((point) => ({
        lat: typeof point.lat === 'function' ? point.lat() : point.lat,
        lng: typeof point.lng === 'function' ? point.lng() : point.lng,
      }));
      return {
        path,
        isWalking: step.travelMode === 'WALK'
          || step.travelMode === 'WALKING'
          || (!step.travelMode && !step.transitDetails && !step.transit),
        transitColor: step.transitDetails?.transitLine?.color || step.transit?.line?.color || '',
      };
    }).filter((segment) => segment.path.length > 1);
    const routeSegments = segments.length ? segments : [{ path: getGoogleRoutePoints(route), isWalking: false }];
    if (!routeSegments.some((segment) => segment.path.length > 1)) return;
    routeSegments.forEach(({ path, isWalking, transitColor }) => {
      if (path.length < 2) return;
      const segmentStyle = mode === 'TRANSIT' && isWalking
        ? getRouteModeStyle('WALKING')
        : transitColor ? { ...style, color: transitColor } : style;
      if (isLeafletMapProvider()) {
        const casingLine = L.polyline(path, {
          color: segmentStyle.casingColor,
          opacity: 0.94,
          weight: segmentStyle.weight + 5,
          lineCap: 'round',
          lineJoin: 'round',
        }).addTo(map);
        const routeLine = L.polyline(path, {
          color: segmentStyle.color,
          opacity: segmentStyle.opacity,
          weight: segmentStyle.weight,
          dashArray: segmentStyle.dashArray,
          lineCap: 'round',
          lineJoin: 'round',
        }).addTo(map);
        googleRouteLines.push(casingLine, routeLine);
        return;
      }
      const casingLine = new google.maps.Polyline({
        path,
        geodesic: true,
        strokeColor: segmentStyle.casingColor,
        strokeOpacity: 0.94,
        strokeWeight: segmentStyle.weight + 5,
        zIndex: 10,
        clickable: false,
        map,
      });
      const routeLine = new google.maps.Polyline({
        path,
        geodesic: true,
        strokeColor: segmentStyle.color,
        strokeOpacity: segmentStyle.opacity,
        strokeWeight: segmentStyle.weight,
        icons: mode !== 'DRIVING' && !isWalking ? [{
          icon: {
            path: mode === 'TRANSIT' || mode === 'BICYCLING' ? google.maps.SymbolPath.FORWARD_CLOSED_ARROW : 'M 0,-1 0,1',
            strokeColor: segmentStyle.color,
            fillColor: segmentStyle.color,
            strokeOpacity: 1,
            fillOpacity: 1,
            scale: mode === 'TRANSIT' ? 3.5 : 2.8,
          },
          offset: '50%',
          repeat: mode === 'TRANSIT' ? '100px' : '70px',
        }] : undefined,
        zIndex: 11,
        clickable: false,
        map,
      });
      googleRouteLines.push(casingLine, routeLine);
    });
  });
}

function addGoogleRouteEndpoints(start, end) {
  if (!start || !end || !map) return;
  const themeAccent = getComputedStyle(document.documentElement).getPropertyValue('--theme-accent').trim() || '#2f69c7';
  if (isLeafletMapProvider()) {
    const toPoint = (point) => ({
      lat: typeof point.lat === 'function' ? point.lat() : point.lat,
      lng: typeof point.lng === 'function' ? point.lng() : point.lng,
    });
    const layer = L.featureGroup().addTo(map);
    addRouteEndpointMarkers(layer, toPoint(start), toPoint(end));
    suggestedMarkers.push(layer);
    return;
  }
  [
    { position: start, label: 'A', color: themeAccent },
    { position: end, label: 'B', color: '#c45b4d' },
  ].forEach(({ position, label, color }) => {
    suggestedMarkers.push(new google.maps.Marker({
      position,
      map,
      zIndex: 25,
      clickable: false,
      icon: {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="34" height="42" viewBox="0 0 34 42"><path d="M17 2C8.7 2 2 8.7 2 17c0 10.5 15 23 15 23s15-12.5 15-23C32 8.7 25.3 2 17 2Z" fill="${color}" stroke="${getComputedStyle(document.documentElement).getPropertyValue('--theme-surface').trim() || '#fff'}" stroke-width="3"/><text x="17" y="22" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="12" font-weight="800" fill="#fff">${label}</text></svg>`)}`,
        scaledSize: new google.maps.Size(34, 42),
        anchor: new google.maps.Point(17, 40),
      },
    }));
  });
}

function selectGoogleRoute(index, routes, mode, onSelect) {
  selectedGoogleRouteIndex = index;
  if (activeMapProvider === 'google' || activeMapProvider === 'osm') drawGoogleRouteOptions(routes, mode, index);
  googleRouteSelectHandler = onSelect;
  renderGoogleRoutePlanning(routes, index, mode, onSelect);
  onSelect(index);
}

function renderGoogleRoutePlanning(routes, selectedIndex, mode, onSelect) {
  googleRouteSelectHandler = onSelect;
  routePlanningList.innerHTML = '';
  const availableRoutes = routes.slice(0, 3);
  routePlanningPanel.classList.toggle('hidden', availableRoutes.length < 2);
  availableRoutes.forEach((route, index) => {
    const leg = route.legs?.[0];
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'route-plan-option';
    option.classList.toggle('is-selected', index === selectedIndex);
    option.setAttribute('aria-pressed', String(index === selectedIndex));
    option.style.setProperty('--route-color', mode === 'TRANSIT'
      ? getTransitRouteColor(route, getRouteModeStyle(mode).color)
      : getRouteModeStyle(mode).color);
    const name = document.createElement('strong');
    name.textContent = mode === 'TRANSIT'
      ? getTransitCandidateLabel(route, routes, index)
      : (route.routeOptionLabel || (index === 0
      ? (state.language === 'zh' ? '建議路線' : 'Recommended')
      : `${state.language === 'zh' ? '替代路線' : 'Alternative'} ${index}`));
    const metrics = document.createElement('span');
    const duration = leg?.duration?.text || formatRouteDuration(route.duration);
    const distance = leg?.distance?.text || formatRouteDistance(Number(route.distanceMeters) || 0);
    const transitMetrics = mode === 'TRANSIT' ? getTransitCandidateMetrics(route) : null;
    metrics.textContent = transitMetrics
      ? `${transitMetrics.duration} · ${transitMetrics.distance} · ${t('walking')} ${formatRouteDistance(transitMetrics.walkingDistanceMeters)} · ${transitText(transitMetrics.transfers === 1 ? 'transferCountSingular' : 'transferCount', { count: transitMetrics.transfers })}`
      : `${duration} · ${distance}`;
    option.append(name, metrics);
    option.addEventListener('click', () => selectGoogleRoute(index, routes, mode, onSelect));
    routePlanningList.appendChild(option);
  });
}

function renderSpotRouteSelectors(days) {
  const selectedDate = days[selectedDayIndex];
  const spots = state.activities
    .filter((activity) => isActivityOnDate(activity, selectedDate) && activity.location)
    .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  const previousA = spotASelect.value;
  const previousB = spotBSelect.value;
  spotASelect.innerHTML = '';
  spotBSelect.innerHTML = '';
  spots.forEach((spot) => {
    const label = spot.title || spot.location;
    spotASelect.add(new Option(label, spot.id));
    spotBSelect.add(new Option(label, spot.id));
  });
  if (spots.length < 2) {
    renderSpotPlaceSuggestions(spotASelect, spotAChoiceName, spotASuggestions, spots);
    renderSpotPlaceSuggestions(spotBSelect, spotBChoiceName, spotBSuggestions, spots);
    spotASelect.disabled = true;
    spotBSelect.disabled = true;
    spotAChoice.disabled = true;
    spotBChoice.disabled = true;
    if (mapRequestRouteBtn) mapRequestRouteBtn.disabled = true;
    spotRouteStatus.textContent = state.language === 'zh' ? '需要至少兩個地點' : 'Add two locations';
    spotRouteResult.textContent = '';
    spotFareGrid.innerHTML = '';
    currentSuggestedRoute = null;
    saveSuggestedRouteBtn.disabled = true;
    return;
  }
  spotASelect.disabled = false;
  spotBSelect.disabled = false;
  spotAChoice.disabled = false;
  spotBChoice.disabled = false;
  if (mapRequestRouteBtn) mapRequestRouteBtn.disabled = false;
  spotASelect.value = spots.some((spot) => spot.id === previousA) ? previousA : spots[0].id;
  spotBSelect.value = spots.some((spot) => spot.id === previousB && spot.id !== spotASelect.value)
    ? previousB
    : spots.find((spot) => spot.id !== spotASelect.value).id;
  renderSpotPlaceSuggestions(spotASelect, spotAChoiceName, spotASuggestions, spots);
  renderSpotPlaceSuggestions(spotBSelect, spotBChoiceName, spotBSuggestions, spots);
  updateSpotRouteChoiceName(spotASelect, spotAChoiceName);
  updateSpotRouteChoiceName(spotBSelect, spotBChoiceName);
  spotRouteStatus.textContent = mapsApiLoaded
    ? (state.language === 'zh' ? '選擇地點與交通方式以查看路線' : 'Choose spots and a travel mode to view the route')
    : 'Map API loading…';
}

function updateSpotRouteChoiceName(select, nameElement) {
  const selectedOption = select.options[select.selectedIndex];
  nameElement.textContent = selectedOption?.textContent || (state.language === 'zh' ? '選擇地點' : 'Choose a place');
}

function renderSpotPlaceSuggestions(select, nameElement, listbox, spots) {
  listbox.replaceChildren();
  spots.forEach((spot) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'spot-place-suggestion';
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', String(spot.id === select.value));
    option.dataset.spotId = spot.id;

    const title = document.createElement('strong');
    title.textContent = spot.title || spot.location || (state.language === 'zh' ? '未命名地點' : 'Unnamed place');
    const address = document.createElement('small');
    address.textContent = spot.address || spot.location || '';
    option.append(title, address);
    option.addEventListener('click', () => {
      select.value = spot.id;
      updateSpotRouteChoiceName(select, nameElement);
      listbox.querySelectorAll('[role="option"]').forEach((entry) => {
        entry.setAttribute('aria-selected', String(entry === option));
      });
      listbox.hidden = true;
      listbox.previousElementSibling.setAttribute('aria-expanded', 'false');
      select.dispatchEvent(new Event('change', { bubbles: true }));
      listbox.previousElementSibling.focus();
    });
    listbox.appendChild(option);
  });
}

function initSpotPlaceSuggestionMenus() {
  const controls = [
    { control: spotAChoice, listbox: spotASuggestions },
    { control: spotBChoice, listbox: spotBSuggestions },
  ];
  const closeMenus = (exceptListbox = null) => {
    controls.forEach(({ control, listbox }) => {
      if (listbox === exceptListbox) return;
      listbox.hidden = true;
      control.setAttribute('aria-expanded', 'false');
    });
  };

  controls.forEach(({ control, listbox }) => {
    control.addEventListener('click', () => {
      const shouldOpen = listbox.hidden;
      closeMenus(listbox);
      listbox.hidden = !shouldOpen;
      control.setAttribute('aria-expanded', String(shouldOpen));
      if (shouldOpen) {
        const selected = listbox.querySelector('[aria-selected="true"]');
        (selected || listbox.querySelector('[role="option"]'))?.focus();
      }
    });

    control.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowDown' && event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      closeMenus(listbox);
      listbox.hidden = false;
      control.setAttribute('aria-expanded', 'true');
      (listbox.querySelector('[aria-selected="true"]') || listbox.querySelector('[role="option"]'))?.focus();
    });

    listbox.addEventListener('keydown', (event) => {
      const options = [...listbox.querySelectorAll('[role="option"]')];
      const index = options.indexOf(document.activeElement);
      let nextIndex = index;
      if (event.key === 'ArrowDown') nextIndex = Math.min(index + 1, options.length - 1);
      else if (event.key === 'ArrowUp') nextIndex = Math.max(index - 1, 0);
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = options.length - 1;
      else if (event.key === 'Escape') {
        listbox.hidden = true;
        control.setAttribute('aria-expanded', 'false');
        control.focus();
        event.preventDefault();
        return;
      } else return;
      event.preventDefault();
      options[nextIndex]?.focus();
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.spot-route-control')) closeMenus();
  });
}

function requestSuggestedRoute() {
  if (!spotASelect.value || !spotBSelect.value || spotASelect.value === spotBSelect.value) return;
  const from = state.activities.find((activity) => activity.id === spotASelect.value);
  const to = state.activities.find((activity) => activity.id === spotBSelect.value);
  if (!from || !to) return;
  if (getMapProviderForDate(from.date) === 'naver') {
    requestKoreaSuggestedRoute(from, to);
    return;
  }
  const city = getCityForDate(from.date);
  const origin = from.address || (city ? `${from.location}, ${city}` : from.location);
  const destination = to.address || (city ? `${to.location}, ${city}` : to.location);
  const mode = routeModeSelect.value;
  mapViewMode = 'route';
  const routeToken = ++mapRenderToken;
  googleTransitRouteUsesCurrentTime = false;
  clearSuggestedRouteDisplay();
  spotRouteStatus.textContent = state.language === 'zh' ? '規劃中…' : 'Planning…';
  spotRouteResult.textContent = '';
  spotFareGrid.innerHTML = '';
  currentSuggestedRoute = null;
  saveSuggestedRouteBtn.disabled = true;
  if (!directionsService) {
    spotRouteStatus.textContent = state.language === 'zh'
      ? 'Google 路線服務尚未載入，請重新載入地圖後再試。'
      : 'Google route service is not ready. Reload the map and try again.';
    return;
  }
  if (mode === 'TRANSIT') {
    requestGoogleTransitRoute(from, to, routeToken).then((handled) => {
      if (!handled && mapViewMode === 'route' && routeToken === mapRenderToken) {
        requestLegacySuggestedRoute(from, to, mode, routeToken, origin, destination);
      }
    });
    return;
  }
  requestLegacySuggestedRoute(from, to, mode, routeToken, origin, destination);
}

function getPlannedTransitDeparture(activity) {
  const date = String(activity?.date || '');
  const time = String(activity?.time || '09:00');
  const dateParts = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const timeParts = time.match(/^(\d{1,2}):(\d{2})/);
  if (!dateParts || !timeParts || !isJapanDestination(getCityForDate(date))) {
    return new Date(`${date}T${time}:00`);
  }
  const [, year, month, day] = dateParts;
  const [, hour, minute] = timeParts;
  return new Date(Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour) - 9, Number(minute)));
}

function requestLegacySuggestedRoute(from, to, mode, routeToken, origin, destination, options = {}) {
  const useTransitPlaceNames = mode === 'TRANSIT' && isJapanDestination(getCityForDate(from.date));
  const fromLat = from ? Number(from.latitude) : NaN;
  const fromLng = from ? Number(from.longitude) : NaN;
  const toLat = to ? Number(to.latitude) : NaN;
  const toLng = to ? Number(to.longitude) : NaN;
  const originLatLng = !useTransitPlaceNames && Number.isFinite(fromLat) && Number.isFinite(fromLng)
    ? new google.maps.LatLng(fromLat, fromLng)
    : origin;
  const destinationLatLng = !useTransitPlaceNames && Number.isFinite(toLat) && Number.isFinite(toLng)
    ? new google.maps.LatLng(toLat, toLng)
    : destination;
  const request = {
    origin: originLatLng,
    destination: destinationLatLng,
    travelMode: google.maps.TravelMode[mode],
    provideRouteAlternatives: mode === 'DRIVING',
  };
  if (mode === 'TRANSIT') {
    const plannedDeparture = getPlannedTransitDeparture(from);
    request.transitOptions = {
      departureTime: options.useCurrentTransitTime
        ? new Date()
        : Number.isNaN(plannedDeparture.getTime()) || plannedDeparture <= new Date()
        ? new Date()
        : plannedDeparture,
    };
  }
  directionsService.route(request, (result, status) => {
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
    if (status !== 'OK' || !result.routes.length) {
      const plannedDeparture = getPlannedTransitDeparture(from);
      if (status === 'ZERO_RESULTS' && mode === 'TRANSIT' && useTransitPlaceNames
        && !options.useCurrentTransitTime && plannedDeparture > new Date()) {
        requestLegacySuggestedRoute(from, to, mode, routeToken, origin, destination, { useCurrentTransitTime: true });
        return;
      }
      spotRouteStatus.textContent = state.language === 'zh'
        ? `找不到路線（${status}）`
        : `Google route unavailable (${status}). Check the Maps Directions API, billing, key restrictions, and the selected addresses.`;
      geocodeSuggestedSpots(from, to, mode, routeToken);
      return;
    }
    clearSuggestedGeometry();
    const routes = result.routes;
    drawGoogleRouteOptions(routes, 0, mode);
    const leg = routes[0].legs[0];
    const transitDetails = getTransitRouteDetails(leg, routes[0]);
    const routeSteps = mode === 'TRANSIT' ? null : getGoogleTravelSteps(leg, mode);
    const alternativeCount = Math.max(0, result.routes.length - 1);
    spotRouteStatus.textContent = options.useCurrentTransitTime
      ? (state.language === 'zh' ? '目前可用的大眾運輸路線（非行程日期）' : 'Transit route available now · not for the trip date')
      : alternativeCount
      ? (state.language === 'zh'
        ? `Google 建議路線（另有 ${alternativeCount} 條）`
        : `Google suggested route (${alternativeCount} alternative${alternativeCount === 1 ? '' : 's'})`)
      : (state.language === 'zh' ? 'Google 建議路線' : 'Google suggested route');
    spotRouteResult.textContent = `${leg.distance.text} · ${leg.duration.text}`;
    renderFareEstimates(Number(leg.distance.value) || 0, leg.duration.text, false, transitDetails, routeSteps);
    currentSuggestedRoute = buildSuggestedRoute(from, to, mode, leg.distance.text, leg.duration.text, false, leg.start_location, leg.end_location, transitDetails, routeSteps);
    const routePoints = getGoogleRoutePoints(routes[0]);
    const routeBounds = new google.maps.LatLngBounds();
    routePoints.forEach((point) => routeBounds.extend(point));
    focusGoogleRoute(routeBounds);
    addGoogleRouteEndpoints(routePoints[0], routePoints[routePoints.length - 1]);
    renderGoogleRoutePlanning(routes, 0, mode, (index) => {
      const selectedRoute = routes[index];
      const selectedLeg = selectedRoute?.legs?.[0];
      if (!selectedLeg) return;
      clearSuggestedGeometry();
      drawGoogleRouteOptions(routes, index, mode);
      const selectedPoints = getGoogleRoutePoints(selectedRoute);
      const selectedBounds = new google.maps.LatLngBounds();
      selectedPoints.forEach((point) => selectedBounds.extend(point));
      focusGoogleRoute(selectedBounds);
      addGoogleRouteEndpoints(selectedPoints[0], selectedPoints[selectedPoints.length - 1]);
      const selectedDetails = getTransitRouteDetails(selectedLeg, selectedRoute);
      const selectedSteps = mode === 'TRANSIT' ? null : getGoogleTravelSteps(selectedLeg, mode);
      spotRouteResult.textContent = `${selectedLeg.distance.text} · ${selectedLeg.duration.text}`;
      renderFareEstimates(Number(selectedLeg.distance.value) || 0, selectedLeg.duration.text, false, selectedDetails, selectedSteps);
      currentSuggestedRoute = buildSuggestedRoute(from, to, mode, selectedLeg.distance.text, selectedLeg.duration.text, false, selectedLeg.start_location, selectedLeg.end_location, selectedDetails, selectedSteps);
      saveSuggestedRouteBtn.disabled = false;
    });
    saveSuggestedRouteBtn.disabled = false;
  });
}

function getRoutesWaypoint(activity, city) {
  if (isJapanDestination(city)) {
    return { address: activity.address || `${activity.location}, ${city}` };
  }
  if (activity.placeId) return { placeId: activity.placeId };
  if (!isJapanDestination(city)
    && Number.isFinite(activity.latitude) && Number.isFinite(activity.longitude)) {
    return { location: { latLng: { latitude: activity.latitude, longitude: activity.longitude } } };
  }
  return { address: activity.address || (city ? `${activity.location}, ${city}` : activity.location) };
}

function getGoogleTransitDirectionsUrl(from, to) {
  const params = new URLSearchParams({
    api: '1',
    origin: from.address || from.location,
    destination: to.address || to.location,
    travelmode: 'transit',
  });
  if (from.placeId) params.set('origin_place_id', from.placeId);
  if (to.placeId) params.set('destination_place_id', to.placeId);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function formatRouteDuration(duration = '') {
  const seconds = Number.parseInt(duration, 10) || 0;
  const minutes = Math.max(1, Math.round(seconds / 60));
  return minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes} min`;
}

function formatRouteDistance(distanceMeters = 0) {
  return distanceMeters < 1000
    ? `${Math.round(distanceMeters)} m`
    : `${(distanceMeters / 1000).toFixed(1)} km`;
}

function getRoutesTransitDetails(route) {
  const rawSteps = (route.legs || []).flatMap((leg) => leg.steps || []);
  const aggregatedSteps = [];
  for (const step of rawSteps) {
    const isWalking = !step.transitDetails && (step.travelMode === 'WALK' || !step.travelMode);
    const lastStep = aggregatedSteps[aggregatedSteps.length - 1];
    const isLastWalking = lastStep && !lastStep.transitDetails && (lastStep.travelMode === 'WALK' || !lastStep.travelMode);
    if (isWalking && isLastWalking) {
      lastStep.distanceMeters = (lastStep.distanceMeters || 0) + (step.distanceMeters || 0);
      const lastSeconds = Number.parseInt(lastStep.staticDuration, 10) || 0;
      const currentSeconds = Number.parseInt(step.staticDuration, 10) || 0;
      lastStep.staticDuration = `${lastSeconds + currentSeconds}s`;
    } else {
      aggregatedSteps.push({ ...step });
    }
  }
  const segments = aggregatedSteps.map((step) => {
    const transit = step.transitDetails;
    if (!transit) {
      return {
        type: step.travelMode || 'WALK',
        distance: formatRouteDistance(step.distanceMeters || 0),
        duration: formatRouteDuration(step.staticDuration),
      };
    }
    const line = transit.transitLine || {};
    const vehicle = line.vehicle?.type || line.vehicle?.name?.text || 'Transit';
    const service = line.nameShort || line.name || vehicle;
    const localized = transit.localizedValues || {};
    const departure = transit.stopDetails?.departureStop || {};
    const arrival = transit.stopDetails?.arrivalStop || {};
    const intermediateStops = (transit.stopDetails?.intermediateStops || transit.intermediateStops || [])
      .map((stop) => localizeTransitRailText(typeof stop === 'string' ? stop : (stop.name || stop.displayName || '')))
      .filter(Boolean);
    return {
      type: 'TRANSIT',
      service: localizeTransitRailText(service === vehicle ? vehicle : `${vehicle} ${service}`),
      lineShortName: localizeTransitRailText(line.nameShort || ''),
      lineName: localizeTransitRailText(line.name || ''),
      vehicle,
      color: line.color ? `#${line.color.replace(/^#/, '')}` : '#24a148',
      headsign: localizeTransitRailText(transit.headsign || ''),
      stops: transit.stopCount || 0,
      intermediateStops,
      departureStop: localizeTransitRailText(departure.name || ''),
      arrivalStop: localizeTransitRailText(arrival.name || ''),
      departurePlatform: departure.platform?.name || departure.platform || transit.departurePlatform || '',
      arrivalPlatform: arrival.platform?.name || arrival.platform || transit.arrivalPlatform || '',
      departureEntrance: departure.entrance?.name || departure.entrance || transit.departureEntrance || '',
      arrivalExit: arrival.exit?.name || arrival.exit || transit.arrivalExit || '',
      departureCarPosition: departure.vehiclePosition || transit.departureVehiclePosition || '',
      arrivalCarPosition: arrival.vehiclePosition || transit.arrivalVehiclePosition || '',
      departureCoordinates: normalizeTransitCoordinates(departure.location),
      arrivalCoordinates: normalizeTransitCoordinates(arrival.location),
      departureTimestamp: getTransitTimestamp(transit.stopDetails?.departureTime),
      arrivalTimestamp: getTransitTimestamp(transit.stopDetails?.arrivalTime),
      departureTime: localized.departureTime?.time?.text || '',
      arrivalTime: localized.arrivalTime?.time?.text || '',
      distance: formatRouteDistance(step.distanceMeters || 0),
      duration: formatRouteDuration(step.staticDuration),
    };
  });
  const legs = segments.filter((segment) => segment.type === 'TRANSIT');
  return legs.length ? {
    legs,
    segments,
    totalDuration: formatRouteDuration(route.duration),
    fare: formatTransitFare(route.travelAdvisory?.transitFare?.localizedValues?.fare
      || route.travelAdvisory?.transitFare),
    rideCount: legs.length,
    transferCount: Math.max(0, legs.length - 1),
    realtimeAvailable: false,
  } : null;
}

async function fetchGoogleTransitRoutes(from, to, departureTime, city, allowedTravelModes) {
  if (!GOOGLE_MAPS_API_KEY) return null;
  const response = await fetch('https://routes.googleapis.com/directions/v2:computeRoutes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': GOOGLE_MAPS_API_KEY,
        'X-Goog-FieldMask': 'routes.duration,routes.distanceMeters,routes.travelAdvisory.transitFare,routes.polyline.encodedPolyline,routes.legs.steps.distanceMeters,routes.legs.steps.staticDuration,routes.legs.steps.travelMode,routes.legs.steps.polyline.encodedPolyline,routes.legs.steps.transitDetails',
      },
      body: JSON.stringify({
        origin: getRoutesWaypoint(from, city),
        destination: getRoutesWaypoint(to, city),
        travelMode: 'TRANSIT',
        computeAlternativeRoutes: true,
        departureTime: departureTime.toISOString(),
        transitPreferences: {
          allowedTravelModes,
          routingPreference: 'FEWER_TRANSFERS',
        },
        languageCode: state.language === 'zh' ? 'zh-TW' : 'en-US',
        units: 'METRIC',
      }),
    });
  if (!response.ok) {
    let detail = '';
    try {
      const payload = await response.json();
      detail = payload?.error?.message || payload?.error?.status || '';
    } catch (error) {
      detail = '';
    }
    throw new Error(`HTTP ${response.status}${detail ? `: ${detail}` : ''}`);
  }
  return response.json();
}

async function requestGoogleTransitRoute(from, to, routeToken) {
  if (!GOOGLE_MAPS_API_KEY) {
    return false;
  }
  if (!window.google?.maps?.geometry?.encoding) {
    return false;
  }
  const city = getCityForDate(from.date);
  const plannedDeparture = getPlannedTransitDeparture(from);
  const hasFuturePlannedDeparture = !Number.isNaN(plannedDeparture.getTime()) && plannedDeparture > new Date();
  let departureTime = hasFuturePlannedDeparture ? plannedDeparture : new Date(Date.now() + 60000);
  let usingCurrentTime = !hasFuturePlannedDeparture;
  try {
    let result = await fetchGoogleTransitRoutes(
      from, to, departureTime, city, ['BUS', 'SUBWAY', 'TRAIN', 'LIGHT_RAIL', 'RAIL'],
    );
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return true;
    if (!result.routes?.length && hasFuturePlannedDeparture) {
      departureTime = new Date(Date.now() + 60000);
      result = await fetchGoogleTransitRoutes(
        from, to, departureTime, city, ['BUS', 'SUBWAY', 'TRAIN', 'LIGHT_RAIL', 'RAIL'],
      );
      usingCurrentTime = true;
      if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return true;
    }
    if (!result.routes?.length) {
      return false;
    }
    googleTransitRouteUsesCurrentTime = usingCurrentTime;
    const transitCandidates = await getGoogleTransitRouteCandidates(from, to, result.routes, departureTime, city);
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return true;
    if (transitCandidates.length > 1) {
      return isLeafletMapProvider()
        ? renderLeafletTransitRouteCandidates(transitCandidates, from, to, routeToken)
        : renderGoogleTransitRouteCandidates(transitCandidates, from, to, routeToken);
    }
    const route = transitCandidates[0] || result.routes[0];
    if (isLeafletMapProvider()) {
      return renderLeafletRoutesTransitRoute(route, from, to, routeToken);
    }
    const encodedPath = route.polyline?.encodedPolyline;
    if (!encodedPath) return false;
    const path = google.maps.geometry.encoding.decodePath(encodedPath);
    clearSuggestedGeometry();
    const routePoints = path.map((position) => ({ lat: position.lat(), lng: position.lng() }));
    drawGoogleRouteOptions(result.routes, 'TRANSIT', 0);
    addGoogleRouteEndpoints(routePoints[0], routePoints[routePoints.length - 1]);
    const bounds = new google.maps.LatLngBounds();
    path.forEach((position) => bounds.extend(position));
    focusGoogleRoute(bounds);
    const distanceMeters = Number(route.distanceMeters) || 0;
    const distance = formatRouteDistance(distanceMeters);
    const duration = formatRouteDuration(route.duration);
    const transitDetails = getRoutesTransitDetails(route);
    const alternativeCount = Math.max(0, result.routes.length - 1);
    spotRouteStatus.textContent = googleTransitRouteUsesCurrentTime
      ? getCurrentTransitRouteStatus()
      : alternativeCount
      ? (state.language === 'zh' ? `Google 建議路線（另有 ${alternativeCount} 條）` : `Google suggested route (${alternativeCount} alternative${alternativeCount === 1 ? '' : 's'})`)
      : (state.language === 'zh' ? 'Google 建議路線' : 'Google suggested route');
    spotRouteResult.textContent = `${distance} · ${duration}`;
    renderFareEstimates(distanceMeters, duration, false, transitDetails);
    currentSuggestedRoute = buildSuggestedRoute(from, to, 'TRANSIT', distance, duration, false, null, null, transitDetails);
    currentSuggestedRoute.routeProvider = 'google-routes';
    if (path.length) {
      currentSuggestedRoute.fromCoordinates = { lat: path[0].lat(), lng: path[0].lng() };
      currentSuggestedRoute.toCoordinates = { lat: path[path.length - 1].lat(), lng: path[path.length - 1].lng() };
    }
    renderGoogleRoutePlanning(result.routes, 0, 'TRANSIT', (index) => {
      const selected = result.routes[index];
      if (!selected) return;
      clearSuggestedGeometry();
      const points = getGoogleRoutePoints(selected);
      if (points.length < 2) return;
      drawGoogleRouteOptions(result.routes, index, 'TRANSIT');
      const bounds = new google.maps.LatLngBounds();
      points.forEach((point) => bounds.extend(point));
      focusGoogleRoute(bounds);
      addGoogleRouteEndpoints(points[0], points[points.length - 1]);
      const selectedDistance = formatRouteDistance(Number(selected.distanceMeters) || 0);
      const selectedDuration = formatRouteDuration(selected.duration);
      const selectedDetails = getRoutesTransitDetails(selected);
      spotRouteResult.textContent = `${selectedDistance} · ${selectedDuration}`;
      renderFareEstimates(Number(selected.distanceMeters) || 0, selectedDuration, false, selectedDetails);
      currentSuggestedRoute = buildSuggestedRoute(from, to, 'TRANSIT', selectedDistance, selectedDuration, false, new google.maps.LatLng(points[0].lat, points[0].lng), new google.maps.LatLng(points[points.length - 1].lat, points[points.length - 1].lng), selectedDetails);
      currentSuggestedRoute.routeProvider = 'google-routes';
      saveSuggestedRouteBtn.disabled = false;
    });
    saveSuggestedRouteBtn.disabled = false;
    return true;
  } catch (error) {
    console.warn('Google transit route failed', error);
    return false;
  }
}

function getTransitCandidateDetails(route) {
  return route.transitRouteSource === 'directions'
    ? getTransitRouteDetails(route.legs?.[0] || {}, route)
    : getRoutesTransitDetails(route);
}

function getTransitCandidateCategory(route) {
  const details = getTransitCandidateDetails(route);
  const vehicles = (details?.legs || [])
    .map((leg) => String(leg.vehicle || '').toLowerCase())
    .join(' ');
  if (/subway|metro|지하철|도시철도|전철/.test(vehicles)) return 'subway';
  if (/train|rail|tram|light_rail|철도|열차|기차|트램/.test(vehicles)) return 'train';
  if (/bus|버스/.test(vehicles)) return 'bus';
  return 'transit';
}

function getTransitCandidateLabel(route, routes, index) {
  const category = getTransitCandidateCategory(route);
  const label = t(category);
  const priorMatches = routes.slice(0, index)
    .filter((candidate) => getTransitCandidateCategory(candidate) === category).length;
  const routeNumber = priorMatches + 1;
  return state.language === 'zh'
    ? `${label}路線 ${routeNumber}`
    : `${label} route ${routeNumber}`;
}

function getTransitCandidateMetrics(route) {
  const leg = route.legs?.[0];
  const distanceMeters = Number(route.distanceMeters ?? leg?.distance?.value) || 0;
  const routeDurationSeconds = Number.parseInt(route.duration, 10)
    || Number(leg?.duration?.value)
    || 0;
  const totalDurationSeconds = routeDurationSeconds || (route.legs || [])
    .reduce((total, routeLeg) => total + (Number(routeLeg.duration?.value) || 0), 0);
  const duration = formatTransitMinutes(formatRouteDuration(`${totalDurationSeconds}s`));
  const steps = (route.legs || []).flatMap((routeLeg) => routeLeg.steps || []);
  const walkingDistanceMeters = steps.reduce((total, step) => {
    const isWalking = route.transitRouteSource === 'directions'
      ? !step.transit
      : !step.transitDetails;
    return total + (isWalking ? Number(step.distanceMeters ?? step.distance?.value) || 0 : 0);
  }, 0);
  const transitRideCount = getTransitCandidateDetails(route)?.legs?.length || 0;
  return {
    distanceMeters,
    distance: formatRouteDistance(distanceMeters),
    duration,
    durationSeconds: totalDurationSeconds,
    walkingDistanceMeters,
    transfers: Math.max(0, transitRideCount - 1),
  };
}

function getTransitCandidateGeometryKey(route) {
  if (route.overview_polyline?.points) return route.overview_polyline.points;
  if (route.polyline?.encodedPolyline) return route.polyline.encodedPolyline;
  return getGoogleRoutePoints(route).map((point) => `${point.lat.toFixed(5)},${point.lng.toFixed(5)}`).join(';');
}

async function getGoogleTransitRouteCandidates(from, to, recommendedRoutes, departureTime, city) {
  const subwayResult = await fetchGoogleTransitRoutes(from, to, departureTime, city, ['SUBWAY']).catch(() => null);
  const subwayRoutes = (subwayResult?.routes || []).filter((route) => {
    route.transitRouteSource = 'routes';
    return getTransitCandidateCategory(route) === 'subway';
  });
  const routes = (Array.isArray(recommendedRoutes) ? recommendedRoutes : [])
    .map((route) => ({ ...route, transitRouteSource: 'routes' }));
  const candidates = [routes[0], ...subwayRoutes, ...routes.slice(1)].filter(Boolean);
  const uniqueRoutes = [];
  const seen = new Set();
  candidates.forEach((candidate) => {
    const key = getTransitCandidateGeometryKey(candidate);
    if (!key || seen.has(key)) return;
    seen.add(key);
    uniqueRoutes.push(candidate);
  });
  return uniqueRoutes
    .sort((first, second) => {
      const firstMetrics = getTransitCandidateMetrics(first);
      const secondMetrics = getTransitCandidateMetrics(second);
      const firstScore = firstMetrics.durationSeconds
        + firstMetrics.walkingDistanceMeters * 0.35
        + firstMetrics.transfers * 90;
      const secondScore = secondMetrics.durationSeconds
        + secondMetrics.walkingDistanceMeters * 0.35
        + secondMetrics.transfers * 90;
      return firstScore - secondScore
        || firstMetrics.durationSeconds - secondMetrics.durationSeconds
        || firstMetrics.walkingDistanceMeters - secondMetrics.walkingDistanceMeters
        || firstMetrics.transfers - secondMetrics.transfers;
    })
    .slice(0, 3);
}

function selectTransitCandidate(route, from, to, transitDetails) {
  const { distanceMeters, distance, duration } = getTransitCandidateMetrics(route);
  const leg = route.legs?.[0];
  const points = getGoogleRoutePoints(route);
  renderFareEstimates(distanceMeters, duration, false, transitDetails);
  currentSuggestedRoute = buildSuggestedRoute(
    from,
    to,
    'TRANSIT',
    distance,
    duration,
    false,
    leg?.start_location || (points[0] ? new google.maps.LatLng(points[0].lat, points[0].lng) : null),
    leg?.end_location || (points.length ? new google.maps.LatLng(points[points.length - 1].lat, points[points.length - 1].lng) : null),
    transitDetails,
  );
  currentSuggestedRoute.routeProvider = route.transitRouteSource === 'directions' ? 'google-directions' : 'google-routes';
  saveSuggestedRouteBtn.disabled = false;
}

function getCurrentTransitRouteStatus() {
  return state.language === 'zh'
    ? '目前可用的大眾運輸路線（非行程日期）'
    : 'Transit route available now · not for the trip date';
}

function getSuggestedTransitRouteStatus() {
  return googleTransitRouteUsesCurrentTime ? getCurrentTransitRouteStatus() : t('suggestedTransitRoute');
}

function getTransitStepPath(step) {
  const encodedPath = step.polyline?.encodedPolyline;
  const points = step.path || (encodedPath && window.google?.maps?.geometry?.encoding
    ? google.maps.geometry.encoding.decodePath(encodedPath)
    : []);
  return points.map((point) => ({
    lat: typeof point.lat === 'function' ? point.lat() : point.lat,
    lng: typeof point.lng === 'function' ? point.lng() : point.lng,
  })).filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lng));
}

function requestGooglePedestrianPath(start, end) {
  if (!directionsService || !window.google?.maps?.TravelMode?.WALKING) return Promise.resolve(null);
  return new Promise((resolve) => {
    let settled = false;
    const finish = (path) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      resolve(path);
    };
    const timeout = setTimeout(() => finish(null), 7000);
    directionsService.route({
      origin: new google.maps.LatLng(start.lat, start.lng),
      destination: new google.maps.LatLng(end.lat, end.lng),
      travelMode: google.maps.TravelMode.WALKING,
    }, (result, status) => {
      const leg = status === 'OK' ? result?.routes?.[0]?.legs?.[0] : null;
      const path = leg?.steps?.flatMap((step) => step.path || []) || [];
      finish(path.length > 1
        ? path.map((point) => ({ lat: point.lat(), lng: point.lng() }))
        : null);
    });
  });
}

async function rerouteKoreaTransitWalkingSteps(steps) {
  if (!directionsService || !Array.isArray(steps)) return new Map();
  const walkingSteps = steps
    .map((step, index) => ({ step, index }))
    .filter(({ step }) => !step.transitDetails && !step.transit
      && (step.travelMode === 'WALK' || step.travelMode === 'WALKING' || !step.travelMode))
    .slice(0, 8);
  if (activeMapProvider === 'naver' && walkingSteps.length && window.itinerarySync?.isConfigured()) {
    try {
      await window.itinerarySync.authenticate();
      const getKoreaRoutes = firebase.app().functions('asia-east2').httpsCallable('getKoreaRoutes');
      const stops = [];
      const pairs = [];
      walkingSteps.forEach(({ step, index }) => {
        const originalPath = getTransitStepPath(step);
        if (originalPath.length < 2) return;
        const fromId = `walk${index}a`;
        const toId = `walk${index}b`;
        stops.push(
            { id: fromId, title: 'Walking access start', location: 'Transit station access', coordinatesOnly: true, latitude: originalPath[0].lat, longitude: originalPath[0].lng },
            { id: toId, title: 'Walking access end', location: 'Transit station access', coordinatesOnly: true, latitude: originalPath.at(-1).lat, longitude: originalPath.at(-1).lng },
        );
        pairs.push({ fromId, toId });
      });
      if (pairs.length) {
        const result = await getKoreaRoutes({ mode: 'legs', travelMode: 'WALKING', stops, pairs });
        const paths = new Map();
        (result.data?.legs || []).forEach((leg) => {
          if (!Array.isArray(leg.path) || leg.path.length < 2) return;
          const stepIndex = Number(leg.fromId.match(/^walk(\d+)a$/)?.[1]);
          if (!Number.isInteger(stepIndex)) return;
          paths.set(stepIndex, leg.path.map(([longitude, latitude]) => ({ lat: latitude, lng: longitude })));
        });
        if (paths.size) return paths;
      }
    } catch (error) {
      console.warn('Korea foot-profile transit access routing failed; trying Google walking directions', error);
    }
  }
  const reroutedPaths = await Promise.all(walkingSteps.map(async ({ step, index }) => {
    const originalPath = getTransitStepPath(step);
    if (originalPath.length < 2) return [index, null];
    const path = await requestGooglePedestrianPath(originalPath[0], originalPath[originalPath.length - 1]);
    return [index, path];
  }));
  return new Map(reroutedPaths.filter(([, path]) => path));
}

function renderGoogleTransitRouteCandidates(routes, from, to, routeToken) {
  const selectRoute = (index) => {
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
    const route = routes[index];
    if (!route) return;
    clearSuggestedGeometry();
    clearGoogleRouteLines();
    const points = getGoogleRoutePoints(route);
    if (points.length < 2) return;
    drawGoogleRouteOptions(routes, 'TRANSIT', index);
    const bounds = new google.maps.LatLngBounds();
    points.forEach((point) => bounds.extend(point));
    focusGoogleRoute(bounds);
    addGoogleRouteEndpoints(points[0], points[points.length - 1]);
    spotRouteStatus.textContent = getSuggestedTransitRouteStatus();
    selectTransitCandidate(route, from, to, getTransitCandidateDetails(route));
  };
  renderGoogleRoutePlanning(routes, 0, 'TRANSIT', selectRoute);
  selectRoute(0);
  return true;
}

function renderLeafletTransitRouteCandidates(routes, from, to, routeToken) {
  let selectionId = 0;
  const selectRoute = (index) => {
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
    const route = routes[index];
    if (!route) return;
    const currentSelectionId = ++selectionId;
    const steps = (route.legs || []).flatMap((leg) => leg.steps || []);
    rerouteKoreaTransitWalkingSteps(steps).then((pedestrianPaths) => {
      if (mapViewMode !== 'route' || routeToken !== mapRenderToken || currentSelectionId !== selectionId) return;
      clearSuggestedGeometry();
      suggestedPolyline = L.featureGroup().addTo(map);
      const details = getTransitCandidateDetails(route);
      const bounds = L.latLngBounds([]);
      const progressPath = [];
      steps.forEach((step, stepIndex) => {
        const transitStep = route.transitRouteSource === 'directions' ? step.transit : step.transitDetails;
        const path = (pedestrianPaths.get(stepIndex) || getTransitStepPath(step))
          .map((point) => [point.lat, point.lng]);
        if (path.length < 2) return;
        const line = transitStep?.line || transitStep?.transitLine || {};
        addStyledRouteLine(suggestedPolyline, path, transitStep ? 'TRANSIT' : 'WALKING', line.color || '');
        path.forEach((point) => {
          bounds.extend(point);
          progressPath.push({ lat: point[0], lng: point[1] });
        });
        if (!transitStep) return;
        const stops = route.transitRouteSource === 'directions'
          ? [transitStep.departure_stop, transitStep.arrival_stop]
          : [transitStep.stopDetails?.departureStop, transitStep.stopDetails?.arrivalStop];
        stops.forEach((stop) => {
          const location = stop?.location;
          const coordinates = location?.lat ? [location.lat(), location.lng()] : location?.latLng
            ? [location.latLng.latitude, location.latLng.longitude]
            : null;
          if (!coordinates) return;
          L.circleMarker(coordinates, {
            radius: 6,
            color: '#fff',
            weight: 2,
            fillColor: line.color || getRouteModeStyle('TRANSIT').color,
            fillOpacity: 1,
          }).bindTooltip(stop.name || stop.displayName || '').addTo(suggestedPolyline);
        });
      });
      if (!bounds.isValid() || progressPath.length < 2) return;
      addRouteEndpointMarkers(suggestedPolyline, progressPath[0], progressPath[progressPath.length - 1]);
      map.fitBounds(bounds, { padding: [60, 60] });
      spotRouteStatus.textContent = getSuggestedTransitRouteStatus();
      selectTransitCandidate(route, from, to, details);
    });
  };
  renderGoogleRoutePlanning(routes, 0, 'TRANSIT', selectRoute);
  selectRoute(0);
  return true;
}

async function renderLeafletRoutesTransitRoute(route, from, to, routeToken) {
  if (!isLeafletMapProvider() || !map || !window.L || routeToken !== mapRenderToken) return false;
  const steps = (route.legs || []).flatMap((leg) => leg.steps || []);
  const transitDetails = getRoutesTransitDetails(route);
  if (!steps.length || !transitDetails) return false;
  const pedestrianPaths = await rerouteKoreaTransitWalkingSteps(steps);
  if (routeToken !== mapRenderToken || !isLeafletMapProvider()) return true;
  clearSuggestedGeometry();
  suggestedPolyline = L.featureGroup().addTo(map);
  const bounds = L.latLngBounds([]);
  const progressPath = [];
  let transitSegmentIndex = 0;
  steps.forEach((step, stepIndex) => {
    const points = (pedestrianPaths.get(stepIndex) || getTransitStepPath(step))
      .map((point) => [point.lat, point.lng]);
    if (points.length < 2) return;
    const isTransit = Boolean(step.transitDetails);
    const transitSegment = isTransit
      ? transitDetails.legs[transitSegmentIndex++]
      : null;
    const lineColor = isTransit ? (transitSegment?.color || getRouteModeStyle('TRANSIT').color) : '';
    addStyledRouteLine(suggestedPolyline, points, isTransit ? 'TRANSIT' : 'WALKING', lineColor);
    points.forEach((point) => {
      bounds.extend(point);
      progressPath.push({ lat: point[0], lng: point[1] });
    });
  });
  if (!bounds.isValid()) {
    const encodedPolyline = route.polyline?.encodedPolyline;
    if (!encodedPolyline) return false;
    const points = google.maps.geometry.encoding.decodePath(encodedPolyline)
      .map((point) => [point.lat(), point.lng()]);
    if (points.length < 2) return false;
    addStyledRouteLine(suggestedPolyline, points, 'TRANSIT');
    points.forEach((point) => {
      bounds.extend(point);
      progressPath.push({ lat: point[0], lng: point[1] });
    });
  }
  transitDetails.segments.filter((segment) => segment.type === 'TRANSIT').forEach((segment) => {
    [
      [segment.departureCoordinates, segment.departureStop, t('board')],
      [segment.arrivalCoordinates, segment.arrivalStop, t('getOff')],
    ].forEach(([coordinates, stationName, action]) => {
      if (!coordinates) return;
      L.circleMarker([coordinates.lat, coordinates.lng], {
        radius: 6,
        color: '#fff',
        weight: 2,
        fillColor: segment.color || getRouteModeStyle('TRANSIT').color,
        fillOpacity: 1,
      }).bindTooltip(stationName || action).addTo(suggestedPolyline);
    });
  });
  const firstPoint = progressPath[0];
  const lastPoint = progressPath[progressPath.length - 1];
  if (firstPoint && lastPoint) addRouteEndpointMarkers(suggestedPolyline, firstPoint, lastPoint);
  map.fitBounds(bounds, { padding: [60, 60] });
  const distanceMeters = Number(route.distanceMeters) || 0;
  const distance = formatRouteDistance(distanceMeters);
  const duration = formatRouteDuration(route.duration);
  spotRouteStatus.textContent = getSuggestedTransitRouteStatus();
  spotRouteResult.textContent = `${distance} · ${duration}`;
  renderFareEstimates(distanceMeters, duration, false, transitDetails);
  currentSuggestedRoute = buildSuggestedRoute(from, to, 'TRANSIT', distance, duration, false, null, null, transitDetails);
  currentSuggestedRoute.routeProvider = 'google-routes';
  if (firstPoint && lastPoint) {
    currentSuggestedRoute.fromCoordinates = { lat: firstPoint.lat, lng: firstPoint.lng };
    currentSuggestedRoute.toCoordinates = { lat: lastPoint.lat, lng: lastPoint.lng };
  }
  saveSuggestedRouteBtn.disabled = false;
  return true;
}

async function requestKoreaSuggestedRoute(from, to) {
  const travelMode = routeModeSelect.value || 'DRIVING';
  const modeLabels = state.language === 'zh'
    ? { DRIVING: '駕車', WALKING: '步行', BICYCLING: '自行車', TRANSIT: '大眾運輸' }
    : { DRIVING: 'driving', WALKING: 'walking', BICYCLING: 'cycling', TRANSIT: 'transit' };
  const modeLabel = modeLabels[travelMode] || modeLabels.DRIVING;
  mapViewMode = 'route';
  const routeToken = ++mapRenderToken;
  clearSuggestedRouteDisplay();
  spotRouteStatus.textContent = state.language === 'zh'
    ? `正在規劃${modeLabel}路線…`
    : `Planning a ${modeLabel} route…`;
  spotRouteResult.textContent = '';
  spotFareGrid.innerHTML = '';
  currentSuggestedRoute = null;
  saveSuggestedRouteBtn.disabled = true;
  const fallbackRoutePromise = requestKoreaRoutes(
    'legs', [from, to], [{ fromId: from.id, toId: to.id }], travelMode,
  );
  if (travelMode === 'TRANSIT') {
    const localizedRouteHandled = await requestGoogleTransitRoute(from, to, routeToken);
    if (localizedRouteHandled || mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
  }
  if (travelMode === 'TRANSIT' && directionsService) {
    const city = getCityForDate(from.date);
    const plannedDeparture = new Date(`${from.date}T${from.time || '09:00'}:00`);
    const departureTime = Number.isNaN(plannedDeparture.getTime()) || plannedDeparture <= new Date()
      ? new Date(Date.now() + 60000)
      : plannedDeparture;
    const preferredRoutes = await getGoogleTransitRouteCandidates(from, to, null, departureTime, city);
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
    if (preferredRoutes.length) {
      return isLeafletMapProvider()
        ? renderLeafletTransitRouteCandidates(preferredRoutes, from, to, routeToken)
        : renderGoogleTransitRouteCandidates(preferredRoutes, from, to, routeToken);
    }
  }
  if (travelMode === 'TRANSIT' && directionsService) {
    const city = getCityForDate(from.date);
    const origin = from.address || (city ? `${from.location}, ${city}` : from.location);
    const destination = to.address || (city ? `${to.location}, ${city}` : to.location);
    const departureTime = new Date(`${from.date}T${from.time || '09:00'}:00`);
    const transitResult = await new Promise((resolve) => {
      let settled = false;
      const timeout = setTimeout(() => {
        settled = true;
        resolve(null);
      }, 6000);
      directionsService.route({
        origin,
        destination,
        travelMode: google.maps.TravelMode.TRANSIT,
        transitOptions: { departureTime: departureTime > new Date() ? departureTime : new Date() },
      }, (result, status) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        resolve(status === 'OK' && result?.routes?.length ? result : null);
      });
    });
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
    if (transitResult) {
      const route = transitResult.routes[0];
      const routeLeg = route.legs[0];
      const transitDetails = getTransitRouteDetails(routeLeg, route);
      const pedestrianPaths = isLeafletMapProvider()
        ? await rerouteKoreaTransitWalkingSteps(routeLeg.steps)
        : new Map();
      if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
      suggestedPolyline = L.featureGroup().addTo(map);
      const transitBounds = L.latLngBounds([]);
      const routeStart = { lat: routeLeg.start_location.lat(), lng: routeLeg.start_location.lng() };
      const routeEnd = { lat: routeLeg.end_location.lat(), lng: routeLeg.end_location.lng() };
      addRouteEndpointMarkers(suggestedPolyline, routeStart, routeEnd);
      routeLeg.steps.forEach((step, stepIndex) => {
        const path = (pedestrianPaths.get(stepIndex) || getTransitStepPath(step))
          .map((position) => [position.lat, position.lng]);
        if (path.length < 2) return;
        const transitColor = step.transit?.line?.color || getRouteModeStyle('TRANSIT').color;
        const segmentLine = addStyledRouteLine(
          suggestedPolyline,
          path,
          step.transit ? 'TRANSIT' : 'WALKING',
          step.transit ? transitColor : '',
        );
        const line = step.transit?.line || {};
        const service = step.transit
          ? (line.short_name || line.name || line.vehicle?.name || 'Transit')
          : (state.language === 'zh' ? '步行' : 'Walk');
        const segmentDetails = [service, step.distance?.text, step.duration?.text].filter(Boolean).join(' · ');
        segmentLine.bindTooltip(segmentDetails, {
          permanent: true,
          direction: 'center',
          className: step.transit ? 'transit-map-line-label' : 'walking-map-line-label',
        });
        path.forEach((position) => transitBounds.extend(position));
        if (!step.transit) return;
        const departure = step.transit.departure_stop?.location;
        const arrival = step.transit.arrival_stop?.location;
        if (departure) {
          L.circleMarker([departure.lat(), departure.lng()], {
            radius: 6, color: '#fff', weight: 2, fillColor: transitColor, fillOpacity: 1,
          }).bindTooltip(step.transit.departure_stop.name || t('board')).addTo(suggestedPolyline);
        }
        if (arrival) {
          L.circleMarker([arrival.lat(), arrival.lng()], {
            radius: 6, color: transitColor, weight: 3, fillColor: '#fff', fillOpacity: 1,
          }).bindTooltip(step.transit.arrival_stop.name || t('getOff')).addTo(suggestedPolyline);
        }
      });
      if (transitBounds.isValid()) map.fitBounds(transitBounds, { padding: [40, 40] });
      spotRouteStatus.textContent = getSuggestedTransitRouteStatus();
      spotRouteResult.textContent = `${routeLeg.distance.text} · ${routeLeg.duration.text}`;
      renderFareEstimates(Number(routeLeg.distance.value) || 0, routeLeg.duration.text, false, transitDetails);
      currentSuggestedRoute = buildSuggestedRoute(
        from, to, travelMode, routeLeg.distance.text, routeLeg.duration.text, false,
        routeLeg.start_location, routeLeg.end_location, transitDetails,
      );
      currentSuggestedRoute.routeProvider = 'google';
      saveSuggestedRouteBtn.disabled = false;
      return;
    }
    spotRouteStatus.textContent = t('transitEstimateUnavailable');
  }
  const result = await Promise.race([
    fallbackRoutePromise,
    new Promise((resolve) => setTimeout(() => resolve(null), travelMode === 'TRANSIT' && directionsService ? 2000 : 6000)),
  ]);
  if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
  const leg = result?.legs?.[0];
  if (!leg) {
    const unresolved = new Set(result?.unresolvedStopIds || []);
    if (unresolved.size) {
      const names = [from, to].filter((activity) => unresolved.has(activity.id)).map((activity) => activity.location).join(', ');
      spotRouteStatus.textContent = state.language === 'zh'
        ? `無法定位：${names}。請加入城市或更完整的地點名稱。`
        : `Could not locate: ${names}. Add the city or a more complete place name.`;
    } else {
      spotRouteStatus.textContent = state.language === 'zh'
        ? `兩個地點之間沒有可用的${modeLabel}路線。`
        : `No ${modeLabel} route is available between these places.`;
    }
    mapViewMode = 'day';
    updateKoreaMapMarkers();
    return;
  }
  const distance = `${(leg.distanceMeters / 1000).toFixed(1)} km`;
  const estimatedDurationMinutes = {
    WALKING: Math.max(1, Math.round(leg.distanceMeters / 80)),
    BICYCLING: Math.max(1, Math.round(leg.distanceMeters / 250)),
    TRANSIT: Math.max(1, Math.round(leg.distanceMeters / 420) + 8),
  }[travelMode];
  const duration = `${estimatedDurationMinutes || leg.durationMinutes} min`;
  const isEstimated = travelMode !== 'DRIVING';
  const stopById = new Map((result.stops || []).map((stop) => [stop.id, stop]));
  const fromStop = stopById.get(from.id);
  const toStop = stopById.get(to.id);
  const fallbackTransitDetails = travelMode === 'TRANSIT'
    ? {
        unavailable: true,
        externalUrl: fromStop && toStop
          ? `https://map.naver.com/p/directions/${fromStop.longitude},${fromStop.latitude},${encodeURIComponent(fromStop.address || from.address || from.location)}/${toStop.longitude},${toStop.latitude},${encodeURIComponent(toStop.address || to.address || to.location)}/-/publictransit`
          : `https://map.naver.com/p/search/${encodeURIComponent(to.address || to.location)}`,
      }
    : null;
  const routeSteps = travelMode === 'TRANSIT' ? null : [{
    instruction: t('followRouteOnMap'),
    distance,
    duration,
    mode: travelMode,
  }];
  spotRouteStatus.textContent = isEstimated
    ? (travelMode === 'TRANSIT'
        ? t('noVerifiedTransit')
        : (state.language === 'zh' ? `${modeLabel}路徑與時間為估算值` : `Estimated ${modeLabel} path and time`))
    : (state.language === 'zh' ? `建議${modeLabel}路線` : `Suggested ${modeLabel} route`);
  spotRouteResult.textContent = fallbackTransitDetails
    ? t('checkNaverTransit')
    : `${modeLabel} · ${distance} · ${duration}`;
  renderFareEstimates(leg.distanceMeters, duration, false, fallbackTransitDetails, routeSteps);
  currentSuggestedRoute = buildSuggestedRoute(from, to, travelMode, distance, duration, isEstimated, null, null, fallbackTransitDetails, routeSteps);
  currentSuggestedRoute.routeProvider = 'osrm';
  if (fromStop && toStop) {
    currentSuggestedRoute.fromCoordinates = { lat: fromStop.latitude, lng: fromStop.longitude };
    currentSuggestedRoute.toCoordinates = { lat: toStop.latitude, lng: toStop.longitude };
  }
  if (activeMapProvider === 'naver' && map && Array.isArray(leg.path) && leg.path.length > 1) {
    suggestedPolyline = L.featureGroup().addTo(map);
    if (fromStop && toStop) {
      addRouteEndpointMarkers(
        suggestedPolyline,
        { lat: fromStop.latitude, lng: fromStop.longitude },
        { lat: toStop.latitude, lng: toStop.longitude },
      );
    }
    if (travelMode !== 'TRANSIT') {
      const path = leg.path.map(([longitude, latitude]) => [latitude, longitude]);
      addStyledRouteLine(suggestedPolyline, path, travelMode);
      addRouteSummaryLabel(suggestedPolyline, path, travelMode, distance, duration);
      map.fitBounds(suggestedPolyline.getBounds(), { padding: [40, 40] });
    } else if (fromStop && toStop) {
      const bounds = L.latLngBounds([
        [fromStop.latitude, fromStop.longitude],
        [toStop.latitude, toStop.longitude],
      ]);
      map.fitBounds(bounds, { padding: [60, 60] });
    }
  }
  saveSuggestedRouteBtn.disabled = Boolean(fallbackTransitDetails);
}

function buildSuggestedRoute(from, to, mode, distance, duration, estimated, fromPosition = null, toPosition = null, transitDetails = null, routeSteps = null) {
  const fromCity = getCityForDate(from.date);
  const toCity = getCityForDate(to.date);
  const currency = getCurrencyForDestination(fromCity || toCity);
  return {
    id: `route-${Date.now().toString(36)}`,
    date: from.date || '',
    fromTitle: from.location || from.title,
    toTitle: to.location || to.title,
    fromLocation: from.location,
    toLocation: to.location,
    fromAddress: from.address || from.description || '',
    toAddress: to.address || to.description || '',
    fromNaverPlaceName: from.naverPlaceName || '',
    toNaverPlaceName: to.naverPlaceName || '',
    fromCity,
    toCity,
    fromCoordinates: fromPosition ? { lat: fromPosition.lat(), lng: fromPosition.lng() } : null,
    toCoordinates: toPosition ? { lat: toPosition.lat(), lng: toPosition.lng() } : null,
    mode,
    distance,
    duration,
    taxiFare: estimateTaxiFare(distance, currency),
    taxiCurrency: currency,
    transitDetails,
    routeSteps,
    estimated,
    savedAt: new Date().toISOString(),
  };
}

function getTransitRouteDetails(leg, route) {
  const rawSteps = leg.steps || [];
  const aggregatedSteps = [];
  for (const step of rawSteps) {
    const isWalking = !step.transit;
    const lastStep = aggregatedSteps[aggregatedSteps.length - 1];
    const isLastWalking = lastStep && !lastStep.transit;
    if (isWalking && isLastWalking) {
      const totalDistanceVal = (lastStep.distance?.value || 0) + (step.distance?.value || 0);
      const totalDurationVal = (lastStep.duration?.value || 0) + (step.duration?.value || 0);
      lastStep.distance = {
        value: totalDistanceVal,
        text: formatRouteDistance(totalDistanceVal),
      };
      lastStep.duration = {
        value: totalDurationVal,
        text: formatRouteDuration(`${totalDurationVal}s`),
      };
    } else {
      aggregatedSteps.push({
        ...step,
        distance: step.distance ? { ...step.distance } : undefined,
        duration: step.duration ? { ...step.duration } : undefined,
      });
    }
  }
  const segments = aggregatedSteps.map((step) => {
    if (!step.transit) {
      return {
        type: step.travel_mode || 'WALKING',
        distance: step.distance?.value ? formatRouteDistance(step.distance.value) : localizeTransitRailText(step.distance?.text || ''),
        duration: step.duration?.value
          ? formatTransitMinutes(formatRouteDuration(`${step.duration.value}s`))
          : localizeTransitRailText(step.duration?.text || ''),
      };
    }
      const transit = step.transit;
      const line = transit.line || {};
      const vehicle = line.vehicle?.type || line.vehicle?.name || 'Transit';
      const service = line.short_name || line.name || vehicle;
      const intermediateStops = (transit.steps || transit.intermediate_stops || [])
        .map((stop) => localizeTransitRailText(typeof stop === 'string' ? stop : (stop.name || stop.html_instructions || '')))
        .filter(Boolean);
      return {
        type: 'TRANSIT',
        service: localizeTransitRailText(service === vehicle ? vehicle : `${vehicle} ${service}`),
        lineShortName: localizeTransitRailText(line.short_name || ''),
        lineName: localizeTransitRailText(line.name || ''),
        vehicle,
        color: line.color || '#24a148',
        headsign: localizeTransitRailText(transit.headsign || ''),
        stops: transit.num_stops || 0,
        intermediateStops,
        departureStop: localizeTransitRailText(transit.departure_stop?.name || ''),
        arrivalStop: localizeTransitRailText(transit.arrival_stop?.name || ''),
        departurePlatform: transit.departure_stop?.platform || transit.departure_platform || '',
        arrivalPlatform: transit.arrival_stop?.platform || transit.arrival_platform || '',
        departureEntrance: transit.departure_stop?.entrance || transit.departure_entrance || '',
        arrivalExit: transit.arrival_stop?.exit || transit.arrival_exit || '',
        departureCarPosition: transit.departure_stop?.vehicle_position || transit.departure_vehicle_position || '',
        arrivalCarPosition: transit.arrival_stop?.vehicle_position || transit.arrival_vehicle_position || '',
        departureCoordinates: normalizeTransitCoordinates(transit.departure_stop?.location),
        arrivalCoordinates: normalizeTransitCoordinates(transit.arrival_stop?.location),
        departureTimestamp: getTransitTimestamp(transit.departure_time?.value),
        arrivalTimestamp: getTransitTimestamp(transit.arrival_time?.value),
        departureTime: formatLocalizedTransitTime(transit.departure_time?.value, transit.departure_time?.text),
        arrivalTime: formatLocalizedTransitTime(transit.arrival_time?.value, transit.arrival_time?.text),
        distance: step.distance?.value ? formatRouteDistance(step.distance.value) : localizeTransitRailText(step.distance?.text || ''),
        duration: step.duration?.value
          ? formatTransitMinutes(formatRouteDuration(`${step.duration.value}s`))
          : localizeTransitRailText(step.duration?.text || ''),
      };
    });

  const legs = segments.filter((segment) => segment.type === 'TRANSIT');
  if (!legs.length) return null;
  return {
    legs,
    segments,
    fare: route.fare?.text || leg.fare?.text || '',
    totalDuration: route.legs?.reduce((seconds, routeLeg) => seconds + (Number(routeLeg.duration?.value) || 0), 0)
      ? formatTransitMinutes(formatRouteDuration(`${route.legs.reduce((seconds, routeLeg) => seconds + (Number(routeLeg.duration?.value) || 0), 0)}s`))
      : localizeTransitRailText(leg.duration?.text || ''),
    rideCount: legs.length,
    transferCount: Math.max(0, legs.length - 1),
    realtimeAvailable: false,
  };
}

function normalizeTransitCoordinates(location) {
  if (!location) return null;
  const latitude = typeof location.lat === 'function' ? location.lat() : (location.latitude ?? location.lat);
  const longitude = typeof location.lng === 'function' ? location.lng() : (location.longitude ?? location.lng);
  return Number.isFinite(Number(latitude)) && Number.isFinite(Number(longitude))
    ? { lat: Number(latitude), lng: Number(longitude) }
    : null;
}

function getTransitTimestamp(value) {
  if (!value) return null;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'number') return value < 1e12 ? value * 1000 : value;
  if (typeof value === 'object' && Number.isFinite(Number(value.seconds))) {
    return Number(value.seconds) * 1000 + Math.floor((Number(value.nanos) || 0) / 1e6);
  }
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? timestamp : null;
}

function formatLocalizedTransitTime(timestamp, fallback = '') {
  const milliseconds = getTransitTimestamp(timestamp);
  if (milliseconds === null) return localizeTransitRailText(fallback);
  return new Intl.DateTimeFormat(state.language === 'zh' ? 'zh-TW' : 'en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(milliseconds));
}

function createTransitDetailsElement(transitDetails) {
  if (transitCountdownTimer) clearInterval(transitCountdownTimer);
  transitCountdownTimer = null;
  activeTransitCountdown = null;
  const details = document.createElement('section');
  details.className = 'transit-route-details';
  if (transitDetails.unavailable) {
    const providerName = transitDetails.providerName || 'Naver Maps';
    const message = document.createElement('p');
    message.className = 'transit-route-unavailable';
    message.textContent = transitText('routeUnavailable', { provider: providerName });
    details.appendChild(message);
    const link = document.createElement('a');
    link.className = 'transit-route-external';
    link.href = transitDetails.externalUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = transitText('viewProvider', { provider: providerName });
    details.appendChild(link);
    return details;
  }
  const transitSegments = transitDetails.segments || transitDetails.legs || [];
  const list = document.createElement('ol');
  list.className = 'transit-route-list';
  transitSegments.forEach((transitLeg, index) => {
    const item = document.createElement('li');
    item.className = transitLeg.type === 'TRANSIT' ? 'is-transit' : 'is-walking';
    item.style.setProperty('--transit-color', transitLeg.color || '#2867d8');
    const rideCard = transitLeg.type === 'TRANSIT' ? document.createElement('div') : null;
    if (rideCard) rideCard.className = 'transit-ride-details';
    const mode = document.createElement('span');
    mode.className = 'transit-route-mode';
    const vehicleLabel = transitLeg.type === 'TRANSIT' ? localizeTransitVehicle(transitLeg.vehicle) : '';
    mode.textContent = transitLeg.type === 'TRANSIT'
      ? vehicleLabel
      : t('walking');
    const service = document.createElement('strong');
    service.className = 'transit-route-service';
    const lineBadge = document.createElement('span');
    lineBadge.className = 'transit-line-badge';
    lineBadge.style.setProperty('--transit-color', transitLeg.color || '#2867d8');
    if (transitLeg.type === 'TRANSIT') {
      const rawService = transitLeg.service || transitLeg.vehicle || '';
      const serviceSuffix = transitLeg.vehicle && rawService.toLowerCase().startsWith(transitLeg.vehicle.toLowerCase())
        ? rawService.slice(transitLeg.vehicle.length).trim()
        : rawService === transitLeg.vehicle ? '' : rawService;
      const localizedSuffix = localizeTransitRailText(serviceSuffix);
      const localizedHeadsign = localizeTransitRailText(transitLeg.headsign);
      const localizedLineName = localizeTransitRailText(transitLeg.lineName || '');
      const lineShortName = localizeTransitRailText(transitLeg.lineShortName || '');
      lineBadge.textContent = /^\d+$/.test(lineShortName)
        ? (state.language === 'zh' ? `${lineShortName}號線` : `Line ${lineShortName}`)
        : lineShortName || localizedLineName || vehicleLabel;
      lineBadge.title = localizedLineName || vehicleLabel;
      const serviceDirection = lineShortName && isRailTransitVehicle(transitLeg.vehicle) ? '' : localizedSuffix;
      service.textContent = [serviceDirection, localizedHeadsign ? `${t('to')} ${localizedHeadsign}` : '']
        .filter(Boolean)
        .join(' · ');
    } else {
      service.textContent = [transitLeg.distance, transitLeg.duration].filter(Boolean).join(' · ');
    }
    const stops = document.createElement('span');
    stops.className = 'transit-route-stops';
    stops.textContent = transitLeg.type === 'TRANSIT'
      ? transitText(transitLeg.stops === 1 ? 'stopCountSingular' : 'stopCount', { count: transitLeg.stops || 0 })
      : '';
    const timing = document.createElement('span');
    timing.className = 'transit-route-timing';
    timing.textContent = [
      [transitLeg.departureStop, transitLeg.departureTime].filter(Boolean).join(' '),
      [transitLeg.arrivalStop, transitLeg.arrivalTime].filter(Boolean).join(' '),
    ].filter(Boolean).join(` ${t('to')} `);
    const accessDetails = document.createElement('div');
    accessDetails.className = 'transit-station-access';
    if (transitLeg.type === 'TRANSIT' && isRailTransitVehicle(transitLeg.vehicle)) {
      const boardDetails = [
        [t('platform'), transitLeg.departurePlatform],
        [t('stationEntrance'), transitLeg.departureEntrance],
        [t('nearestCar'), transitLeg.departureCarPosition],
      ];
      const exitDetails = [
        [t('platform'), transitLeg.arrivalPlatform],
        [t('stationExit'), transitLeg.arrivalExit],
        [t('nearestCar'), transitLeg.arrivalCarPosition],
      ];
      [
        [t('board'), boardDetails],
        [t('getOff'), exitDetails],
      ].forEach(([label, entries]) => {
        const values = entries
          .map(([name, value]) => [name, formatTransitAccessValue(value)])
          .filter(([, value]) => value);
        if (!values.length) return;
        const group = document.createElement('div');
        group.className = 'transit-station-access-group';
        const title = document.createElement('strong');
        title.textContent = label;
        const summary = document.createElement('span');
        summary.textContent = values.map(([name, value]) => `${name}: ${value}`).join(' · ');
        group.append(title, summary);
        accessDetails.appendChild(group);
      });
    }
    if (rideCard) {
      const rideHeader = document.createElement('div');
      rideHeader.className = 'transit-ride-summary';
      rideHeader.append(lineBadge, service, stops);
      rideCard.appendChild(rideHeader);
      const rideBody = document.createElement('div');
      rideBody.className = 'transit-ride-body';
      const stationTimeline = document.createElement('div');
      stationTimeline.className = 'transit-station-timeline';
      [
        [transitLeg.departureStop, transitLeg.departureTime, transitLeg.departureCoordinates, 'board'],
        [transitLeg.arrivalStop, transitLeg.arrivalTime, transitLeg.arrivalCoordinates, 'alight'],
      ].forEach(([stationName, time, coordinates, role]) => {
        if (!stationName) return;
        const stationRow = document.createElement('button');
        stationRow.type = 'button';
        stationRow.className = `transit-station-row transit-station-row-${role}`;
        stationRow.setAttribute('aria-label', `${role === 'board' ? t('board') : t('getOff')}: ${stationName}${time ? `, ${time}` : ''}`);
        const stationMarker = document.createElement('span');
        stationMarker.className = 'transit-station-marker';
        const stationText = document.createElement('span');
        stationText.className = 'transit-station-copy';
        const stationAction = document.createElement('small');
        stationAction.textContent = role === 'board' ? t('board') : t('getOff');
        const stationTitle = document.createElement('strong');
        stationTitle.textContent = stationName;
        stationText.append(stationAction, stationTitle);
        if (time) {
          const stationTime = document.createElement('time');
          stationTime.textContent = time;
          stationText.appendChild(stationTime);
        }
        stationRow.append(stationMarker, stationText);
        stationRow.addEventListener('click', () => {
          if (coordinates) focusTransitStation(coordinates, stationAction.textContent, stationName);
        });
        if (coordinates) stationRow.title = t('showStationOnMap');
        stationTimeline.appendChild(stationRow);
      });
      if (stationTimeline.childElementCount) rideBody.appendChild(stationTimeline);
      if (accessDetails.childElementCount) rideBody.appendChild(accessDetails);
      rideCard.appendChild(rideBody);
      const stopNames = Array.isArray(transitLeg.intermediateStops) ? transitLeg.intermediateStops : [];
      if (stopNames.length) {
        const stopsToggle = document.createElement('button');
        stopsToggle.type = 'button';
        stopsToggle.className = 'transit-stops-toggle';
        stopsToggle.setAttribute('aria-expanded', 'false');
        stopsToggle.textContent = `+ ${t('showStops')}`;
        const intermediateList = document.createElement('ol');
        intermediateList.className = 'transit-intermediate-stops hidden';
        if (stopNames.length) {
          stopNames.forEach((stopName) => {
            const stopItem = document.createElement('li');
            stopItem.textContent = stopName;
            intermediateList.appendChild(stopItem);
          });
        }
        stopsToggle.addEventListener('click', () => {
          const expanded = stopsToggle.getAttribute('aria-expanded') !== 'true';
          stopsToggle.setAttribute('aria-expanded', String(expanded));
          stopsToggle.textContent = `${expanded ? '−' : '+'} ${t(expanded ? 'hideStops' : 'showStops')}`;
          intermediateList.classList.toggle('hidden', !expanded);
        });
        rideCard.append(stopsToggle, intermediateList);
      }
      item.appendChild(rideCard);
    } else {
      item.append(mode, service, stops);
      if (timing.textContent) item.appendChild(timing);
    }
    list.appendChild(item);
  });
  details.appendChild(list);
  return details;
}

function updateTransitCountdown() {
  if (!activeTransitCountdown?.element?.isConnected) {
    if (transitCountdownTimer) clearInterval(transitCountdownTimer);
    transitCountdownTimer = null;
    activeTransitCountdown = null;
    return;
  }
  const remainingMinutes = Math.ceil((activeTransitCountdown.timestamp - Date.now()) / 60000);
  activeTransitCountdown.element.textContent = remainingMinutes > 0
    ? transitText('departureInMinutes', { minutes: remainingMinutes })
    : t('scheduledDepartureReached');
}

function createTransitStationButton(action, stationName, time, coordinates, key, highlighted) {
  if (!stationName) return null;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'transit-station-button';
  if (highlighted) button.classList.add('is-upcoming');
  if (highlighted) button.dataset.nextLabel = t('nextDeparture');
  button.dataset.stationKey = key;
  button.dataset.stationRole = key.endsWith('-board') ? 'board' : 'alight';
  const actionLabel = document.createElement('small');
  actionLabel.textContent = action;
  const name = document.createElement('strong');
  name.textContent = stationName;
  const timeLabel = document.createElement('span');
  timeLabel.textContent = time || '';
  button.append(actionLabel, name);
  if (timeLabel.textContent) button.appendChild(timeLabel);
  button.addEventListener('click', () => {
    button.closest('.transit-route-details')?.querySelectorAll(`.transit-station-button[data-station-role="${button.dataset.stationRole}"]`).forEach((candidate) => {
      candidate.classList.remove('is-selected');
      candidate.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('is-selected');
    button.setAttribute('aria-pressed', 'true');
    if (coordinates) focusTransitStation(coordinates, action, stationName);
  });
  button.setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-label', `${action}: ${stationName}${time ? `, ${time}` : ''}`);
  button.title = coordinates ? t('showStationOnMap') : stationName;
  return button;
}

function focusTransitStation(coordinates, action, stationName) {
  if (!coordinates || !map) return;
  const markerColor = getRouteModeStyle('TRANSIT').color;
  clearSelectedTransitStationMarker();
  if (isLeafletMapProvider() && window.L) {
    selectedTransitStationMarker = L.circleMarker([coordinates.lat, coordinates.lng], {
      radius: 9,
      color: '#fff',
      weight: 3,
      fillColor: markerColor,
      fillOpacity: 1,
    }).addTo(map);
    selectedTransitStationMarker.bindTooltip(`${action}: ${stationName}`, { permanent: false }).openTooltip();
    map.flyTo([coordinates.lat, coordinates.lng], Math.max(map.getZoom(), 15), { duration: 0.45 });
    return;
  }
  selectedTransitStationMarker = new google.maps.Marker({
    position: coordinates,
    map,
    title: `${action}: ${stationName}`,
    zIndex: 40,
    icon: {
      path: google.maps.SymbolPath.CIRCLE,
      scale: 9,
      fillColor: markerColor,
      fillOpacity: 1,
      strokeColor: '#fff',
      strokeWeight: 3,
    },
  });
  map.panTo(coordinates);
  map.setZoom(Math.max(map.getZoom(), 15));
}

function clearSelectedTransitStationMarker() {
  if (!selectedTransitStationMarker) return;
  if (typeof selectedTransitStationMarker.setMap === 'function') {
    selectedTransitStationMarker.setMap(null);
  } else if (typeof selectedTransitStationMarker.remove === 'function') {
    selectedTransitStationMarker.remove();
  }
  selectedTransitStationMarker = null;
}

function estimateTaxiFare(distance, currency) {
  const distanceValue = Number.parseFloat(String(distance).replace(',', '.')) || 0;
  const fareRules = {
    KRW: { base: 4800, perKm: 700 },
    TWD: { base: 85, perKm: 25 },
    JPY: { base: 500, perKm: 100 },
    CNY: { base: 14, perKm: 2.4 },
  };
  const rule = fareRules[currency] || { base: 4, perKm: 2.2 };
  return `${currency} ${Math.round(rule.base + distanceValue * rule.perKm).toLocaleString()}`;
}

function getGoogleTravelSteps(leg, mode) {
  return (leg?.steps || []).map((step) => {
    const parsedInstructions = new DOMParser().parseFromString(String(step.instructions || ''), 'text/html');
    return {
      instruction: parsedInstructions.body.textContent?.replace(/\s+/g, ' ').trim() || t('followRouteOnMap'),
      distance: step.distance?.text || '',
      duration: step.duration?.text || '',
      mode,
    };
  }).filter((step) => step.instruction || step.distance || step.duration);
}

function createRouteStepsElement(routeSteps) {
  if (!routeSteps?.length) return null;
  const details = document.createElement('section');
  details.className = 'transit-route-details route-step-details';
  const heading = document.createElement('h4');
  heading.textContent = t('routeDirections');
  const list = document.createElement('ol');
  list.className = 'route-instruction-list';
  routeSteps.forEach((step, index) => {
    const item = document.createElement('li');
    const number = document.createElement('span');
    number.className = 'route-instruction-number';
    number.textContent = String(index + 1);
    const instruction = document.createElement('strong');
    instruction.className = 'route-instruction-text';
    instruction.textContent = step.instruction || t('followRouteOnMap');
    const metrics = document.createElement('span');
    metrics.className = 'route-instruction-metrics';
    metrics.textContent = [step.distance, step.duration].filter(Boolean).join(' · ');
    item.append(number, instruction);
    if (metrics.textContent) item.appendChild(metrics);
    list.appendChild(item);
  });
  details.append(heading, list);
  return details;
}

function renderFareEstimates(distanceMeters, durationText, isEstimate, transitDetails = null, routeSteps = null) {
  const km = distanceMeters / 1000;
  spotRouteResult.classList.toggle('hidden', Boolean(transitDetails && !transitDetails.unavailable));
  const metrics = transitDetails?.unavailable ? [] : [
    [t('distance'), `${km.toFixed(1)} km`],
    [t('totalTime'), transitDetails?.totalDuration || durationText],
  ];
  if (transitDetails && !transitDetails.unavailable) {
    metrics.push([t('fare'), transitDetails.fare || t('fareUnavailable')]);
  } else if (routeModeSelect.value === 'DRIVING') {
    const selectedDate = getTripDays()[selectedDayIndex] || '';
    const currency = getCurrencyForDestination(getCityForDate(selectedDate));
    metrics.push([
      state.language === 'zh' ? '計程車費（估算）' : 'Taxi fare (est.)',
      estimateTaxiFare(`${km.toFixed(1)} km`, currency),
    ]);
  }
  spotFareGrid.innerHTML = '';
  spotFareGrid.dataset.metricCount = String(metrics.length);
  spotFareGrid.classList.toggle('transit-metrics', Boolean(transitDetails && !transitDetails.unavailable));
  metrics.forEach(([label, value]) => {
    const card = document.createElement('div');
    card.className = 'spot-fare-card';
    if (transitDetails && label === t('totalTime')) card.classList.add('spot-fare-card-time');
    if (transitDetails && label === t('distance')) card.classList.add('spot-fare-card-distance');
    if (transitDetails && label === t('fare')) card.classList.add('spot-fare-card-fare');
    const metricLabel = document.createElement('span');
    metricLabel.textContent = label;
    const metricValue = document.createElement('strong');
    metricValue.textContent = transitDetails && label === t('totalTime')
      ? formatTransitMinutes(transitDetails.totalDuration || durationText)
      : value;
    card.append(metricLabel, metricValue);
    spotFareGrid.appendChild(card);
  });
  if (transitDetails) spotFareGrid.appendChild(createTransitDetailsElement(transitDetails));
  else if (routeSteps?.length) spotFareGrid.appendChild(createRouteStepsElement(routeSteps));
}

function clearSuggestedGeometry() {
  suggestedMarkers.forEach((marker) => {
    if (typeof marker.remove === 'function') marker.remove();
    else marker.setMap(null);
  });
  suggestedMarkers = [];
  if (suggestedPolyline) {
    if (typeof suggestedPolyline.remove === 'function') suggestedPolyline.remove();
    else suggestedPolyline.setMap(null);
    suggestedPolyline = null;
  }
}

function focusGoogleRoute(bounds) {
  if (!map || mapViewMode !== 'route' || !bounds) return;
  if (activeMapProvider === 'osm') {
    const southWest = bounds.getSouthWest();
    const northEast = bounds.getNorthEast();
    map.fitBounds([
      [southWest.lat(), southWest.lng()],
      [northEast.lat(), northEast.lng()],
    ], { padding: [56, 48], maxZoom: 17 });
    return;
  }
  if (activeMapProvider !== 'google') return;
  map.fitBounds(bounds, { top: 56, right: 48, bottom: 72, left: 48 });
  google.maps.event.addListenerOnce(map, 'idle', () => {
    if (mapViewMode === 'route' && map.getZoom() > 17) map.setZoom(17);
  });
}

function geocodeSuggestedSpots(from, to, mode, routeToken) {
  if (!geocoder || !map) return;
  const city = getCityForDate(from.date);
  const positions = [];
  clearSuggestedGeometry();
  [from, to].forEach((spot, index) => {
    const query = spot.address || (city ? `${spot.location}, ${city}` : spot.location);
    geocoder.geocode({ address: query }, (results, status) => {
      if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
      if (status !== 'OK' || !results[0]) return;
      const position = results[0].geometry.location;
      positions[index] = position;
      if (positions.filter(Boolean).length === 2) {
        requestCoordinateRoute(positions, from, to, mode, routeToken);
      }
    });
  });
}

function requestCoordinateRoute(positions, from, to, mode, routeToken) {
  const request = {
    origin: positions[0],
    destination: positions[1],
    travelMode: google.maps.TravelMode[mode],
  };
  if (mode === 'TRANSIT') request.transitOptions = { departureTime: new Date() };
  directionsService.route(request, (result, status) => {
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
    if (status === 'OK' && result.routes.length) {
      clearSuggestedGeometry();
      const routes = result.routes;
      const primaryRoute = routes[0];
      const leg = primaryRoute.legs[0];
      drawGoogleRouteOptions(routes, 0, mode);
      const points = getGoogleRoutePoints(primaryRoute);
      const bounds = new google.maps.LatLngBounds();
      points.forEach((point) => bounds.extend(point));
      focusGoogleRoute(bounds);
      addGoogleRouteEndpoints(points[0], points[points.length - 1]);
      const transitDetails = getTransitRouteDetails(leg, primaryRoute);
      const routeSteps = mode === 'TRANSIT' ? null : getGoogleTravelSteps(leg, mode);
      spotRouteStatus.textContent = state.language === 'zh' ? '建議路線' : 'Suggested route';
      spotRouteResult.textContent = `${leg.distance.text} · ${leg.duration.text}`;
      renderFareEstimates(Number(leg.distance.value) || 0, leg.duration.text, false, transitDetails, routeSteps);
      currentSuggestedRoute = buildSuggestedRoute(from, to, mode, leg.distance.text, leg.duration.text, false, leg.start_location, leg.end_location, transitDetails, routeSteps);
      renderGoogleRoutePlanning(routes, 0, mode, (index) => {
        const selectedRoute = routes[index];
        const selectedLeg = selectedRoute?.legs?.[0];
        if (!selectedLeg) return;
        clearSuggestedGeometry();
        drawGoogleRouteOptions(routes, index, mode);
        const selectedPoints = getGoogleRoutePoints(selectedRoute);
        const selectedBounds = new google.maps.LatLngBounds();
        selectedPoints.forEach((point) => selectedBounds.extend(point));
        focusGoogleRoute(selectedBounds);
        addGoogleRouteEndpoints(selectedPoints[0], selectedPoints[selectedPoints.length - 1]);
        const selectedDetails = getTransitRouteDetails(selectedLeg, selectedRoute);
        const selectedSteps = mode === 'TRANSIT' ? null : getGoogleTravelSteps(selectedLeg, mode);
        spotRouteResult.textContent = `${selectedLeg.distance.text} · ${selectedLeg.duration.text}`;
        renderFareEstimates(Number(selectedLeg.distance.value) || 0, selectedLeg.duration.text, false, selectedDetails, selectedSteps);
        currentSuggestedRoute = buildSuggestedRoute(from, to, mode, selectedLeg.distance.text, selectedLeg.duration.text, false, selectedLeg.start_location, selectedLeg.end_location, selectedDetails, selectedSteps);
        saveSuggestedRouteBtn.disabled = false;
      });
      saveSuggestedRouteBtn.disabled = false;
      return;
    }
    if (activeMapProvider === 'osm' && mode === 'DRIVING') {
      requestJapanOpenStreetMapDrivingRoute(positions, from, to, routeToken, status);
      return;
    }
    if (mode === 'TRANSIT') {
      clearSuggestedGeometry();
      spotRouteStatus.textContent = state.language === 'zh' ? '建議路線' : 'Suggested route';
      spotRouteResult.textContent = '';
      renderFareEstimates(0, '', false, {
        unavailable: true,
        providerName: 'Google Maps',
        externalUrl: getGoogleTransitDirectionsUrl(from, to),
      });
      currentSuggestedRoute = null;
      saveSuggestedRouteBtn.disabled = true;
      return;
    }
    const distance = google.maps.geometry?.spherical?.computeDistanceBetween
      ? google.maps.geometry.spherical.computeDistanceBetween(positions[0], positions[1]) * 1.25
      : 0;
    const speed = mode === 'WALKING' ? 5 : 35;
    const minutes = Math.max(1, Math.round((distance / 1000 / speed) * 60));
    const duration = minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes} min`;
    const routeStyle = getRouteModeStyle(mode);
    suggestedPolyline = new google.maps.Polyline({ path: positions, geodesic: true, strokeColor: routeStyle.casingColor, strokeOpacity: 0.95, strokeWeight: routeStyle.weight + 5, map, zIndex: 8 });
    const estimatedRouteLine = new google.maps.Polyline({ path: positions, geodesic: true, strokeColor: routeStyle.color, strokeOpacity: routeStyle.opacity, strokeWeight: routeStyle.weight, map, zIndex: 9, icons: mode !== 'DRIVING' ? [{ icon: { path: mode === 'TRANSIT' || mode === 'BICYCLING' ? google.maps.SymbolPath.FORWARD_CLOSED_ARROW : 'M 0,-1 0,1', strokeColor: routeStyle.color, fillColor: routeStyle.color, strokeOpacity: 1, fillOpacity: mode === 'WALKING' ? 0 : 1, scale: mode === 'TRANSIT' ? 3.5 : 2.8 }, offset: mode === 'WALKING' ? '0' : '50%', repeat: mode === 'WALKING' ? '11px' : mode === 'TRANSIT' ? '100px' : '70px' }] : undefined });
    suggestedMarkers.push(estimatedRouteLine);
    addGoogleRouteEndpoints(positions[0], positions[1]);
    const routeBounds = new google.maps.LatLngBounds();
    positions.forEach((position) => routeBounds.extend(position));
    focusGoogleRoute(routeBounds);
    spotRouteStatus.textContent = state.language === 'zh' ? '估算路線' : 'Estimated route';
    spotRouteResult.textContent = `${(distance / 1000).toFixed(1)} km · ${duration}`;
    const routeDistance = `${(distance / 1000).toFixed(1)} km`;
    const routeSteps = [{ instruction: t('followRouteOnMap'), distance: routeDistance, duration, mode }];
    renderFareEstimates(distance, duration, true, null, routeSteps);
    currentSuggestedRoute = buildSuggestedRoute(from, to, mode, routeDistance, duration, true, positions[0], positions[1], null, routeSteps);
    saveSuggestedRouteBtn.disabled = false;
  });
}

async function requestJapanOpenStreetMapDrivingRoute(positions, from, to, routeToken, googleStatus) {
  const start = positions[0];
  const end = positions[1];
  const coordinateValue = (point, key) => typeof point[key] === 'function' ? point[key]() : point[key];
  const startLat = coordinateValue(start, 'lat');
  const startLng = coordinateValue(start, 'lng');
  const endLat = coordinateValue(end, 'lat');
  const endLng = coordinateValue(end, 'lng');
  const coordinates = `${startLng},${startLat};${endLng},${endLat}`;
  try {
    const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=false`);
    const payload = response.ok ? await response.json() : null;
    const route = payload?.routes?.[0];
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
    if (!route || !Array.isArray(route.geometry?.coordinates) || route.geometry.coordinates.length < 2) {
      spotRouteStatus.textContent = state.language === 'zh'
        ? `Google 與 OpenStreetMap 都找不到駕車路線（Google: ${googleStatus}）`
        : `No driving route found from Google or OpenStreetMap (Google: ${googleStatus}).`;
      return;
    }

    const path = route.geometry.coordinates.map(([longitude, latitude]) => [latitude, longitude]);
    clearSuggestedGeometry();
    suggestedPolyline = L.featureGroup().addTo(map);
    addStyledRouteLine(suggestedPolyline, path, 'DRIVING');
    addRouteEndpointMarkers(suggestedPolyline, { lat: startLat, lng: startLng }, { lat: endLat, lng: endLng });
    map.fitBounds(suggestedPolyline.getBounds(), { padding: [48, 48], maxZoom: 16 });

    const distanceMeters = Number(route.distance) || 0;
    const duration = formatRouteDuration(`${Number(route.duration) || 0}s`);
    const distance = formatRouteDistance(distanceMeters);
    const routeSteps = [{ instruction: t('followRouteOnMap'), distance, duration, mode: 'DRIVING' }];
    spotRouteStatus.textContent = state.language === 'zh'
      ? 'OpenStreetMap 建議駕車路線（時間為估算值）'
      : 'OpenStreetMap driving route (time is an estimate)';
    spotRouteResult.textContent = `${distance} · ${duration}`;
    renderFareEstimates(distanceMeters, duration, true, null, routeSteps);
    currentSuggestedRoute = buildSuggestedRoute(
      from, to, 'DRIVING', distance, duration, true,
      new google.maps.LatLng(startLat, startLng), new google.maps.LatLng(endLat, endLng), null, routeSteps,
    );
    currentSuggestedRoute.routeProvider = 'osrm';
    saveSuggestedRouteBtn.disabled = false;
  } catch (error) {
    if (mapViewMode !== 'route' || routeToken !== mapRenderToken) return;
    console.warn('Japan OpenStreetMap driving route failed', error);
    spotRouteStatus.textContent = state.language === 'zh'
      ? `駕車路線暫時無法使用（Google: ${googleStatus}）`
      : `Driving route unavailable. Google returned ${googleStatus}; OpenStreetMap routing could not be reached.`;
  }
}

spotASelect.addEventListener('change', requestSuggestedRoute);
spotBSelect.addEventListener('change', requestSuggestedRoute);
initSpotPlaceSuggestionMenus();
mapRequestRouteBtn?.addEventListener('click', requestSuggestedRoute);

saveSuggestedRouteBtn.addEventListener('click', () => {
  if (!currentSuggestedRoute) return;
  if (!Array.isArray(state.savedRoutes)) state.savedRoutes = [];
  const suggestedRouteCard = {
    ...JSON.parse(JSON.stringify(currentSuggestedRoute)),
    id: `suggested-route-${Date.now().toString(36)}`,
    cardType: 'suggested-route',
    savedAt: new Date().toISOString(),
  };
  state.savedRoutes = [suggestedRouteCard, ...state.savedRoutes.filter((route) => (
    route.fromLocation !== suggestedRouteCard.fromLocation
    || route.toLocation !== suggestedRouteCard.toLocation
    || route.date !== suggestedRouteCard.date
    || route.mode !== suggestedRouteCard.mode
  ))];
  saveState();
  renderSavedRoutes();
  spotRouteStatus.textContent = state.language === 'zh' ? '已保存路線' : 'Route saved';
});

function renderMapLegend(days) {
  mapLegend.innerHTML = '';
  days.forEach((dateStr, index) => {
    const date = new Date(`${dateStr}T00:00:00`);
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'legend-chip';
    chip.style.setProperty('--day-color', getDayColor(index));
    chip.classList.toggle('selected', index === selectedDayIndex);
    chip.setAttribute('aria-pressed', String(index === selectedDayIndex));
    chip.setAttribute('aria-label', date.toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { dateStyle: 'full' }));
    chip.title = date.toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { dateStyle: 'full' });
    chip.addEventListener('click', () => selectDay(index));

    const dayLabel = document.createElement('strong');
    dayLabel.textContent = `D${index + 1}`;
    const dateLabel = document.createElement('small');
    dateLabel.textContent = date.toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { month: 'short', day: 'numeric' });
    chip.append(dayLabel, dateLabel);

    mapLegend.appendChild(chip);
  });
}

// Groups every located activity by date and pairs up consecutive stops (e.g. hotel → meal) into travel legs.
function getAllRouteLegs() {
  const byDate = {};
  for (const activity of state.activities) {
    if (!activity.location) continue;
    if (!byDate[activity.date]) byDate[activity.date] = [];
    byDate[activity.date].push(activity);
  }

  const legs = [];
  for (const date of Object.keys(byDate)) {
    const dayActivities = byDate[date].sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    for (let i = 0; i < dayActivities.length - 1; i++) {
      const from = dayActivities[i];
      const to = dayActivities[i + 1];
      legs.push({ key: `${from.id}->${to.id}`, from, to });
    }
  }
  return legs;
}

// Keeps state.bills in sync with the transport fees entered per route leg, adding/removing/updating as needed.
function syncRouteBills() {
  const legs = getAllRouteLegs();
  const legKeys = new Set(legs.map((leg) => leg.key));

  Object.keys(state.routeFees).forEach((key) => {
    if (!legKeys.has(key)) delete state.routeFees[key];
  });

  state.bills = state.bills.filter((bill) => !bill.id.startsWith('route-') || legKeys.has(bill.id.slice('route-'.length)));

  for (const leg of legs) {
    const fee = state.routeFees[leg.key];
    const billId = `route-${leg.key}`;
    if (!fee) continue;

    const billData = {
      id: billId,
      title: `${leg.from.title} → ${leg.to.title}`,
      date: leg.to.date,
      time: leg.to.time,
      expense: fee,
    };
    const existing = state.bills.find((bill) => bill.id === billId);
    if (existing) {
      Object.assign(existing, billData);
    } else {
      state.bills.push(billData);
    }
  }

  saveState();
}

// Fetches distance/duration between two locations via Google Directions, caching results per origin/destination/mode.
const routeDistanceCache = {};
function fetchRouteDistance(from, to, mode, infoEl) {
  if (getMapProviderForDate(from.date) === 'naver') {
    fetchKoreaRouteDistance(from, to, infoEl);
    return;
  }
  const origin = state.tripDestination ? `${from.location}, ${state.tripDestination}` : from.location;
  const destination = state.tripDestination ? `${to.location}, ${state.tripDestination}` : to.location;
  const cacheKey = `${origin}|${destination}|${mode}`;

  if (routeDistanceCache[cacheKey]) {
    infoEl.textContent = routeDistanceCache[cacheKey];
    return;
  }

  directionsService.route(
    { origin, destination, travelMode: google.maps.TravelMode[mode] },
    (result, status) => {
      if (status !== 'OK' || !result.routes.length) {
        infoEl.textContent = 'Route not found.';
        return;
      }
      const leg = result.routes[0].legs[0];
      const text = `${leg.distance.text} · ${leg.duration.text}`;
      routeDistanceCache[cacheKey] = text;
      infoEl.textContent = text;
    }
  );
}

async function fetchKoreaRouteDistance(from, to, infoEl) {
  const cacheKey = `naver|${from.id}|${to.id}|DRIVING`;
  if (routeDistanceCache[cacheKey]) {
    infoEl.textContent = routeDistanceCache[cacheKey];
    return;
  }
  const result = await requestKoreaRoutes('legs', [from, to], [{ fromId: from.id, toId: to.id }]);
  const leg = result?.legs?.[0];
  if (!leg) {
    infoEl.textContent = state.language === 'zh' ? 'Naver 路線不可用' : 'Naver route unavailable';
    return;
  }
  const text = `${(leg.distanceMeters / 1000).toFixed(1)} km · ${leg.durationMinutes} min · Naver`;
  routeDistanceCache[cacheKey] = text;
  infoEl.textContent = text;
}

// Renders the travel legs between the selected day's located items with distance/time and an editable transport fee.
function renderRoutePanel(days) {
  if (!routeList || !routeStatus) return;
  routeList.innerHTML = '';

  const selectedDate = days[selectedDayIndex];
  const dayActivities = state.activities
    .filter((a) => isActivityOnDate(a, selectedDate) && a.location)
    .sort((a, b) => (a.time || '').localeCompare(b.time || ''));

  if (dayActivities.length < 2) {
    routeStatus.textContent = 'Add at least two items with a location on this day to see travel routes.';
    routeStatus.style.display = 'block';
    return;
  }
  routeStatus.style.display = 'none';

  const mode = routeModeSelect.value;

  for (let i = 0; i < dayActivities.length - 1; i++) {
    const from = dayActivities[i];
    const to = dayActivities[i + 1];
    const key = `${from.id}->${to.id}`;

    const row = document.createElement('div');
    row.className = 'route-row';

    const path = document.createElement('div');
    path.className = 'route-path';
    path.textContent = `${from.title} → ${to.title}`;
    row.appendChild(path);

    const info = document.createElement('div');
    info.className = 'route-info';
    const routeProvider = getMapProviderForDate(from.date);
    info.textContent = routeProvider === 'naver'
      ? (state.language === 'zh' ? '正在使用 Naver 計算…' : 'Calculating with Naver…')
      : mapsApiLoaded ? 'Calculating…' : 'Set GOOGLE_MAPS_API_KEY in js/app.js to calculate distance & time.';
    row.appendChild(info);

    const feeLabel = document.createElement('label');
    feeLabel.className = 'route-fee-label';
    feeLabel.textContent = 'Transport fee';
    const feeInput = document.createElement('input');
    feeInput.type = 'text';
    feeInput.className = 'route-fee-input';
    feeInput.placeholder = 'e.g. $10 or NT$100';
    feeInput.value = state.routeFees[key] || '';
    feeInput.addEventListener('change', () => {
      const value = feeInput.value.trim();
      if (value) {
        state.routeFees[key] = value;
      } else {
        delete state.routeFees[key];
      }
      renderExpenseList();
    });
    feeLabel.appendChild(feeInput);
    row.appendChild(feeLabel);

    routeList.appendChild(row);

    if (routeProvider === 'naver' || (mapsApiLoaded && directionsService)) {
      fetchRouteDistance(from, to, mode, info);
    }
  }
}

routeModeSelect.addEventListener('change', () => {
  routeModeButtons.forEach((button) => {
    const selected = button.dataset.routeMode === routeModeSelect.value;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderRoutePanel(getTripDays());
  requestSuggestedRoute();
});

routeModeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (routeModeSelect.value === button.dataset.routeMode) {
      requestSuggestedRoute();
      return;
    }
    routeModeSelect.value = button.dataset.routeMode;
    routeModeSelect.dispatchEvent(new Event('change'));
  });
});

if (routeSheetHandle) {
  const sheet = document.querySelector('.route-summary-sheet');
  const routeSheetToggleBtn = document.getElementById('routeSheetToggleBtn');
  const routeSheetToggleText = document.getElementById('routeSheetToggleText');
  const routeSheetToggleIcon = document.getElementById('routeSheetToggleIcon');
  const collapsibleContent = document.getElementById('routeSheetCollapsibleContent');

  let isExpanded = true;

  const updateToggleButtonState = (expanded) => {
    isExpanded = expanded;
    if (!routeSheetToggleBtn) return;
    if (expanded) {
      if (routeSheetToggleText) routeSheetToggleText.textContent = state.language === 'zh' ? '收合' : 'Collapse';
      if (routeSheetToggleIcon) routeSheetToggleIcon.style.transform = 'rotate(180deg)';
      if (collapsibleContent) {
        collapsibleContent.style.maxHeight = '2000px';
        collapsibleContent.style.opacity = '1';
        collapsibleContent.style.pointerEvents = 'auto';
      }
    } else {
      if (routeSheetToggleText) routeSheetToggleText.textContent = state.language === 'zh' ? '展開' : 'Expand';
      if (routeSheetToggleIcon) routeSheetToggleIcon.style.transform = 'rotate(0deg)';
      if (collapsibleContent) {
        collapsibleContent.style.maxHeight = '0';
        collapsibleContent.style.opacity = '0';
        collapsibleContent.style.pointerEvents = 'none';
      }
    }
  };

  const toggleSheet = () => {
    updateToggleButtonState(!isExpanded);
  };

  // Toggle on click of handle or the button
  routeSheetHandle.addEventListener('click', (e) => {
    toggleSheet();
  });

  if (routeSheetToggleBtn) {
    routeSheetToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSheet();
    });
  }

  // Initialize sheet as statically positioned and fully expanded
  sheet.style.position = 'relative';
  sheet.style.transform = 'none';
  updateToggleButtonState(true);
}

function renderGreetingAndDaySelector(days) {
  if (!days.length) {
    greetingTitle.textContent = state.language === 'zh' ? '旅程即將開始' : 'Your trip starts soon';
    greetingSub.textContent = state.language === 'zh' ? '設定日期以開始倒數' : 'Set your trip dates to begin the countdown';
    todayDate.textContent = 'D1 · —';
    todayLocation.textContent = state.language === 'zh' ? '尚未設定目的地' : 'No destination yet';
    loadTodayWeather('', '');
    return;
  }

  const selectedDate = days[selectedDayIndex];
  const destination = getCityForDate(selectedDate) || (state.language === 'zh' ? '你的目的地' : 'your destination');
  loadTodayWeather(selectedDate, destination);
  const members = (state.members || []).filter(Boolean);
  const memberLabel = members.length > 1
    ? `${members.slice(0, -1).join(', ')} ${state.language === 'zh' ? '和' : '&'} ${members[members.length - 1]}`
    : members[0] || '';
  greetingTitle.textContent = state.language === 'zh'
    ? (memberLabel ? `${destination}，${memberLabel} 一起出發！` : `${destination}，我們來了！`)
    : (memberLabel ? `${destination}, ${memberLabel} here we come!` : `${destination}, here we come!`);
  greetingSub.textContent = formatCityDaySummaries(days, destination);

  const dayActivities = state.activities
    .filter((a) => isActivityOnDate(a, selectedDate))
    .sort((a, b) => (a.time || '').localeCompare(b.time || ''));

  const dateLabel = new Date(selectedDate + 'T00:00:00').toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', {
    month: 'short',
    day: 'numeric',
  });
  todayDate.textContent = `D${selectedDayIndex + 1} · ${dateLabel}`;
  todayLocation.textContent = dayActivities.length
    ? dayActivities[0].location || dayActivities[0].title
    : destination;
}

function render() {
  const days = getTripDays();
  applyTranslations();
  renderTopBar();
  renderUserProfile();
  renderDayStrip(days);
  renderGreetingAndDaySelector(days);
  renderProfile(days);
  renderSpotRouteSelectors(days);
  renderMapLegend(days);
  renderItineraryForSelectedDay(days);
  renderShoppingHaul();
  renderPackingSuggestions();
  renderRoutePanel(days);
  renderExpenseList();
  const mapProvider = getTripMapProvider();
  if (mapProvider !== activeMapProvider) loadTripMapProvider();
  else if (mapsApiLoaded && mapViewMode === 'day') updateMapMarkers();
}

function renderShoppingHaul() {
  shoppingHaulList.innerHTML = '';
  const allShoppingActivities = state.activities
    .filter((activity) => activity.category === 'shopping')
    .sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.time || '').localeCompare(b.time || ''));
  shoppingHaulActivity.innerHTML = '';
  allShoppingActivities.forEach((activity) => {
    shoppingHaulActivity.add(new Option(`${activity.location || activity.title} · ${activity.date || 'No date'}`, activity.id));
  });
  openShoppingHaulFormBtn.disabled = !allShoppingActivities.length;
  const shoppingActivities = state.activities
    .filter((activity) => activity.category === 'shopping' && Array.isArray(activity.shoppingItems) && activity.shoppingItems.length)
    .sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.time || '').localeCompare(b.time || ''));
  const items = shoppingActivities.flatMap((activity) => activity.shoppingItems.map((item) => ({ item, activity })));
  const doneCount = items.filter(({ item }) => item.done).length;
  const progress = items.length ? Math.round((doneCount / items.length) * 100) : 0;
  shoppingHaulCount.textContent = `${doneCount}/${items.length}`;
  shoppingHaulProgress.style.width = `${progress}%`;
  shoppingHaulTotal.textContent = items.length;
  shoppingHaulDone.textContent = doneCount;
  shoppingHaulRemaining.textContent = items.length - doneCount;
  shoppingHaulPercent.textContent = `${progress}%`;

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'shopping-haul-empty';
    empty.textContent = state.language === 'zh'
      ? '在活動分類選擇「購物」，即可新增目標商品。'
      : 'Create a Shopping activity to add target items here.';
    shoppingHaulList.appendChild(empty);
    return;
  }

  shoppingActivities.forEach((activity) => {
    const group = document.createElement('section');
    group.className = 'shopping-haul-group';
    const heading = document.createElement('div');
    heading.className = 'shopping-haul-group-heading';
    const shopName = document.createElement('strong');
    shopName.textContent = activity.location || activity.title;
    const shopDate = document.createElement('span');
    shopDate.textContent = activity.date || '';
    heading.append(shopName, shopDate);
    group.appendChild(heading);

    activity.shoppingItems.forEach((item) => {
      const row = document.createElement('div');
      row.className = `shopping-haul-item${item.done ? ' done' : ''}`;
      const details = document.createElement('div');
      details.className = 'shopping-haul-item-details';
      if (item.image) {
        const image = document.createElement('img');
        image.src = item.image;
        image.alt = '';
        details.appendChild(image);
      } else {
        const imagePlaceholder = document.createElement('span');
        imagePlaceholder.className = 'shopping-haul-item-image-placeholder';
        imagePlaceholder.textContent = '◎';
        details.appendChild(imagePlaceholder);
      }
      const copy = item.url ? document.createElement('a') : document.createElement('span');
      copy.className = 'shopping-haul-item-copy';
      copy.textContent = item.name;
      if (item.url) {
        copy.href = item.url;
        copy.target = '_blank';
        copy.rel = 'noopener noreferrer';
      }
      details.appendChild(copy);

      const quantityWrap = document.createElement('div');
      quantityWrap.className = 'shopping-haul-quantity';
      const quantity = Math.max(1, Number(item.quantity) || 1);
      const decrease = document.createElement('button');
      decrease.type = 'button';
      decrease.textContent = '−';
      decrease.setAttribute('aria-label', `Decrease ${item.name} quantity`);
      decrease.disabled = quantity <= 1;
      decrease.addEventListener('click', () => {
        item.quantity = Math.max(1, quantity - 1);
        saveState();
        render();
      });
      const quantityValue = document.createElement('strong');
      quantityValue.textContent = quantity;
      const increase = document.createElement('button');
      increase.type = 'button';
      increase.textContent = '+';
      increase.setAttribute('aria-label', `Increase ${item.name} quantity`);
      increase.addEventListener('click', () => {
        item.quantity = quantity + 1;
        saveState();
        render();
      });
      quantityWrap.append(decrease, quantityValue, increase);

      const status = document.createElement('input');
      status.type = 'checkbox';
      status.className = 'shopping-haul-status-checkbox';
      status.checked = Boolean(item.done);
      status.setAttribute('aria-label', `Mark ${item.name} as collected`);
      status.addEventListener('change', () => {
        item.done = status.checked;
        saveState();
        render();
      });
      const editButton = document.createElement('button');
      editButton.type = 'button';
      editButton.className = 'edit-btn shopping-haul-edit';
      editButton.textContent = 'Edit';
      editButton.setAttribute('aria-label', `Edit ${item.name}`);
      editButton.addEventListener('click', () => {
        editingShoppingItem = item;
        editingShoppingActivity = activity;
        shoppingHaulActivity.value = activity.id;
        shoppingHaulActivity.disabled = true;
        shoppingHaulName.value = item.name || '';
        shoppingHaulImage.value = item.image || '';
        shoppingHaulUrl.value = item.url || '';
        updateShoppingImagePreview(shoppingHaulImage, shoppingHaulImagePreview, shoppingHaulImageStatus);
        shoppingHaulModalTitle.textContent = 'Edit target item';
        shoppingHaulSubmitBtn.textContent = 'Save item';
        removeShoppingHaulItemBtn.classList.remove('hidden');
        shoppingHaulModal.classList.remove('hidden');
        shoppingHaulName.focus();
      });
      row.append(details, quantityWrap, status, editButton);
      group.appendChild(row);
    });
    shoppingHaulList.appendChild(group);
  });
}

function renderPackingSuggestions() {
  if (!Array.isArray(state.packingItems)) state.packingItems = [];
  if (!Array.isArray(state.packingGuidance)) state.packingGuidance = [];
  const items = state.packingItems;
  const guidance = state.packingGuidance;
  generatePackingListBtn.setAttribute('aria-label', t('packingGenerate'));
  if (!packingDestinationInput.value && state.tripDestination) packingDestinationInput.value = state.tripDestination;

  const completed = items.filter((item) => item.done).length;
  const percent = items.length ? Math.round((completed / items.length) * 100) : 0;
  packingProgressCount.textContent = state.language === 'zh'
    ? `已完成 ${completed} / ${items.length}`
    : `${completed} / ${items.length} completed`;
  packingProgress.setAttribute('aria-valuenow', String(percent));
  packingProgressFill.style.width = `${percent}%`;

  packingGuidance.replaceChildren();
  guidance.forEach((tip) => {
    const card = document.createElement('article');
    card.className = 'packing-guidance-card';
    const title = document.createElement('h4');
    title.textContent = tip.title;
    const details = document.createElement('p');
    details.textContent = tip.details;
    card.append(title, details);
    packingGuidance.appendChild(card);
  });

  packingChecklist.replaceChildren();
  if (!items.length) {
    const empty = document.createElement('p');
    empty.className = 'packing-empty';
    empty.textContent = state.language === 'zh'
      ? '產生目的地建議，或新增自己的打包項目。'
      : 'Generate destination-aware suggestions or add your own items.';
    packingChecklist.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const row = document.createElement('label');
    row.className = `packing-checklist-item${item.done ? ' is-packed' : ''}`;
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = Boolean(item.done);
    checkbox.setAttribute('aria-label', `${item.done ? 'Unpack' : 'Pack'} ${item.name}`);
    checkbox.addEventListener('change', () => {
      item.done = checkbox.checked;
      saveState();
      renderPackingSuggestions();
    });
    const copy = document.createElement('span');
    copy.className = 'packing-item-copy';
    const name = document.createElement('strong');
    name.textContent = item.name;
    copy.appendChild(name);
    if (item.reason) {
      const reason = document.createElement('small');
      reason.textContent = item.reason;
      copy.appendChild(reason);
    }
    const category = document.createElement('span');
    category.className = 'packing-item-category';
    category.textContent = item.category || (state.language === 'zh' ? '其他' : 'Other');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'packing-item-remove';
    remove.setAttribute('aria-label', `${state.language === 'zh' ? '移除' : 'Remove'} ${item.name}`);
    remove.textContent = '×';
    remove.addEventListener('click', (event) => {
      event.preventDefault();
      state.packingItems = items.filter((entry) => entry.id !== item.id);
      saveState();
      renderPackingSuggestions();
    });
    row.append(checkbox, copy, category, remove);
    packingChecklist.appendChild(row);
  });
}

packingAssistantForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const destination = packingDestinationInput.value.trim();
  if (!destination) {
    packingAssistantStatus.textContent = state.language === 'zh' ? '請輸入目的地。' : 'Enter a destination to create your packing list.';
    packingDestinationInput.focus();
    return;
  }
  generatePackingListBtn.disabled = true;
  packingAssistantForm.setAttribute('aria-busy', 'true');
  packingAssistantStatus.textContent = state.language === 'zh' ? 'Aitinerary 正在整理目的地打包建議…' : 'Aitinerary is preparing destination-specific packing suggestions…';
  try {
    if (!window.itinerarySync?.isConfigured()) throw new Error('Firebase is not configured');
    await window.itinerarySync.authenticate();
    const generatePackingList = firebase.app().functions('asia-east2').httpsCallable('generateItinerary');
    const tripDates = state.tripStartDate && state.tripEndDate
      ? { startDate: state.tripStartDate, endDate: state.tripEndDate }
      : {};
    const result = await generatePackingList({
      mode: 'packing-list',
      destination,
      ...tripDates,
      passportCountry: packingPassportCountryInput.value.trim(),
      preferences: packingRequestInput.value.trim(),
      language: state.language || 'en',
    });
    setAIUsage(result.data?.usage || {});
    if (!Array.isArray(result.data?.items) || !Array.isArray(result.data?.guidance)) {
      throw new Error(state.language === 'zh'
        ? '行李清單 AI 服務需要更新。此功能不需要地圖資料；請部署更新後的 Firebase Function。'
        : 'The packing-list AI function needs an update. Packing suggestions do not use map data; deploy the updated Firebase Function and try again.');
    }
    const existingByName = new Map(state.packingItems.map((item) => [item.name.trim().toLocaleLowerCase(), item]));
    const suggestions = result.data.items.map((suggestion) => {
      const existing = existingByName.get(suggestion.name.trim().toLocaleLowerCase());
      return {
        id: existing?.id || `packing-${createTripId()}`,
        name: suggestion.name,
        category: suggestion.category,
        reason: suggestion.reason,
        done: existing?.done || false,
        source: 'ai',
      };
    });
    const suggestionNames = new Set(suggestions.map((item) => item.name.trim().toLocaleLowerCase()));
    const customItems = state.packingItems.filter((item) => item.source !== 'ai' && !suggestionNames.has(item.name.trim().toLocaleLowerCase()));
    state.packingItems = [...suggestions, ...customItems];
    state.packingGuidance = result.data.guidance;
    state.tripDestination ||= destination;
    saveState();
    renderPackingSuggestions();
    packingAssistantStatus.textContent = state.language === 'zh'
      ? `已為 ${destination} 產生 ${suggestions.length} 個建議。簽證與入境資訊請以官方公告為準。`
      : `Created ${suggestions.length} suggestions for ${destination}. Verify entry and visa details with official sources.`;
  } catch (error) {
    console.error('Packing list generation failed', error);
    packingAssistantStatus.textContent = state.language === 'zh'
      ? `無法產生行李清單：${error.message || '請稍後再試。'}`
      : `Could not create the packing list: ${error.message || 'Please try again.'}`;
  } finally {
    generatePackingListBtn.disabled = false;
    packingAssistantForm.setAttribute('aria-busy', 'false');
  }
});

packingItemForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = packingNewItemInput.value.trim();
  if (!name) return;
  if (state.packingItems.length >= 100) {
    packingAssistantStatus.textContent = state.language === 'zh' ? '清單最多可有 100 個項目。' : 'The packing checklist can contain up to 100 items.';
    return;
  }
  state.packingItems.push({ id: `packing-${createTripId()}`, name, category: state.language === 'zh' ? '自訂' : 'Custom', reason: '', done: false, source: 'custom' });
  packingNewItemInput.value = '';
  saveState();
  renderPackingSuggestions();
});

shoppingHaulForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const activity = state.activities.find((item) => item.id === shoppingHaulActivity.value);
  if (!shoppingHaulName.value.trim() && shoppingHaulUrl.value.trim()) {
    await autofillProductFromUrl({
      urlInput: shoppingHaulUrl,
      nameInput: shoppingHaulName,
      imageInput: shoppingHaulImage,
      previewElement: shoppingHaulImagePreview,
      statusElement: shoppingHaulImageStatus,
      lookupType: 'haul',
    });
  }
  const name = shoppingHaulName.value.trim();
  if ((!activity && !editingShoppingActivity) || !name) return;
  const targetActivity = editingShoppingActivity || activity;
  if (editingShoppingItem) {
    editingShoppingItem.name = name;
    editingShoppingItem.image = shoppingHaulImage.value.trim();
    editingShoppingItem.url = shoppingHaulUrl.value.trim();
  } else {
    if (!Array.isArray(targetActivity.shoppingItems)) targetActivity.shoppingItems = [];
    targetActivity.shoppingItems.push({ name, image: shoppingHaulImage.value.trim(), url: shoppingHaulUrl.value.trim(), quantity: 1, total: '', done: false });
  }
  saveState();
  shoppingHaulForm.reset();
  shoppingHaulImagePreview.src = '';
  shoppingHaulImagePreview.classList.add('hidden');
  shoppingHaulImageStatus.textContent = '';
  shoppingHaulActivity.disabled = false;
  editingShoppingItem = null;
  editingShoppingActivity = null;
  removeShoppingHaulItemBtn.classList.add('hidden');
  shoppingHaulModalTitle.textContent = 'Add target item';
  shoppingHaulSubmitBtn.textContent = '+ Add item';
  shoppingHaulModal.classList.add('hidden');
  render();
});

openShoppingHaulFormBtn.addEventListener('click', () => {
  editingShoppingItem = null;
  editingShoppingActivity = null;
  shoppingHaulActivity.disabled = false;
  shoppingHaulForm.reset();
  shoppingHaulImagePreview.src = '';
  shoppingHaulImagePreview.classList.add('hidden');
  shoppingHaulImageStatus.textContent = '';
  shoppingHaulModalTitle.textContent = 'Add target item';
  shoppingHaulSubmitBtn.textContent = '+ Add item';
  removeShoppingHaulItemBtn.classList.add('hidden');
  shoppingHaulModal.classList.remove('hidden');
  shoppingHaulActivity.focus();
});

removeShoppingHaulItemBtn.addEventListener('click', () => {
  if (!editingShoppingItem || !editingShoppingActivity?.shoppingItems) return;
  editingShoppingActivity.shoppingItems = editingShoppingActivity.shoppingItems.filter((item) => item !== editingShoppingItem);
  saveState();
  shoppingHaulForm.reset();
  shoppingHaulImagePreview.src = '';
  shoppingHaulImagePreview.classList.add('hidden');
  shoppingHaulImageStatus.textContent = '';
  shoppingHaulActivity.disabled = false;
  editingShoppingItem = null;
  editingShoppingActivity = null;
  removeShoppingHaulItemBtn.classList.add('hidden');
  shoppingHaulModalTitle.textContent = 'Add target item';
  shoppingHaulSubmitBtn.textContent = '+ Add item';
  shoppingHaulModal.classList.add('hidden');
  render();
});

closeShoppingHaulFormBtn.addEventListener('click', () => shoppingHaulModal.classList.add('hidden'));
shoppingHaulModal.addEventListener('click', (event) => {
  if (event.target === shoppingHaulModal) shoppingHaulModal.classList.add('hidden');
});

function renderProfile(days) {
  const tripName = state.tripName || (state.language === 'zh' ? '我的旅程' : 'My Trip');
  const destination = state.tripDestination || (state.language === 'zh' ? '尚未設定目的地' : 'No destination yet');
  const flight = [...(state.activities || [])]
    .filter((activity) => activity.category === 'flight' && activity.flightDeparture?.trim() && activity.flightArrival?.trim())
    .sort((left, right) => `${left.date || ''}T${left.time || ''}`.localeCompare(`${right.date || ''}T${right.time || ''}`))[0];
  const ticketVariant = [...String(state.activeTripId || tripName)]
    .reduce((total, character) => total + character.charCodeAt(0), 0) % 5;
  const ticketFruitAssets = ['blueberry-tickets.png', 'orange-tickets.png', 'lemon-tickets.png', 'pear-tickets.png', 'tomato-tickets.png'];
  profileTicket.classList.remove('ticket-variant-0', 'ticket-variant-1', 'ticket-variant-2', 'ticket-variant-3', 'ticket-variant-4');
  profileTicket.classList.add(`ticket-variant-${ticketVariant}`);
  profileTicketFruit.src = `assets/${ticketFruitAssets[ticketVariant]}`;
  profileTripNameFallback.textContent = tripName;
  const originCode = flight ? getExplicitAirportCode(flight.flightDeparture) : '';
  const destinationCode = flight ? getExplicitAirportCode(flight.flightArrival) : '';
  const hasFlightRoute = Boolean(originCode && destinationCode);
  profileTripName.classList.toggle('has-flight-route', hasFlightRoute);
  if (hasFlightRoute) {
    profileRouteOriginCode.textContent = originCode;
    profileRouteOriginName.textContent = flight.flightDeparture;
    profileRouteDestinationCode.textContent = destinationCode;
    profileDestination.textContent = flight.flightArrival;
  }
  const tripStartDate = days[0];
  const tripEndDate = days[days.length - 1];
  profileTripDates.textContent = tripStartDate && tripEndDate
    ? `${new Date(`${tripStartDate}T00:00:00`).toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { month: 'short', day: 'numeric' })} – ${new Date(`${tripEndDate}T00:00:00`).toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
    : (state.language === 'zh' ? '尚未設定日期' : 'Dates not set');
  renderProfileTripQr();
  renderUserProfile();
  profileDayCount.textContent = days.length;
  profileMemberCount.textContent = (state.members || []).length;
  profileItemCount.textContent = (state.activities || []).length;
  if (shareTripBtn) shareTripBtn.classList.remove('hidden');
  renderTripLibrary();
  renderSavedRoutes();
}

function getExplicitAirportCode(airportName) {
  const value = String(airportName || '').trim().toUpperCase();
  const parenthesizedCode = value.match(/\(([A-Z]{3})\)/)?.[1];
  if (parenthesizedCode) return parenthesizedCode;
  const standaloneCode = value.match(/(?:^|\s)([A-Z]{3})(?:\s|$)/)?.[1];
  return standaloneCode || '';
}

function renderProfileTripQr() {
  if (!profileTripQr || typeof QRCode === 'undefined' || !state.activeTripId) return;
  const shareUrl = getActiveTripShareUrl();
  profileTripQr.replaceChildren();
  new QRCode(profileTripQr, {
    text: shareUrl.toString(),
    width: 152,
    height: 152,
    colorDark: '#0b3695',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H,
  });
  profileTripQrLarge.replaceChildren();
  new QRCode(profileTripQrLarge, {
    text: shareUrl.toString(),
    width: 496,
    height: 496,
    colorDark: '#0b3695',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.H,
  });
}

function renderSavedRoutes() {
  renderSavedRoutePanel();
}

function getSavedRouteDate(route) {
  if (route.date) return route.date;
  const fromActivity = state.activities.find((activity) => (
    activity.location === route.fromLocation && activity.date
  ));
  return fromActivity?.date || '';
}

function getSavedRouteUrl(route, provider) {
  const originName = route.fromCity ? `${route.fromLocation}, ${route.fromCity}` : route.fromLocation;
  const destinationName = route.toCity ? `${route.toLocation}, ${route.toCity}` : route.toLocation;
  const fromActivity = state.activities.find((activity) => activity.location === route.fromLocation);
  const toActivity = state.activities.find((activity) => activity.location === route.toLocation);
  const getActivityCoordinates = (activity, fallbackName) => {
    if (Number.isFinite(activity?.latitude) && Number.isFinite(activity?.longitude)) {
      return { lat: activity.latitude, lng: activity.longitude };
    }
    return state.geocodeCache?.[`korea:${activity?.address || activity?.location}`]
      || state.geocodeCache?.[fallbackName]
      || null;
  };
  const fromCoordinates = route.fromCoordinates || getActivityCoordinates(fromActivity, originName);
  const toCoordinates = route.toCoordinates || getActivityCoordinates(toActivity, destinationName);
  const origin = encodeURIComponent(originName);
  const destination = encodeURIComponent(destinationName);
  const mode = String(route.mode || 'DRIVING').toLowerCase();

  if (provider === 'naver') {
    const from = fromCoordinates;
    const to = toCoordinates;
    const naverMode = mode === 'transit' ? 'publictransit' : mode === 'walking' ? 'walk' : 'car';
    const fromLabel = route.fromAddress || fromActivity?.address || route.fromNaverPlaceName || fromActivity?.naverPlaceName || route.fromLocation;
    const toLabel = route.toAddress || toActivity?.address || route.toNaverPlaceName || toActivity?.naverPlaceName || route.toLocation;
    if (from && to) {
      return `https://map.naver.com/p/directions/${from.lng},${from.lat},${encodeURIComponent(fromLabel)}/${to.lng},${to.lat},${encodeURIComponent(toLabel)}/-/${naverMode}`;
    }
    return `https://map.naver.com/p/search/${encodeURIComponent(toLabel || destinationName)}`;
  }
  if (provider === 'kakao') {
    const from = fromCoordinates;
    const to = toCoordinates;
    if (from && to) {
      return `https://map.kakao.com/?sX=${from.lng}&sY=${from.lat}&sName=${encodeURIComponent(route.fromLocation)}&eX=${to.lng}&eY=${to.lat}&eName=${encodeURIComponent(route.toLocation)}`;
    }
    return `https://map.kakao.com/?sName=${origin}&eName=${destination}`;
  }
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=${mode}`;
}

function renderTripLibrary() {
  profileTripLibrary.innerHTML = '';
  (state.tripLibrary || []).forEach((trip, index) => {
    const tripData = trip.data || {};
    const ticketVariant = [...String(trip.id)]
      .reduce((total, character) => total + character.charCodeAt(0), 0) % 5;
    const entry = document.createElement('div');
    entry.className = `profile-trip-entry ticket-variant-${ticketVariant}${trip.id === state.activeTripId ? ' is-current' : ''}`;
    entry.style.setProperty('--stack-index', Math.min(index, 5));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'profile-trip-select';
    button.disabled = trip.id === state.activeTripId;
    const tripName = document.createElement('strong');
    tripName.textContent = tripData.tripName || (state.language === 'zh' ? '未命名行程' : 'Untitled trip');
    const passLabel = document.createElement('small');
    passLabel.className = 'profile-trip-pass-label';
    passLabel.textContent = 'MYTINERARY PASS';
    const ticketNumber = document.createElement('span');
    ticketNumber.className = 'profile-trip-number';
    ticketNumber.textContent = String(index + 1).padStart(2, '0');
    const tripMeta = document.createElement('span');
    tripMeta.className = 'profile-trip-meta';
    const destination = document.createElement('span');
    destination.className = 'profile-trip-destination';
    destination.textContent = tripData.tripDestination || (state.language === 'zh' ? '未設定目的地' : 'No destination');
    tripMeta.appendChild(destination);
    if (trip.id === state.activeTripId) {
      const current = document.createElement('span');
      current.className = 'profile-trip-current';
      current.textContent = t('currentTrip');
      tripMeta.appendChild(current);
    }
    const fruit = document.createElement('span');
    fruit.className = 'profile-trip-stack-fruit';
    fruit.setAttribute('aria-hidden', 'true');
    fruit.innerHTML = '<span></span><span></span><span></span><span></span><span></span>';
    button.append(ticketNumber, passLabel, tripName, tripMeta, fruit);
    entry.appendChild(button);
    const actions = document.createElement('div');
    actions.className = 'profile-trip-actions';
    if (trip.id !== state.activeTripId) {
      button.addEventListener('click', () => loadTripFromLibrary(trip.id));
      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'profile-trip-remove';
      removeButton.innerHTML = '<span class="cross-glyph" aria-hidden="true">×</span>';
      const ownedTrip = ownedTripIds.has(trip.id);
      removeButton.title = ownedTrip
        ? t('removeSavedTrip')
        : (state.language === 'zh' ? '關閉共享行程' : 'Close shared trip');
      removeButton.setAttribute('aria-label', removeButton.title);
      removeButton.addEventListener('click', () => {
        openTripRemoveDialog(trip, removeButton, ownedTrip);
      });
      actions.appendChild(removeButton);
    }
    entry.appendChild(actions);
    profileTripLibrary.appendChild(entry);
  });
  renderSavedRoutePanel();
}

function renderSavedRoutePanel() {
  savedRoutePanel.innerHTML = '';
  if (!(state.savedRoutes || []).length) {
    const empty = document.createElement('span');
    empty.className = 'saved-route-empty';
    empty.textContent = state.language === 'zh' ? '尚未儲存路線。' : 'No saved routes yet.';
    savedRoutePanel.appendChild(empty);
    return;
  }
  const routesByDate = new Map();
  state.savedRoutes.forEach((route) => {
    const date = getSavedRouteDate(route);
    if (!routesByDate.has(date)) routesByDate.set(date, []);
    routesByDate.get(date).push(route);
  });
  [...routesByDate.entries()]
    .sort(([firstDate], [secondDate]) => secondDate.localeCompare(firstDate))
    .forEach(([date, routes]) => {
      const group = document.createElement('section');
      group.className = 'saved-route-day-group';
      const heading = document.createElement('h3');
      heading.className = 'saved-route-day-heading';
      heading.textContent = date
        ? new Date(`${date}T00:00:00`).toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { month: 'short', day: 'numeric', weekday: 'short' })
        : (state.language === 'zh' ? '未指定日期' : 'Unscheduled');
      group.appendChild(heading);
      routes.forEach((route) => {
    const row = document.createElement('div');
    row.className = 'saved-route-row';
    const entry = document.createElement('a');
    entry.className = 'route-map-link-button';
    entry.href = getSavedRouteUrl(route, savedRoutePlatform.value);
    entry.target = '_blank';
    entry.rel = 'noopener';
    const taxiFare = route.taxiFare || estimateTaxiFare(route.distance, route.taxiCurrency || getCurrencyForDestination(route.fromCity));
    const routeTitle = document.createElement('strong');
    routeTitle.className = 'saved-route-title';
    routeTitle.textContent = `${route.fromLocation || route.fromTitle} → ${route.toLocation || route.toTitle}`;
    if (route.cardType === 'suggested-route') {
      const cardType = document.createElement('span');
      cardType.className = 'saved-route-card-type';
      cardType.textContent = t('suggestedRouteCard');
      entry.appendChild(cardType);
    }
    const routeMetrics = document.createElement('div');
    routeMetrics.className = 'saved-route-metrics';
    const metrics = [
      ['Distance', route.distance],
      ['ETA', route.duration],
    ];
    if (route.mode === 'TRANSIT' && route.transitDetails) {
      if (route.transitDetails.fare) metrics.push(['Fare', route.transitDetails.fare]);
    } else {
      metrics.push([state.language === 'zh' ? '計程車費（估算）' : 'Taxi fare (est.)', taxiFare]);
    }
    routeMetrics.dataset.metricCount = String(metrics.length);
    metrics.forEach(([label, value]) => {
      const metric = document.createElement('span');
      metric.className = 'saved-route-metric';
      const metricLabel = document.createElement('small');
      metricLabel.textContent = label;
      const metricValue = document.createElement('strong');
      metricValue.textContent = value;
      metric.append(metricLabel, metricValue);
      routeMetrics.appendChild(metric);
    });
    entry.append(routeTitle, routeMetrics);
    if (route.mode === 'TRANSIT' && route.transitDetails) entry.appendChild(createTransitDetailsElement(route.transitDetails));
    else if (route.routeSteps?.length) entry.appendChild(createRouteStepsElement(route.routeSteps));
    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'saved-route-remove';
    removeButton.innerHTML = '<span class="cross-glyph" aria-hidden="true">×</span>';
    removeButton.setAttribute('aria-label', state.language === 'zh' ? '刪除已儲存路線' : 'Remove saved route');
    removeButton.addEventListener('click', (event) => {
      event.stopPropagation();
      state.savedRoutes = state.savedRoutes.filter((savedRoute) => savedRoute.id !== route.id);
      saveState();
      renderSavedRoutePanel();
    });
    row.append(entry, removeButton);
    group.appendChild(row);
      });
      savedRoutePanel.appendChild(group);
    });
}

savedRoutePlatform.addEventListener('change', renderSavedRoutePanel);

function loadTripFromLibrary(tripId) {
  const selected = (state.tripLibrary || []).find((trip) => trip.id === tripId);
  if (!selected) return;
  const switchingToKorea = getTripMapProviderForState(selected.data) === 'naver';
  saveState();
  const tripLibrary = state.tripLibrary;
  window.itinerarySync?.disconnect?.();
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, selected.data, { tripLibrary, activeTripId: tripId });
  activeAccessMembers = {};
  saveState();

  const tripUrl = new URL(window.location.href);
  tripUrl.searchParams.set('trip', tripId);
  window.history.replaceState(null, '', tripUrl);

  if (switchingToKorea) {
    window.location.reload();
    return;
  }

  selectedDayIndex = 0;
  init(true);
  connectActiveTrip();
}

async function removeTripFromLibrary(tripId, removeButton) {
  if (removeButton) removeButton.disabled = true;
  try {
    await window.itinerarySync.deleteTrip(tripId);
    state.tripLibrary = (state.tripLibrary || []).filter((trip) => trip.id !== tripId);
    ownedTripIds.delete(tripId);
    saveTripOwnership();
    saveState();
    renderTripLibrary();
    return true;
  } catch (error) {
    console.error('Could not delete trip', error);
    if (removeButton) removeButton.disabled = false;
    return false;
  }
}

let pendingTripRemoval = null;
let tripRemoveDialogAnimation = null;
let tripRemoveSliderThumbTo = null;
let tripRemoveSliderFillTo = null;

function openTripRemoveDialog(trip, removeButton, ownedTrip) {
  pendingTripRemoval = { tripId: trip.id, removeButton, ownedTrip };
  const tripName = trip.data?.tripName || (state.language === 'zh' ? '未命名行程' : 'Untitled trip');
  tripRemoveTitle.textContent = t('removeTripTitle');
  tripRemoveMessage.textContent = t(ownedTrip ? 'removeTripOwnedMessage' : 'removeTripSharedMessage')
    .replace('{name}', tripName);
  tripRemoveSliderLabel.textContent = t(ownedTrip ? 'slideToDeleteTrip' : 'slideToLeaveTrip');
  tripRemoveSlider.setAttribute('aria-label', tripRemoveSliderLabel.textContent);
  tripRemoveSlider.value = '0';
  tripRemoveSlider.disabled = false;
  tripRemoveStatus.textContent = '';
  cancelTripRemove.textContent = t('cancel');
  tripRemoveDialog.showModal();
  resetTripRemoveSliderAnimation();
  animateTripRemoveDialogIn();
  tripRemoveSlider.focus();
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function resetTripRemoveSliderAnimation() {
  const gsap = window.gsap;
  if (gsap) {
    gsap.killTweensOf([tripRemoveSliderThumb, tripRemoveSliderFill]);
    gsap.set(tripRemoveSliderThumb, { x: 0 });
    gsap.set(tripRemoveSliderFill, { scaleX: 0, transformOrigin: 'left center' });
    tripRemoveSliderThumbTo = prefersReducedMotion()
      ? null
      : gsap.quickTo(tripRemoveSliderThumb, 'x', { duration: 0.1, ease: 'power2.out' });
    tripRemoveSliderFillTo = prefersReducedMotion()
      ? null
      : gsap.quickTo(tripRemoveSliderFill, 'scaleX', { duration: 0.1, ease: 'power2.out' });
    return;
  }
  tripRemoveSliderThumb.style.transform = 'translateX(0)';
  tripRemoveSliderFill.style.transform = 'scaleX(0)';
  tripRemoveSliderThumbTo = null;
  tripRemoveSliderFillTo = null;
}

function updateTripRemoveSliderAnimation() {
  const progress = Number(tripRemoveSlider.value) / 100;
  const distance = Math.max(0, tripRemoveSlider.closest('.trip-remove-slider').clientWidth - tripRemoveSliderThumb.offsetWidth - 8);
  if (tripRemoveSliderThumbTo && tripRemoveSliderFillTo) {
    tripRemoveSliderThumbTo(distance * progress);
    tripRemoveSliderFillTo(progress);
    return;
  }
  if (window.gsap) {
    window.gsap.set(tripRemoveSliderThumb, { x: distance * progress });
    window.gsap.set(tripRemoveSliderFill, { scaleX: progress, transformOrigin: 'left center' });
    return;
  }
  tripRemoveSliderThumb.style.transform = `translateX(${distance * progress}px)`;
  tripRemoveSliderFill.style.transform = `scaleX(${progress})`;
}

function animateTripRemoveDialogIn() {
  const gsap = window.gsap;
  if (!gsap || prefersReducedMotion()) return;
  tripRemoveDialogAnimation?.kill();
  tripRemoveDialog.style.transition = 'none';
  const contents = tripRemoveDialog.querySelectorAll('.trip-remove-warning, h2, #tripRemoveMessage, .trip-remove-slider, .trip-remove-cancel');
  tripRemoveDialogAnimation = gsap.timeline({
    onComplete: () => {
      tripRemoveDialog.style.removeProperty('transition');
      tripRemoveDialogAnimation = null;
    },
  });
  tripRemoveDialogAnimation.fromTo(
    tripRemoveDialog,
    { autoAlpha: 0, scale: 0.96, y: 10 },
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.22, ease: 'power3.out', clearProps: 'opacity,visibility,transform' },
  );
  tripRemoveDialogAnimation.fromTo(
    contents,
    { autoAlpha: 0, y: 5 },
    { autoAlpha: 1, y: 0, duration: 0.18, stagger: 0.035, ease: 'power2.out', clearProps: 'opacity,visibility,transform' },
    0.025,
  );
}

function closeTripRemoveDialog() {
  if (!tripRemoveDialog.open) return;
  tripRemoveDialogAnimation?.kill();
  tripRemoveDialogAnimation = null;
  const gsap = window.gsap;
  if (!gsap || prefersReducedMotion()) {
    tripRemoveDialog.close();
    return;
  }
  tripRemoveDialog.style.transition = 'none';
  tripRemoveDialogAnimation = gsap.to(tripRemoveDialog, {
    autoAlpha: 0,
    scale: 0.96,
    y: 8,
    duration: 0.16,
    ease: 'power2.out',
    onComplete: () => {
      tripRemoveDialogAnimation = null;
      tripRemoveDialog.close();
    },
  });
}

cancelTripRemove.addEventListener('click', closeTripRemoveDialog);
tripRemoveDialog.addEventListener('click', (event) => {
  if (event.target === tripRemoveDialog) closeTripRemoveDialog();
});
tripRemoveDialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeTripRemoveDialog();
});
tripRemoveSlider.addEventListener('pointerdown', (event) => {
  const bounds = tripRemoveSlider.getBoundingClientRect();
  const thumbWidth = 52;
  const thumbCenter = bounds.left + thumbWidth / 2
    + (bounds.width - thumbWidth) * (Number(tripRemoveSlider.value) / 100);
  if (Math.abs(event.clientX - thumbCenter) > thumbWidth / 2) event.preventDefault();
});
tripRemoveDialog.addEventListener('close', () => {
  tripRemoveDialogAnimation?.kill();
  tripRemoveDialogAnimation = null;
  if (window.gsap) {
    window.gsap.killTweensOf([tripRemoveDialog, tripRemoveSliderThumb, tripRemoveSliderFill]);
    window.gsap.set(tripRemoveDialog, { clearProps: 'opacity,visibility,transform' });
  }
  tripRemoveDialog.style.removeProperty('transition');
  pendingTripRemoval = null;
  tripRemoveSlider.value = '0';
  tripRemoveSlider.disabled = false;
  resetTripRemoveSliderAnimation();
  tripRemoveStatus.textContent = '';
});
tripRemoveSlider.addEventListener('input', async () => {
  updateTripRemoveSliderAnimation();
  if (Number(tripRemoveSlider.value) < 100 || !pendingTripRemoval) return;

  const { tripId, removeButton, ownedTrip } = pendingTripRemoval;
  tripRemoveSlider.disabled = true;
  tripRemoveStatus.textContent = t('removingTrip');
  try {
    if (ownedTrip) {
      if (!await removeTripFromLibrary(tripId, removeButton)) throw new Error('Could not delete trip');
    } else {
      removeButton.disabled = true;
      await window.itinerarySync.leaveTrip(tripId);
      state.tripLibrary = (state.tripLibrary || []).filter((trip) => trip.id !== tripId);
      saveState();
      renderTripLibrary();
    }
    closeTripRemoveDialog();
  } catch (error) {
    if (!ownedTrip) {
      console.error('Could not close shared trip', error);
      removeButton.disabled = false;
    }
    tripRemoveStatus.textContent = t('tripRemoveError');
    tripRemoveSlider.value = '0';
    updateTripRemoveSliderAnimation();
    tripRemoveSlider.disabled = false;
  }
});

function getBillEntries() {
  return state.activities
    .filter((activity) => activity.expense)
    .concat(state.bills)
    .sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.time || '').localeCompare(b.time || ''));
}

function inferBillCategory(expense) {
  if (expense.category) return expense.category;
  if (state.activities.some((activity) => activity.id === expense.id)) return 'other';
  if (String(expense.id || '').startsWith('route-')) return 'transport';
  const title = String(expense.title || '').toLowerCase();
  if (/meal|breakfast|brunch|lunch|dinner|supper|coffee|cafe|restaurant|food|snack|tea|juice|grocer|bakery|noodle|pizza|sushi/.test(title)) return 'meal';
  if (/taxi|cab|uber|lyft|bus|train|metro|subway|rail|flight|airfare|ferry|parking|transport|transit|shuttle|fuel|gasoline|toll/.test(title)) return 'transport';
  if (/shopping|shop|market|mall|store|souvenir|gift|clothing|clothes|cosmetic|makeup|skincare|handcream|lipbalm|grocery|purchase/.test(title)) return 'shopping';
  return 'bills';
}

function renderBillTabs() {
  const members = (state.members || []).filter(Boolean);
  if (selectedBillMember !== 'all' && !members.includes(selectedBillMember)) selectedBillMember = 'all';
  billTabs.innerHTML = '';
  if (!members.length) return;
  const label = document.createElement('label');
  label.className = 'bill-member-filter';
  const caption = document.createElement('span');
  caption.textContent = state.language === 'zh' ? '旅伴' : 'Traveler';
  const select = document.createElement('select');
  select.setAttribute('aria-label', state.language === 'zh' ? '按旅伴篩選帳單' : 'Filter bills by traveler');
  select.add(new Option(state.language === 'zh' ? '所有人' : 'Everyone', 'all'));
  members.forEach((member) => select.add(new Option(member, member)));
  select.value = selectedBillMember;
  select.addEventListener('change', () => {
    selectedBillMember = select.value;
    highlightedOwedMember = '';
    isDebtSetoffActive = false;
    renderExpenseList();
  });
  label.append(caption, select);
  billTabs.appendChild(label);
}

function renderBillDateTabs(expenses) {
  const dates = [...new Set(expenses.map((expense) => expense.date).filter(Boolean))].sort();
  if (selectedBillDate !== 'all' && !dates.includes(selectedBillDate)) selectedBillDate = 'all';
  billDateTabs.innerHTML = '';
  const locale = state.language === 'zh' ? 'zh-TW' : 'en-US';
  [{ date: 'all', dayLabel: state.language === 'zh' ? '全部' : 'ALL', dateLabel: state.language === 'zh' ? '日期' : 'DATES' }, ...dates.map((date) => {
    const dateValue = new Date(`${date}T00:00:00`);
    return {
      date,
      dayLabel: dateValue.toLocaleDateString(locale, { weekday: 'short' }),
      dateLabel: dateValue.toLocaleDateString(locale, { month: 'short', day: 'numeric' }),
    };
  })].forEach(({ date, dayLabel, dateLabel }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `bill-date-tab${selectedBillDate === date ? ' active' : ''}`;
    const day = document.createElement('strong');
    day.textContent = dayLabel;
    const calendarDate = document.createElement('span');
    calendarDate.textContent = dateLabel;
    button.append(day, calendarDate);
    button.setAttribute('aria-label', date === 'all' ? (state.language === 'zh' ? '所有日期' : 'All dates') : dateLabel);
    button.setAttribute('aria-pressed', String(selectedBillDate === date));
    button.addEventListener('click', () => {
      selectedBillDate = date;
      renderExpenseList();
    });
    billDateTabs.appendChild(button);
  });
}

function populateBillMemberOptions() {
  populateMemberOptions(billMemberInput, billMemberInput.value);
  populatePayerOptions(billPaidByInput, billPaidByInput.value);
}

function populatePayerOptions(select, currentValue = '') {
  select.innerHTML = '';
  const emptyOption = document.createElement('option');
  emptyOption.value = '';
  emptyOption.textContent = state.language === 'zh' ? '未選擇付款者' : 'Select payer';
  select.appendChild(emptyOption);
  (state.members || []).filter(Boolean).forEach((member) => {
    const option = document.createElement('option');
    option.value = member;
    option.textContent = member;
    select.appendChild(option);
  });
  select.value = [...select.options].some((option) => option.value === currentValue) ? currentValue : '';
}

function populateMemberOptions(select, currentValue = '') {
  select.innerHTML = '';
  const sharedOption = document.createElement('option');
  sharedOption.value = '';
  sharedOption.textContent = state.language === 'zh' ? '共同 / 所有人' : 'Shared / All members';
  select.appendChild(sharedOption);
  (state.members || []).filter(Boolean).forEach((member) => {
    const option = document.createElement('option');
    option.value = member;
    option.textContent = member;
    select.appendChild(option);
  });
  select.value = [...select.options].some((option) => option.value === currentValue) ? currentValue : '';
}

function getBillShareMembers(expense) {
  const members = (state.members || []).filter(Boolean);
  if (expense.billMember) return [expense.billMember];
  if (Array.isArray(expense.splitMembers) && expense.splitMembers.length) return expense.splitMembers;
  return members;
}

function getBillMemberAmount(expense, member) {
  const total = Number.parseFloat(String(expense.expense || '').replace(/[^0-9.]/g, ''));
  const shareMembers = getBillShareMembers(expense);
  const specificAmount = Number(expense.splitAmounts?.[member]);
  if (Number.isFinite(specificAmount) && specificAmount >= 0) return specificAmount;
  return isFinite(total) && shareMembers.length ? total / shareMembers.length : 0;
}

function getBillDebtors(expense) {
  return getBillShareMembers(expense).filter((member) => member && member !== expense.paidBy);
}

function isMemberSettlement(expense, member) {
  return Boolean(expense.settled || expense.fullySettled || (member && Array.isArray(expense.settledMembers) && expense.settledMembers.includes(member)));
}

function createSettlementLog(expense, member, kind, paidAt = new Date().toISOString()) {
  const shareMembers = getBillShareMembers(expense);
  const amount = getBillMemberAmount(expense, member);
  if (!isFinite(amount) || !shareMembers.includes(member) || !expense.paidBy || expense.paidBy === member) return null;
  const currency = getExpenseCurrency(expense.expense) || getCurrencyForDestination(getCityForDate(expense.date));
  return {
    id: `settlement-${Date.now().toString(36)}-${member}`,
    entryId: expense.id,
    from: member,
    to: expense.paidBy,
    amount: `${currency} ${amount.toFixed(2)}`,
    kind,
    paidAt,
  };
}

function setMemberSettlement(expense, member, isSettled) {
  if (!member) return;
  const settledMembers = new Set(expense.settledMembers || []);
  if (isSettled) settledMembers.add(member);
  else settledMembers.delete(member);
  expense.settledMembers = [...settledMembers];
  const debtors = getBillDebtors(expense);
  expense.fullySettled = debtors.length > 0 && debtors.every((debtor) => settledMembers.has(debtor));

  if (!Array.isArray(state.settlementLogs)) state.settlementLogs = [];
  const existingLog = state.settlementLogs.find((log) => log.entryId === expense.id && log.from === member);
  state.settlementLogs = state.settlementLogs.filter((log) => !(log.entryId === expense.id && log.from === member));
  if (!isSettled) return;
  const log = createSettlementLog(expense, member, 'member', existingLog?.paidAt);
  if (log) state.settlementLogs.unshift({ ...log, id: existingLog?.id || log.id });
}

function setAllSettlement(expense, isSettled) {
  expense.settled = isSettled;
  if (!Array.isArray(state.settlementLogs)) state.settlementLogs = [];
  state.settlementLogs = state.settlementLogs.filter((log) => !(log.entryId === expense.id && log.kind === 'all'));
  if (!isSettled) {
    const settledMembers = new Set(expense.settledMembers || []);
    const debtors = getBillDebtors(expense);
    expense.fullySettled = debtors.length > 0 && debtors.every((debtor) => settledMembers.has(debtor));
    return;
  }
  expense.fullySettled = false;
  getBillDebtors(expense).forEach((member) => {
    const log = createSettlementLog(expense, member, 'all');
    if (log) state.settlementLogs.push(log);
  });
}

function syncSettlementLogs(expenses) {
  if (!Array.isArray(state.settlementLogs)) state.settlementLogs = [];
  const entriesById = new Map(expenses.map((expense) => [expense.id, expense]));
  const previousLength = state.settlementLogs.length;
  state.settlementLogs = state.settlementLogs.filter((log) => {
    const expense = entriesById.get(log.entryId);
    if (!expense || log.to !== expense.paidBy || !getBillDebtors(expense).includes(log.from)) return false;
    return log.kind === 'all' ? Boolean(expense.settled) : Boolean(expense.settledMembers?.includes(log.from));
  });
  if (state.settlementLogs.length !== previousLength) saveState();
}

function calculateMemberOwesByCurrency(expenses) {
  const totals = new Map((state.members || []).filter(Boolean).map((member) => [member, new Map()]));
  expenses.forEach((expense) => {
    const parsed = parseFloat(String(expense.expense || '').replace(/[^0-9.]/g, ''));
    if (!isFinite(parsed)) return;
    const shareMembers = getBillShareMembers(expense).filter(Boolean);
    if (!shareMembers.length) return;
    const groupKey = getExpenseRateGroupKey(expense);
    shareMembers.forEach((member) => {
      if (isMemberSettlement(expense, member)) return;
      if (!totals.has(member)) totals.set(member, new Map());
      const memberTotals = totals.get(member);
      memberTotals.set(groupKey, (memberTotals.get(groupKey) || 0) + getBillMemberAmount(expense, member));
    });
  });
  return totals;
}

function calculateSelectedMemberOwesByCurrency(expenses, debtor) {
  const members = (state.members || []).filter((member) => member && member !== debtor);
  const totals = new Map(members.map((member) => [member, new Map()]));
  expenses.forEach((expense) => {
    if (!expense.paidBy || expense.paidBy === debtor) return;
    const parsed = parseFloat(String(expense.expense || '').replace(/[^0-9.]/g, ''));
    if (!isFinite(parsed)) return;
    const shareMembers = getBillShareMembers(expense).filter(Boolean);
    if (!shareMembers.includes(debtor) || isMemberSettlement(expense, debtor)) return;
    const groupKey = getExpenseRateGroupKey(expense);
    if (!totals.has(expense.paidBy)) totals.set(expense.paidBy, new Map());
    const payerTotals = totals.get(expense.paidBy);
    payerTotals.set(groupKey, (payerTotals.get(groupKey) || 0) + getBillMemberAmount(expense, debtor));
  });
  return totals;
}

async function convertMemberCurrencyTotals(totals) {
  const targetCurrency = currencyToInput.value;
  const convertedTotals = new Map();
  await Promise.all([...totals].map(async ([member, groupTotals]) => {
    const converted = await Promise.all([...groupTotals].map(async ([groupKey, amount]) => (
      amount * await getGroupConversionRate(groupKey, targetCurrency)
    )));
    convertedTotals.set(member, converted.reduce((sum, value) => sum + value, 0));
  }));
  return convertedTotals;
}

async function calculateMemberOwesConverted(expenses) {
  return convertMemberCurrencyTotals(calculateMemberOwesByCurrency(expenses));
}

async function calculateSelectedMemberOwesConverted(expenses, debtor) {
  return convertMemberCurrencyTotals(calculateSelectedMemberOwesByCurrency(expenses, debtor));
}

async function calculateSelectedMemberSetoff(expenses, member) {
  const members = (state.members || []).filter((otherMember) => otherMember && otherMember !== member);
  const [amountsOwed, reciprocalAmounts] = await Promise.all([
    calculateSelectedMemberOwesConverted(expenses, member),
    Promise.all(members.map(async (otherMember) => {
      const totals = await calculateSelectedMemberOwesConverted(expenses, otherMember);
      return [otherMember, totals.get(member) || 0];
    })),
  ]);
  const owedToMember = new Map(reciprocalAmounts);
  return new Map(members.map((otherMember) => [
    otherMember,
    Math.max(0, (amountsOwed.get(otherMember) || 0) - (owedToMember.get(otherMember) || 0)),
  ]));
}

function isSelectedMemberOwedPayment(expense, paidBy) {
  if (selectedBillMember === 'all') return false;
  if (!paidBy || expense.paidBy !== paidBy || expense.paidBy === selectedBillMember) return false;
  if (isMemberSettlement(expense, selectedBillMember)) return false;
  return getBillShareMembers(expense).includes(selectedBillMember);
}

function createMemberOwesRow(member, amountText, labelText = member) {
  const row = document.createElement('div');
  row.className = `member-owes-row${highlightedOwedMember === member ? ' is-active' : ''}`;
  row.setAttribute('role', 'button');
  row.tabIndex = 0;
  row.title = state.language === 'zh' ? '高亮相關付款項目' : 'Highlight related payment items';
  const name = document.createElement('span');
  name.textContent = labelText;
  const amount = document.createElement('strong');
  amount.textContent = amountText;
  row.append(name, amount);
  const toggleHighlight = () => {
    highlightedOwedMember = highlightedOwedMember === member ? '' : member;
    renderExpenseList();
  };
  row.addEventListener('click', toggleHighlight);
  row.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    toggleHighlight();
  });
  return row;
}

function renderMemberOwesSummary(expenses) {
  const members = (state.members || []).filter(Boolean);
  const isMemberTab = selectedBillMember !== 'all';
  if (!isMemberTab) {
    memberOwesSummary.innerHTML = '';
    memberOwesSummary.classList.add('hidden');
    return;
  }
  const summaryMembers = isMemberTab
    ? members.filter((member) => member !== selectedBillMember)
    : members;
  memberOwesSummary.innerHTML = '';
  if (!summaryMembers.length || !expenses.length) {
    memberOwesSummary.classList.add('hidden');
    return;
  }
  memberOwesSummary.classList.remove('hidden');

  const title = document.createElement('div');
  title.className = 'member-owes-title';
  title.textContent = isMemberTab
    ? (state.language === 'zh' ? `${selectedBillMember} 欠款` : `${selectedBillMember} owes`)
    : (state.language === 'zh' ? '每位成員總欠款' : 'Total owed by member');
  const heading = document.createElement('div');
  heading.className = 'member-owes-heading';
  heading.appendChild(title);

  const setoffButton = document.createElement('button');
  setoffButton.type = 'button';
  setoffButton.className = `member-owes-setoff-btn${isDebtSetoffActive ? ' active' : ''}`;
  setoffButton.textContent = state.language === 'zh' ? '債務抵銷' : 'Set off';
  setoffButton.title = state.language === 'zh' ? '計算雙方互欠後的餘額' : 'Calculate the remainder after mutual debts cancel out';
  setoffButton.setAttribute('aria-pressed', String(isDebtSetoffActive));
  setoffButton.addEventListener('click', () => {
    isDebtSetoffActive = true;
    renderExpenseList();
  });
  heading.appendChild(setoffButton);
  memberOwesSummary.appendChild(heading);

  const list = document.createElement('div');
  list.className = 'member-owes-list';
  summaryMembers.forEach((member) => {
    list.appendChild(createMemberOwesRow(member, state.language === 'zh' ? '換算中…' : 'Calculating…'));
  });
  memberOwesSummary.appendChild(list);

  const totalsPromise = isMemberTab
    ? (isDebtSetoffActive
      ? calculateSelectedMemberSetoff(expenses, selectedBillMember)
      : calculateSelectedMemberOwesConverted(expenses, selectedBillMember))
    : calculateMemberOwesConverted(expenses);
  totalsPromise.then((totals) => {
    list.innerHTML = '';
    summaryMembers.forEach((member) => {
      const amount = totals.get(member) || 0;
      list.appendChild(createMemberOwesRow(member, `${currencyToInput.value} ${amount.toFixed(2)}`));
    });
  }).catch(() => {
    list.querySelectorAll('strong').forEach((element) => {
      element.textContent = state.language === 'zh' ? '無法換算' : 'Unavailable';
    });
  });
}

function renderSettlementLog() {
  settlementLog.innerHTML = '';
  const logs = [...(state.settlementLogs || [])].filter((log) => (
    selectedBillMember === 'all' || log.from === selectedBillMember || log.to === selectedBillMember
  )).sort((first, second) => Date.parse(second.paidAt) - Date.parse(first.paidAt));
  walletPaymentActivity.classList.toggle('hidden', !logs.length);
  walletPaymentActivityTitle.textContent = state.language === 'zh' ? '已結清款項' : 'Settled payments';
  settlementLog.setAttribute('aria-label', state.language === 'zh' ? '已結清付款通知' : 'Settled payment notifications');
  walletPaymentPrevBtn.setAttribute('aria-label', state.language === 'zh' ? '上一筆付款' : 'Previous payments');
  walletPaymentPrevBtn.title = walletPaymentPrevBtn.getAttribute('aria-label');
  walletPaymentNextBtn.setAttribute('aria-label', state.language === 'zh' ? '下一筆付款' : 'Next payments');
  walletPaymentNextBtn.title = walletPaymentNextBtn.getAttribute('aria-label');
  if (!logs.length) return;
  logs.forEach((log) => {
    const entry = document.createElement('div');
    entry.className = 'settlement-log-entry';
    entry.setAttribute('role', 'listitem');
    const senderName = String(log.from || '');
    const isCurrentUser = senderName.trim().toLocaleLowerCase() === String(userProfile.name || '').trim().toLocaleLowerCase();
    const matchingMemberName = Object.keys(state.memberProfiles || {}).find((name) => (
      name.trim().toLocaleLowerCase() === senderName.trim().toLocaleLowerCase()
    ));
    const avatar = document.createElement('img');
    avatar.className = 'settlement-log-avatar';
    avatar.alt = `${senderName} avatar`;
    avatar.src = getTravelerAvatarDataUri(
      isCurrentUser ? userProfile.avatarId : state.memberProfiles?.[matchingMemberName],
      senderName,
    );
    const person = document.createElement('div');
    person.className = 'settlement-log-person';
    const from = document.createElement('strong');
    from.className = 'settlement-log-sender';
    from.textContent = senderName;
    const time = document.createElement('time');
    const paidAt = new Date(log.paidAt);
    if (Number.isFinite(paidAt.getTime())) {
      time.dateTime = paidAt.toISOString();
      time.textContent = paidAt.toLocaleTimeString(state.language === 'zh' ? 'zh-TW' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      });
      time.title = paidAt.toLocaleString(state.language === 'zh' ? 'zh-TW' : 'en-US');
    }
    person.append(time, from);
    const amount = document.createElement('strong');
    amount.className = 'settlement-log-amount';
    amount.textContent = log.amount;
    const recipient = document.createElement('span');
    recipient.className = 'settlement-log-recipient';
    recipient.textContent = state.language === 'zh' ? `已付款給 ${log.to}` : `Paid to ${log.to}`;
    entry.append(avatar, person, amount, recipient);
    settlementLog.appendChild(entry);
  });
}

function scrollPaymentSlider(direction) {
  const cards = settlementLog.querySelectorAll('.settlement-log-entry');
  const firstCard = cards[0];
  if (!firstCard) return;
  const gap = Number.parseFloat(getComputedStyle(settlementLog).columnGap) || 0;
  const cardStep = firstCard.getBoundingClientRect().width + gap;
  const currentIndex = Math.round(settlementLog.scrollLeft / cardStep);
  const targetIndex = Math.max(0, Math.min(cards.length - 1, currentIndex + direction));
  settlementLog.scrollTo({ left: targetIndex * cardStep, behavior: 'instant' });
}

walletPaymentPrevBtn.addEventListener('click', () => scrollPaymentSlider(-1));
walletPaymentNextBtn.addEventListener('click', () => scrollPaymentSlider(1));

function openSplitBillModal(id) {
  const bill = getBillEntries().find((entry) => entry.id === id);
  const members = (state.members || []).filter(Boolean);
  if (!bill || !members.length) {
    if (!members.length) alert(state.language === 'zh' ? '請先新增同行成員。' : 'Add trip members before splitting a bill.');
    return;
  }
  splittingBillId = id;
  const selectedMembers = Array.isArray(bill.splitMembers) && bill.splitMembers.length
    ? new Set(bill.splitMembers)
    : new Set(members);
  const splitModeInputs = document.querySelectorAll('input[name="splitMode"]');
  const hasSpecificAmounts = Object.keys(bill.splitAmounts || {}).length > 0;
  const serviceChargeField = document.getElementById('splitServiceChargeField');
  const serviceChargePercent = document.getElementById('splitServiceChargePercent');
  const serviceChargeTotal = document.getElementById('splitServiceChargeTotal');
  serviceChargePercent.value = bill.splitServiceChargePercent || 0;
  const updateServiceChargePreview = () => {
    const selectedAmounts = [...splitBillMemberOptions.querySelectorAll('input[type="checkbox"]:checked')]
      .map((checkbox) => [...splitBillMemberOptions.querySelectorAll('[data-split-amount]')]
        .find((input) => input.dataset.splitAmount === checkbox.value)?.value)
      .map(Number)
      .filter((amount) => isFinite(amount) && amount >= 0);
    const baseTotal = selectedAmounts.reduce((sum, amount) => sum + amount, 0);
    const percentage = Number(serviceChargePercent.value) || 0;
    const currency = getExpenseCurrency(bill.expense) || getCurrencyForDestination(getCityForDate(bill.date));
    serviceChargeTotal.textContent = `+ ${currency} ${(baseTotal * percentage / 100).toFixed(2)}`;
  };
  splitModeInputs.forEach((input) => {
    input.checked = input.value === (hasSpecificAmounts ? 'specific' : 'even');
    input.onchange = () => {
      const isSpecific = input.value === 'specific' && input.checked;
      splitBillMemberOptions.classList.toggle('is-specific', isSpecific);
      serviceChargeField.classList.toggle('is-visible', isSpecific);
      updateServiceChargePreview();
    };
  });
  splitBillMemberOptions.classList.toggle('is-specific', hasSpecificAmounts);
  serviceChargeField.classList.toggle('is-visible', hasSpecificAmounts);
  splitBillMemberOptions.innerHTML = '';
  members.forEach((member) => {
    const label = document.createElement('label');
    label.className = 'split-bill-member-option';
    const avatar = document.createElement('span');
    avatar.className = 'split-bill-member-avatar';
    avatar.textContent = member
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    avatar.setAttribute('aria-hidden', 'true');
    label.appendChild(avatar);
    const name = document.createElement('span');
    name.className = 'split-bill-member-name';
    name.textContent = member;
    label.appendChild(name);
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = member;
    checkbox.checked = selectedMembers.has(member);
    label.appendChild(checkbox);
    const amount = document.createElement('input');
    amount.type = 'text';
    amount.className = 'split-bill-amount';
    amount.dataset.splitAmount = member;
    amount.min = '0';
    amount.step = '0.01';
    amount.inputMode = 'decimal';
    amount.placeholder = 'Amount';
    amount.value = bill.splitBaseAmounts?.[member] ?? bill.splitAmounts?.[member] ?? '';
    amount.disabled = !checkbox.checked;
    checkbox.addEventListener('change', () => {
      amount.disabled = !checkbox.checked;
      updateServiceChargePreview();
    });
    amount.addEventListener('input', updateServiceChargePreview);
    label.appendChild(amount);
    splitBillMemberOptions.appendChild(label);
  });
  serviceChargePercent.addEventListener('input', updateServiceChargePreview);
  updateServiceChargePreview();
  splitBillModalOverlay.classList.remove('hidden');
}

function closeSplitBillModal() {
  splitBillModalOverlay.classList.add('hidden');
  splittingBillId = null;
}

function applyBillSplit() {
  if (!splittingBillId) return;
  const bill = getBillEntries().find((entry) => entry.id === splittingBillId);
  if (!bill) return;
  const selectedMembers = [...splitBillMemberOptions.querySelectorAll('input[type="checkbox"]:checked')]
    .map((checkbox) => checkbox.value);
  const splitMode = document.querySelector('input[name="splitMode"]:checked')?.value || 'even';
  if (!selectedMembers.length) return;
  const splitAmounts = {};
  const splitBaseAmounts = {};
  let splitServiceChargePercent = 0;
  if (splitMode === 'specific') {
    selectedMembers.forEach((member) => {
      const amountInput = [...splitBillMemberOptions.querySelectorAll('[data-split-amount]')]
        .find((input) => input.dataset.splitAmount === member);
      splitBaseAmounts[member] = Number(amountInput?.value);
    });
    splitServiceChargePercent = Number(document.getElementById('splitServiceChargePercent').value) || 0;
    const baseTotal = Object.values(splitBaseAmounts).reduce((sum, amount) => sum + amount, 0);
    const serviceCharge = baseTotal * splitServiceChargePercent / 100;
    if (Object.values(splitBaseAmounts).some((amount) => !isFinite(amount) || amount < 0) || !isFinite(splitServiceChargePercent) || splitServiceChargePercent < 0) {
      alert(state.language === 'zh' ? '請輸入有效的指定金額與服務費百分比。' : 'Enter valid specific amounts and a service charge percentage.');
      return;
    }
    const evenServiceCharge = serviceCharge / selectedMembers.length;
    selectedMembers.forEach((member) => {
      splitAmounts[member] = splitBaseAmounts[member] + evenServiceCharge;
    });
    const currency = getExpenseCurrency(bill.expense) || getCurrencyForDestination(getCityForDate(bill.date));
    bill.expense = `${currency} ${(baseTotal + serviceCharge).toFixed(2)}`;
  }
  bill.splitMembers = selectedMembers;
  bill.splitAmounts = splitMode === 'specific' ? splitAmounts : {};
  bill.splitBaseAmounts = splitMode === 'specific' ? splitBaseAmounts : {};
  bill.splitServiceChargePercent = splitMode === 'specific' ? splitServiceChargePercent : 0;
  bill.settled = false;
  bill.fullySettled = false;
  bill.settledMembers = [];
  state.settlementLogs = (state.settlementLogs || []).filter((log) => log.entryId !== bill.id);
  saveState();
  closeSplitBillModal();
  renderExpenseList();
}

// Aggregates every activity's Expense field plus manually added bills into a list + total shown in the Wallet card.
function renderExpenseList() {
  syncRouteBills();
  renderSpendingSummary();
  expenseList.innerHTML = '';
  expenseList.classList.toggle('all-dates-scroll', selectedBillDate === 'all');
  expenseTotalBar.classList.toggle('hidden', false);
  expenseTotalLabel.textContent = state.language === 'zh' ? '總計' : 'Total';
  expenseTotalAmount.textContent = '—';
  expenseTotalConverted.textContent = '';
  renderBillTabs();

  const allExpenses = getBillEntries();
  renderBillDateTabs(allExpenses);
  syncSettlementLogs(allExpenses);
  renderMemberOwesSummary(allExpenses);
  renderSettlementLog();
  const expenses = allExpenses.filter((expense) => (
    (selectedBillDate === 'all' || expense.date === selectedBillDate)
    && (selectedBillMember === 'all'
      || (expense.billMember && expense.billMember === selectedBillMember)
      || (!expense.billMember
      && (!Array.isArray(expense.splitMembers)
      || !expense.splitMembers.length
      || expense.splitMembers.includes(selectedBillMember))))
  ));
  if (expenses.length === 0) {
    expenseList.classList.add('hidden');
    expenseTotalBar.classList.add('hidden');
    return;
  }
  expenseList.classList.remove('hidden');
  expenseTotalBar.classList.remove('hidden');

  let total = 0;
  const totalCurrencies = new Set();
  for (const activity of expenses) {
    const row = document.createElement('div');
    row.className = 'expense-row';
    row.classList.toggle('is-settled', isMemberSettlement(activity, selectedBillMember === 'all' ? '' : selectedBillMember));
    row.classList.toggle('is-owed-highlight', isSelectedMemberOwedPayment(activity, highlightedOwedMember));

    const top = document.createElement('div');
    top.className = 'expense-row-top';

    const main = document.createElement('div');
    main.className = 'expense-row-main';

    const label = document.createElement('button');
    label.className = 'expense-row-label';
    label.type = 'button';
    const isUpfrontPayment = state.activities.some((item) => item.id === activity.id);
    label.textContent = isUpfrontPayment
      ? `${activity.upfrontPaymentTitle || activity.location || activity.title} · ${state.language === 'zh' ? '預付款' : 'Upfront'}`
      : activity.title;
    label.title = state.language === 'zh' ? '編輯支出' : 'Edit expense';
    label.addEventListener('click', () => {
      if (state.activities.some((item) => item.id === activity.id)) {
        openActivityModal(activity);
      } else {
        openExpenseModal(activity);
      }
    });
    main.appendChild(label);

    const meta = document.createElement('span');
    meta.className = 'expense-row-meta';
    const paidByText = activity.paidBy
      ? `${state.language === 'zh' ? '付款' : 'Paid by'} ${activity.paidBy}`
      : '';
    const settledText = isMemberSettlement(activity, selectedBillMember === 'all' ? '' : selectedBillMember)
      ? (state.language === 'zh' ? '已結清' : 'Settled')
      : '';
    meta.textContent = [activity.date, formatTime(activity.time), paidByText, settledText].filter(Boolean).join(' · ');
    main.appendChild(meta);

    top.appendChild(main);

    const amounts = document.createElement('div');
    amounts.className = 'expense-row-amounts';
    const actions = document.createElement('div');
    actions.className = 'expense-row-actions';

    const amount = document.createElement('span');
    amount.className = 'expense-row-amount';
    const parsed = parseFloat(String(activity.expense || '').replace(/[^0-9.]/g, ''));
    const originalCurrency = getExpenseCurrency(activity.expense) || getCurrencyForDestination(getCityForDate(activity.date));
    const isSplit = Array.isArray(activity.splitMembers) && activity.splitMembers.length > 0;
    const shareMembers = getBillShareMembers(activity);
    const isMemberShare = selectedBillMember !== 'all' && shareMembers.includes(selectedBillMember) && shareMembers.length > 1;
    const displayedAmount = selectedBillMember !== 'all' && shareMembers.includes(selectedBillMember)
      ? getBillMemberAmount(activity, selectedBillMember)
      : parsed;
    amount.textContent = (isSplit || isMemberShare) && isFinite(displayedAmount)
      ? `${originalCurrency} ${displayedAmount.toFixed(2)}`
      : activity.expense;
    amounts.appendChild(amount);

    if (isFinite(parsed)) {
      total += isFinite(displayedAmount) ? displayedAmount : 0;
      totalCurrencies.add(originalCurrency);
    }

    if (isFinite(parsed) && originalCurrency !== currencyToInput.value) {
      const converted = document.createElement('span');
      converted.className = 'expense-row-converted';
      converted.textContent = state.language === 'zh' ? '換算中…' : 'Converting…';
      amounts.appendChild(converted);
      const rateDetails = document.createElement('div');
      rateDetails.className = 'expense-row-rate-details';
      const rateNote = document.createElement('span');
      rateNote.className = 'expense-row-rate-note';
      rateDetails.appendChild(rateNote);
      actions.appendChild(rateDetails);
      getGroupConversionRate(getExpenseRateGroupKey(activity), currencyToInput.value).then((rate) => {
        converted.textContent = `≈ ${(displayedAmount * rate).toFixed(2)} ${currencyToInput.value}`;
        const cardLabel = getCardNetworkLabel(activity.cardNetwork);
        rateNote.textContent = activity.paymentMethod === 'card'
          ? `1 ${originalCurrency} ≈ ${rate.toFixed(4)} ${currencyToInput.value} · ${cardLabel} +${Number(activity.cardMarkup) || 0}% over ECB rate`
          : `1 ${originalCurrency} ≈ ${rate.toFixed(4)} ${currencyToInput.value}`;
      }).catch(() => {
        converted.textContent = state.language === 'zh' ? '無法換算' : 'Conversion unavailable';
      });
    }

    const canSplit = selectedBillMember === 'all' && !activity.billMember;
    if (canSplit) {
      const splitActions = document.createElement('div');
      splitActions.className = 'expense-row-split-actions';
      const splitButton = document.createElement('button');
      splitButton.type = 'button';
      splitButton.className = `bill-split-btn${isSplit ? ' split' : ''}`;
      splitButton.textContent = isSplit
        ? `${state.language === 'zh' ? '分攤' : 'Split'} ${activity.splitMembers.length}`
        : (state.language === 'zh' ? '分攤' : 'Split bill');
      splitButton.title = isSplit
        ? (state.language === 'zh' ? '選擇分攤成員' : 'Choose split members')
        : (state.language === 'zh' ? '選擇分攤成員' : 'Choose members to split');
      splitButton.addEventListener('click', () => openSplitBillModal(activity.id));
      splitActions.appendChild(splitButton);
      actions.appendChild(splitActions);
    }

    top.appendChild(amounts);
    row.insertBefore(top, row.firstChild);
    if (actions.childElementCount) row.appendChild(actions);
    expenseList.appendChild(row);
  }

  expenseTotalLabel.textContent = totalCurrencies.size > 1
    ? (state.language === 'zh' ? '總計（多種貨幣）' : 'Total (mixed currencies)')
    : (state.language === 'zh' ? '總計' : 'Total');
  expenseTotalAmount.textContent = totalCurrencies.size === 1
    ? `${[...totalCurrencies][0]} ${total.toFixed(2)}`
    : '—';
  expenseTotalConverted.textContent = state.language === 'zh' ? '正在換算總額…' : 'Converting total…';

  calculateAllBillsConvertedTotal(expenses, selectedBillMember).then((convertedTotalValue) => {
    expenseTotalConverted.textContent = isFinite(convertedTotalValue)
      ? `All expenses ≈ ${convertedTotalValue.toFixed(2)} ${currencyToInput.value}`
      : (state.language === 'zh' ? '無法換算總額' : 'Total conversion unavailable');
  });
}

let spendingSummaryRenderId = 0;

async function renderSpendingSummary() {
  const renderId = ++spendingSummaryRenderId;
  const currency = currencyToInput.value || 'USD';
  const allExpenses = getBillEntries();
  const expenses = allExpenses.filter((expense) => (
    selectedBillMember === 'all'
    || (expense.billMember && expense.billMember === selectedBillMember)
    || (!expense.billMember
      && (!Array.isArray(expense.splitMembers)
        || !expense.splitMembers.length
        || expense.splitMembers.includes(selectedBillMember)))
  ));
  const tripDays = getTripDays();
  const datedExpenses = expenses.filter((expense) => expense.date);
  const dates = tripDays.length
    ? tripDays
    : [...new Set(datedExpenses.map((expense) => expense.date))].sort();

  spendingSummaryTotal.textContent = state.language === 'zh' ? '計算中…' : 'Calculating…';
  spendingHeatmap.innerHTML = '';
  spendingCategoryBreakdown.innerHTML = '';
  spendingMetrics.innerHTML = '';

  const weekdays = state.language === 'zh'
    ? ['日', '一', '二', '三', '四', '五', '六']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  weekdays.forEach((weekday) => {
    const label = document.createElement('span');
    label.className = 'spending-weekday';
    label.textContent = weekday;
    spendingHeatmap.appendChild(label);
  });

  try {
    const convertedEntries = await Promise.all(expenses.map(async (expense) => {
      const amount = parseFloat(String(expense.expense || '').replace(/[^0-9.]/g, ''));
      if (!isFinite(amount)) return { expense, amount: 0 };
      const rate = await getGroupConversionRate(getExpenseRateGroupKey(expense), currency);
      const memberAmount = selectedBillMember !== 'all' && getBillShareMembers(expense).includes(selectedBillMember)
        ? getBillMemberAmount(expense, selectedBillMember)
        : amount;
      return { expense, amount: memberAmount * rate };
    }));
    if (renderId !== spendingSummaryRenderId) return;

    const totalsByDate = new Map(dates.map((date) => [date, 0]));
    const totalsByCategoryAndDate = new Map();
    convertedEntries.forEach(({ expense, amount }) => {
      if (!expense.date) return;
      totalsByDate.set(expense.date, (totalsByDate.get(expense.date) || 0) + amount);
      const category = inferBillCategory(expense);
      if (!totalsByCategoryAndDate.has(category)) totalsByCategoryAndDate.set(category, new Map());
      const categoryDates = totalsByCategoryAndDate.get(category);
      categoryDates.set(expense.date, (categoryDates.get(expense.date) || 0) + amount);
    });
    const total = convertedEntries.reduce((sum, entry) => sum + entry.amount, 0);
    const activeDays = [...totalsByDate.values()].filter((amount) => amount > 0).length;
    const average = dates.length ? total / dates.length : 0;
    const peak = [...totalsByDate.entries()].sort((first, second) => second[1] - first[1])[0] || ['', 0];
    const maxDaily = peak[1] || 0;
    const totalsByCategory = new Map();
    convertedEntries.forEach(({ expense, amount }) => {
      const category = inferBillCategory(expense);
      totalsByCategory.set(category, (totalsByCategory.get(category) || 0) + amount);
    });
    const topCategory = [...totalsByCategory.entries()].sort((first, second) => second[1] - first[1])[0] || ['', 0];

    if (!totalsByCategoryAndDate.size) {
      const emptyMessage = document.createElement('p');
      emptyMessage.className = 'spending-category-empty';
      emptyMessage.textContent = state.language === 'zh' ? '尚無依日期分類的支出。' : 'No dated category spending yet.';
      spendingCategoryBreakdown.appendChild(emptyMessage);
    } else {
      const categoryLabels = state.language === 'zh'
        ? { flight: '航班', sight: '景點', meal: '餐飲', transport: '交通', hotel: '住宿', shopping: '購物', bills: '其他帳單', other: '其他活動' }
        : { flight: 'Flights', sight: 'Sightseeing', meal: 'Meals', transport: 'Transport', hotel: 'Hotels', shopping: 'Shopping', bills: 'Other bills', other: 'Other activities' };
      const table = document.createElement('table');
      table.className = 'spending-category-table';
      const head = document.createElement('thead');
      const headingRow = document.createElement('tr');
      const categoryHeading = document.createElement('th');
      categoryHeading.scope = 'col';
      categoryHeading.textContent = state.language === 'zh' ? '類別' : 'Category';
      headingRow.appendChild(categoryHeading);
      dates.forEach((date) => {
        const dateHeading = document.createElement('th');
        dateHeading.scope = 'col';
        dateHeading.textContent = new Date(`${date}T00:00:00`).toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { month: 'numeric', day: 'numeric' });
        headingRow.appendChild(dateHeading);
      });
      const allDatesHeading = document.createElement('th');
      allDatesHeading.scope = 'col';
      allDatesHeading.textContent = state.language === 'zh' ? '總計' : 'All dates';
      headingRow.appendChild(allDatesHeading);
      head.appendChild(headingRow);
      table.appendChild(head);

      const body = document.createElement('tbody');
      [...totalsByCategoryAndDate.entries()]
        .sort((first, second) => (totalsByCategory.get(second[0]) || 0) - (totalsByCategory.get(first[0]) || 0))
        .forEach(([category, categoryDates]) => {
          const row = document.createElement('tr');
          const categoryCell = document.createElement('th');
          categoryCell.scope = 'row';
          categoryCell.textContent = categoryLabels[category] || category;
          row.appendChild(categoryCell);
          let categoryTotal = 0;
          dates.forEach((date) => {
            const amount = categoryDates.get(date) || 0;
            categoryTotal += amount;
            const cell = document.createElement('td');
            cell.textContent = amount ? amount.toFixed(2) : '—';
            row.appendChild(cell);
          });
          const totalCell = document.createElement('td');
          totalCell.className = 'spending-category-total';
          totalCell.textContent = categoryTotal.toFixed(2);
          row.appendChild(totalCell);
          body.appendChild(row);
        });
      table.appendChild(body);
      spendingCategoryBreakdown.appendChild(table);
    }

    dates.forEach((date) => {
      const amount = totalsByDate.get(date) || 0;
      const dateValue = new Date(`${date}T00:00:00`);
      const cell = document.createElement('span');
      const level = amount <= 0 || !maxDaily ? 0 : Math.max(1, Math.ceil((amount / maxDaily) * 4));
      cell.className = 'spending-day';
      cell.dataset.level = String(level);
      cell.style.gridColumn = String(dateValue.getDay() + 1);
      cell.title = `${dateValue.toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { month: 'short', day: 'numeric' })}: ${currency} ${amount.toFixed(2)}`;
      cell.setAttribute('aria-label', cell.title);
      spendingHeatmap.appendChild(cell);
    });

    const metrics = [
      [state.language === 'zh' ? '每日平均' : 'Daily average', `${currency} ${average.toFixed(2)}`],
      [state.language === 'zh' ? '有支出日' : 'Spending days', `${activeDays}/${dates.length || 0}`],
      [state.language === 'zh' ? '最高單日' : 'Peak day', peak[0] ? `${currency} ${peak[1].toFixed(2)}` : '—'],
    ];
    metrics.forEach(([label, value]) => {
      const metric = document.createElement('div');
      metric.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
      spendingMetrics.appendChild(metric);
    });

    spendingSummaryTotal.textContent = `${currency} ${total.toFixed(2)}`;
    if (!expenses.length) {
      spendingInsight.textContent = state.language === 'zh' ? '新增支出後即可查看此旅程的消費模式。' : 'Add expenses to see spending patterns for this trip.';
      return;
    }
    const peakShare = total ? Math.round((peak[1] / total) * 100) : 0;
    const peakLabel = peak[0]
      ? new Date(`${peak[0]}T00:00:00`).toLocaleDateString(state.language === 'zh' ? 'zh-TW' : 'en-US', { month: 'short', day: 'numeric' })
      : '';
    const categoryLabels = state.language === 'zh'
      ? { flight: '航班', sight: '景點', meal: '餐飲', transport: '交通', hotel: '住宿', shopping: '購物', bills: '其他帳單', other: '其他' }
      : { flight: 'flights', sight: 'sightseeing', meal: 'meals', transport: 'transport', hotel: 'hotels', shopping: 'shopping', bills: 'other bills', other: 'other activities' };
    const topCategoryLabel = categoryLabels[topCategory[0]] || topCategory[0];
    const categoryShare = total ? Math.round((topCategory[1] / total) * 100) : 0;
    spendingInsight.textContent = state.language === 'zh'
      ? `${peakLabel} 是支出最高的一天，佔旅程總支出 ${peakShare}%。最大類別是${topCategoryLabel}，佔 ${categoryShare}%。${activeDays < dates.length ? `另有 ${dates.length - activeDays} 天沒有記錄支出。` : '每天都有記錄支出。'}`
      : `${peakLabel} was the highest-spend day at ${peakShare}% of the trip total. ${topCategoryLabel} was the largest category at ${categoryShare}%. ${activeDays < dates.length ? `${dates.length - activeDays} trip day${dates.length - activeDays === 1 ? '' : 's'} have no recorded spending.` : 'Spending is recorded for every trip day.'}`;
  } catch (error) {
    if (renderId !== spendingSummaryRenderId) return;
    spendingSummaryTotal.textContent = state.language === 'zh' ? '無法換算' : 'Unavailable';
    spendingInsight.textContent = state.language === 'zh' ? '目前無法分析混合幣別支出。' : 'Mixed-currency spending analysis is currently unavailable.';
  }
}

async function getExpenseConversionRate(fromCurrency, toCurrency) {
  if (fromCurrency === toCurrency) return 1;
  if (fromCurrency === currencyFromInput.value && toCurrency === currencyToInput.value && isFinite(currentExchangeRate)) {
    return currentExchangeRate;
  }
  const key = `${fromCurrency}_${toCurrency}`;
  if (isFinite(expenseConversionRates[key])) return expenseConversionRates[key];
  const response = await fetch(`https://open.er-api.com/v6/latest/${encodeURIComponent(fromCurrency)}`);
  if (!response.ok) throw new Error('Rate lookup failed');
  const data = await response.json();
  const rate = data.rates && data.rates[toCurrency];
  if (!rate) throw new Error('Currency not found');
  expenseConversionRates[key] = rate;
  return rate;
}

// Visa/Mastercard apply their own network rate (mid-market rate plus a small markup) rather than the plain
// interbank rate, so credit card expenses store that markup and get it applied on top of the base rate here.
function getExpenseRateGroupKey(expense) {
  const currency = getExpenseCurrency(expense.expense) || getCurrencyForDestination(getCityForDate(expense.date));
  const isCard = expense.paymentMethod === 'card';
  const markup = isCard ? (Number(expense.cardMarkup) || 0) : 0;
  return `${currency}::${isCard ? 'card' : 'cash'}::${markup}`;
}

// Card networks publish rates as the ECB reference rate plus their own markup, so credit card conversions
// use the ECB rate (via the free, key-less Frankfurter API) as the base instead of the blended mid-market rate.
const ECB_CURRENCIES = new Set(['AUD', 'BRL', 'CAD', 'CHF', 'CNY', 'CZK', 'DKK', 'EUR', 'GBP', 'HKD', 'HUF', 'IDR', 'ILS', 'INR', 'ISK', 'JPY', 'KRW', 'MXN', 'MYR', 'NOK', 'NZD', 'PHP', 'PLN', 'RON', 'SEK', 'SGD', 'THB', 'TRY', 'USD', 'ZAR']);

async function getEcbBaseRate(fromCurrency, toCurrency) {
  if (fromCurrency === toCurrency) return 1;
  if (!ECB_CURRENCIES.has(fromCurrency) || !ECB_CURRENCIES.has(toCurrency)) return null;
  const key = `ecb_${fromCurrency}_${toCurrency}`;
  if (isFinite(expenseConversionRates[key])) return expenseConversionRates[key];
  const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=${encodeURIComponent(fromCurrency)}&symbols=${encodeURIComponent(toCurrency)}`);
  if (!response.ok) return null;
  const data = await response.json();
  const rate = data.rates && data.rates[toCurrency];
  if (!rate) return null;
  expenseConversionRates[key] = rate;
  return rate;
}

async function getGroupConversionRate(groupKey, toCurrency) {
  const [currency, methodTag, markupStr] = groupKey.split('::');
  const markup = Number(markupStr) || 0;
  const isCard = methodTag === 'card';
  const baseRate = (isCard ? await getEcbBaseRate(currency, toCurrency) : null) ?? await getExpenseConversionRate(currency, toCurrency);
  return baseRate * (1 + markup / 100);
}

async function calculateAllBillsConvertedTotal(expenses, member) {
  const targetCurrency = currencyToInput.value;
  const totals = new Map();
  expenses.forEach((expense) => {
    const parsed = parseFloat(String(expense.expense || '').replace(/[^0-9.]/g, ''));
    if (!isFinite(parsed)) return;
    const shareMembers = getBillShareMembers(expense);
    const amount = member !== 'all' && shareMembers.includes(member)
      ? getBillMemberAmount(expense, member)
      : parsed;
    const groupKey = getExpenseRateGroupKey(expense);
    totals.set(groupKey, (totals.get(groupKey) || 0) + amount);
  });

  const converted = await Promise.all([...totals].map(async ([groupKey, amount]) => (
    amount * await getGroupConversionRate(groupKey, targetCurrency)
  )));
  return converted.reduce((sum, value) => sum + value, 0);
}

// Renders only the activities for the currently selected day, matching the day strip/slider above.
function parseOpeningTimeToMinutes(value) {
  const match = String(value || '').trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?$/i);
  if (!match) return null;
  let hours = Number(match[1]);
  const minutes = Number(match[2] || 0);
  const period = match[3]?.toUpperCase();
  if (minutes > 59 || hours > 24 || (period && hours > 12)) return null;
  if (period) {
    hours %= 12;
    if (period === 'PM') hours += 12;
  }
  return hours * 60 + minutes;
}

function getActivityOpeningWindows(activity, date = activity.date) {
  if (!activity.enableOpeningHours || !Array.isArray(activity.openingHours) || !activity.openingHours.length) return null;
  const dayText = getDayOpeningHours(activity.openingHours, date) || '';
  const hoursText = dayText.includes(':') ? dayText.slice(dayText.indexOf(':') + 1).trim() : dayText.trim();
  if (!hoursText || /\bclosed\b/i.test(hoursText)) return [];
  if (/open\s+24\s+hours/i.test(hoursText)) return [[0, 1440]];

  const ranges = [];
  const parts = hoursText.split(/[,;]/).map((part) => part.trim()).filter(Boolean);
  for (const part of parts) {
    const times = [...part.matchAll(/(\d{1,2}(?::\d{2})?\s*(?:AM|PM)?)/gi)].map((match) => match[1].trim());
    if (times.length < 2) continue;
    let start = parseOpeningTimeToMinutes(times[0]);
    let end = parseOpeningTimeToMinutes(times[1]);
    if (start === null || end === null) continue;
    if (!/\b(?:AM|PM)\b/i.test(times[0]) && /\b(?:AM|PM)\b/i.test(times[1]) && start <= 12 * 60) {
      const endPeriod = times[1].match(/(AM|PM)/i)?.[1]?.toUpperCase();
      if (endPeriod === 'PM' && start < 12 * 60) start += 12 * 60;
    }
    if (end <= start && end < 12 * 60 && /\bPM\b/i.test(times[0])) end += 12 * 60;
    if (end > start) ranges.push([start, end]);
  }
  return ranges.length ? ranges : null;
}

function getScheduleConflicts(activities) {
  return activities.flatMap((activity) => {
    if (activity.category === 'hotel') return [];

    const windows = getActivityOpeningWindows(activity);
    let issue = null;
    if (windows && windows.length === 0) {
      issue = { type: 'closed', activity };
    } else if (!activity.time) {
      return [];
    } else {
      const start = parseOpeningTimeToMinutes(activity.time);
      if (start === null) return [];
      if (windows && !windows.some(([open, close]) => start >= open && start < close)) {
        issue = { type: 'hours', activity };
      } else {
        const nearby = activities
          .filter((other) => other !== activity && other.category !== 'hotel' && other.date === activity.date && other.time)
          .map((other) => ({ activity: other, start: parseOpeningTimeToMinutes(other.time) }))
          .filter((other) => other.start !== null && Math.abs(other.start - start) < 60)
          .sort((first, second) => Math.abs(first.start - start) - Math.abs(second.start - start))[0];
        if (nearby && activities.indexOf(activity) < activities.indexOf(nearby.activity)) {
          issue = { type: 'overlap', activity, other: nearby.activity };
        }
      }
    }
    return issue ? [issue] : [];
  });
}

function findScheduleAutoFixTime(issue, activities) {
  const { activity } = issue;
  if (activity.category === 'flight' || activity.category === 'hotel') return null;
  const current = parseOpeningTimeToMinutes(activity.time) ?? 8 * 60;
  const isHoursIssue = issue.type === 'closed' || issue.type === 'hours';
  const originalDate = activity.date;
  const tripDates = getTripDays();
  const dateCandidates = issue.type === 'closed'
    ? tripDates.filter((date) => date > originalDate)
    : [originalDate, ...tripDates.filter((date) => date > originalDate)];

  for (const date of dateCandidates) {
    const windows = getActivityOpeningWindows(activity, date);
    if (issue.type === 'closed' && (!windows || !windows.length)) continue;
    const availableWindows = windows || [[8 * 60, 22 * 60]];

    for (const [opens, closes] of availableWindows) {
      const candidates = [];
      for (let candidate = Math.ceil(opens / 30) * 30; candidate + 60 <= closes && candidate < 24 * 60; candidate += 30) {
        candidates.push(candidate);
      }
      candidates.sort((first, second) => Math.abs(first - current) - Math.abs(second - current));
      for (const candidate of candidates) {
        const conflicts = state.activities.some((other) => {
          if (other.id === activity.id || other.date !== date || !other.time) return false;
          const otherTime = parseOpeningTimeToMinutes(other.time);
          return otherTime !== null && Math.abs(otherTime - candidate) < 60;
        });
        if (!conflicts) {
          return {
            date,
            time: `${String(Math.floor(candidate / 60)).padStart(2, '0')}:${String(candidate % 60).padStart(2, '0')}`,
          };
        }
      }
    }
  }
  return null;
}

function renderScheduleConflictAlerts(activities) {
  if (!scheduleConflictAlerts) return [];
  if (state.conflictResolutionAssistance === false) {
    scheduleConflictAlerts.replaceChildren();
    scheduleConflictAlerts.classList.add('hidden');
    return [];
  }
  const issues = getScheduleConflicts(activities);
  scheduleConflictAlerts.replaceChildren();
  scheduleConflictAlerts.classList.toggle('hidden', issues.length === 0);
  if (!issues.length) return issues;

  const isZh = state.language === 'zh';
  for (const issue of issues) {
    const alert = document.createElement('article');
    alert.className = `schedule-conflict-card schedule-conflict-${issue.type}`;
    const heading = document.createElement('strong');
    heading.className = 'schedule-conflict-heading';
    heading.textContent = isZh ? '行程衝突提醒' : 'Conflict to resolve';
    const message = document.createElement('p');
    message.className = 'schedule-conflict-message';
    if (issue.type === 'closed') {
      message.textContent = isZh
        ? `${issue.activity.title} 當天休息。請改到其他日期或手動調整行程。`
        : `${issue.activity.title} is closed that day. Move it to another date or adjust the schedule manually.`;
    } else if (issue.type === 'hours') {
      message.textContent = isZh
        ? `${issue.activity.title} 安排在營業時間外（${formatTime(issue.activity.time)}）。`
        : `${issue.activity.title} is scheduled outside its listed opening hours (${formatTime(issue.activity.time)}).`;
    } else {
      message.textContent = isZh
        ? `${issue.activity.title} 與 ${issue.other.title} 時間太接近，請預留移動時間。`
        : `${issue.activity.title} and ${issue.other.title} start less than an hour apart. Allow time between stops.`;
    }

    const actions = document.createElement('div');
    actions.className = 'schedule-conflict-actions';
    const autoFix = document.createElement('button');
    autoFix.type = 'button';
    autoFix.className = 'schedule-conflict-auto';
    autoFix.textContent = isZh ? '自動修正' : 'Autofix';
    autoFix.addEventListener('click', () => {
      const activity = state.activities.find((item) => item.id === issue.activity.id);
      if (!activity) return;
      const currentIssue = { ...issue, activity };
      const nextSlot = findScheduleAutoFixTime(currentIssue, state.activities);
      if (!nextSlot) {
        openActivityModal(activity);
        setTimeout(() => document.getElementById('activityTime').focus(), 0);
        return;
      }
      const previousDate = activity.date;
      activity.date = nextSlot.date;
      activity.time = nextSlot.time;
      if (nextSlot.date !== previousDate) {
        const nextDayIndex = getTripDays().indexOf(nextSlot.date);
        if (nextDayIndex >= 0) selectedDayIndex = nextDayIndex;
      }
      saveState();
      render();
    });
    const manual = document.createElement('button');
    manual.type = 'button';
    manual.className = 'schedule-conflict-manual';
    manual.textContent = isZh ? '手動調整' : 'Manually';
    manual.addEventListener('click', () => {
      openActivityModal(issue.activity);
      setTimeout(() => document.getElementById('activityTime').focus(), 0);
    });
    actions.append(autoFix, manual);
    alert.append(heading, message, actions);
    scheduleConflictAlerts.appendChild(alert);
  }
  return issues;
}

function renderItineraryForSelectedDay(days) {
  itineraryDays.innerHTML = '';
  scheduleConflictAlerts?.replaceChildren();
  scheduleConflictAlerts?.classList.add('hidden');

  const selectedDate = days[selectedDayIndex];

  if (!selectedDate) {
    emptyState.textContent = 'Set your trip dates to start adding activities.';
    emptyState.style.display = 'block';
    return;
  }

  const activities = state.activities
    .filter((a) => isActivityOnDate(a, selectedDate))
    .sort((a, b) => (a.time || (a.category === 'hotel' ? '08:00' : '')).localeCompare(b.time || (b.category === 'hotel' ? '08:00' : '')));
  renderScheduleConflictAlerts(activities);

  if (activities.length === 0) {
    emptyState.textContent = 'No items yet. Click "Add Item" to get started!';
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';

  const dayColor = getDayColor(selectedDayIndex);

  const dayGroup = document.createElement('div');
  dayGroup.className = 'day-group';
  dayGroup.style.setProperty('--day-color', dayColor);

  for (const activity of activities) {
    const item = document.createElement('div');
    item.className = 'activity-item';

    const timeEl = document.createElement('button');
    timeEl.type = 'button';
    timeEl.className = 'activity-time';
    const formattedTime = formatTime(activity.time || (activity.category === 'hotel' ? '08:00' : ''));
    const [clock, period] = formattedTime.split(' ');
    const clockEl = document.createElement('span');
    clockEl.className = 'activity-time-clock';
    clockEl.textContent = clock || '--:--';
    const periodEl = document.createElement('span');
    periodEl.className = 'activity-time-period';
    periodEl.textContent = period || '';
    timeEl.setAttribute('aria-label', `${state.language === 'zh' ? '編輯時間' : 'Edit time'}: ${formattedTime}`);
    timeEl.title = state.language === 'zh' ? '編輯活動時間' : 'Edit activity time';
    timeEl.append(clockEl, periodEl);
    timeEl.addEventListener('click', () => {
      openActivityModal(activity);
      setTimeout(() => document.getElementById('activityTime').focus(), 0);
    });
    item.appendChild(timeEl);

    const marker = document.createElement('div');
    marker.className = 'timeline-marker';
    const dot = document.createElement('span');
    dot.className = 'timeline-dot';
    marker.appendChild(dot);
    item.appendChild(marker);

    const itemCard = document.createElement('div');
    itemCard.className = 'item-card';

    const categoryMeta = getCategoryMeta(activity.category);
    const tagsRow = document.createElement('div');
    tagsRow.className = 'item-tags';
    const categoryTag = document.createElement('span');
    categoryTag.className = `category-tag ${categoryMeta.className}`;
    categoryTag.textContent = categoryMeta.label;
    tagsRow.appendChild(categoryTag);
    itemCard.appendChild(tagsRow);

    const titleEl = document.createElement('button');
    titleEl.type = 'button';
    titleEl.className = 'item-title item-title-button';
    titleEl.textContent = activity.title;
    titleEl.title = state.language === 'zh' ? '編輯項目' : 'Edit item';
    titleEl.addEventListener('click', () => openActivityModal(activity));
    itemCard.appendChild(titleEl);
    if (activity.category === 'hotel' && (activity.hotelStayStart || activity.checkIn)) {
      const stayStart = activity.hotelStayStart || activity.checkIn;
      const stayEnd = activity.hotelStayEnd || activity.checkOut || stayStart;
      const stayRange = document.createElement('p');
      stayRange.className = 'hotel-stay-range';
      const formatStayDate = (stayDate) => new Date(`${stayDate}T00:00:00`).toLocaleDateString(
        state.language === 'zh' ? 'zh-TW' : 'en-US',
        { month: 'short', day: 'numeric', year: 'numeric' },
      );
      stayRange.textContent = state.language === 'zh'
        ? `入住期間：${formatStayDate(stayStart)} – ${formatStayDate(stayEnd)}`
        : `Stay: ${formatStayDate(stayStart)} – ${formatStayDate(stayEnd)}`;
      itemCard.appendChild(stayRange);
    }

    if (activity.location) {
      const locationEl = document.createElement('p');
      locationEl.className = 'item-location';
      locationEl.textContent = activity.location;
      itemCard.appendChild(locationEl);
    }

    if (activity.category === 'flight') {
      const flightEl = document.createElement('div');
      flightEl.className = 'flight-card-details';

      if (activity.flightNumber) {
        const airline = getAirlineFromFlightNumber(activity.flightNumber);
        flightEl.style.setProperty('--airline-brand-color', airline.brandColor);
        flightEl.style.setProperty('--airline-brand-text', airline.brandTextColor);
        flightEl.style.setProperty('--airline-brand-accent', airline.brandAccent);
        const flightHeader = document.createElement('div');
        flightHeader.className = 'flight-header';
        const numberEl = document.createElement('span');
        numberEl.className = 'flight-number';
        numberEl.textContent = activity.flightNumber;
        const airlineName = document.createElement('span');
        airlineName.className = 'flight-airline-label';
        airlineName.textContent = airline.name;
        airlineName.title = `${airline.name} (${airline.code})`;
        flightHeader.append(numberEl, airlineName);
        flightEl.appendChild(flightHeader);
      }

      const routeEl = document.createElement('div');
      routeEl.className = 'flight-route';
      routeEl.setAttribute('aria-label', state.language === 'zh' ? '航班路線' : 'Flight route');
      const departureCode = document.createElement('span');
      departureCode.className = 'flight-route-code';
      departureCode.textContent = getExplicitAirportCode(activity.flightDeparture) || activity.flightDeparture || activity.location || '—';
      departureCode.title = activity.flightDeparture || activity.location || '';
      const routeLineStart = document.createElement('span');
      routeLineStart.className = 'flight-route-line';
      const routeIcon = document.createElement('span');
      routeIcon.className = 'flight-route-icon';
      routeIcon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2.5 1.8V22l3.5-1 3.5 1v-1.2L13 19v-5.5z"/></svg>';
      const routeLineEnd = document.createElement('span');
      routeLineEnd.className = 'flight-route-line';
      const arrivalCode = document.createElement('span');
      arrivalCode.className = 'flight-route-code flight-route-code-arrival';
      arrivalCode.textContent = getExplicitAirportCode(activity.flightArrival) || activity.flightArrival || '—';
      arrivalCode.title = activity.flightArrival || '';
      routeEl.append(departureCode, routeLineStart, routeIcon, routeLineEnd, arrivalCode);
      flightEl.appendChild(routeEl);

      const routeTimes = document.createElement('div');
      routeTimes.className = 'flight-route-times';
      const departureClock = document.createElement('span');
      departureClock.textContent = formatTime(activity.time) || '--:--';
      const arrivalClock = document.createElement('span');
      arrivalClock.textContent = formatTime(activity.flightArrivalTime) || '--:--';
      routeTimes.append(departureClock, arrivalClock);
      flightEl.appendChild(routeTimes);

      const divider = document.createElement('div');
      divider.className = 'flight-divider';
      flightEl.appendChild(divider);

      const flightTimes = document.createElement('div');
      flightTimes.className = 'flight-times';
      const departureInfo = document.createElement('div');
      departureInfo.className = 'flight-times-col';
      const departureLabel = document.createElement('span');
      departureLabel.className = 'flight-times-label';
      departureLabel.textContent = state.language === 'zh' ? '出發' : 'Departure';
      const departureDate = document.createElement('strong');
      departureDate.textContent = activity.date || '—';
      const departureMeta = document.createElement('span');
      departureMeta.className = 'flight-times-meta';
      departureMeta.textContent = formatFlightMeta(activity.departureTerminal, activity.departureGate, 'Departure');
      departureInfo.append(departureLabel, departureDate, departureMeta);
      const arrivalInfo = document.createElement('div');
      arrivalInfo.className = 'flight-times-col flight-times-arrival';
      const arrivalLabel = document.createElement('span');
      arrivalLabel.className = 'flight-times-label';
      arrivalLabel.textContent = state.language === 'zh' ? '抵達' : 'Arrival';
      const arrivalDate = document.createElement('strong');
      arrivalDate.textContent = activity.flightArrivalDate || activity.date || '—';
      const arrivalMeta = document.createElement('span');
      arrivalMeta.className = 'flight-times-meta';
      arrivalMeta.textContent = formatFlightMeta(activity.arrivalTerminal, activity.arrivalGate, 'Arrival');
      arrivalInfo.append(arrivalLabel, arrivalDate, arrivalMeta);
      flightTimes.append(departureInfo, arrivalInfo);
      flightEl.appendChild(flightTimes);
      itemCard.appendChild(flightEl);
    }

    if (activity.category === 'shopping') {
      const shoppingCard = document.createElement('div');
      shoppingCard.className = 'shopping-card-details';
      const shoppingHeading = document.createElement('div');
      shoppingHeading.className = 'shopping-card-heading';
      shoppingHeading.textContent = `🛒 ${activity.shoppingItems?.filter((entry) => entry.done).length || 0}/${activity.shoppingItems?.length || 0} items`;
      shoppingCard.appendChild(shoppingHeading);
      (activity.shoppingItems || []).forEach((entry) => {
        const itemRow = document.createElement('div');
        itemRow.className = `shopping-card-item${entry.done ? ' done' : ''}`;
        if (entry.image) {
          const image = document.createElement('img');
          image.src = entry.image;
          image.alt = entry.name;
          itemRow.appendChild(image);
        }
        const itemName = entry.url ? document.createElement('a') : document.createElement('span');
        if (entry.url) {
          itemName.href = entry.url;
          itemName.target = '_blank';
          itemName.rel = 'noopener noreferrer';
        }
        itemName.textContent = entry.name;
        itemRow.appendChild(itemName);
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = Boolean(entry.done);
        checkbox.setAttribute('aria-label', `Mark ${entry.name} as purchased`);
        checkbox.addEventListener('click', (event) => event.stopPropagation());
        checkbox.addEventListener('change', () => {
          entry.done = checkbox.checked;
          saveState();
          render();
        });
        itemRow.appendChild(checkbox);
        shoppingCard.appendChild(itemRow);
      });
      itemCard.appendChild(shoppingCard);
    }

    if (activity.rating) {
      const ratingEl = document.createElement('p');
      ratingEl.className = 'item-rating';
      ratingEl.textContent = `${getStarString(activity.rating)} ${activity.rating}`;
      itemCard.appendChild(ratingEl);
    }

    if (activity.address) {
      const addressEl = document.createElement('p');
      addressEl.className = 'item-address';
      addressEl.textContent = activity.address;
      itemCard.appendChild(addressEl);
    }

    if (activity.bookingDetails) {
      const bookingInfo = document.createElement('div');
      bookingInfo.className = 'item-booking-reference';
      const bookingLabel = document.createElement('span');
      bookingLabel.textContent = state.language === 'zh' ? '確認碼' : 'Confirmation';

      // display mask and reveal button inside the activity card (per-item)
      const bookingContainer = document.createElement('div');
      bookingContainer.className = 'booking-inline-wrapper';

      const bookingMask = document.createElement('span');
      bookingMask.className = 'booking-mask';
      const makeMask = (code) => {
        if (!code) return '';
        // show one bullet per character, group spaces as is
        return String(code).replace(/\S/g, '•');
      };
      bookingMask.textContent = makeMask(activity.bookingDetails);

      const bookingCode = document.createElement('code');
      bookingCode.className = 'booking-code-text hidden';
      bookingCode.textContent = activity.bookingDetails;

      const revealBtn = document.createElement('button');
      revealBtn.type = 'button';
      revealBtn.className = 'icon-btn reveal-btn';
      revealBtn.setAttribute('aria-pressed', 'false');
      revealBtn.setAttribute('aria-label', state.language === 'zh' ? '顯示確認碼' : 'Show confirmation code');
      // embed inline SVG for the eye icon so it remains stable across re-renders
      revealBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
          <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></circle>
        </svg>
      `;

      // Toggle visibility per activity
      revealBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pressed = revealBtn.getAttribute('aria-pressed') === 'true';
        if (pressed) {
          // currently visible -> mask it
          bookingCode.classList.add('hidden');
          bookingMask.style.display = '';
          bookingMask.textContent = makeMask(bookingCode.textContent);
          revealBtn.setAttribute('aria-pressed', 'false');
        } else {
          // show code
          bookingCode.classList.remove('hidden');
          bookingMask.style.display = 'none';
          revealBtn.setAttribute('aria-pressed', 'true');
        }
      });

      bookingContainer.append(bookingMask, bookingCode, revealBtn);
      bookingInfo.append(bookingLabel, bookingContainer);
      itemCard.appendChild(bookingInfo);

      // ensure lucide renders the dynamic icon and keeps it stable
      // no lucide call needed when using inline SVGs
    }

    if (activity.remarks) {
      const remarksEl = document.createElement('div');
      remarksEl.className = 'item-remarks';
      remarksEl.textContent = activity.remarks;
      itemCard.appendChild(remarksEl);
    }

    if (activity.aiRecommendationNote) {
      const placeReasonEl = document.createElement('div');
      placeReasonEl.className = 'item-ai-route-note';
      placeReasonEl.textContent = activity.aiRecommendationNote;
      itemCard.appendChild(placeReasonEl);
    }

    if (activity.location || activity.contactDetails || activity.expense) {
      const footerRow = document.createElement('div');
      footerRow.className = 'item-footer-row';

      if (activity.location) {
        const activityCity = getCityForDate(selectedDate);
        const mapQuery = activity.address || (activityCity ? `${activity.location}, ${activityCity}` : activity.location);
        const activityCoordinates = Number.isFinite(activity.latitude) && Number.isFinite(activity.longitude)
          ? { lat: activity.latitude, lng: activity.longitude }
          : state.geocodeCache?.[`korea:${activity.address || activity.location}`]
            || state.geocodeCache?.[activityCity ? `${activity.location}, ${activityCity}` : activity.location];
        const mapLink = document.createElement('a');
        const isKoreaAIActivity = getMapProviderForDate(activity.date) === 'naver' && String(activity.id || '').includes('ai');
        const preferredMapProvider = isKoreaAIActivity ? 'naver' : (activity.mapProvider || getMapProviderForDate(activity.date));
        const getLinkProvider = () => isKoreaAIActivity ? 'naver' : (activity.mapProvider || preferredMapProvider);
        let mapProvider = getLinkProvider();
        mapLink.className = `item-map-link map-${mapProvider}`;
        mapLink.href = getMapUrl(mapProvider, mapQuery, activityCity, activity.location, activityCoordinates, activity.naverUrl, activity.placeId, activity.naverPlaceName);
        mapLink.target = '_blank';
        mapLink.rel = 'noopener noreferrer';
        const mapLabels = { google: 'Google Maps', naver: 'Naver Maps', kakao: 'Kakao Map' };
        const getMapLabel = (provider) => provider === 'naver' && !getNaverPlaceUrl(activity.naverUrl)
          ? 'Find on Naver'
          : mapLabels[provider];
        // prepend map pin SVG and label
        const pinSvg = `<svg class="pill-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>`;
        mapLink.innerHTML = `${pinSvg}<span>${getMapLabel(mapProvider)}</span>`;
        mapLink.addEventListener('click', () => {
          const latestCoordinates = Number.isFinite(activity.latitude) && Number.isFinite(activity.longitude)
            ? { lat: activity.latitude, lng: activity.longitude }
            : state.geocodeCache?.[`korea:${activity.address || activity.location}`]
              || state.geocodeCache?.[activityCity ? `${activity.location}, ${activityCity}` : activity.location];
          const latestQuery = activity.address || (activityCity ? `${activity.location}, ${activityCity}` : activity.location);
          mapProvider = getLinkProvider();
          mapLink.className = `item-map-link map-${mapProvider}`;
          mapLink.querySelector('span').textContent = getMapLabel(mapProvider);
          mapLink.href = getMapUrl(mapProvider, latestQuery, activityCity, activity.location, latestCoordinates, activity.naverUrl, activity.placeId, activity.naverPlaceName);
        });
        if (mapProvider === 'naver') {
          const hasExactNaverPlace = Boolean(getNaverPlaceUrl(activity.naverUrl));
          mapLink.title = hasExactNaverPlace
            ? (state.language === 'zh' ? '在 Naver Maps 開啟地點詳情' : 'Open place details in Naver Maps')
            : (state.language === 'zh' ? '在 Naver Maps 選擇相符地點' : 'Choose the matching place in Naver Maps');
        }
        footerRow.appendChild(mapLink);
      }

      if (activity.contactDetails) {
        const contactLink = document.createElement('a');
        contactLink.className = 'item-contact-pill';
        contactLink.href = `tel:${activity.contactDetails.replace(/[^+\d]/g, '')}`;
        const phoneSvg = `<svg class="pill-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72l.45 3.12a2 2 0 0 1-.57 1.69L7.2 10.32a16 16 0 0 0 6 6l1.79-1.79a2 2 0 0 1 1.69-.57l3.12.45A2 2 0 0 1 22 16.92Z"></path></svg>`;
        contactLink.innerHTML = `${phoneSvg}<span>${activity.contactDetails}</span>`;
        footerRow.appendChild(contactLink);
      }

      if (/^https?:\/\//i.test(activity.website || '')) {
        const websiteLink = document.createElement('a');
        websiteLink.className = 'item-contact-pill item-website-pill';
        websiteLink.href = activity.website;
        websiteLink.target = '_blank';
        websiteLink.rel = 'noopener noreferrer';
        const globeSvg = `<svg class="pill-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"></path></svg>`;
        websiteLink.innerHTML = `${globeSvg}<span>Website</span>`;
        footerRow.appendChild(websiteLink);
      }

      if (activity.enableOpeningHours && activity.openingHours) {
        const matchedText = getDayOpeningHours(activity.openingHours, activity.date);
        if (matchedText) {
          let displayHours = matchedText;
          const separatorIndex = matchedText.indexOf(':');
          if (separatorIndex !== -1) {
            displayHours = matchedText.substring(separatorIndex + 1).trim();
          }
          const isClosed = displayHours.toLowerCase().includes('closed');
          const hoursEl = document.createElement('span');
          hoursEl.className = isClosed ? 'item-hours-pill closed' : 'item-hours-pill';
          let showText = displayHours;
          if (state.language === 'zh') {
            if (showText.toLowerCase() === 'closed') showText = '已關門';
            else if (showText.toLowerCase() === 'open 24 hours') showText = '24小時營業';
            else showText = showText.replace(/closed/i, '已關門').replace(/open 24 hours/i, '24小時營業');
          }
          
          // Setup standardized clock icon SVG for the pill
          hoursEl.innerHTML = `<svg class="hours-badge-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg><span>${showText}</span>`;
          footerRow.appendChild(hoursEl);
        }
      }

      if (activity.attachmentBase64) {
        const attachPill = document.createElement('button');
        attachPill.type = 'button';
        attachPill.className = 'item-contact-pill item-attachment-pill';
        attachPill.style.cursor = 'pointer';
        
        let labelText = activity.attachmentFileName || 'Attachment';
        if (labelText.length > 20) {
          labelText = labelText.substring(0, 17) + '...';
        }
        
        // Setup standardized vector paperclip SVG icon
        const paperclipSvg = `<svg class="attachment-badge-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.2-9.19a4 4 0 0 1 5.65 5.66l-9.2 9.19a2 2 0 0 1-2.82-2.83l8.49-8.48"></path></svg>`;
        attachPill.innerHTML = `${paperclipSvg}<span>${labelText}</span>`;
        attachPill.addEventListener('click', (e) => {
          e.stopPropagation();
          enlargeAttachment(activity.attachmentBase64, activity.attachmentFileType, activity.attachmentFileName);
        });
        footerRow.appendChild(attachPill);
      }

      if (activity.expense) {
        const expenseEl = document.createElement('span');
        expenseEl.className = 'expense-badge';
        expenseEl.textContent = `${state.language === 'zh' ? '預付款' : 'Upfront'} · ${formatActivityExpense(activity.expense, selectedDate)}`;
        footerRow.appendChild(expenseEl);
      }

      itemCard.appendChild(footerRow);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '<span class="cross-glyph" aria-hidden="true">&times;</span>';
    deleteBtn.title = 'Delete item';
    deleteBtn.addEventListener('click', () => deleteActivity(activity.id));
    itemCard.appendChild(deleteBtn);

    item.appendChild(itemCard);
    dayGroup.appendChild(item);
  }

  itineraryDays.appendChild(dayGroup);
}

// Maps a stored category value to a display label and tag color class.
const CATEGORY_META = {
  flight: { label: 'Flight', className: 'cat-flight' },
  sight: { label: 'Sightseeing', className: 'cat-sight' },
  meal: { label: 'Meal', className: 'cat-meal' },
  transport: { label: 'Transport', className: 'cat-transport' },
  hotel: { label: 'Hotel', className: 'cat-hotel' },
  shopping: { label: 'Shopping', className: 'cat-shopping' },
  other: { label: 'Other', className: 'cat-other' },
};

const AIRLINES_BY_IATA_CODE = {
  UO: 'HK Express',
  BR: 'EVA Air',
  CI: 'China Airlines',
  CX: 'Cathay Pacific',
  KA: 'Cathay Dragon',
  KE: 'Korean Air',
  OZ: 'Asiana Airlines',
  '7C': 'Jeju Air',
  LJ: 'Jin Air',
  TW: 'Tway Air',
  ZE: 'Eastar Jet',
  RS: 'Air Seoul',
  JL: 'Japan Airlines',
  NH: 'ANA',
  MM: 'Peach Aviation',
  GK: 'Jetstar Japan',
  BC: 'Skymark Airlines',
  UA: 'United Airlines',
  AA: 'American Airlines',
  DL: 'Delta Air Lines',
  BA: 'British Airways',
  AF: 'Air France',
  LH: 'Lufthansa',
  SQ: 'Singapore Airlines',
  TG: 'Thai Airways',
  QF: 'Qantas',
  EK: 'Emirates',
  QR: 'Qatar Airways',
  TK: 'Turkish Airlines',
  AC: 'Air Canada',
  NZ: 'Air New Zealand',
};

const AIRLINE_BRAND_COLORS = {
  UO: ['#702283', '#ffffff', '#00a9d6'],
  BR: ['#006747', '#ffffff'],
  CI: ['#005bac', '#ffffff'],
  CX: ['#006564', '#ffffff'],
  KA: ['#006564', '#ffffff'],
  KE: ['#00205b', '#ffffff'],
  OZ: ['#c8102e', '#ffffff'],
  '7C': ['#e87511', '#ffffff'],
  LJ: ['#e60012', '#ffffff'],
  TW: ['#e60012', '#ffffff'],
  ZE: ['#f15a29', '#ffffff'],
  RS: ['#e60012', '#ffffff'],
  JL: ['#d71920', '#ffffff'],
  NH: ['#005bac', '#ffffff'],
  MM: ['#d8438a', '#ffffff'],
  GK: ['#ed1c24', '#ffffff'],
  BC: ['#174694', '#ffffff'],
  UA: ['#002244', '#ffffff'],
  AA: ['#0078d2', '#ffffff'],
  DL: ['#c8102e', '#ffffff'],
  BA: ['#1b3d79', '#ffffff'],
  AF: ['#163b70', '#ffffff'],
  LH: ['#05164d', '#ffffff'],
  SQ: ['#f9b233', '#163d88'],
  TG: ['#5e2a84', '#ffffff'],
  QF: ['#d71920', '#ffffff'],
  EK: ['#d71920', '#ffffff'],
  QR: ['#5c0632', '#ffffff'],
  TK: ['#c8102e', '#ffffff'],
  AC: ['#d8292f', '#ffffff'],
  NZ: ['#111111', '#ffffff'],
};

function getAirlineFromFlightNumber(flightNumber) {
  const value = String(flightNumber || '').trim().toUpperCase();
  const code = value.match(/^[A-Z0-9]{2}/)?.[0] || '';
  const [brandColor, brandTextColor, brandAccent] = AIRLINE_BRAND_COLORS[code] || ['var(--theme-accent)', 'var(--theme-surface)', 'var(--theme-accent)'];
  return {
    code: code || '✈',
    name: AIRLINES_BY_IATA_CODE[code] || (code ? `${code} airline` : 'Airline'),
    brandColor,
    brandTextColor,
    brandAccent,
  };
}

function formatFlightDateTime(date, time) {
  if (!date && !time) return '—';
  return [date, formatTime(time)].filter(Boolean).join(' · ');
}

function formatFlightMeta(terminal, gate, label) {
  const details = [terminal && `Terminal ${terminal}`, gate && `Gate ${gate}`].filter(Boolean).join(' · ');
  return details || label;
}

function getLegacyNaverSearchName(naverUrl) {
  if (!naverUrl) return '';
  try {
    const url = new URL(naverUrl);
    const match = url.pathname.match(/\/search\/([^/]+)/);
    return match ? decodeURIComponent(match[1]) : '';
  } catch (error) {
    return '';
  }
}

function getNaverPlaceUrl(naverUrl) {
  if (!naverUrl) return '';
  try {
    const url = new URL(naverUrl);
    const isNaverHost = url.hostname === 'naver.com' || url.hostname.endsWith('.naver.com');
    return isNaverHost && /\/(?:entry\/)?place\/\d+/.test(url.pathname) ? url.href : '';
  } catch (error) {
    return '';
  }
}

function getNaverSearchQuery(location, address, naverPlaceName = '') {
  const officialName = [naverPlaceName, location].find((value) => /[가-힣]/.test(value || '')) || '';
  const addressParts = String(address || '')
    .split(',')
    .map((part) => part.trim())
    .filter((part) => /[가-힣]/.test(part) || /^\d+(?:-\d+)?$/.test(part))
    .filter((part) => !/^(대한민국|한국|남한|남조선|특별자치도)$/.test(part));
  const compactAddress = [...new Set(addressParts)].join(' ');
  return [officialName, compactAddress]
    .filter((value, index, values) => value && values.indexOf(value) === index)
    .join(' ')
    || location
    || address;
}

function getMapUrl(provider, query, city = '', location = '', coordinates = null, naverUrl = '', placeId = '', naverPlaceName = '') {
  const encodedQuery = encodeURIComponent(query);
  if (provider === 'naver') {
    const exactPlaceUrl = getNaverPlaceUrl(naverUrl);
    if (exactPlaceUrl) return exactPlaceUrl;
    const legacySearchName = getLegacyNaverSearchName(naverUrl);
    const legacyPlaceName = legacySearchName && !legacySearchName.includes(',') ? legacySearchName : '';
    const officialPlaceName = naverPlaceName || (/[가-힣]/.test(location) ? location : '') || legacyPlaceName;
    const naverQuery = officialPlaceName || getNaverSearchQuery(location, query, officialPlaceName)
      || (location && city ? `${location}, ${city}` : location);
    const encodedNaverQuery = encodeURIComponent(naverQuery);
    const center = Number.isFinite(coordinates?.lat) && Number.isFinite(coordinates?.lng)
      ? `?c=${coordinates.lng},${coordinates.lat},17,0,0,0,dh`
      : '';
    return `https://map.naver.com/p/search/${encodedNaverQuery}${center}`;
  }
  if (provider === 'kakao') return `https://map.kakao.com/?q=${encodedQuery}`;
  const placeIdQuery = placeId ? `&query_place_id=${encodeURIComponent(placeId)}` : '';
  return `https://www.google.com/maps/search/?api=1&query=${encodedQuery}${placeIdQuery}`;
}

function getCategoryMeta(category) {
  return CATEGORY_META[category] || CATEGORY_META.other;
}

// Renders a 5-star string (filled/half/empty) for a numeric rating like 4.5.
function getStarString(rating) {
  const value = Math.max(0, Math.min(5, Number(rating) || 0));
  const fullStars = Math.floor(value);
  const hasHalfStar = value - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  return '★'.repeat(fullStars) + (hasHalfStar ? '½' : '') + '☆'.repeat(emptyStars);
}

// Fetches the live From -> To rate from a free, key-less exchange rate API and refreshes the conversion.
async function fetchLiveExchangeRate() {
  const fromCurrency = currencyFromInput.value;
  const toCurrency = currencyToInput.value;

  if (fromCurrency === toCurrency) {
    currentExchangeRate = 1;
    currencyRateStatus.textContent = `1 ${fromCurrency} = 1 ${toCurrency}`;
    updateCurrencyResult();
    return;
  }

  currencyRateStatus.textContent = 'Fetching live rate…';
  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${encodeURIComponent(fromCurrency)}`);
    if (!res.ok) throw new Error('Rate lookup failed');
    const data = await res.json();
    if (data.result !== 'success') throw new Error('Rate lookup failed');
    const rate = data.rates && data.rates[toCurrency];
    if (!rate) throw new Error('Currency not found');
    currentExchangeRate = rate;
    const rateDate = new Date(data.time_last_update_utc);
    const formattedDate = `${rateDate.getFullYear()}/${rateDate.getMonth() + 1}/${rateDate.getDate()}`;
    currencyRateStatus.textContent = `1 ${fromCurrency} ≈ ${rate} ${toCurrency} · Updated ${formattedDate}`;
  } catch (e) {
    currentExchangeRate = null;
    currencyRateStatus.textContent = 'Could not fetch live rate. Please try again later.';
  }
  updateCurrencyResult();
}

function updateCurrencyResult() {
  const amount = parseFloat(currencyAmountInput.value);
  if (!isFinite(currentExchangeRate) || !isFinite(amount)) {
    currencyResult.textContent = '0';
  } else {
    currencyResult.textContent = (currentExchangeRate * amount).toFixed(2);
  }
  renderExpenseList();
}

const DESTINATION_CURRENCIES = [
  { currency: 'KRW', keywords: ['korea', 'seoul', 'busan', 'jeju'] },
  { currency: 'JPY', keywords: ['japan', 'tokyo', 'osaka', 'kyoto'] },
  { currency: 'CNY', keywords: ['china', 'beijing', 'shanghai'] },
  { currency: 'TWD', keywords: ['taiwan', 'taipei'] },
  { currency: 'THB', keywords: ['thailand', 'bangkok', 'phuket'] },
  { currency: 'VND', keywords: ['vietnam', 'hanoi', 'saigon', 'ho chi minh'] },
  { currency: 'SGD', keywords: ['singapore'] },
  { currency: 'MYR', keywords: ['malaysia', 'kuala lumpur', 'penang'] },
  { currency: 'PHP', keywords: ['philippines', 'manila', 'cebu'] },
  { currency: 'IDR', keywords: ['indonesia', 'bali', 'jakarta'] },
  { currency: 'INR', keywords: ['india', 'delhi', 'mumbai'] },
  { currency: 'GBP', keywords: ['united kingdom', 'uk', 'england', 'london'] },
  { currency: 'EUR', keywords: ['italy', 'rome', 'france', 'paris', 'germany', 'berlin', 'spain', 'madrid'] },
  { currency: 'AUD', keywords: ['australia', 'sydney', 'melbourne'] },
  { currency: 'CAD', keywords: ['canada', 'toronto', 'vancouver'] },
  { currency: 'USD', keywords: ['united states', 'usa', 'america', 'new york', 'los angeles'] },
];

function getCurrencyForDestination(destination) {
  const value = (destination || '').toLowerCase();
  const match = DESTINATION_CURRENCIES.find((entry) => entry.keywords.some((keyword) => value.includes(keyword)));
  return match?.currency || 'USD';
}

function getExpenseCurrency(expense) {
  const match = String(expense || '').toUpperCase().match(/\b[A-Z]{3}\b/);
  return match ? match[0] : '';
}

function getExpenseNumber(expense) {
  const match = String(expense || '').replace(/,/g, '').match(/\d+(?:\.\d+)?/);
  return match ? match[0] : '';
}

function normalizeExpenseValue(expense, currency) {
  const number = getExpenseNumber(expense);
  return number ? `${currency} ${number}` : String(expense || '').trim();
}

function populateExpenseCurrencyOptions(select, selectedCurrency) {
  select.innerHTML = currencyFromInput.innerHTML;
  select.value = [...select.options].some((option) => option.value === selectedCurrency)
    ? selectedCurrency
    : 'USD';
}

function formatActivityExpense(expense, date) {
  const value = String(expense || '').trim();
  if (!value || !/^[0-9]+(?:[.,][0-9]+)?$/.test(value)) return value;
  return `${getCurrencyForDestination(getCityForDate(date))} ${value.replace(',', '.')}`;
}

function setDefaultWalletCurrencies(destination) {
  if (!currencyFromInput.options.length) return;
  currencyFromInput.value = getCurrencyForDestination(destination);
  currencyToInput.value = state.walletTargetCurrency || 'HKD';
  // Drop cached rates so a destination change always re-fetches the latest ECB/mid-market rate.
  Object.keys(expenseConversionRates).forEach((key) => delete expenseConversionRates[key]);
  fetchLiveExchangeRate();
}

function populateCurrencyOptions() {
  // Shortlist of commonly used currencies to keep the dropdown concise
  const currencies = [
    { code: 'USD', symbol: '$' },
    { code: 'EUR', symbol: '€' },
    { code: 'GBP', symbol: '£' },
    { code: 'JPY', symbol: '¥' },
    { code: 'CNY', symbol: '¥' },
    { code: 'HKD', symbol: '$' },
    { code: 'TWD', symbol: '$' },
    { code: 'KRW', symbol: '₩' },
    { code: 'SGD', symbol: '$' },
    { code: 'AUD', symbol: '$' },
    { code: 'CAD', symbol: '$' },
    { code: 'THB', symbol: '฿' },
    { code: 'VND', symbol: '₫' },
    { code: 'MYR', symbol: 'RM' },
    { code: 'IDR', symbol: 'Rp' },
    { code: 'INR', symbol: '₹' },
    { code: 'PHP', symbol: '₱' },
    { code: 'NZD', symbol: '$' },
  ];
  const optionsHtml = currencies
    .map(({ code, symbol }) => `<option value="${code}">${code} ${symbol}</option>`)
    .join('');
  currencyFromInput.innerHTML = optionsHtml;
  currencyToInput.innerHTML = optionsHtml;
  targetCurrencySelect.innerHTML = optionsHtml;
  targetCurrencySelect.value = state.walletTargetCurrency || 'HKD';
  setDefaultWalletCurrencies(state.tripDestination);
}

populateCurrencyOptions();
fetchLiveExchangeRate();

currencyFromInput.addEventListener('change', fetchLiveExchangeRate);
currencyToInput.addEventListener('change', () => {
  state.walletTargetCurrency = currencyToInput.value;
  targetCurrencySelect.value = currencyToInput.value;
  saveState();
  fetchLiveExchangeRate();
});
currencyAmountInput.addEventListener('input', updateCurrencyResult);

targetCurrencySelect.addEventListener('change', () => {
  state.walletTargetCurrency = targetCurrencySelect.value;
  currencyToInput.value = targetCurrencySelect.value;
  saveState();
  fetchLiveExchangeRate();
});

currencySwapBtn.addEventListener('click', () => {
  const fromValue = currencyFromInput.value;
  currencyFromInput.value = currencyToInput.value;
  currencyToInput.value = fromValue;
  state.walletTargetCurrency = currencyToInput.value;
  targetCurrencySelect.value = currencyToInput.value;
  saveState();
  fetchLiveExchangeRate();
});

addExpenseBtn.addEventListener('click', () => {
  openExpenseModal();
});

closeExpenseModalBtn.addEventListener('click', () => {
  closeExpenseModal();
});

removeExpenseBtn.addEventListener('click', () => {
  if (!editingBillId) return;
  const confirmed = confirm(state.language === 'zh' ? '確定要移除此支出嗎？' : 'Remove this expense?');
  if (!confirmed) return;
  const removedBillId = editingBillId;
  state.bills = state.bills.filter((bill) => bill.id !== removedBillId);
  state.settlementLogs = (state.settlementLogs || []).filter((log) => log.entryId !== removedBillId);
  saveState();
  editingBillId = null;
  closeExpenseModal();
  renderExpenseList();
});

closeSplitBillModalBtn.addEventListener('click', closeSplitBillModal);
cancelSplitBillBtn.addEventListener('click', closeSplitBillModal);
applySplitBillBtn.addEventListener('click', applyBillSplit);

splitBillModalOverlay.addEventListener('click', (event) => {
  if (event.target === splitBillModalOverlay) closeSplitBillModal();
});

expenseModalOverlay.addEventListener('click', (e) => {
  if (e.target === expenseModalOverlay) {
    closeExpenseModal();
  }
});

function openExpenseModal() {
  const bill = arguments[0] || null;
  editingBillId = bill?.id || null;
  expenseForm.reset();
  populateBillMemberOptions();
  populatePayerOptions(billPaidByInput, bill?.paidBy || '');
  populateExpenseCurrencyOptions(billExpenseCurrencyInput, getExpenseCurrency(bill?.expense) || getCurrencyForDestination(getCityForDate(bill?.date || getTripDays()[selectedDayIndex])));
  document.getElementById('expenseModalTitle').textContent = editingBillId ? (state.language === 'zh' ? '編輯支出' : 'Edit Expense') : 'Add Expense';
  document.getElementById('expenseSubmitBtn').textContent = editingBillId ? (state.language === 'zh' ? '儲存變更' : 'Save Changes') : 'Add Expense';
  removeExpenseBtn.textContent = state.language === 'zh' ? '移除支出' : 'Remove Expense';
  removeExpenseBtn.classList.toggle('hidden', !editingBillId);
  const days = getTripDays();
  const selectedDate = days[selectedDayIndex];
  if (bill) {
    document.getElementById('billTitle').value = bill.title || '';
    billCategoryInput.value = ['meal', 'transport', 'shopping', 'bills'].includes(inferBillCategory(bill))
      ? inferBillCategory(bill)
      : 'bills';
    document.getElementById('billDate').value = bill.date || '';
    document.getElementById('billTime').value = bill.time || '';
    document.getElementById('billAmount').value = getExpenseNumber(bill.expense);
    billPaidByInput.value = bill.paidBy || '';
    billSettledInput.checked = isMemberSettlement(bill, selectedBillMember === 'all' ? '' : selectedBillMember);
    populateMemberOptions(billMemberInput, bill.billMember || '');
    billPaymentMethodInput.value = bill.paymentMethod || 'cash';
    billCardNetworkInput.value = bill.cardNetwork || 'visa';
    billCardMarkupInput.value = bill.cardMarkup !== '' && isFinite(bill.cardMarkup)
      ? bill.cardMarkup
      : getCardMarkupForNetwork(billCardNetworkInput.value);
  } else if (selectedDate) {
    billSettledInput.checked = false;
    document.getElementById('billDate').value = selectedDate;
  }
  toggleCardFields(billPaymentMethodInput, billCardNetworkField, billCardMarkupField, billCardRateHint);
  expenseModalOverlay.classList.remove('hidden');
}

function closeExpenseModal() {
  expenseModalOverlay.classList.add('hidden');
}

expenseForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('billTitle').value.trim();
  const date = document.getElementById('billDate').value;
  const time = document.getElementById('billTime').value;
  const amount = normalizeExpenseValue(document.getElementById('billAmount').value.trim(), billExpenseCurrencyInput.value);

  if (!title || !amount) return;
  const existingBill = editingBillId ? state.bills.find((item) => item.id === editingBillId) : null;

  const billData = {
    title,
    category: billCategoryInput.value,
    date,
    time,
    expense: amount,
    paidBy: billPaidByInput.value,
    billMember: billMemberInput.value,
    settled: selectedBillMember === 'all' ? billSettledInput.checked : Boolean(existingBill?.settled),
    settledMembers: [],
    paymentMethod: billPaymentMethodInput.value,
    cardNetwork: billPaymentMethodInput.value === 'card' ? billCardNetworkInput.value : '',
    cardMarkup: billPaymentMethodInput.value === 'card' ? Number(billCardMarkupInput.value) || 0 : 0,
  };
  let savedBill;
  if (editingBillId) {
    const bill = existingBill;
    if (bill) {
      billData.settledMembers = bill.settledMembers || [];
      Object.assign(bill, billData);
      savedBill = bill;
    }
  } else {
    savedBill = { id: Date.now().toString(36) + Math.random().toString(36).slice(2), ...billData };
    state.bills.push(savedBill);
  }
  if (savedBill && selectedBillMember !== 'all') {
    setMemberSettlement(savedBill, selectedBillMember, billSettledInput.checked);
  }
  if (savedBill && selectedBillMember === 'all') {
    setAllSettlement(savedBill, billSettledInput.checked);
  }

  saveState();
  renderExpenseList();
  expenseForm.reset();
  editingBillId = null;
  closeExpenseModal();
});

// Receipt scanning removed — feature disabled per request

// helper to avoid HTML injection into details area
function escapeHtml(str) {
  return String(str || '').replace(/[&<>\"]/g, (s) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[s]));
}

if (destinationClockTimer) clearInterval(destinationClockTimer);
destinationClockTimer = setInterval(refreshDestinationClock, 60 * 1000);
init();
renderUserProfile();
initializeAccountGate();
