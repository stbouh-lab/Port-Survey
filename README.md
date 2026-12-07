# Port fuel choices survey

Online questionnaire for port authorities on choices between alternative marine fuels
(University of the Aegean). Parts A–F with live AHP consistency checks; replies are
written to a Google Sheet.

- `index.html`: the questionnaire (one page, no build step)
- `config.js`: the settings you edit: names, ethics approval, contact, deadline, and the address replies are sent to
- `apps-script/Code.gs`: the small Google Apps Script that receives replies and writes them to the Sheet

## Set-up

### 1. Create the Sheet that receives replies (about 5 minutes)

1. Open <https://sheets.new> and name the sheet, for example *Port fuel survey replies*.
2. Choose **Extensions → Apps Script**. Delete what is in `Code.gs`, paste the contents of
   [`apps-script/Code.gs`](apps-script/Code.gs), and save.
3. Choose **Deploy → New deployment**, click the gear icon and pick **Web app**.
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**
4. Click **Deploy** and authorise. Google warns that the app is unverified because you wrote it:
   choose **Advanced → Go to … (unsafe)** to continue.
5. Copy the **Web app URL** (it ends in `/exec`). Open it in a browser: it should show
   `{"ok":true,"service":"port-fuel-survey",…}`.

If your university account does not offer *Anyone* under *Who has access*, the university
blocks public web apps; use another Google account the research team controls.

### 2. Fill in `config.js`

Paste the URL into `endpoint`, and replace the bracketed placeholders (author, storage,
retention period, ethics approval, contact, deadline). You can edit the file directly on
GitHub with the pencil icon.

### 3. Switch on GitHub Pages

**Settings → Pages → Build and deployment**: *Source* **Deploy from a branch**, *Branch*
**main**, folder **/ (root)**, then **Save**. After a minute the survey is live at
<https://stbouh-lab.github.io/Port-Survey/>.

### 4. Test

Open the survey, answer a few questions, tick the consent box and send from the last page.
A row should appear in the *Replies* tab of the Sheet within seconds. Delete your test rows
before fieldwork.

## What respondents see when sending

- If the Sheet answers, their reply is stored and they get a reference number.
  Sending again after changing answers replaces their own row.
- If it cannot be reached (no `endpoint`, a firewall, no connection), the page offers a file
  to download and a code to copy, to email to the address in `config.js`.

## The data

One row per reply: every answer (labels for options; pairwise answers coded −9 to 9, where
a positive *k* means the first-named item is *k* times more important or better, −*k* the
second-named, 1 equal), each reply's criteria weights, fuel priorities, consistency ratios,
time spent per part, and the full reply as JSON in `raw_json`.

For the aggregated results (AIP weights, fuel priorities, commit or wait, the Part B check
of the retained pairs), download the Sheet as CSV (**File → Download → CSV**) and choose
that file under *Add replies* in the research team's Replies view.

## Privacy notes

- Replies are stored in the Google account that owns the Sheet. Make sure the information
  text (`storage`, `retention`) says so, and that this matches your ethics approval and
  your university's GDPR guidance.
- The page is not listed by search engines (`noindex`), but anyone with the link can open it.
- The web-app URL is public in `config.js`. The script accepts only well-formed replies
  with consent ticked; check the Sheet for odd rows during fieldwork.
- If you change `Code.gs` later: **Deploy → Manage deployments → Edit → Version: New
  version**. The URL stays the same.
