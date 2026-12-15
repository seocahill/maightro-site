---
title: "Submission to the NTA Draft Integrated Implementation Plan 2027–2032"
layout: report_layout
kicker: "Consultation submission · Draft · 13 December 2026"
status: Draft, still being revised
pdf: /downloads/maytro-nta-submission.pdf
notes:
  - title: Consultation
    text: "The NTA's Draft Integrated Implementation Plan 2027–2032. Submissions close at 5pm on Friday 29 January 2027."
  - title: In short
    text: "Two measures for the Westport and Ballina lines under section 9.10: re-time the Ballina railcar, and build a passing loop at Manulla Junction."
description: "Maytró's draft submission asks the NTA to include the Westport and Ballina lines in the plan's quick wins programme: a re-timed Ballina railcar and a passing loop at Manulla Junction."
---

# Submission to the NTA Draft Integrated Implementation Plan 2027–2032

## What we ask

We welcome the draft Plan and its quick wins programme for loops on single-track lines (section 9.10). We ask that it include the Westport and Ballina lines, with two measures:

1. **Re-time the Ballina railcar** at the next timetable change. No capital cost.
2. **Build a passing loop at Manulla Junction**, so the railcar can run through to Castlebar and Westport.

The Rail Project Prioritisation Strategy (2025) already identifies passing loops on the Westport/Ballina route ([Department of Transport](https://www.gov.ie/en/department-of-transport/press-releases/ministers-welcome-publication-of-rail-project-prioritisation-strategy/)).

## Why

The Mayo timetable is built around Dublin. Today Ballina has a usable train to Castlebar or Westport in 3 hours of the day, and the first connection reaches Ballina at 09:07. Yet about 1,100 people commute between Ballina and Castlebar, and about 1,900 between Castlebar and Westport ([Western Development Commission](https://westerndevelopment.ie/wp-content/uploads/2024/09/Castlebar-labour-catchment.pdf)).

## What it would deliver

| Trains a day, on the 10 December 2026 timetable | Today | Re-timed railcar | With a loop at Manulla |
| --- | --- | --- | --- |
| Ballina to Westport | 3 | 6 | 8 |
| Westport to Ballina | 3 | 5 | 7 |
| Castlebar to Westport | 6 | 6 | 12 |
| Dublin trains meeting the Ballina railcar both ways | 6 of 11 | 11 of 11 |  |

Every Dublin connection Irish Rail guarantees today is kept. The re-timed railcar would cost €0.6m to €2.9m a year to run, depending on crew shifts. Figures are from an open scheduling model run on Irish Rail's published timetable ([code and results](https://github.com/seocahill/maightro)).

## Suggested wording for section 9.10

"This will include a passing loop at Manulla Junction, in line with the Westport/Ballina loops identified in the Rail Project Prioritisation Strategy, and a review of the Ballina branch timetable."

## Supporting information

### A. Proposed Ballina railcar timetable (measure 1)

The existing railcar, re-timed with 22 trips a day instead of 18 and a 5-minute turnaround, as Irish Rail uses for this railcar today. Two main line trains move: the 07:15 Westport to Dublin leaves at 07:09, and the 10:07 from Ballyhaunis to Westport runs 31 minutes later.

| Ballina dep | Manulla arr | Manulla dep | Ballina arr |
| --- | --- | --- | --- |
| 05:06 | 05:33 | 05:38 | 06:05 |
| 06:59 | 07:26 | 07:31 | 07:58 |
| 08:03 | 08:30 | 08:35 | 09:02 |
| 09:34 | 10:01 | 10:06 | 10:33 |
| 10:38 | 11:05 | 11:10 | 11:37 |
| 13:00 | 13:27 | 13:32 | 13:59 |
| 15:04 | 15:31 | 15:36 | 16:03 |
| 17:09 | 17:36 | 17:41 | 18:08 |
| 18:20 | 18:47 | 18:52 | 19:19 |
| 20:47 | 21:14 | 21:19 | 21:46 |
| 22:02 | 22:29 | 22:34 | 23:01 |

Resulting journeys, changing at Manulla:

| Ballina to Westport | Westport to Ballina |
| --- | --- |
| 08:03 to 08:57 (new) | 05:15 to 06:05 |
| 10:38 to 11:33 (new) | 07:09 to 07:58 (new) |
| 15:04 to 15:59 | 09:45 to 10:33 (new) |
| 17:09 to 18:02 (new) | 13:10 to 13:59 |
| 20:47 to 21:41 | 18:30 to 19:19 |
| 22:02 to 22:56 |  |

### B. Manulla loop: Ballina railcar running through (measure 2)

The loop would restore what Manulla had until the 1960s: two platforms, joined to the main line at both ends. The Ballina platform track is extended past today's buffer stop and under the two-track road bridge to rejoin the main line, and a second crossover is added at the Westport end. Trains on the main line can then pass at Manulla, and the Ballina railcar can leave its platform in either direction. A loop at Balla would split the Claremorris–Castlebar section more evenly, but it would not help Ballina. A track diagram and the reasoning are on the [proposal page](/proposal.html#manulla). Arch clearance and loop length need a site survey.

With a loop at Manulla, the railcar runs through to Castlebar and Westport on some trips. Times on the 10 December 2026 timetable:

| Ballina to Westport | Westport to Ballina |
| --- | --- |
| 05:06 to 06:04 | 06:10 to 07:02 |
| 07:07 to 07:59 (direct) | 08:04 to 09:01 |
| 11:10 to 12:02 (direct) | 12:07 to 12:55 (direct) |
| 13:00 to 13:58 | 14:08 to 14:56 (direct) |
| 15:01 to 15:59 | 17:18 to 18:06 (direct) |
| 16:09 to 17:12 | 18:30 to 19:46 |
| 19:51 to 20:43 (direct) | 20:48 to 21:45 |
| 21:59 to 22:56 |  |

### C. Method

- **Data:** Irish Rail's published GTFS timetable for Thursday 10 December 2026, from the NTA's open data feed.
- **Model:** a scheduling model that plans the Mayo section (Ballyhaunis to Westport and the Ballina branch). Only one train may occupy a single-track section at a time, and trains can pass only at loops. Running times are taken from the published timetable.
- **Checks:** every result is checked independently against the same rules, and the current published timetable passes them with no conflicts. Every Dublin connection Irish Rail guarantees today is kept.
- **Not covered:** the main line east of Ballyhaunis, freight paths (not public) and crew rosters. These are for Irish Rail to confirm.

### D. Further detail

- Model code and data: [github.com/seocahill/maightro](https://github.com/seocahill/maightro)
- Screening appraisal, with options, costs, demand and risks: available on request
- Commuting figures: Western Development Commission labour catchment reports for [Ballina](https://westerndevelopment.ie/wp-content/uploads/2020/09/Ballina-WDC-LC-May-2019.pdf), [Castlebar](https://westerndevelopment.ie/wp-content/uploads/2024/09/Castlebar-labour-catchment.pdf) and [Westport](https://westerndevelopment.ie/wp-content/uploads/2020/09/Westport-WDC-LC-May-2019.pdf)

## Consultation details

Submissions close at 5pm on Friday 29 January 2027 ([NTA consultation page](https://consult.nationaltransport.ie/en/consultation/draft-integrated-implementation-plan-2027-2032)). Submit online with "Make a submission" on that page, or by post to Strategic Planning, National Transport Authority, Haymarket House, Smithfield, Dublin 7, D07 CF98. The NTA may publish submissions.
