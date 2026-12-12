---

title: "2023 draft timetable submission"
date: 2023-09-27 10:49 UTC
tags:
kicker: "Earlier work · 2023"
---


## Public Consultation Feedback on Proposed timetable changes from 10th December 2023

The full list of changes can be found [here](https://www.irishrail.ie/en-ie/train-timetables/Proposed-timetable-changes-from-10th-December-2023)

Relevant to this proposal are:

- Additional 16:20hrs Westport to Athlone and 21:08hrs Athlone to Westport service daily (Monday to Saturday), providing connections to/from Dublin Heuston at Athlone.
- Connection from/to Ballina to the new 21:08hrs Athlone to Westport above.
- A number of other minor schedule alterations to improve punctuality (e.g. the 18:20 ex-Westport now 18:15)
- No connection is provided to the 16:20hrs ex Westport service even though the necessary paths exist to do so.

## Improved timetable

The code can be found [here](https://github.com/seocahill/maightro/blob/main/models/scenarios/option_1b.rb)

Running the new timetable through the improved algorithm yields this:

**Ballina → Westport services:**

| From    | To       | Dep   | Arr   | Cost  | Dur     | Notes                                    | Id  |
|---------|----------|-------|-------|-------|---------|------------------------------------------|-----|
| Ballina | Westport | 08:05 | 08:56 | €7.65 | 51 mins | advanced by 1.0 mins                     | C-0 |
| Ballina | Westport | 10:35 | 11:26 | €7.65 | 51 mins | connects with Heuston service at 11:02  | C-1 |
| Ballina | Westport | 15:07 | 15:58 | €7.65 | 51 mins | to Westport                              | C-2 |
| Ballina | Westport | 17:07 | 17:58 | €7.65 | 51 mins | advanced by 2.0 mins                     | C-3 |
| Ballina | Westport | 20:35 | 21:26 | €7.65 | 51 mins | to Westport                              | C-4 |
| Ballina | Westport | 22:02 | 22:53 | €7.65 | 51 mins | to Westport                              | C-X |

**Westport → Ballina services:**

| From     | To      | Dep   | Arr   | Cost  | Dur     | Notes             | Id  |
|----------|---------|-------|-------|-------|---------|-------------------|-----|
| Westport | Ballina | 05:15 | 06:02 | €7.65 | 47 mins | to Dublin Heuston | R-5 |
| Westport | Ballina | 07:15 | 08:02 | €7.65 | 47 mins | to Dublin Heuston | R-6 |
| Westport | Ballina | 09:45 | 10:32 | €7.65 | 47 mins | to Dublin Heuston | R-7 |
| Westport | Ballina | 13:10 | 13:57 | €7.65 | 47 mins | to Dublin Heuston | R-8 |
| Westport | Ballina | 16:20 | 17:04 | €7.65 | 44 mins | to Dublin Heuston | R-X |
| Westport | Ballina | 18:20 | 19:06 | €7.65 | 46 mins | to Dublin Heuston | R-9 |

**Key change - Extended Heuston service:**

| From            | To       | Dep   | Arr (Manulla) | Notes                                          |
|-----------------|----------|-------|---------------|------------------------------------------------|
| Dublin Heuston  | Westport | 08:05 | 11:02         | Extended from Athlone (was 09:10, now 08:05)  |

## Ballina Railcar Movement Timetable (Single Unit)

After R-5 arrives at Ballina (06:02), the railcar needs to position for R-6 (departs Westport 07:15). Two operational options:

### Option A: Full Service Ballina → Westport (if IE permits)

| From     | To       | Dep   | Arr   | Direction | Turnaround | Notes                    |
|----------|----------|-------|-------|-----------|------------|--------------------------|
| Westport | Ballina  | 05:15 | 06:02 | (down)    | -          | to Dublin Heuston (R-5)  |
| Ballina  | Westport | 06:05 | 06:56 | (up)      | 3m         | full service, no connection |
| Westport | Ballina  | 07:15 | 08:02 | (down)    | 19m        | to Dublin Heuston (R-6)  |
| Ballina  | Westport | 08:05 | 08:56 | (up)      | 3m         | advanced by 1.0 mins (C-0) |
| Westport | Ballina  | 09:45 | 10:32 | (down)    | 49m        | to Dublin Heuston (R-7)  |
| Ballina  | Westport | 10:35 | 11:26 | (up)      | 3m         | connects Heuston 11:02 (C-1) |
| Westport | Ballina  | 13:10 | 13:57 | (down)    | 1h 44m     | to Dublin Heuston (R-8)  |
| Ballina  | Westport | 15:07 | 15:58 | (up)      | 1h 10m     | to Westport (C-2)        |
| Westport | Ballina  | 16:20 | 17:04 | (down)    | 22m        | to Dublin Heuston (R-X)  |
| Ballina  | Westport | 17:07 | 17:58 | (up)      | 3m         | advanced by 2.0 mins (C-3) |
| Westport | Ballina  | 18:20 | 19:06 | (down)    | 22m        | to Dublin Heuston (R-9)  |
| Ballina  | Westport | 20:35 | 21:26 | (up)      | 1h 29m     | to Westport (C-4)        |
| Ballina  | Westport | 22:02 | 22:53 | (up)      | 36m        | to Westport (C-X)        |

**Operational concerns:**
- Requires double reverse at Manulla Junction
- Driver training needed for complex crossover
- May not be operationally acceptable to IE

### Option B: Ballina ↔ Foxford Shuttle + Light Move (operationally simpler)

| From     | To       | Dep   | Arr   | Direction | Type      | Turnaround | Notes                    |
|----------|----------|-------|-------|-----------|-----------|------------|--------------------------|
| Westport | Ballina  | 05:15 | 06:02 | (down)    | Service   | -          | to Dublin Heuston (R-5)  |
| Ballina  | Foxford  | 06:05 | 06:16 | (up)      | Service   | 3m         | local shuttle (11 mins) |
| Foxford  | Ballina  | 06:19 | 06:30 | (down)    | Service   | 3m         | return shuttle           |
| Ballina  | Westport | 06:33 | 07:24 | (up)      | **Light** | 3m         | empty positioning move   |
| Westport | Ballina  | 07:15 | 08:02 | (down)    | Service   | -          | to Dublin Heuston (R-6)  |
| Ballina  | Westport | 08:05 | 08:56 | (up)      | Service   | 3m         | advanced by 1.0 mins (C-0) |
| Westport | Ballina  | 09:45 | 10:32 | (down)    | Service   | 49m        | to Dublin Heuston (R-7)  |
| Ballina  | Westport | 10:35 | 11:26 | (up)      | Service   | 3m         | connects Heuston 11:02 (C-1) |
| Westport | Ballina  | 13:10 | 13:57 | (down)    | Service   | 1h 44m     | to Dublin Heuston (R-8)  |
| Ballina  | Westport | 15:07 | 15:58 | (up)      | Service   | 1h 10m     | to Westport (C-2)        |
| Westport | Ballina  | 16:20 | 17:04 | (down)    | Service   | 22m        | to Dublin Heuston (R-X)  |
| Ballina  | Westport | 17:07 | 17:58 | (up)      | Service   | 3m         | advanced by 2.0 mins (C-3) |
| Westport | Ballina  | 18:20 | 19:06 | (down)    | Service   | 22m        | to Dublin Heuston (R-9)  |
| Ballina  | Westport | 20:35 | 21:26 | (up)      | Service   | 1h 29m     | to Westport (C-4)        |
| Ballina  | Westport | 22:02 | 22:53 | (up)      | Service   | 36m        | to Westport (C-X)        |

**Key points:**
- **Ballina ↔ Foxford shuttle** (06:05-06:30): Full passenger service between Ballina and Foxford, even though no connecting train at Manulla
- **Light move** (06:33-07:24): Empty positioning move from Ballina to Westport (no passengers, avoids complex Manulla crossover)
- Avoids double reverse at Manulla Junction
- Standard driver operation (no special training)
- Provides useful local connectivity Ballina ↔ Foxford

**Comparison:**

| Aspect | Option A | Option B |
|--------|----------|----------|
| **Operational complexity** | High (double reverse at Manulla) | Low (simple shuttle, standard light move) |
| **Driver training** | Required for crossover | Standard operation |
| **Passenger service** | Full Ballina ↔ Westport | Ballina ↔ Foxford shuttle |
| **Local connectivity** | Serves all stations | Serves Ballina-Foxford only |
| **Light moves** | 0 | 1 (Ballina → Westport 06:33) |
| **IE acceptance** | May be problematic | More likely acceptable |

**Recommendation:** Option B is more operationally realistic. The Ballina ↔ Foxford shuttle provides useful local service, and the light move avoids the complex Manulla crossover while positioning the railcar for R-6.

Looks pretty good! The actual draft timetable is below for comparison.

<object data="https://www.irishrail.ie/getmedia/d57bb37e-9dda-4227-9185-6cd38717d149/0610-DubGalwyWportDub_v1.pdf" type="application/pdf" width="100%" height="400px">
  <p><a target="_blank" href="https://www.irishrail.ie/getmedia/d57bb37e-9dda-4227-9185-6cd38717d149/0610-DubGalwyWportDub_v1.pdf">Unable to render pdf, click to view draft timetable</a></p>
</object>

Notes:

- I assume no freight conflicts which in any case are always soluble as not time sensitive.
- Likewise staffing isn't considered an issue as the overall hours of operation don't change.
- Sunday not considered as no changes are proposed.

## The key change

The key to unlocking these improvements is a single problematic weekday train, **the 9:10 ex Athlone to Westport**.

In order to smooth out current timetable issues the algorithm delays the departure of the train by 30 minutes. Since this would cause the Dublin Galway connection to be missed the answer is to start the train in Heuston, departing 08:05 (i.e. 30 minutes after the Galway train)*

**Updated timing based on feasibility analysis:**
- **Heuston departure**: 08:05 (as proposed)
- **Arrival at Manulla Junction**: 11:02 (30 minutes later than current 10:32)
- **Impact**: Transforms the critical 28-minute gap (10:04-10:32) into two workable gaps:
  - 10:04-11:02 (58 minutes) - allows one-way connections
  - 11:02-13:29 (147 minutes) - excellent for full roundtrips

**Coincidentally this was the old departure time to Westport on weekdays, as you will see below. Compared to 2008 overall trip time is almost 25 minutes faster but connections are much worse.*

<object data="https://web.archive.org/web/20100702043048/http://www.irishrail.ie:80/your_journey/printed_timetable_pdfs/2008/Dublin%20Westport%2008.pdf" width="100%" height="400px">
  <p><a target="_blank" href="https://web.archive.org/web/20100702043048/http://www.irishrail.ie:80/your_journey/printed_timetable_pdfs/2008/Dublin%20Westport%2008.pdf">Unable to render pdf, click to view old timetable</a></p>
</object>

With this single tweak in place, the Ballina shuttle can provide a full integration to all trains, with fast connections to and from both Westport and Dublin as shown.

I haven't performed any programmatic testing to confirm this change is feasible (due to time constraints and incomplete data) but the following is true at least:

- As the existing crossover with the morning train happens in Athlone, the new crossing point would be in Tullamore and shouldn't pose any issues.
- The train would depart a half hour after the current connection to Galway which is assumed feasible as later Athlone services run with 30 minutes headways between them.
- No other Intercity service appears to be currently scheduled at this time on the main trunk route to Portarlington.
- Until around 2010 a direct train to Westport left in this exact window. Given the timeframe, its cancellation was likely due to the imposition of austerity and not for any logical reason.

I think therefore, it's reasonable to assume that there is no insurmountable barrier to restoring this service. The 20% of local trains run in Mayo that are currently unusable due to poor connections could then be rescheduled to become viable for the public.

### Updated Feasibility Analysis (2024)

Subsequent connection analysis using the improved algorithm confirms this proposal is feasible:

- **Turnaround time**: The 3-minute turnaround time used for railcars is appropriate and conservative. Railcars can easily turn around in this time.
- **Path availability**: Bottleneck analysis shows a free path available at 08:04-08:21 in the outbound direction, aligning with the proposed 08:05 Heuston departure.
- **Connection improvement**: The current critical 28-minute gap (10:04-10:32) would be transformed into two workable gaps:
  - 10:04-11:02 (58 minutes) - allows one-way connections
  - 11:02-13:29 (147 minutes) - excellent gap allowing full roundtrips
- **Westport train schedule**: The Westport train at 10:04 doesn't need to return to an earlier schedule. The proposal works with current timings.
- **Ballina train positioning**: With the Athlone train arriving at Manulla around 11:02 (30 minutes later than current 10:32), it creates excellent connection opportunities with the Ballina shuttle service.

See [FEASIBILITY_ANALYSIS.md](https://github.com/seocahill/maightro/blob/main/maightro-server/FEASIBILITY_ANALYSIS.md) for detailed technical analysis.

## Late weekend only service

Unrelated to the above, I've also asked for a single late night service at the weekend to be provided to facilitate movement around the Mayo towns and to improve Mayo's social offering. The policy reference here is the Night Time Economy Commission's Report which was adopted in the last program for Government, especially the section dealing with the lack of public transport in urban and rural areas.

A template for this service would be the special trains laid on at short notice for the Biden visit. Essentially a train each leaving Ballina and Westport at night, meeting in Manulla and returning back the way they came. This would allow travel home from the big towns in all directions and would be a major help in terms of facilitating late night socializing in Mayo. Trains are already stabled in both stations at night, so the rolling stock is there. The night service potentially requires extra staff hours but the commitment would be very small, just a couple of extra hours per week.

**Feasibility note**: Connection analysis shows paths available for late **outbound** services (Westport → Dublin). An existing Athlone → Dublin service could be extended backwards to start from Westport (Westport → Athlone → Dublin). Departing Westport around 19:00-19:30 would:
- Arrive at Manulla around 19:45-20:15 (enabling Ballina connection via late shuttle)
- Pass through the bottleneck at 21:58 (using available free path at 21:53-22:10)
- Arrive at Dublin around 22:30-23:00
- Enable late night travel FROM Mayo TO Dublin for people returning home after socializing

Bottleneck analysis confirms a free outbound path exists at 21:53-22:10, which aligns with this proposal.

## A note on the process

Railways are a public good, so the public should certainly have a say in how services are run. In this context it's great that IÉ are consulting the public but the process still feels a little bit like a black box. The current response is as follows:

> Thank you for taking the time to submit your comments and suggestions to Iarnród Éireann regarding the proposed timetable changes from December 2023.
Iarnród Éireann and the National Transport Authority will review all suggestions received.
Suggested alterations which cannot be implemented at this timetable change will be retained in a database for consideration at future timetable reviews.

Feedback as to why suggestions are rejected is essential, if for no other reason to allow interested parties to attempt to iterate and find solutions. Given the likely quite low volume of submissions, it should be possible. A public register of submissions and responses would also be welcome.