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

  function row(j, isNew) {
    var mins = j.arr - j.dep, how;
    if (j.legs.length > 1) {
      how = "Change at " + esc(name(j.legs[0].to).replace(/ Junction$/, "")) + ", " + (j.legs[1].dep - j.legs[0].arr) + " min";
    } else {
      how = "Direct";
    }
    return '<tr' + (isNew ? ' class="bg-newbg/50"' : "") + '>' +
      '<td class="font-bold tabular-nums' + (isNew ? " shadow-[inset_4px_0_0_rgb(var(--hoop))] !pl-3" : "") + '">' + hhmm(j.dep) +
      (isNew ? ' <span class="tag-new ml-1 align-[1px]">New</span>' : "") + '</td>' +
      '<td class="font-bold tabular-nums">' + hhmm(j.arr) + '</td>' +
      '<td><span class="tabular-nums">' + mins + ' min</span><span class="block whitespace-nowrap text-sm text-mute">' + how + '</span></td></tr>';
  }

  function emptyRow() {
    return '<tr><td colspan="3" class="py-6 text-mute">No trains, or no change shorter than ' + MAX_CHANGE + ' minutes.</td></tr>';
  }

  function srow(label, before, after, better) {
    return '<tr><td>' + label + '</td><td class="num text-mute">' + before + '</td><td class="num font-bold' + (better ? " text-accent" : "") + '">' + after + '</td></tr>';
  }

  function strip(label, hours, cls) {
    var cells = "";
    for (var h = FIRST_HOUR; h <= LAST_HOUR; h++) {
      cells += '<div title="' + String(h).padStart(2, "0") + ':00" class="h-4 flex-1 ' + (hours[h] ? cls : "bg-rule/70") + '"></div>';
    }
    return '<div class="flex items-center gap-2"><div class="w-16 shrink-0 text-sm font-semibold">' + esc(label) + '</div>' +
      '<div class="flex flex-1 gap-px">' + cells + '</div></div>';
  }

  function note(js) {
    if (!js.length) return "No trains for this journey.";
    return js.length + (js.length === 1 ? " train" : " trains") + " a day";
  }

  function first(js, k) { return js.length ? hhmm(js.reduce(function (m, j) { return Math.min(m, j[k]); }, 1e9)) : "–"; }
  function last(js, k) { return js.length ? hhmm(js.reduce(function (m, j) { return Math.max(m, j[k]); }, -1)) : "–"; }

  function showTab(which) {
    [["today", $("tab-today"), $("col-today")], ["option", $("tab-option"), $("col-option")]].forEach(function (x) {
      var on = x[0] === which;
      x[1].className = "-mb-px flex-1 border-b-4 px-3 py-3 font-semibold " + (on ? "border-hoop text-fg" : "border-transparent text-mute");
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

    $("option").value = opt.key;
    $("option-desc").textContent = opt.description;
    $("title-option").textContent = "With Maytró: " + opt.label;
    document.querySelectorAll(".schematic .stn").forEach(function (el) {
      el.classList.toggle("on", el.id === "st-" + a || el.id === "st-" + b);
    });

    if (a === b) {
      $("route").textContent = "Pick two different towns";
      $("headline").textContent = "";
      $("summary").innerHTML = ""; $("hours").innerHTML = ""; $("moved").innerHTML = "";
      $("note-today").textContent = $("note-option").textContent = "";
      $("list-today").innerHTML = $("list-option").innerHTML = "";
      return;
    }

    var jt = journeys(today, a, b), jo = journeys(opt, a, b);
    var ht = hoursServed(jt), ho = hoursServed(jo);
    var nt = Object.keys(ht).length, no = Object.keys(ho).length;
    var at = avgMinutes(jt), ao = avgMinutes(jo);
    // "new" = no train today leaving within 15 minutes of this one
    var isNew = function (j) { return !jt.some(function (k) { return Math.abs(k.dep - j.dep) <= 15; }); };

    $("route").textContent = name(a) + " to " + name(b);
    var more = jo.length - jt.length;
    $("headline").textContent = more > 0 ?
      more + (more === 1 ? " more train" : " more trains") + " a day than today, with the first arriving at " + first(jo, "arr") + " instead of " + first(jt, "arr") + "." :
      (more === 0 ? "The same number of trains as today." : "Fewer direct options than today on this journey.");

    $("summary").innerHTML =
      srow("Trains a day", jt.length, jo.length, jo.length > jt.length) +
      srow("First arrival", first(jt, "arr"), first(jo, "arr"), jo.length && (!jt.length || first(jo, "arr") < first(jt, "arr"))) +
      srow("Last departure", last(jt, "dep"), last(jo, "dep"), jo.length && (!jt.length || last(jo, "dep") > last(jt, "dep"))) +
      srow("Hours with a train", nt + " of 17", no + " of 17", no > nt) +
      srow("Average journey", at == null ? "–" : at + " min", ao == null ? "–" : ao + " min", at != null && ao != null && ao < at);

    $("hours").innerHTML = strip("Today", ht, "bg-mute") + strip("Maytró", ho, "bg-accent") +
      '<div class="flex items-center gap-2 text-xs text-mute"><div class="w-16 shrink-0"></div><div class="flex flex-1 justify-between"><span>06</span><span>12</span><span>18</span><span>22</span></div></div>';

    $("note-today").textContent = note(jt);
    $("note-option").textContent = note(jo);
    $("list-today").innerHTML = jt.length ? jt.map(function (j) { return row(j, false); }).join("") : emptyRow();
    $("list-option").innerHTML = jo.length ? jo.map(function (j) { return row(j, isNew(j)); }).join("") : emptyRow();

    var moved = opt.moved || [];
    $("moved").innerHTML = moved.length ?
      '<div class="border-l-4 border-accent bg-field p-4 text-[15px]"><strong>What this option changes on the main line.</strong> ' +
      moved.map(function (m) {
        return "The " + hhmm(m.published) + " from " + esc(name(m.from)) + " runs " + Math.abs(m.shift) + " minutes " + (m.shift > 0 ? "later" : "earlier") + " through Mayo.";
      }).join(" ") + " Irish Rail would need to confirm these against the rest of the line.</div>" : "";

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

    $("option").innerHTML = data.options.filter(function (o) { return o.key !== "today"; }).map(function (o) {
      return '<option value="' + o.key + '">' + esc(o.label) + "</option>";
    }).join("");
    $("option").addEventListener("change", function () { state.option = this.value; render(); });

    $("tab-today").addEventListener("click", function () { showTab("today"); });
    $("tab-option").addEventListener("click", function () { showTab("option"); });
    showTab("option");

    var d = new Date(data.date + "T12:00:00");
    $("data-note").textContent = "Timetables for " + d.toLocaleDateString("en-IE", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
      ", from Irish Rail's published GTFS data (" + data.gtfs + "). The Maytró options come from an open-source scheduling model that keeps every Dublin connection Irish Rail guarantees today and the single-track rules. They are proposals, not a real service. A change of train counts if the wait is 2 to " + MAX_CHANGE + " minutes.";
    render();
  }

  fetch("/data/timetables.json").then(function (r) { return r.json(); }).then(function (d) { data = d; setup(); })
    .catch(function () { $("list-today").innerHTML = '<tr><td colspan="3" class="text-covey">Couldn\'t load the timetables.</td></tr>'; });
})();
