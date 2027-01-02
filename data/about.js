/* =====================================================================
   data/about.js — THE BELL'S POPUP ("About this building")
   This is the ONE place to change its words. Plain sentences.
     title ........... the popup's heading
     sections ........ each has: heading (leave '' for none), paragraphs, and optionally list (bullets)
                       **double stars** around words make them bold
     goDownHint ...... the quiet line after someone swipes DOWN and the lift rises
     topFloorHint .... the quiet line if someone swipes on the top floor
     serviceTag ...... the small gold word on the World Within box in Our Services
   The bell sits in the lift, top right, and appears when the lift doors open.
   Looks: css/theme.css.   Behaviour: js/about.js.
   ===================================================================== */
const PLNS_ABOUT = {
  buttonLabel: 'About this building',
  title: 'About This Building',
  goDownHint: 'To go down, use the lift control: the round logo.',
  topFloorHint: 'This is the top floor. To come down, use the lift control: the round logo.',
  serviceTag: 'Free',
  sections: [
    { heading: 'What this space represents', paragraphs: [
      'This is a virtual building: a space where the people I connect and do business with can experience what we stand for.',
      'At the heart of it is a simple principle: **No justification for lack of love.**',
      'No exploitation, no forced participation, no taking advantage of one another, and no taking what belongs to someone else.',
      'It\u2019s my way of giving connection some structure.',
      'Not everyone has to agree or participate. That\u2019s the beauty of choice. If what we stand for resonates with you, you\u2019re welcome. If it doesn\u2019t, no hard feelings.'
    ] },
    { heading: 'Harmony: both sides gain', paragraphs: [
      'We all exist within something that nobody here created. Call it the universe, life, existence, or whatever word is yours. Everyone knows we are inside it.',
      'I believe a connection where one side keeps gaining and the other does not is a connection set up to fall apart, because what we all exist within does not support it.',
      'Coexisting needs harmony. Harmony needs both sides to gain and to feel good about it. Without that, we are only tolerating each other.',
      'This is not special wisdom. It is common sense, and it is what lets businesses and communities grow instead of pulling each other down.'
    ] },
    { heading: 'Before you enter: Stillness', paragraphs: [
      'Stillness is intentional here.',
      'Before the gate opens, you\u2019re invited to pause and allow yourself a moment of stillness.',
      'This isn\u2019t about rushing into another experience. It\u2019s about becoming present enough to experience what you\u2019re entering.',
      'Take your time. Let your heart arrive first.'
    ] },
    { heading: 'Everyone is welcome', paragraphs: [
      'Inclusion matters here. Nobody is shut out for who they are.',
      'We recognise the beauty of diversity and individual expression. What we don\u2019t support is exploitation, hate, discrimination, coercion or taking advantage of one another.',
      'Everything in this building is an invitation, not an obligation. You\u2019re free to explore, participate, connect or leave at any time.'
    ] },
    { heading: 'Membership: Connection by choice', paragraphs: [
      'Membership is simply an opportunity to express how you\u2019d like to connect, support, contribute or collaborate, or even bring a job or project my way.',
      'It\u2019s not an obligation, and it\u2019s not an acceptance test.',
      'It\u2019s about understanding how we can connect in ways that allow both sides to increase without anyone having to lose themselves in the process.'
    ] },
    { heading: 'How to move around', paragraphs: [
      'This is an elevator experience, not an ordinary scrolling website.'
    ], list: [
      '**To go up:** Swipe down to travel up one floor.',
      '**To come down:** Open the elevator controls (tap the round logo) and select the floor you wish to visit.',
      '**To explore the wings:** Each floor has a left wing and a right wing. Use the arrows at the edges or swipe sideways to explore.',
      '**To explore a project:** Tap Explore to discover more about it.',
      '**To change the atmosphere:** Use the sun and moon control at the top left to switch between light and dark themes.'
    ], after: [
      'Take your time. There is no need to rush through the building.'
    ] },
    { heading: 'What you\u2019ll find inside', paragraphs: [
      '**World Within \u2014 Second Floor, Right Wing**',
      'A space for creative interaction and expression.',
      '**97 Art Galaxy \u2014 Second Floor, Left Wing**',
      'A showcase of creative work I\u2019ve done. You can also access it through World Within.',
      'The elevator also provides access to our services, membership and announcements.',
      'For a closer look at what is offered, explore the Services section.'
    ] },
    { heading: '', paragraphs: [
      'I wanted to build the kind of space I\u2019d love to see people connect through.',
      '**Be the change you want to see in the world. Literally.** \uD83E\uDD23\uD83D\uDC97'
    ] }
  ]
};
