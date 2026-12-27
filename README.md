# CRM: Medical rep planner

A visit planner for one medical rep, in Arabic and English. Nothing to install or build.

**Open it:** https://ibrahimhe.github.io/CRM/

On Android, open the link in Chrome, then choose **Add to Home screen** and allow precise location.

## Try it first

The app opens with a sample list of invented doctors and three weeks of visits. Tick visits, edit entries and make reports in it: changes are saved, but kept apart from the real list, and its reports are marked as sample data. **Start with my list** opens the real list; **Lists > Backup, download and sample list > Try the sample list** goes back; **Reset sample** starts the sample again.

## Set up

1. **Start with my list**, then paste columns from Excel:
   - Doctors: name, class (A, B or C), hospital or clinic, area, city, specialty
   - Pharmacies, hospitals and referral clinics: name, area, city
   - The city must be Khartoum or North Omdurman. Plain "Omdurman" counts as North Omdurman.
2. **Plan > Build the plan.** Defaults: up to 8 doctors, 4 pharmacies and 2 referral clinics a day; classes A and B at least twice a month, class C once a plan; a plan lasts 4 to 6 weeks. If the list is too long, A is kept first, then B, then C.

No list yet? Use **I'm at a new place** and **Register a doctor I'm visiting** to build it while working.

## Every day

- **Do this now**, at the top of **Today**, always gives the next step: where to go, who to tick, what is missing, then the report. Missed visits are worked into the plan the next time it is opened in the morning. New doctors, unplanned visits and class changes update it straight away, and each doctor shows the date of the next visit.
- **Working in another area today?** changes today's tasks to the area you choose, or to the area of the nearest saved place with **Update tasks from my location**. Visits already made today stay, and replaced doctors go back into the rest of the plan. **Undo** puts the list back.
- **I'm here** records the arrival and, the first time, the place's location. **Check me in automatically** does this after a minute within 200 metres, while the page stays open.
- Tick each visit, then use **Details** for AM/PM, products, remarks, orders and feedback.

## Reports

- **Company daily form:** Doctors, Pharmacy and Units for one day, on one A4 page.
- **Summary of a period:** totals, coverage by class and a daily log.

## Edit or delete

In **Lists**, tap any doctor, place or recorded visit. **Undo** appears after a deletion.

## Files

- `index.html`: the page; `sw.js`: offline support. Both must stay in the main folder.
- `css/style.css`: the design
- `js/planner.js`: builds the visit plan; `js/app.js`: screens, buttons and reports
- `icons/`, `manifest.webmanifest`: home screen icon and name

Keep the folder together: `index.html` does not work without `css` and `js`.

## Your data

- Everything stays in the browser on that device. Nothing is uploaded and devices do not sync.
- Clearing the browser's data deletes it. Use **Lists > Backup, download and sample list > Back up everything** every week.
- Never add lists, reports, photos or backups to this repository: it is public.
- Do not record patient details.
