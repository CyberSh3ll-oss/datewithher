const MY_EMAIL = 'your-email@gmail.com'; // change this

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('A question for you')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function book(d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const store = PropertiesService.getScriptProperties();
    if (store.getProperty('date')) throw new Error('A date is already booked.');
    const start = new Date(d.date + 'T' + d.time + ':00');
    if (!(start > new Date())) throw new Error('Pick a time in the future.');
    if (!/^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/.test(d.email)) throw new Error('Check your email address.');
    const place = String(d.place).slice(0, 100);
    CalendarApp.getDefaultCalendar().createEvent('Our date ☕', start,
      new Date(start.getTime() + 2 * 3600000),
      { location: place, guests: d.email, sendInvites: true })
      .addPopupReminder(120);
    store.setProperties({ date: d.date, time: d.time, place: place, email: d.email });
    MailApp.sendEmail(MY_EMAIL, 'She said yes!', d.date + ' at ' + d.time + ', ' + place);
  } finally {
    lock.releaseLock();
  }
}

// Run this once from the editor.
function setup() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('remind').timeBased().everyDays(1).atHour(8).create();
}

function remind() {
  const p = PropertiesService.getScriptProperties().getProperties();
  const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  if (p.date !== today || p.sent) return;
  const when = 'at ' + p.time + ', ' + p.place;
  MailApp.sendEmail(p.email, 'Today’s the day',
    'Hey, today is our date. Are you ready for it? 😊\n\nSee you ' + when + '.\n\nVaishnav');
  MailApp.sendEmail(MY_EMAIL, 'Date today', 'Your date is today ' + when + '.');
  PropertiesService.getScriptProperties().setProperty('sent', 'yes');
}
