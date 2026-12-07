/*
  Settings for the port fuel choices survey.
  Edit the text between the quotes, then commit. Anything still in [square brackets]
  shows highlighted in yellow on the page, so it is easy to spot before the link goes out.
*/
window.SURVEY_CONFIG = {
  team: '[Dr. E. Bouhouras, University of the Aegean]',               // e.g. 'Dr A. Author, University of the Aegean'
  storage: '[secure server]',                       // e.g. 'a Google Sheet in the research team’s university account'
  retention: '[period]',                            // e.g. 'two years'
  ethics: '[Committee name, reference number, date]',
  contact: '[name, email, telephone]',
  email: 'ebouchouras@aegean.gr',                                        // address for replies sent by email when the website cannot send
  deadline: '[31 January 2027]',
  endpoint: 'https://script.google.com/macros/s/AKfycbx-rqdRQF1VmYa22r2cDIpBzomG86VTQDWnJHj1h11OPAKlkbLbXMlSJG_tgyZnjASCFQ/exec'                                      // Google Apps Script web-app URL, ending in /exec (see README)
};
