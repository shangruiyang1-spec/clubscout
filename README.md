# Clubscout

Students at the University of Waterloo often know when they’re free before they know which clubs to join. Clubscout brings event schedules and project links into one searchable directory in English and Simplified Chinese. Use the archive to see which two weeknights would have covered the most past events.

## Try it locally

Open `index.html` in a browser or serve the repository root with any static web server. No build step or API key is required.

1. In **Explore**, search for a club name or acronym. Choose free days, an arrival time and a departure time. Setting **Until** excludes events without a published end time.
2. Open a listing, check the source and save a session to **My plan**. Clubscout flags overlaps when both sessions have known start and end times. Export timed sessions as an iCalendar file.
3. If there are no upcoming matches, switch to **Past** or visit **Clubs & projects** for the organiser’s latest information.

For a reproducible example, open **Best nights**, select **CSC** and keep all weekdays available at 18:00. Wednesday and Thursday cover 17 of 30 qualifying starts. Deselect Wednesday and the best pair changes to Tuesday and Thursday, covering 16 of the same 30. Download the comparison as CSV.

## Data and implementation

The 18 December 2026 snapshot draws on public club pages, university calendars, WUSA and Wat2Do. **Best nights** uses a fixed archive of 60 listings, including 46 from the Computer Science Club. Historical patterns cannot predict future dates. Confirm registration, cancellations and capacity with the host.

Vanilla JavaScript separates scheduling logic in `schedule.js` from rendering in `app.js`. Dates use Waterloo time (`America/Toronto`). Bookmarks and language preferences stay in browser storage when available.

## Maintain and test

Update listings in `directory.js` and `campus.js`. Keep session IDs stable so existing bookmarks still resolve. Edit `csc.json` or `build-history.cjs` to change the archive. Rebuild and run the tests with Node.js 22 or later.

```sh
node build-history.cjs
node --test tests/*.cjs
```
