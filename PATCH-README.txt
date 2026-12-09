PATCH v16 - visitor counting (GoatCounter) + optional count in the footer
REPLACE these 3 files:  index.html, js/footer.js, css/footer.css
DO NOT replace data/footer.js (it holds YOUR addresses). Instead add ONE block to it:

  Open data/footer.js. Find the line that starts   copyright:
  Paste this block on a new line directly ABOVE it:

  stats: { goatcounter: 'YOURACCOUNTNAME', showCount: true, label: 'visitors' },

  YOURACCOUNTNAME = the account name you chose when signing up (the part before .goatcounter.com).
  showCount: false = count visits privately, show nothing in the footer.
  Until you put your account name there, nothing is counted and nothing shows.

ALSO in GoatCounter: Settings -> tick "Allow adding visitor counts on your website" (needed for the footer number).
The footer number is cached up to 4 hours by GoatCounter, so it updates slowly.
