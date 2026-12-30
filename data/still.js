/* =====================================================================
   data/still.js — THE STILLNESS NOTICE (shown over the gate, before it opens)
   It fades in while the seal is already breathing on the gate, stays a few seconds, then fades.
   It takes no extra time: it sits inside the time the seal already waits
   (data/copy.js -> timings -> sealBreatheBeforeFade). If you ever shorten that wait below
   minShow, the notice is given minShow so the words can be read.
     mark ..... the small gold warning sign above the words: true or false
     head ..... the bold line
     sub ...... the softer line under it
     minShow .. the least time (milliseconds) the notice stays, fade-in and fade-out included
     fade ..... milliseconds to fade in, and again to fade out
   Looks: css/theme.css (block "STILLNESS NOTICE").   Behaviour: js/still.js.
   ===================================================================== */
const PLNS_STILL = {
  mark: true,
  head: 'ENTER THROUGH STILLNESS.',
  sub:  'Before the world within reveals itself, become present with the silence within you.',
  minShow: 3200,
  fade: 700
};
