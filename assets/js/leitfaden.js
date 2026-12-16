// Checklisten zum Abhaken. Die Häkchen bleiben nur im Browser der lesenden Person gespeichert.
(function () {
  var boxen = Array.from(document.querySelectorAll('.task-list-item-checkbox'));
  if (boxen.length) {
    var name = 'checkliste:' + location.pathname, stand = {};
    try { stand = JSON.parse(localStorage.getItem(name)) || {}; } catch (e) {}
    var sichern = function () { try { localStorage.setItem(name, JSON.stringify(stand)); } catch (e) {} };
    boxen.forEach(function (box) {
      var text = box.closest('li').textContent.trim();
      box.disabled = false;
      box.checked = !!stand[text];
      box.setAttribute('aria-label', text);
      box.addEventListener('change', function () {
        if (box.checked) stand[text] = 1; else delete stand[text];
        sichern();
      });
    });
    var knopf = document.createElement('button');
    knopf.className = 'btn checkliste-leeren';
    knopf.textContent = 'Alle Häkchen entfernen';
    knopf.addEventListener('click', function () {
      stand = {}; sichern();
      boxen.forEach(function (box) { box.checked = false; });
    });
    var listen = document.querySelectorAll('ul.task-list, ul.contains-task-list');
    (listen.length ? listen[listen.length - 1] : boxen[boxen.length - 1].closest('ul')).after(knopf);
  }
  // Texte, die das Theme nur auf Englisch mitbringt
  var sprung = document.querySelector('.skip-to-main');
  if (sprung) sprung.textContent = 'Zum Inhalt springen';
  var menue = document.getElementById('menu-button');
  if (menue) menue.setAttribute('aria-label', 'Menü');
})();
