PATCH v20  (includes everything from v19, so you can skip v19 if you did not upload it)

UPLOAD / REPLACE these 13 files (same folders). Uploading over a file with the same name replaces it. Delete nothing.
  index.html
  css/popup.css      css/wings.css      css/theme.css  (NEW)
  js/wings.js        js/lift-control.js js/entrance.js js/menu.js js/about.js
  js/still.js (NEW)  js/theme.js (NEW)
  data/about.js      data/still.js (NEW)

WHAT EACH NEW FILE CONTROLS
  data/still.js   the stillness notice over the gate: its two lines, how long it stays, the warning mark
  data/about.js   the words behind the bell, the "go down" hint, the small gold FREE tag
  css/theme.css   the stillness card, the bell, the light/dark switch, the dark colours
  js/theme.js     light / dark (remembered in the visitor's own browser)

NOT TOUCHED: data/copy.js (timings stay yours), data/footer.js, data/projects.js, data/floors.js,
  data/joinform.js, data/popups.js, data/announcements.js, js/footer.js, all other css.

NOTHING TO EDIT BY HAND. Two OPTIONAL one-liners:
  1) data/announcements.js : add this line inside the list, to get a tappable marquee tag that takes people to floor 2 (World Within):
       { text: 'One free graphic design for every connection', floor: '2' },
  2) data/copy.js : the brighter colour circles (only if you have not already added them):
       swatches: ['#C8A96A', '#E0457B', '#F2602F', '#F5B800', '#2FB36D', '#12A6B8', '#2F7DE1', '#7B4FD6', '#C13BB0'],

IF THE PAGE LOOKS UNCHANGED: your browser is showing old files. In index.html change every ?v=20 to ?v=21 and upload it again.
