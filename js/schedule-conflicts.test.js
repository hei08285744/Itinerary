const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(`${__dirname}/app.js`, 'utf8');
const styles = fs.readFileSync(`${__dirname}/../css/style.css`, 'utf8');
const start = source.indexOf('function getScheduleConflicts(');
const end = source.indexOf('function findScheduleAutoFixTime', start);

function getConflicts(activities) {
  const context = vm.createContext({
    getActivityOpeningWindows: (activity) => activity.closed ? [] : null,
    parseOpeningTimeToMinutes: (time) => {
      const [hours, minutes] = time.split(':').map(Number);
      return hours * 60 + minutes;
    },
    activities,
  });
  vm.runInContext(source.slice(start, end), context);
  return context.getScheduleConflicts(activities);
}

test('completed stops do not create or contribute to schedule conflicts', () => {
  const completed = { id: 'done', title: 'Completed stop', date: '2026-12-10', time: '09:00', completed: true };
  const pending = { id: 'next', title: 'Pending stop', date: '2026-12-10', time: '09:30' };

  assert.equal(getConflicts([completed, pending]).length, 0);
  assert.equal(getConflicts([{ ...completed, closed: true }]).length, 0);
});

test('pending stops still report close-together schedule conflicts', () => {
  const first = { id: 'first', title: 'First stop', date: '2026-12-10', time: '09:00' };
  const second = { id: 'second', title: 'Second stop', date: '2026-12-10', time: '09:30' };

  const conflicts = getConflicts([first, second]);
  assert.equal(conflicts.length, 1);
  assert.equal(conflicts[0].type, 'overlap');
  assert.equal(conflicts[0].activity.id, first.id);
  assert.equal(conflicts[0].other.id, second.id);
});

test('completion changes refresh the active day conflict count', () => {
  const handlerStart = source.indexOf("completionToggle.addEventListener('click', () => {", source.indexOf('function renderItineraryForSelectedDay'));
  const handlerEnd = source.indexOf('\n    });', handlerStart);
  assert.match(source.slice(handlerStart, handlerEnd), /renderScheduleConflictAlerts\(activities\);/);
});

test('disabled conflict support sets a hard hidden state', () => {
  const alertClasses = new Set();
  const alert = {
    hidden: false,
    classList: {
      add: (value) => alertClasses.add(value),
      remove: (value) => alertClasses.delete(value),
      contains: (value) => alertClasses.has(value),
      toggle: (value, enabled) => enabled ? alertClasses.add(value) : alertClasses.delete(value),
    },
  };
  const context = vm.createContext({
    scheduleConflictAlerts: alert,
    scheduleConflictSummary: { setAttribute: () => {} },
    scheduleConflictCount: {},
    scheduleConflictPanel: { hidden: false, replaceChildren: () => {} },
    scheduleConflictPanelOpen: true,
    state: { conflictResolutionAssistance: false },
    restoreScheduleConflictSummary: () => {},
  });
  const renderStart = source.indexOf('function renderScheduleConflictAlerts(');
  const renderEnd = source.indexOf('function renderItineraryForSelectedDay', renderStart);
  vm.runInContext(source.slice(renderStart, renderEnd), context);
  context.renderScheduleConflictAlerts([]);

  assert.equal(alert.hidden, true);
  assert.equal(alertClasses.has('hidden'), true);
  assert.match(styles, /\.schedule-conflict-alerts\[hidden\]\s*\{\s*display:\s*none\s*!important;/);
});

test('the gap between Today summary and itinerary controls stays compact', () => {
  assert.match(styles, /body\[data-active-view='itinerary'\] \.itinerary-activity-list\s*\{\s*margin:\s*0;\s*padding:\s*0\.25rem 1rem 1\.25rem;/);
});