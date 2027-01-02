# My 2027 planner

A planner for the year that runs in the browser, with a small 3D room that grows as you keep your plans.

**Live page:** https://planner-2027-rust.vercel.app

## What is inside

- **Today and the week:** a week strip with time estimates, fitting to-dos into free time, an "I overslept" button, a small timer and colour coding.
- **The year:** one square for each day, and weekly habits.
- **Habits:** a tree for each habit in the orchard, which grows with the habit and never shrinks.
- **School:** courses, class times, deadlines and grades, and money that comes in.
- **Things to join and the job tracker:** opportunities with apply, follow-up and hear-back dates, plus career resources.
- **Focus flights:** pick a length, fly to a city that far away, and tear the boarding pass.
- **Journal, weekly review, note templates, vision board, Health and the piggy bank.**
- **My room:** a living 3D room with a character you can dress, and views out of the window that change with the time of day.
- **Bring in other planners:** a Dayfold backup first, then calendars and lists. It only adds, so bringing the same file in twice changes nothing.

## Where your data lives

Plans are saved in the browser. When the page runs as a claude.ai artifact, it also syncs between devices through claude.ai's storage. Photos stay in the browser's own database.

## Run it

There is nothing to build. Run `python3 -m http.server` in this folder and open http://localhost:8000.

## Files

| File | What it holds |
| --- | --- |
| `index.html`, `app.css` | The page and its look |
| `core.js` | Saved state, syncing, undo, photos and reading typed dates |
| `app.js`, `pages.js` | Start-up, actions, and drawing each page |
| `day.js`, `week.js`, `scene.js` | The day, the week and the year |
| `extra.js`, `plus.js`, `school.js`, `job.js`, `jobs.js` | Journal, review, vision board, Health, piggy bank, school and jobs |
| `tree.js`, `orchard.js` | Habit trees |
| `fly.js`, `geo.js` | Focus flights and the map |
| `room.js`, `me.js`, `guy.js`, `hair.js`, `looks.js`, `style.js`, `food.js`, `views.js`, `views/` | The 3D room, the character and the window views |
| `bring.js` | Bringing in other planners |
| `three.min.js` | three.js, for the 3D room |

Map data comes from Natural Earth and airports from OurAirports, both in the public domain.
