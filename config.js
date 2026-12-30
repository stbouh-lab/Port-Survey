/*
  Settings for the port fuel choices survey.
  Edit the text between the quotes, then commit. Do not type a straight apostrophe (') inside the text.
  Until "approval" is filled in, the page accepts no replies and says that replies open after approval.
*/
window.SURVEY_CONFIG = {
  email: 'hethan@aegean.gr',     // contact address
  email2: 'stbouch@hotmail.com', // second contact address
  deadline: '15 February 2027',
  endpoint: 'https://script.google.com/macros/s/AKfycbx-rqdRQF1VmYa22r2cDIpBzomG86VTQDWnJHj1h11OPAKlkbLbXMlSJG_tgyZnjASCFQ/exec',
  publication: '',       // link to the published article, once available (starts with https://)
  approval: '',          // after approval, e.g. 'decision no. 12/2027, 20 January 2027'
  requireApproval: true, // keep true: no replies are accepted before approval
  emailFallback: false   // if the page cannot send, ask to try again; never ask for answers by e-mail
};
