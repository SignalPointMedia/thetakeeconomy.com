// Builds a sign-up email in the visitor's own email app. Nothing is sent or stored by this page.
document.getElementById('signup-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = e.target;
  var want = f.querySelector('input[name="want"]:checked').value;
  var roles = Array.prototype.map.call(f.querySelectorAll('input[name="role"]:checked'), function (c) { return c.value; });
  var lines = ['Hi Colin,', '', 'I\u2019d like to ' + want + '.', ''];
  lines.push('Name: ' + f.name.value.trim());
  lines.push('City and state: ' + f.place.value.trim());
  if (roles.length) lines.push('Ways I could help: ' + roles.join(', '));
  if (f.note.value.trim()) { lines.push(''); lines.push(f.note.value.trim()); }
  var subject = want.indexOf('join') === 0 ? 'Aletheist Initiative \u2014 I want to join' : 'Aletheist Initiative \u2014 keep me updated';
  window.location.href = 'mailto:cmattis@signalpointmedia.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
});
