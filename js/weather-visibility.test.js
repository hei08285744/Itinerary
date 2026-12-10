const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/app.js`, 'utf8');
const markup = fs.readFileSync(`${__dirname}/../index.html`, 'utf8');
const styles = fs.readFileSync(`${__dirname}/../css/style.css`, 'utf8');
const start = source.indexOf('function setTodayCardVisible(');
const end = source.indexOf('\nlet showTodayCard', start);

function setup(storedValue = null) {
  const saved = new Map(storedValue === null ? [] : [['mytinerary-weather-forecast-enabled', storedValue]]);
  const context = vm.createContext({
    todayCardToggle: { checked: true },
    todayCardSection: { hidden: false },
    TODAY_CARD_ENABLED_KEY: 'mytinerary-weather-forecast-enabled',
    localStorage: {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, value),
    },
    console: { warn: () => {} },
  });
  vm.runInContext(source.slice(start, end), context);
  return { context, saved };
}

test('today overview switch uses the existing accessible switch style and is translated', () => {
  assert.match(markup, /id="todayCardToggle" type="checkbox" role="switch" aria-labelledby="todayCardLabel"/);
  assert.match(markup, /id="todayCard" class="today-badge"/);
  assert.match(markup, /id="todayCardSection" class="greeting-card app-view"/);
  assert.match(source, /key === 'todayCard'.*'今日摘要'.*"Today's summary"/);
  assert.match(styles, /\.greeting-card\[hidden\]\s*\{\s*display:\s*none;/);
  assert.match(styles, /body\[data-active-view='itinerary'\] \.greeting-card\s*\{\s*margin:\s*0 1rem 0;/);
});

test('today card defaults to visible and restores a saved hidden preference', () => {
  const visible = setup();
  assert.equal(visible.context.todayCardToggle.checked, true);
  assert.equal(visible.context.todayCardSection.hidden, false);

  const hidden = setup('false');
  hidden.context.setTodayCardVisible(false);
  assert.equal(hidden.context.todayCardToggle.checked, false);
  assert.equal(hidden.context.todayCardSection.hidden, true);
});

test('hiding the today card updates only the local preference', () => {
  const { context, saved } = setup();
  context.setTodayCardVisible(false, true);
  assert.equal(context.todayCardToggle.checked, false);
  assert.equal(context.todayCardSection.hidden, true);
  assert.equal(saved.get('mytinerary-weather-forecast-enabled'), 'false');
});