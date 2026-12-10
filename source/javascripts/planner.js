// Maytró journey planner. Everything runs in the browser from data/timetables.json,
// which the timetable engine exports (see scripts/export_timetables.py).
(function () {
  "use strict";

  var TOWNS = ["ballina", "foxford", "castlebar", "westport", "claremorris", "ballyhaunis"];
  var MIN_CHANGE = 2, MAX_CHANGE = 30;   // minutes allowed for a change of train
  var FIRST_HOUR = 6, LAST_HOUR = 22;   // hours shown in the strip and counted in the summary

  var data, state = { from: "ballina", to: "westport", option: "1a" };
  var $ = function (id) { return document.getElementById(id); };

  function hhmm(m) {
    m = ((m % 1440) + 1440) % 1440;
    return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function name(p) { return data.places[p] || p; }

  // One train's leg from place a to place b, if it calls at both in that order.
  function leg(train, a, b) {
    var s = train.stops, i, j;
    for (i = 0; i < s.length; i++) if (s[i][0] === a && s[i][2] != null) break;
    if (i >= s.length) return null;
    for (j = i + 1; j < s.length; j++) if (s[j][0] === b && s[j][1] != null) {
      return { train: train, from: a, to: b, dep: s[i][2], arr: s[j][1] };
    }
    return null;
  }

  // Direct trains and journeys with one change, keeping only the ones nobody would skip:
  // drop a journey if another leaves no earlier and arrives no later.
  function journeys(option, a, b) {
    var trains = option.trains, out = [], places = Object.keys(data.places);
    trains.forEach(function (t) {
      var d = leg(t, a, b);
      if (d) out.push({ dep: d.dep, arr: d.arr, legs: [d] });
    });
    places.forEach(function (x) {
      if (x === a || x === b) return;
      trains.forEach(function (t1) {
        var l1 = leg(t1, a, x);
        if (!l1) return;
        trains.forEach(function (t2) {
          if (t2 === t1) return;
          var l2 = leg(t2, x, b);
          if (!l2) return;
          var wait = l2.dep - l1.arr;
          if (wait >= MIN_CHANGE && wait <= MAX_CHANGE) out.push({ dep: l1.dep, arr: l2.arr, legs: [l1, l2] });
        });
      });
    });
    out.sort(function (p, q) { return p.dep - q.dep || p.arr - q.arr || p.legs.length - q.legs.length; });
    return out.filter(function (j) {
      return !out.some(function (k) {
        return k !== j && k.dep >= j.dep && k.arr <= j.arr &&
          (k.dep > j.dep || k.arr < j.arr || k.legs.length < j.legs.length);
      });
    }).filter(function (j, i, arr) {  // identical times: keep the first (fewest changes)
      return i === 0 || arr[i - 1].dep !== j.dep || arr[i - 1].arr !== j.arr;
    });
  }

  function hoursServed(js) {
    var h = {};
    js.forEach(function (j) { var x = Math.floor(j.dep / 60); if (x >= FIRST_HOUR && x <= LAST_HOUR) h[x] = true; });
    return h;
  }

  function journeyCard(j, isNew) {
    var mins = j.arr - j.dep, how;
    if (j.legs.length > 1) {
      how = "change at " + esc(name(j.legs[0].to).replace(/ Junction$/, "")) + ", " + (j.legs[1].dep - j.legs[0].arr) + " min wait";
    } else {
      how = "direct";
    }
    return '<li class="card flex items-center justify-between gap-3 px-4 py-3' + (isNew ? " border-newfg/40" : "") + '">' +
      '<div class="min-w-0"><div class="text-lg font-extrabold tabular-nums tracking-tight">' + hhmm(j.dep) + ' <span class="font-medium text-mute">–</span> ' + hhmm(j.arr) + '</div>' +
      '<div class="truncate text-sm text-mute">' + mins + ' min · ' + how + '</div></div>' +
      (isNew ? '<span class="pill-new shrink-0">New</span>' : "") +
      '</li>';
  }

  function emptyCard() {
    return '<li class="card px-4 py-8 text-center text-sm text-mute">No trains, or no change shorter than ' + MAX_CHANGE + ' minutes.</li>';
  }

  function stat(label, before, after, better) {
    return '<div class="card p-3 sm:p-5">' +
      '<div class="text-xs font-semibold leading-tight text-mute sm:text-sm">' + label + '</div>' +
      '<div class="mt-1.5 text-xl font-extrabold tabular-nums tracking-tight sm:text-3xl"><span class="font-semibold text-mute">' + before + '</span>' +
      ' <span class="text-base font-medium text-mute sm:text-xl">→</span> <span class="' + (better ? "text-accent" : "") + '">' + after + '</span></div></div>';
  }

  function strip(label, hours, cls) {
    var cells = "";
    for (var h = FIRST_HOUR; h <= LAST_HOUR; h++) {
      cells += '<div title="' + String(h).padStart(2, "0") + ':00" class="h-5 flex-1 rounded-[3px] ' + (hours[h] ? cls : "bg-field") + '"></div>';
    }
    return '<div class="flex items-center gap-3"><div class="w-20 shrink-0 truncate text-sm font-semibold sm:w-40">' + esc(label) + '</div>' +
      '<div class="flex flex-1 gap-[2px]">' + cells + '</div></div>';
  }

  function note(js) {
    if (!js.length) return "No trains for this journey.";
    var first = js.reduce(function (m, j) { return Math.min(m, j.arr); }, 1e9);
    return js.length + (js.length === 1 ? " train" : " trains") + " · first arrives " + hhmm(first);
  }

  function showTab(which) {
    state.tab = which;
    [["today", $("tab-today"), $("col-today")], ["option", $("tab-option"), $("col-option")]].forEach(function (x) {
      var on = x[0] === which;
      x[1].className = "h-10 rounded-lg text-sm font-bold transition " + (on ? "bg-card text-fg shadow-sm" : "text-mute");
      x[1].setAttribute("aria-selected", on);
      x[2].classList.toggle("hidden", !on);
      x[2].classList.add("md:block");
    });
  }

  function avgMinutes(js) {
    if (!js.length) return null;
    return Math.round(js.reduce(function (s, j) { return s + j.arr - j.dep; }, 0) / js.length);
  }

  function render() {
    var today = data.options.find(function (o) { return o.key === "today"; });
    var opt = data.options.find(function (o) { return o.key === state.option; }) ||
      data.options.find(function (o) { return o.key !== "today"; });
    var a = state.from, b = state.to;

    document.querySelectorAll("#options button").forEach(function (btn) {
      var on = btn.dataset.key === opt.key;
      btn.className = "shrink-0 rounded-full px-4 py-2 text-sm font-bold transition " + (on ? "bg-accent text-onaccent" : "bg-field text-fg hover:bg-rule");
      btn.setAttribute("aria-pressed", on);
    });
    $("option-desc").textContent = opt.description;
    $("title-option").textContent = "With Maytró · " + opt.label;
    document.querySelectorAll(".schematic .stn").forEach(function (el) {
      el.classList.toggle("on", el.id === "st-" + a || el.id === "st-" + b);
    });

    if (a === b) {
      $("summary").innerHTML = ""; $("hours").innerHTML = ""; $("moved").innerHTML = "";
      $("note-today").textContent = $("note-option").textContent = "";
      $("list-today").innerHTML = $("list-option").innerHTML = '<li class="card px-4 py-8 text-center text-sm text-mute">Pick two different towns.</li>';
      return;
    }

    var jt = journeys(today, a, b), jo = journeys(opt, a, b);
    var ht = hoursServed(jt), ho = hoursServed(jo);
    var nt = Object.keys(ht).length, no = Object.keys(ho).length, span = LAST_HOUR - FIRST_HOUR + 1;
    var at = avgMinutes(jt), ao = avgMinutes(jo);
    // "new" = no train today leaving within 15 minutes of this one
    var isNew = function (j) { return !jt.some(function (k) { return Math.abs(k.dep - j.dep) <= 15; }); };

    $("summary").innerHTML =
      stat("Trains a day", jt.length, jo.length, jo.length > jt.length) +
      stat("Hours served, of " + span, nt, no, no > nt) +
      stat("Average minutes", at == null ? "–" : at, ao == null ? "–" : ao, at != null && ao != null && ao < at);

    $("hours").innerHTML = strip("Today", ht, "bg-mute/50") + strip("Maytró", ho, "bg-accent") +
      '<div class="flex items-center gap-3 text-xs text-mute"><div class="w-20 shrink-0 sm:w-40"></div><div class="flex flex-1 justify-between"><span>06:00</span><span>12:00</span><span>18:00</span><span>22:00</span></div></div>';

    $("note-today").textContent = note(jt);
    $("note-option").textContent = note(jo);
    $("list-today").innerHTML = jt.length ? jt.map(function (j) { return journeyCard(j, false); }).join("") : emptyCard();
    $("list-option").innerHTML = jo.length ? jo.map(function (j) { return journeyCard(j, isNew(j)); }).join("") : emptyCard();

    var moved = opt.moved || [];
    $("moved").innerHTML = moved.length ?
      '<div class="card border-l-4 border-l-accent p-4 text-sm sm:p-5"><strong>What this option changes on the main line.</strong> <span class="text-mute">' +
      moved.map(function (m) {
        return "The " + hhmm(m.published) + " from " + esc(name(m.from)) + " runs " + Math.abs(m.shift) + " minutes " + (m.shift > 0 ? "later" : "earlier") + " through Mayo.";
      }).join(" ") + " Irish Rail would need to confirm these against the rest of the line.</span></div>" : "";

    var q = "?from=" + a + "&to=" + b + "&option=" + opt.key;
    if (location.search !== q) history.replaceState(null, "", q);
  }

  function setup() {
    var params = new URLSearchParams(location.search);
    ["from", "to", "option"].forEach(function (k) { if (params.get(k)) state[k] = params.get(k); });

    var towns = TOWNS.filter(function (t) { return data.places[t]; });
    ["from", "to"].forEach(function (k) {
      $(k).innerHTML = towns.map(function (t) { return '<option value="' + t + '">' + esc(name(t)) + "</option>"; }).join("");
      $(k).value = state[k];
      $(k).addEventListener("change", function () { state[k] = this.value; render(); });
    });
    $("swap").addEventListener("click", function () {
      var f = state.from; state.from = state.to; state.to = f;
      $("from").value = state.from; $("to").value = state.to; render();
    });

    $("options").innerHTML = data.options.filter(function (o) { return o.key !== "today"; }).map(function (o) {
      return '<button type="button" data-key="' + o.key + '">' + esc(o.label) + "</button>";
    }).join("");
    document.querySelectorAll("#options button").forEach(function (btn) {
      btn.addEventListener("click", function () { state.option = this.dataset.key; render(); });
    });

    $("tab-today").addEventListener("click", function () { showTab("today"); });
    $("tab-option").addEventListener("click", function () { showTab("option"); });
    showTab("option");

    var d = new Date(data.date + "T12:00:00");
    $("data-note").textContent = "Timetables for " + d.toLocaleDateString("en-IE", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
      ", from Irish Rail's published GTFS data (" + data.gtfs + "). The Maytró options come from an open-source scheduling model that keeps every Dublin connection Irish Rail guarantees today and the single-track rules. They are proposals, not a real service. A change of train counts if the wait is 2 to " + MAX_CHANGE + " minutes.";
    render();
  }

  fetch("/data/timetables.json").then(function (r) { return r.json(); }).then(function (d) { data = d; setup(); })
    .catch(function () { $("list-today").innerHTML = '<li class="card px-4 py-8 text-center text-sm text-covey">Couldn\'t load the timetables.</li>'; });
})();
