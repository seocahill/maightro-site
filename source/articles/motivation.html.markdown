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

The two work best together. The Mayo County Development Plan calls for "a greater integration of bus and rail services". Mayo County Council's Local Transport Plans for Ballina and Castlebar each propose a town bus, every 30 minutes, under the National Transport Authority's town bus programme. Both would stop at the railway station, so buses timed to meet trains would carry the railway's reach into each town.

<div class="not-prose my-6">
<figure class="linemap max-w-[520px]">
<svg class="block h-auto w-full" viewBox="0 0 520 460" role="img" aria-label="Ballina town bus proposed in the Ballina Local Transport Plan. One route from Hollister on the Foxford Road via Bunree, Ballina railway station, Libradore and the town centre, across the River Moy to Ardnaree, the Quay and the Quay school.">
<path d="M320 0 V460" fill="none" stroke-width="30" style="stroke: rgb(var(--blue) / 0.14)"/>
<path d="M110 420 V150 H460 V30" fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" style="stroke: rgb(var(--nephin))"/>
<circle class="s" cx="110" cy="420" r="9"/><circle class="s" cx="110" cy="355" r="7"/><circle class="s" cx="110" cy="220" r="7"/>
<circle class="s" cx="240" cy="150" r="9"/><circle class="s" cx="390" cy="150" r="7"/><circle class="s" cx="460" cy="90" r="7"/><circle class="s" cx="460" cy="30" r="9"/>
<rect class="s" x="90" y="270" width="40" height="40" rx="12" style="stroke-width: 4"/>
<g font-size="17">
<text x="132" y="426">Hollister, Foxford Road</text><text x="132" y="361">Bunree</text>
<text x="146" y="296" font-size="18" font-weight="700">Ballina station</text>
<text x="132" y="226">Libradore</text><text class="m" x="132" y="246" font-size="14">hospital, St Mary's school</text>
<text x="240" y="128" text-anchor="middle" font-weight="700">Town centre</text><text class="m" x="240" y="180" text-anchor="middle" font-size="14">Market Square hub</text>
<text x="390" y="180" text-anchor="middle">Ardnaree</text>
<text x="442" y="96" text-anchor="end">The Quay</text><text x="442" y="36" text-anchor="end">Quay school</text>
<text class="m" x="308" y="446" text-anchor="end" font-size="14" font-style="italic">River Moy</text>
</g>
</svg>
<figcaption class="mt-2 text-[15px] text-mute">The town bus proposed in the <a href="https://www.mayo.ie/getmedia/b221988b-f1db-410f-848c-26497f7253f1/Ballina-Local-Transport-Plan.pdf">Ballina Local Transport Plan</a> (2025): one route of about 10.8 km, every 30 minutes, with about 30 stops each way, timed to meet Local Link buses at a mobility hub in Market Square. Simplified from the plan's Figure 7-2; not to scale.</figcaption>
</figure>
</div>

<div class="not-prose my-6">
<figure class="linemap max-w-[520px]">
<svg class="block h-auto w-full" viewBox="0 0 520 460" role="img" aria-label="Castlebar town bus routes proposed in the Castlebar Local Transport Plan. A north/south route from the south-west through Mayo University Hospital and ATU on the Old Westport Road to the town centre and the north-east. An east/west route from the west of the town through the town centre and the eastern business parks to Castlebar railway station. The two meet in the town centre at Stephen Garvey Way.">
<g fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
<path d="M40 200 H470 V380" style="stroke: rgb(var(--nephin))"/>
<path d="M70 430 L390 21" style="stroke: rgb(var(--costello))"/>
</g>
<circle class="s" cx="40" cy="200" r="9"/><circle class="s" cx="380" cy="200" r="7"/>
<circle class="s" cx="70" cy="430" r="9"/><circle class="s" cx="160" cy="315" r="7"/><circle class="s" cx="390" cy="21" r="9"/>
<circle class="s" cx="250" cy="200" r="11"/>
<rect class="s" x="450" y="380" width="40" height="40" rx="12" style="stroke-width: 4"/>
<g font-size="17">
<text x="40" y="180">West of town</text>
<text x="268" y="228" font-weight="700">Town centre</text><text class="m" x="268" y="248" font-size="14">Stephen Garvey Way</text><text class="m" x="268" y="266" font-size="14">interchange; Mill Street</text><text class="m" x="268" y="284" font-size="14">car park hub</text>
<text x="380" y="180" text-anchor="middle">Business parks</text>
<text x="438" y="406" text-anchor="end" font-size="18" font-weight="700">Castlebar station</text>
<text x="178" y="321">Mayo University Hospital</text><text class="m" x="178" y="341" font-size="14">and ATU, Old Westport Road</text>
<text x="92" y="436">South-west</text><text x="372" y="26" text-anchor="end">North-east</text>
</g>
</svg>
<p class="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px]"><span class="inline-flex items-center gap-2"><span class="inline-block h-1.5 w-6" style="background: rgb(var(--nephin))"></span>East/west route</span><span class="inline-flex items-center gap-2"><span class="inline-block h-1.5 w-6" style="background: rgb(var(--costello))"></span>North/south route</span></p>
<figcaption class="mt-2 text-[15px] text-mute">The two town bus routes proposed in the <a href="https://www.mayo.ie/getmedia/aed77368-4612-4cac-8856-95e3b31a7f12/Castlebar_Local_Transport_Plan_2024.pdf">Castlebar Local Transport Plan</a> (2024) and the <a href="https://www.mayo.ie/getmedia/99c3a387-efbc-4d85-91e3-378414452275/Written-Statement-Castlebar-Town-Environs-Local-Area-Plan-2023-2029.pdf">Castlebar Local Area Plan 2023–2029</a> (section 7.9.1): about 19 km together, a bus every 30 minutes on each, timed to connect in the town centre. The east/west route serves the railway station. Simplified from the plan's Figures 5-1 and 5-2; not to scale.</figcaption>
</figure>
</div>

Westport has no town bus route yet. Its [Local Transport Plan](https://www.mayo.ie/getmedia/7cd45ee9-3e36-42db-81c2-8227c33895dc/Westport-Local-Transport-Plan_Final_1.pdf) (2024) recommends assessing a dedicated Westport town bus with the National Transport Authority, and looked at a shuttle between the town centre and the railway station timed to meet trains. That was not taken forward, because bus services are outside the council's control.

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
