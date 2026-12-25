/* The "try a tweak" demo on the VOIDTUNE page. Names, keys and values are copied from
 * VOIDTUNE.WinUI/Services/TweakCatalog.cs; "before" is what the app's undo leaves behind. */
(function () {
  'use strict';
  var NOT_SET = 'not set';
  var tweaks = [
    { name: 'Disable Windows Recall', tier: 'Safe', text: 'Stops Windows from taking and analysing screenshots of what you do, on PCs that have the feature.', edits: [
      ['HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\WindowsAI', 'AllowRecallEnablement', NOT_SET, '0'],
      ['HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\WindowsAI', 'DisableAIDataAnalysis', NOT_SET, '1'] ] },
    { name: 'Disable Web Search', tier: 'Safe', text: 'Removes Bing results from the Start menu, so it only searches your PC.', edits: [
      ['HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Search', 'BingSearchEnabled', '1', '0'],
      ['HKCU\\Software\\Policies\\Microsoft\\Windows\\Explorer', 'DisableSearchBoxSuggestions', NOT_SET, '1'] ] },
    { name: 'Edge Background Off', tier: 'Safe', text: 'Stops Edge from starting with Windows and staying open after you close it.', edits: [
      ['HKLM\\SOFTWARE\\Policies\\Microsoft\\Edge', 'StartupBoostEnabled', NOT_SET, '0'],
      ['HKLM\\SOFTWARE\\Policies\\Microsoft\\Edge', 'BackgroundModeEnabled', NOT_SET, '0'] ] },
    { name: 'Menu Delay = 0', tier: 'Safe', text: 'Opens submenus at once. Windows normally waits 400 milliseconds.', edits: [
      ['HKCU\\Control Panel\\Desktop', 'MenuShowDelay', '400', '0'] ] },
    { name: 'HW GPU Scheduling', tier: 'Extreme', text: 'Lets the graphics card manage its own work queue. It helps some PCs and makes others stutter, so test it. Needs a restart.', edits: [
      ['HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers', 'HwSchMode', '1', '2'] ] }
  ];
  var picks = document.getElementById('picks'), panel = document.getElementById('panel');
  if (!picks || !panel) return;

  function el(tag, text, className) {
    var node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function show(index) {
    tweaks.forEach(function (t, i) {
      t.button.setAttribute('aria-pressed', String(i === index));
      t.button.lastChild.textContent = t.on ? 'Applied' : '';
    });
    var t = tweaks[index], list = el('ul', null, 'edits');
    t.edits.forEach(function (e) {
      var item = el('li'), value = el('span', e[1] + ' = ', 'val');
      item.append(el('span', e[0], 'path'), value);
      if (t.on) value.append(el('s', e[2]), el('b', e[3]));
      else value.append(e[2]);
      list.append(item);
    });
    var action = el('button', t.on ? 'Undo' : 'Apply', 'btn cut');
    action.type = 'button';
    action.addEventListener('click', function () {
      t.on = !t.on;
      show(index);
      panel.querySelector('button').focus();
    });
    var row = el('div', null, 'row');
    row.append(action);
    panel.replaceChildren(el('h3', t.name), el('p', t.text), el('p', t.tier + ' tier. ' + (t.on ? 'The registry now says:' : 'The registry says:')), list, row);
  }

  tweaks.forEach(function (t, i) {
    t.button = el('button', t.name);
    t.button.type = 'button';
    t.button.append(el('span', '', 'state'));
    t.button.addEventListener('click', function () { show(i); });
    picks.append(t.button);
  });
  show(0);
})();
