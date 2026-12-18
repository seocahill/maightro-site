---

title: "Motivation"
date: 2023-04-12 09:00 UTC
tags: articles
description: "Why I built Maytró, why Mayo doesn't have a useful local train service yet, and how one fits national and county policy."
---

# Motivation

Maytró is a rail journey planner for Mayo, and a worked example of a better local service. It shows today's trains next to a timetable that uses the same railcar and track to connect Mayo's towns with each other, not only with Dublin.

The name joins Mayo and metro, with a fada. It follows Mayolink, the campaign that won today's Ballina railcar service in 2007.

## Why I built this site

I was part of the group that campaigned for Mayolink in the early 2000s, and the [history page](/articles/history.html) tells that story. The service that began in 2007 was a start, but it was timed around Dublin trains rather than journeys within Mayo, and that has not changed.

A 2021 post from 15-Minute Westport brought the idea back for me:

> Something we're discussing locally is the creation of a frequent, reliable rail service for Mayo. Three shuttle trains, meeting in Manulla, could provide an hourly service linking six towns (1/3 of Mayo's population). Don't be fooled by the name - we're serious about this. [#MART](https://twitter.com/hashtag/MART?src=hash&ref_src=twsrc%5Etfw) [pic.twitter.com/d1d7LW7rZu](https://t.co/d1d7LW7rZu)
>
> — 15-Minute Westport (@15minWestport) [April 2, 2021](https://twitter.com/15minWestport/status/1377996729006616580?ref_src=twsrc%5Etfw)

This site is my attempt to show, with real timetables, what Mayo's existing railway could do. The timetables come from an open scheduling model that anyone can check or re-run ([how it works](/articles/how-it-works.html)).

## Mayo's railway today

Five of Mayo's six largest towns are on a railway that is open every day: Castlebar, Ballina, Westport, Claremorris and Ballyhaunis. With Foxford, the six railway towns are home to about 38,500 people, 28% of the county ([Census 2022](https://westerndevelopment.ie/insights/changing-town-populations-in-the-western-region-in-census-2022/)). Their surrounding areas add more.

But the timetable is built around Dublin. The Ballina railcar shuttles to Manulla Junction to meet Dublin–Westport trains, and its times follow theirs. Today Ballina has a usable train to Castlebar or Westport in 3 hours of the day. The first connection from a Dublin train reaches Ballina at 09:07, too late for school or a 9am start. About 1,100 people commute between the Ballina and Castlebar areas, and public transport carries under 1% of them ([Western Development Commission](https://westerndevelopment.ie/wp-content/uploads/2024/09/Castlebar-labour-catchment.pdf)). The [journey times](/journeys.html) page shows today's connections.

## Why it hasn't happened

If a better service is cheap and the plans support it, it's fair to ask why it doesn't exist. There are real reasons, though none of them is fixed:

- **No one plans journeys within Mayo.** The NTA funds the service and Irish Rail runs it, and the timetable is planned around the Dublin line. Mayo County Council supports more frequent trains but has no role in setting the timetable.
- **Single track.** Trains can only pass each other at loops. Manulla Junction has had no loop since 2008, so the Ballina railcar can't run through to Castlebar and Westport without blocking Dublin trains.
- **Extra trips cost money.** The railcar and track are already there, but more trips need more crew hours. The [screening appraisal](/reports/appraisal.html) puts the running cost at €0.6m to €2.9m a year, depending on crew shifts.
- **Freight.** Freight trains to and from Ballina use the same single track, and any new timetable has to leave room for them.

The [proposal](/proposal.html) works within these limits. Its first step re-times the existing railcar, adds four short trips a day and runs two Westport–Dublin trains earlier, by 7 and 28 minutes. The railcar then meets 10 of the 11 Dublin–Westport trains at Manulla in both directions, with the freight trains running, and commuting between Ballina and Castlebar becomes possible for the first time. It needs no new trains or track. A passing loop at Manulla would come later and make it all 11, and the Department of Transport's [Rail Project Prioritisation Strategy](https://www.gov.ie/en/department-of-transport/press-releases/ministers-welcome-publication-of-rail-project-prioritisation-strategy/) (2025) already identifies passing loops on this route.

## Why rail, and not only buses

Buses matter, and most of Mayo will always rely on them. TFI Local Link [route 454](https://www.transportforireland.ie/news/tfi-local-link-mayo-launches-new-bus-service-connecting-ballina-to-castlebar/) has run between Ballina and Castlebar since 2023, with three return trips a day via Crossmolina and Pontoon. But the railway between Ballina, Castlebar and Westport is already built, signalled, staffed and running every day. Using it better costs running time, not construction.

The two work best together. The Mayo County Development Plan calls for "a greater integration of bus and rail services". Local buses that meet trains at Ballina and Castlebar would carry the railway's reach into the towns' surrounding areas. These are two sketches of what that could look like.

<div class="not-prose my-6">
<figure class="linemap max-w-[520px]">
<svg class="block h-auto w-full" viewBox="0 0 520 440" role="img" aria-label="Ballina local bus network. The Tireragh line runs from Crossmolina through Ballina and the Quay to Enniscrone. The Tirawley line runs from Killala through Ballina and Ardnaree to Bonniconlon. Both meet the railway at Ballina station.">
<path d="M322 0 C300 80 340 140 315 220 S330 360 310 440" fill="none" stroke-width="30" style="stroke: rgb(var(--blue) / 0.14)"/>
<g fill="none" stroke-width="8" stroke-linecap="round"><path d="M90 390 L430 50" style="stroke: rgb(var(--nephin))"/><path d="M90 50 L430 390" style="stroke: rgb(var(--costello))"/></g>
<circle class="s" cx="90" cy="390" r="9"/><circle class="s" cx="350" cy="130" r="7"/><circle class="s" cx="430" cy="50" r="9"/>
<circle class="s" cx="90" cy="50" r="9"/><circle class="s" cx="350" cy="310" r="7"/><circle class="s" cx="430" cy="390" r="9"/>
<rect class="s" x="240" y="200" width="40" height="40" rx="12" style="stroke-width: 4"/>
<g font-size="17">
<text x="90" y="426" text-anchor="middle">Crossmolina</text><text x="368" y="136">The Quay</text><text x="430" y="30" text-anchor="middle">Enniscrone</text>
<text x="90" y="30" text-anchor="middle">Killala</text><text x="368" y="316">Ardnaree</text><text x="430" y="426" text-anchor="middle">Bonniconlon</text>
<text x="222" y="218" text-anchor="end" font-size="18" font-weight="700">Ballina</text><text class="m" x="222" y="238" text-anchor="end" font-size="14">rail and bus</text>
<text class="m" x="298" y="432" text-anchor="end" font-size="14" font-style="italic">River Moy</text>
</g>
</svg>
<p class="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px]"><span class="inline-flex items-center gap-2"><span class="inline-block h-1.5 w-6" style="background: rgb(var(--nephin))"></span>Tireragh line</span><span class="inline-flex items-center gap-2"><span class="inline-block h-1.5 w-6" style="background: rgb(var(--costello))"></span>Tirawley line</span></p>
<figcaption class="mt-2 text-[15px] text-mute">An example local bus network for Ballina, linking the traditional satellite towns of 500 to 2,000 people. Ardnaree is the east bank of the town centre and the Quay is the main suburb. Tireragh and Tirawley are historical túatha either side of the town.</figcaption>
</figure>
</div>

<div class="not-prose my-6">
<figure class="linemap max-w-[500px]">
<svg class="block h-auto w-full" viewBox="0 0 500 520" role="img" aria-label="Castlebar orbital bus. A loop from Castlebar railway station via The Mall, Theatre and Hospital, University, Shopping centres, Church, Linenhall Arts, Market Street, Movieworld, Stadium, Baxter and the Industrial and Retail Park, back to the station.">
<rect x="180" y="60" width="140" height="400" rx="50" fill="none" stroke-width="8" style="stroke: rgb(var(--nephin))"/>
<circle class="s" cx="320" cy="120" r="8"/><circle class="s" cx="320" cy="190" r="8"/><circle class="s" cx="320" cy="260" r="8"/><circle class="s" cx="320" cy="330" r="8"/><circle class="s" cx="320" cy="400" r="8"/>
<circle class="s" cx="250" cy="460" r="8"/>
<circle class="s" cx="180" cy="400" r="8"/><circle class="s" cx="180" cy="330" r="8"/><circle class="s" cx="180" cy="260" r="8"/><circle class="s" cx="180" cy="190" r="8"/><circle class="s" cx="180" cy="120" r="8"/>
<rect class="s" x="230" y="40" width="40" height="40" rx="12" style="stroke-width: 4"/>
<g font-size="17">
<text x="250" y="26" text-anchor="middle" font-size="18" font-weight="700">Castlebar station</text>
<text x="338" y="126">The Mall</text><text x="338" y="196">Theatre &amp; Hospital</text><text x="338" y="266">University</text><text x="338" y="336">Shopping centres</text><text x="338" y="406">Church</text>
<text x="250" y="492" text-anchor="middle">Linenhall Arts</text>
<text x="162" y="406" text-anchor="end">Market Street</text><text x="162" y="336" text-anchor="end">Movieworld</text><text x="162" y="266" text-anchor="end">Stadium</text><text x="162" y="196" text-anchor="end">Baxter</text>
<text x="162" y="115" text-anchor="end">Industrial &amp;</text><text x="162" y="135" text-anchor="end">Retail Park</text>
</g>
</svg>
<figcaption class="mt-2 text-[15px] text-mute">My attempt at an orbital bus line for Castlebar, starting and finishing at the railway station. The <a href="https://consult.mayo.ie/en/consultation/draft-castlebar-town-environs-local-area-plan-2023-2029">Draft Castlebar Town Plan</a> (section 7.9.1) describes two bus routes, one of which serves the station on a roundabout route.</figcaption>
</figure>
</div>

## Policy

A local rail service needs public policy behind it before it can happen. Plenty of current policy points the same way.

### Regional planning

The [National Spatial Strategy](https://npf.ie/nss/) (2002) paired Ballina and Castlebar as a linked hub. That hub never really developed, but the idea has lasted. The [Northern and Western Regional Spatial and Economic Strategy](https://www.nwra.ie/rses/) (2020–2032) names Ballina and Castlebar as Key Towns, with Westport linked to Castlebar, and calls for Local Transport Plans for them. Mayo County Council has since completed plans for [Castlebar](https://www.mayo.ie/en-ie/your-council/services/road-services/transport-plans/castlebar-local-transport-plan) (2024), Ballina and Westport (2025).

The [revised National Planning Framework](https://cdn.npf.ie/wp-content/uploads/National-Planning-Framework-First-Revision-April-2025.pdf) (2025) reaffirms balanced regional development, with half of national growth planned for towns, villages and rural areas rather than the five cities. Towns that work together, linked by frequent trains, are one way to make that growth stick.

### The Mayo County Development Plan

The [Mayo County Development Plan 2022–2028](https://www.mayo.ie/planning/county-development-plans/2022-2028) supports commuter rail within the county:

> To support and encourage the provision of a high-quality rail network and service (including commuter services) and ancillary works for passenger and freight carriage to, from and within the county, where it can be demonstrated that the development will not have significant adverse effects on the environment including the integrity of the Natura 2000 network.
> -- <cite>Policy MTP 19, p121</cite>

> To liaise with and encourage Iarnród Éireann to: (a) Continue investment in rail freight facilities at Ballina & Westport (existing) and Claremorris & Castlebar (as potential freight hubs). (b) Increase frequency of commuter services on the mainline rail network between Westport, Castlebar and Ballina.
> -- <cite>Objective MTO 18 p122</cite>

It also describes the problem plainly:

> The low frequency of current rail services in Mayo, renders rail travel an unviable transport option for daily commuters. Increased frequency of rail services and a greater integration of bus and rail services would provide for enhanced services and would facilitate the transfer from private car to bus and rail.

### Transport and climate

The [National Sustainable Mobility Policy](https://assets.gov.ie/static/documents/sustainable-mobility-policy.pdf) (2022) has a goal for regional and rural areas: local routes integrated with better regional bus and rail services. The [Climate Action Plan](https://www.gov.ie/en/publication/7bd8c-climate-action-plan-2023/) turned this into a target of 130% more daily public transport journeys by 2030. Most measures that could deliver it need years of construction. A better timetable could start at the next timetable change.

On the railway itself, the [All-Island Strategic Rail Review](https://www.gov.ie/en/department-of-transport/publications/all-island-strategic-rail-review/) (2024) aims for at least one train every two hours between regional centres, and the Rail Project Prioritisation Strategy identifies passing loops on the Westport and Ballina lines.

## Beyond commuting

Commuting is the strongest case, but not the only one. In [Economy of Mayo](https://275314da-a8aa-42f3-b679-4f2bff339c95.filesusr.com/ugd/33065c_ab5dd92d603d4dac9b205634d153745e.pdf), the economist John Bradley argues that the best way to encourage new enterprise in Mayo is

> to link its smaller towns in such a way that the grouping takes on some of the functional characteristics of larger "virtual" towns… improvements will require imaginative and flexible policies and are likely to be relatively low cost when compared to the construction costs of motorways.

Planners sometimes call this "borrowed size": well-connected small towns can share some of the jobs, services and choice of a larger town while keeping their own character. Bradley's measures of success include "retaining existing young people in the county" and "attracting returning Mayo people to live and work in the county".

Trains that run early and late would help with that, letting people use the railway for evenings out as well as for work and appointments. The [Night Time Economy Taskforce](https://www.gov.ie/en/publication/c1ba7-report-of-the-night-time-economy-taskforce/) calls public transport "an essential support for the NTE" and recommends "additional Night-Time Economy services in rural areas". With a frequent service, each town becomes something like a neighbourhood of a larger, spread-out place, with its own streets, pubs, rivers and shoreline, a short train ride from the others.

Bradley also points to the Wild Atlantic Way:

> The Wild Atlantic Way showed how better "framing" can produce extraordinary results without extraordinary expenditure.

A local railway could do something similar for how Mayo's towns are seen, by visitors and by the people who live in them.

## Summing up

Mayo has a railway linking five of its six largest towns, and a railcar that already runs all day. Re-timing it would connect 10 of the 11 Dublin–Westport trains with Ballina in both directions and make commuting between Ballina and Castlebar possible, with no new trains or track. A loop at Manulla would then connect all 11, or allow through trains from Ballina to Castlebar and Westport.

Regional strategy, the county plan and national transport and climate policy all support this. What's missing is a timetable planned for journeys within Mayo, and the [submission to the NTA](/reports/nta-submission.html) asks for exactly that.

In 2003 a Mayo delegation of TDs, councillors and campaigners won the service that runs today. The next step is a timetable change.
