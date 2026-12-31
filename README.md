# CRM: Medical rep planner

A visit planner for one medical rep, in Arabic and English. Nothing to install or build.

**Open it:** https://ibrahimhe.github.io/CRM/

On Android, open the link in Chrome, then choose **Add to Home screen** and allow precise location.

## Try it first

Someone new sees a welcome in three short steps. **Settings > Welcome tour** shows it again.

The app opens with a sample list of invented doctors and three weeks of visits. Tick visits, edit entries and make reports in it: changes are saved, but kept apart from the real list, and its reports are marked as sample data. **Start with my list** opens the real list; **Settings > Backup, download and sample list > Try the sample list** goes back; **Reset sample** starts the sample again.

## Set up

1. **Start with my list**, then paste columns from Excel:
   - Doctors: name, class (A, B or C), hospital or clinic, area, city, specialty, then optionally the days they work (`Sun Tue`, `Sun-Thu`, `الأحد الثلاثاء`), morning or evening (`AM`, `PM`, `صباح`, `مساء`), and a phone number
   - Hospitals and referral clinics: name, area, city
   - Pharmacies: name, area, city, then optionally class, contact name, phone, and the hospital or centre they belong to
   - The city must be Khartoum or North Omdurman. Plain "Omdurman" counts as North Omdurman.
2. **Plan > Build the plan.** Defaults: up to 8 doctors, 4 pharmacies and 2 referral clinics a day; classes A and B at least twice a month, class C once a plan; a plan lasts 4 to 6 weeks. If the list is too long, A is kept first, then B, then C.

No list yet? Use **I'm at a new place** and **Register a doctor I'm visiting** to build it while working.

**Plan and grow.** Until the full plan is built, **Today** suggests one area each working morning: who is due there (A and B about every 15 days, C once a month) and how many new doctors there is room for. Other areas are one tap away. When the list can fill most of a month, the app offers **Build the full plan**.

## Every day

- **Do this now**, at the top of **Today**, always gives the next step: where to go, who to tick, what is missing, then the report. Missed visits are worked into the plan the next time it is opened in the morning. New doctors, unplanned visits and class changes update it straight away, and each doctor shows the date of the next visit.
- **Working in another area today?** changes today's tasks to the area you choose, or to the area of the nearest saved place with **Update tasks from my location**. Visits already made today stay, and replaced doctors go back into the rest of the plan. **Undo** puts the list back.
- **I'm here** records the arrival and, the first time, the place's location. **Check me in automatically** does this after a minute within 200 metres, while the page stays open.
- On Today only the place that matters now is open; the others are one line until tapped. The next step (**I'm here**, who is left to tick, the report) stays in a bar above the menu while its card is out of sight. A doctor's name opens their card, and the pencil on a finished visit opens its details.
- **Map of the day** opens a map with the day's places numbered in order. The streets come from OpenStreetMap when the map, or the card of a place with a saved location, is opened, so that service sees which part of the city is shown, but no names. Without internet the numbered places still show.
- **Choose on the map**, in the form of any hospital, clinic or pharmacy, sets or corrects its location: search for it by name, or move the map under the pin, then **Use this location** and **Save**. The search asks OpenStreetMap, only when **Search** is pressed, and sends just the words in the box. For a place it does not know, **Search in Google Maps** opens that app: press and hold on the place, copy the numbers, then **Paste numbers**. It needs internet; **Use my location** and typing the numbers do not. The card of a place shows it on a small map with **Edit location**.
- When everything is ticked, the card at the top sums up the day and sends the report. A visit gives a light vibration (on the website in Chrome, and in the Android app from version 2.5, which also is the first to show the streets on the maps).
- **Plan** shows the days as a calendar, one row a week, each with its main area. Tap a day for its doctors, then **Open this day**.
- Ticking a doctor asks which medicines you presented (first tap is the main product, second the reminder) how it went, a short note, and whether to come back on another day. Under a doctor not seen yet today, **Last time** shows the medicines, result and note of the last visit.
- **Not there**, under a doctor's name at the place you are in, records why (not there, too busy, on leave, place closed) and moves the visit to another day. It is not counted as a visit, and the report lists it.
- Explanations open the first time a part is seen, then wait behind its **?**. Language and hiding the explanations are in the settings button at the top.
- **Events and reminders** on Today (first when one is due) keeps presentations and promised visits until they are done. A doctor or place you link is added to that day's list. Phone notifications work only in the Android app.
- A hospital's or centre's own pharmacy is listed with its doctors: use **Add its pharmacy**. Class A pharmacies are planned twice, others once. A pharmacy's contact opens in WhatsApp.
- **Days they work**, in the doctor's form, keeps that doctor to those weekdays in the plan. None chosen means any day.
- **Time they work** is morning, evening or any time. When some doctors have a time, Today is split into Morning, Any time and Evening, and from 2 pm the next step skips the morning places.
- **Add another place or time** is for a doctor seen in two or three places, such as a hospital in the morning and a clinic in the evening. It is still one doctor with the same number of visits: the plan picks the place that suits the day's area, and each visit keeps the place it was made at.
- Use **Details** for AM/PM, products, remarks, orders and feedback.

## Reports

- With nothing recorded, the report says so and offers the last day with visits. The blank form is one tap away.
- **Send PDF** opens the phone's share menu (WhatsApp, Telegram, email). **Send as a message** sends the same report as text.
- **Company daily form:** Doctors, Pharmacy and Units for one day, on one A4 page.
- **Summary of a period:** totals, coverage by class and a daily log.

## Edit or delete

In **Lists**, choose a kind (doctors, pharmacies, visits...), narrow it by search, class or area, and tap any doctor or place to see its card (contact, where and when they work, last and next visit, latest visits), with **Edit** at the bottom. Recorded visits open for editing at once. **Add** holds a new doctor, a new place and pasting a list. Searching looks in every section at once. The line under the title says whether the list is saved online, and opens that part of Settings.

The round arrows at the top of every page show the same with a mark: a green tick is saved online, an amber exclamation mark needs attention, a grey dash is not connected or not sent yet. Tap them to sync now and look for a new version. **Undo** appears after a deletion.

## Files

- `index.html`: the page; `sw.js`: offline support. Both must stay in the main folder.
- `css/style.css`: the design
- `js/android.js`: used only inside the Android app (saving, printing, notifications, updates)
- `js/share.js`: makes the report PDF on the device and opens the share menu
- `js/planner.js`: builds the visit plan; `js/app.js`: screens, buttons and reports
- `icons/`, `manifest.webmanifest`: home screen icon and name

## Android app

The app runs these same files. It checks the `main` branch when it is opened, downloads a new version and uses it the next time the app comes to the front. If a version does not start properly, the app goes back to the one before. So **whatever is pushed to `main` reaches the phone**: test it on the website first. Only changes to the widget, the icon or phone permissions need a new APK.

Keep the folder together: `index.html` does not work without `css` and `js`.

## Your data

- Everything stays in the browser on that device, unless **Settings > Automatic copy to the developer** is switched on there with a connection code. It then sends the list and visits after each change, until **Stop sending** is pressed. Each device is saved in its own folder, under the name typed there. The code is a secret: never put it in this repository.
- Usage counts: while that connection is on, the app also sends how many times each page, button and form was used, the minutes it was open, and where an error happened. It never sends what was typed or any name with them. **Settings > Usage counts for the developer** turns them off and removes those not yet sent. The sample is not counted.
- Each phone or browser has its own list, unless the developer has given several devices to the same rep. Then they share one list online: only the records that changed are sent, visits from all devices are added together, and when the same record was changed on two devices the later change stays. A new phone gets the whole list back. Everything is saved on the device first, so the app works without internet. The sample list never leaves the device.
- Clearing the browser's data deletes it. Use **Settings > Backup, download and sample list > Back up everything** every week.
- Never add lists, reports, photos or backups to this repository: it is public.
- Do not record patient details.
