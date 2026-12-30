/* =====================================================================
   data/about.js — THE BELL'S POPUP ("About this building")
   This is the ONE place to change its words. Plain sentences.
     title ........ the popup's heading
     sections ..... each has a heading (leave '' for none) and paragraphs
     goDownHint ... the quiet line that appears after someone swipes UP in the lift
     serviceTag ... the small gold word on the highlighted World Within box in Our Services
   The bell sits in the lift, top right, and appears when the lift doors open.
   Looks: css/theme.css (block "BELL").   Behaviour: js/about.js.
   ===================================================================== */
const PLNS_ABOUT = {
  buttonLabel: 'About this building',
  title: 'About this building',
  goDownHint: 'To go down, use the lift control: the round logo.',
  serviceTag: 'Free',
  sections: [
    { heading: 'What we offer', paragraphs: [
      'For every new connection I offer one free graphic design, through World Within on the second floor, right wing. The Gift of Remembrance is free too, and so is the beginner level. Anything beyond that is by choice and by agreement.'
    ] },
    { heading: 'How to move around', paragraphs: [
      'Swipe up to go up one floor. To come down, use the lift control: tap the round logo at the bottom of the lift and choose a floor. Coming down is meant to be intentional, and the lift is also where you will find our services, membership and announcements.',
      'Each floor has a left wing and a right wing. On a phone, tap the arrow at the edge (or swipe sideways) to open a wing. Tap Explore to read about a project. Use the sun and moon button, top left, to choose light or dark.'
    ] },
    { heading: 'About this building', paragraphs: [
      'This is a virtual building: a space where the people I connect and do business with can see what we stand for. No justification for lack of love. No exploitation, no forced participation, no taking advantage of one another.',
      'It is my way of giving connection some structure. Not everyone has to agree or take part. That is the beauty of choice. If what we stand for resonates with you, you are welcome. If it does not, no hard feelings.'
    ] },
    { heading: 'Everyone is welcome to look around', paragraphs: [
      'Inclusion matters here. Nobody is shut out for who they are. What we do not support is the promotion of negativity. Everything in this building is a choice, and you can leave at any time.'
    ] },
    { heading: 'Membership', paragraphs: [
      'Membership is simply a chance to say how you would like to connect, support, contribute or collaborate, or even bring a job or project my way. It is not an obligation, and it is not an acceptance test.'
    ] },
    { heading: 'What you will find', paragraphs: [
      'World Within is on the second floor, in the right wing. 97 Art Galaxy is in the left wing, and shows creative work I have done. You can also reach it through World Within.'
    ] },
    { heading: '', paragraphs: [
      'I built the kind of space I would love to see people connect through. Be the change you want to see in the world.'
    ] }
  ]
};
