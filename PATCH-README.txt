PATCH v21  (goes on top of v20. You need v20 uploaded first.)

UPLOAD / REPLACE these 5 files (same folders). Delete nothing.
  index.html
  css/theme.css
  js/lift-control.js
  js/about.js
  data/about.js

WHAT CHANGED
  Lift:    SWIPE DOWN now takes the lift UP one floor. Swiping up does nothing.
           On the top floor a quiet line says so and how to come down.
           The page no longer pulls down to refresh, so a swipe down in the lift is a lift move.
  Bell:    the red circle is 40px (the touch area stays 48px), with a much softer slow glow.
  Switch:  shows a MOON in light mode and a bright golden SUN in dark mode (what a tap will give you).
  Stars:   the little stars rising in your colour are bigger and clearer, still slow and calm.
  About:   the new words (from the text you loved) plus a new section, "Harmony: both sides gain".
           Words live in data/about.js. **double stars** make bold.

NOT TOUCHED: data/copy.js, data/floors.js, data/projects.js, data/footer.js, data/popups.js, data/announcements.js,
  the lift pictures (morning / afternoon / evening / night) and all other files.

IF THE PAGE LOOKS UNCHANGED: your browser shows old files. Change every ?v=21 to ?v=22 in index.html and upload it again.
