---

title: "How it works"
date: 2026-12-10 09:00 UTC
tags: articles
description: "How the timetables on this site are made, how to read the train charts, and where to find the code."
---

# How it works

Every timetable on this site comes from an open-source scheduling model. The code and data are [on GitHub](https://github.com/seocahill/maightro) under the Unlicense, so anyone can check or re-run the results.

**In short:** Irish Rail's published timetable goes in, along with a description of the track. A constraint solver works out the best timetable each option allows. The website shows the result next to today's trains.

## Reading the train charts

These charts show every train between Ballina and Westport across one Thursday, today and with each option. Railway planners call this a time-distance or "string line" chart. The [timetable page](/timetable.html) shows the same chart for whichever option you pick.

<div class="not-prose my-6 grid gap-6">
<figure>
<figcaption class="mb-1 font-bold">Today</figcaption>
<svg data-marey="today" class="chart block h-auto w-full" viewBox="0 0 600 300" role="img" aria-label="Time-distance chart of today's trains between Ballina and Westport"></svg>
</figure>
<figure>
<figcaption class="mb-1 font-bold">Do-minimum: the same trips, re-timed</figcaption>
<svg data-marey="do-min" class="chart block h-auto w-full" viewBox="0 0 600 300" role="img" aria-label="Time-distance chart of the do-minimum between Ballina and Westport"></svg>
</figure>
<figure>
<figcaption class="mb-1 font-bold">Option 1a: the re-timed Ballina train</figcaption>
<svg data-marey="1a" class="chart block h-auto w-full" viewBox="0 0 600 300" role="img" aria-label="Time-distance chart of Option 1a between Ballina and Westport"></svg>
</figure>
<figure>
<figcaption class="mb-1 font-bold">Option 1a with a Manulla loop</figcaption>
<svg data-marey="1a-loop" class="chart block h-auto w-full" viewBox="0 0 600 300" role="img" aria-label="Time-distance chart of Option 1a with a Manulla loop between Ballina and Westport"></svg>
</figure>
<figure>
<figcaption class="mb-1 font-bold">Option 2: direct trains, with a Manulla loop</figcaption>
<svg data-marey="2" class="chart block h-auto w-full" viewBox="0 0 600 300" role="img" aria-label="Time-distance chart of Option 2 between Ballina and Westport"></svg>
</figure>
</div>

How to read them:

- **Across** is the time of day, from 05:00 to 23:30. **Down** is the line, with Ballina at the top and Westport at the bottom.
- **Each sloping line is one train.** A line going down is travelling towards Westport; a line going up is travelling towards Ballina. The steeper the line, the faster the train.
- **Blue lines** are the Dublin–Westport trains, which pass Manulla on their way between Claremorris and Westport. **Green lines** are the Ballina railcar. In today's timetable, the do-minimum and Option 1a it runs between Ballina and Manulla; in Option 2 it also runs on to Castlebar and Westport. **Red lines** are new railcar trips. **Grey dashed lines** are the Thursday freight trains on the Ballina branch, which turn off at Manulla towards Claremorris.
- **A connection** is where a green line and a blue line meet at Manulla within a few minutes of each other. Every option keeps every connection today's timetable makes, and the do-minimum and Option 1a add more.
- **Single track.** Two trains can only pass each other at a station with a loop. On the chart, lines going opposite ways may only cross at those stations. A thicker Manulla line marks an option with a loop there, which lets the Ballina train wait for a Dublin train while another train passes, and run on to Castlebar and Westport.

<script src="/javascripts/maytro.js" defer></script>
<script src="/javascripts/charts.js" defer></script>

## The model

| Part | What it is | Code |
|---|---|---|
| Timetable data | Irish Rail GTFS feed from the NTA | [`gtfs.py`](https://github.com/seocahill/maightro/blob/main/engine/maytro_engine/gtfs.py) |
| The railway | Stations, single-track sections, loops, turnaround rules | [`railway.yaml`](https://github.com/seocahill/maightro/blob/main/engine/data/railway.yaml) |
| The options | Which railcars run and where they turn back | [`scenarios.yaml`](https://github.com/seocahill/maightro/blob/main/engine/data/scenarios.yaml) |
| The solver | Google OR-Tools CP-SAT | [`solver.py`](https://github.com/seocahill/maightro/blob/main/engine/maytro_engine/solver.py) |
| The checker | Re-checks every rule and scores any timetable | [`evaluate.py`](https://github.com/seocahill/maightro/blob/main/engine/maytro_engine/evaluate.py) |
| Costs and demand | Low, central and high inputs with sources | [`funder.yaml`](https://github.com/seocahill/maightro/blob/main/engine/data/funder.yaml) |
| The website | Exports timetables and finds journeys in the browser | [`export_timetables.py`](https://github.com/seocahill/maightro-site/blob/master/scripts/export_timetables.py), [`planner.js`](https://github.com/seocahill/maightro-site/blob/master/source/javascripts/planner.js) |

## The data

The model reads Irish Rail's published timetable in GTFS format, the open data feed the National Transport Authority publishes for journey planners. The "Today" timetable on the [journey times](/journeys.html) page is that feed, unchanged, for the date shown at the bottom of the page.

## The railway

One file describes the railway in Mayo, from Ballyhaunis to Westport plus the Ballina branch:

- the stations, and how many trains each can hold at once
- the single-track sections between them and the running time over each, taken from the published timetable
- where trains can pass: Claremorris, the termini, and any proposed loop (Foxford, Castlebar or Manulla) an option switches on
- how long a railcar needs to turn around, and what counts as a connection

Each option is then a short list of settings: which railcars run, where each may turn back, and which loops exist. Options are combinations of settings, not separate programs.

## The solver

The model uses Google's OR-Tools CP-SAT solver to choose which railcar trips run and when. It must:

- keep every main line train at its published time, unless the option allows it to move within Mayo
- let only one train into a single-track section at a time
- never put more trains at a station than it has tracks
- give each railcar its turnaround
- keep the Thursday freight trains' paths on the Ballina branch
- keep every Dublin connection Irish Rail guarantees today, and every other connection the Ballina train makes at Manulla today, in both directions, with a wait of no more than 10 minutes

Within those rules it looks for the timetable that gives the most useful service: for each pair of towns, how many hours of the day have a train, direct or with one short change. Trains spread through the day score better than trains bunched together, and long waits at Manulla cost points.

As a check, today's published timetable is put through the same rules. It passes with no conflicts, which is the main evidence that the model of the track is right.

## The journey planner

The model exports each option's full timetable to a file the website loads. A GitHub workflow re-runs the export every Monday on Irish Rail's current timetable. The planner in your browser then finds every direct train and every journey with one change of 2 to 30 minutes, and hides any journey that another one beats on both departure and arrival.

## What the model doesn't cover

- **The main line east of Ballyhaunis.** Where an option moves a Dublin–Westport train, Irish Rail would need to confirm the new path.
- **Exact freight times.** The Thursday freight trains are kept, but the working timetable isn't public, so their times in Mayo are estimates from the Irish Railway Record Society Journal. Other days and any extra freight aren't modelled.
- **Crew rosters.** The model reports extra running time, not shifts.
- **The exact layout at Manulla.** The Ballina railcar is assumed to wait clear of the main line, as it does today.

## History

The first version of Maytró, in 2023, used a hand-written scheduling algorithm in Ruby and the Irish Rail website's journey data. Its Option 1a is close to what the new model finds, by a different method: 6 trains Ballina to Westport and 5 back, as with the Manulla loop, but using two 3-minute turnarounds at Ballina. You can read the [2023 draft timetable](/articles/2023-draft-timetable.html) it produced.
