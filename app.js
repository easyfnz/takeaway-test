/* Peking Chinese Takeaway: page behaviour.
   You shouldn't need to edit this file. Content lives in site-data.js. */
(function () {
  "use strict";
  var SITE = window.SITE;
  if (!SITE) return;
  var biz = SITE.business;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "class") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return node;
  }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function money(p) { return "£" + p; }

  /* ---------- Business details ---------- */
  var addressInline = biz.addressLines.slice(0, -1).join(", ") + " " + biz.addressLines[biz.addressLines.length - 1];
  each('[data-site="name"]', function (n) { n.textContent = biz.name; });
  each('[data-site="short-name"]', function (n) { n.textContent = biz.shortName; });
  each('[data-site="tagline"]', function (n) { n.textContent = biz.tagline; });
  each('[data-site="phone"]', function (n) { n.textContent = biz.phoneDisplay; });
  each('[data-site="phone-link"]', function (n) { n.href = "tel:" + biz.phoneLink; });
  each('[data-site="maps-link"]', function (n) { n.href = biz.mapsLink; });
  each('[data-site="facebook"]', function (n) {
    if (biz.facebook) n.href = biz.facebook; else (n.closest("li") || n.closest("p") || n).remove();
  });
  each('[data-site="address-inline"]', function (n) { n.textContent = addressInline; });
  each('[data-site="how-to-order"]', function (n) { n.textContent = biz.howToOrder; });

  var addr = document.getElementById("address-block");
  if (addr) {
    addr.textContent = "";
    biz.addressLines.forEach(function (line, i) {
      if (i) addr.appendChild(document.createElement("br"));
      addr.appendChild(document.createTextNode(line));
    });
  }

  /* ---------- Opening hours ---------- */
  var hoursBody = document.getElementById("hours-body");
  var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var todayName = dayNames[new Date().getDay()];
  if (hoursBody) {
    hoursBody.textContent = "";
    biz.hours.forEach(function (h) {
      var row = el("tr", h.day === todayName ? { class: "is-today" } : null, [
        el("th", { scope: "row", text: h.day + (h.day === todayName ? " (today)" : "") }),
        el("td", { text: h.time })
      ]);
      hoursBody.appendChild(row);
    });
  }
  var todayEl = document.getElementById("today-hours");
  var todayHours = biz.hours.filter(function (h) { return h.day === todayName; })[0];
  if (todayEl && todayHours) {
    todayEl.textContent = todayHours.time === "Closed" ? "Closed today (" + todayName + ")" : todayName + ", " + todayHours.time;
  }

  /* ---------- About ---------- */
  var about = document.getElementById("about-text");
  if (about && SITE.about) {
    about.textContent = "";
    SITE.about.forEach(function (p) { about.appendChild(el("p", { text: p })); });
  }

  /* ---------- Allergy ---------- */
  var a = SITE.allergy;
  if (a) {
    document.getElementById("allergy-contains").textContent = a.contains;
    document.getElementById("allergy-may").textContent = a.mayContain;
    var list = document.getElementById("allergy-list");
    a.list.forEach(function (x) { list.appendChild(el("li", { text: x })); });
    document.getElementById("allergy-advice").textContent = a.advice;
  }

  /* ---------- Menu ---------- */
  var menuList = document.getElementById("menu-list");
  var catList = document.getElementById("cat-list");
  var searchIndex = [];
  var catalogue = {};   // every orderable choice, by key
  var slots = [];       // the add / quantity controls on each dish

  SITE.menu.forEach(function (cat) {
    var headingId = "cat-" + cat.id;
    var h3 = el("h3", { id: headingId + "-title" }, [cat.title]);
    if (cat.subtitle) h3.appendChild(el("span", { class: "cat-sub", text: cat.subtitle }));
    var ul = el("ul", { class: "items" });

    cat.items.forEach(function (item) {
      var name = el("span", { class: "item-name" }, [item.name]);
      if (item.spice) name.appendChild(el("span", { class: "tag", text: item.spice }));
      var li = el("li", { class: "item" }, [
        el("span", { class: "item-no", "aria-label": "Number " + item.no, text: item.no }),
        name
      ]);
      if (item.price) li.appendChild(el("span", { class: "item-price", text: money(item.price) }));
      if (item.note) li.appendChild(el("span", { class: "item-note", text: item.note }));
      if (item.prices) {
        li.appendChild(el("span", { class: "item-prices" }, item.prices.map(function (p) {
          return el("span", { class: "size-price" }, [p.label, el("b", { text: money(p.price) })]);
        })));
      }
      var options = item.prices
        ? item.prices.map(function (p) { return { key: item.no + "|" + p.label, size: p.label, price: p.price }; })
        : [{ key: item.no + "|", size: "", price: item.price }];
      var actions = el("span", { class: "item-actions" });
      options.forEach(function (o) {
        var entry = { key: o.key, no: item.no, name: item.name, size: o.size, price: o.price };
        catalogue[o.key] = entry;
        var slot = el("span", { class: "order-slot", "data-key": o.key });
        actions.appendChild(slot);
        slots.push(slot);
      });
      li.appendChild(actions);
      if (item.includes) {
        li.appendChild(el("ul", { class: "includes", "aria-label": "Includes" },
          item.includes.map(function (x) { return el("li", { text: x }); })));
      }
      if (item.review) li.appendChild(el("span", { class: "review-flag", text: "Owner to check: " + item.review }));
      ul.appendChild(li);
      searchIndex.push({
        li: li, cat: cat.id, no: String(item.no).toLowerCase(),
        text: [item.name, item.note, item.spice, (item.includes || []).join(" ")].join(" ").toLowerCase()
      });
    });

    menuList.appendChild(el("section", { class: "menu-cat", id: headingId, "aria-labelledby": headingId + "-title" }, [h3, ul]));
    catList.appendChild(el("li", { "data-cat": cat.id }, [el("a", { href: "#" + headingId, text: cat.title })]));
  });

  var noResults = el("p", { class: "no-results", hidden: "" });
  menuList.appendChild(noResults);

  /* Highlight the category you're looking at */
  var links = Array.prototype.slice.call(catList.querySelectorAll("a"));
  function setCurrent(id) {
    links.forEach(function (lnk) {
      var on = lnk.getAttribute("href") === "#" + id;
      if (on) {
        lnk.setAttribute("aria-current", "true");
        var bar = catList, left = lnk.offsetLeft - 16;
        if (left < bar.scrollLeft || lnk.offsetLeft + lnk.offsetWidth > bar.scrollLeft + bar.clientWidth) {
          bar.scrollTo({ left: left, behavior: "auto" });
        }
      } else lnk.removeAttribute("aria-current");
    });
  }
  var catNav = document.querySelector(".cat-nav");
  var ticking = false;
  function updateCurrent() {
    ticking = false;
    var line = (catNav ? catNav.getBoundingClientRect().bottom : 0) + 24;
    var sections = menuList.querySelectorAll(".menu-cat:not([hidden])");
    var current = null, bestTop = -Infinity;
    var stuck = !catNav || catNav.getBoundingClientRect().top <= 1;
    for (var i = 0; stuck && i < sections.length; i++) {
      var top = sections[i].getBoundingClientRect().top;
      if (top <= line && top > bestTop + 1) { current = sections[i].id; bestTop = top; }
    }
    if (current) setCurrent(current);
    else links.forEach(function (l) { l.removeAttribute("aria-current"); });
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateCurrent); }
  }, { passive: true });
  updateCurrent();

  /* ---------- Order list ----------
     A simple list to help customers phone or bring in their order.
     It is saved only on the customer's own device. There is no payment. */
  var STORE = "peking-order-v1";
  var order = {};
  try { order = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { order = {}; }
  Object.keys(order).forEach(function (k) { if (!catalogue[k] || !(order[k] > 0)) delete order[k]; });

  var bar = document.getElementById("order-bar");
  var barCount = document.getElementById("order-bar-count");
  var barTotal = document.getElementById("order-bar-total");
  var dialog = document.getElementById("order-dialog");
  var listEl = document.getElementById("order-lines");
  var totalEl = document.getElementById("order-total");
  var emptyEl = document.getElementById("order-empty");
  var filledEl = document.getElementById("order-filled");
  var live = document.getElementById("order-live");

  function pence(p) { return Math.round(parseFloat(p) * 100); }
  function fmt(pn) { return "£" + (pn / 100).toFixed(2); }
  function label(e) { return e.name + (e.size ? " (" + e.size + ")" : ""); }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(order)); } catch (e) {} }
  function totals() {
    var n = 0, t = 0;
    Object.keys(order).forEach(function (k) { n += order[k]; t += order[k] * pence(catalogue[k].price); });
    return { count: n, total: t };
  }

  function renderSlot(slot) {
    var key = slot.getAttribute("data-key"), e = catalogue[key], q = order[key] || 0;
    slot.textContent = "";
    var what = label(e);
    if (!q) {
      slot.appendChild(el("button", { type: "button", class: "add-btn", "data-act": "add", "aria-label": "Add " + what + " to your list" },
        ["+ Add" + (e.size ? " " + e.size : "")]));
    } else {
      slot.appendChild(el("span", { class: "stepper", role: "group", "aria-label": what + " quantity" }, [
        el("button", { type: "button", "data-act": "dec", "aria-label": "Remove one " + what }, ["−"]),
        el("span", { class: "qty", text: (e.size ? e.size + " × " : "× ") + q }),
        el("button", { type: "button", "data-act": "add", "aria-label": "Add another " + what }, ["+"])
      ]));
    }
  }

  function renderList() {
    var keys = Object.keys(order).sort(function (a, b) {
      var na = parseInt(catalogue[a].no, 10), nb = parseInt(catalogue[b].no, 10);
      if (isNaN(na)) na = 1000; if (isNaN(nb)) nb = 1000;
      return na - nb || a.localeCompare(b);
    });
    listEl.textContent = "";
    keys.forEach(function (k) {
      var e = catalogue[k], q = order[k];
      listEl.appendChild(el("li", { class: "order-line" }, [
        el("span", { class: "ol-no", text: e.no }),
        el("span", { class: "ol-name", text: label(e) }),
        el("span", { class: "stepper small order-slot", "data-key": k, role: "group", "aria-label": label(e) + " quantity" }, [
          el("button", { type: "button", "data-act": "dec", "aria-label": "Remove one " + label(e) }, ["−"]),
          el("span", { class: "qty", text: String(q) }),
          el("button", { type: "button", "data-act": "add", "aria-label": "Add another " + label(e) }, ["+"])
        ]),
        el("span", { class: "ol-price", text: fmt(q * pence(e.price)) })
      ]));
    });
    var t = totals();
    totalEl.textContent = fmt(t.total);
    emptyEl.hidden = t.count > 0;
    filledEl.hidden = t.count === 0;
  }

  function render(changedKey) {
    slots.forEach(function (s) { if (!changedKey || s.getAttribute("data-key") === changedKey) renderSlot(s); });
    var t = totals();
    bar.hidden = t.count === 0;
    document.body.classList.toggle("has-order", t.count > 0);
    barCount.textContent = t.count + (t.count === 1 ? " item" : " items");
    barTotal.textContent = fmt(t.total);
    if (dialog.open) renderList();
  }

  function change(key, delta) {
    var q = (order[key] || 0) + delta;
    if (q > 0) order[key] = Math.min(q, 99); else delete order[key];
    save();
    render(key);
    var e = catalogue[key], t = totals();
    live.textContent = (q > 0 ? label(e) + ": " + order[key] + ". " : label(e) + " removed. ") + "List total " + fmt(t.total) + ".";
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-act]");
    if (!btn) return;
    var slot = btn.closest("[data-key]");
    if (!slot) return;
    var key = slot.getAttribute("data-key");
    var act = btn.getAttribute("data-act");
    var wasInSlot = !btn.closest("#order-dialog");
    change(key, act === "add" ? 1 : -1);
    // keep keyboard focus on the same control after it is redrawn
    var again = (wasInSlot ? slots.filter(function (s) { return s.getAttribute("data-key") === key; })[0]
      : listEl.querySelector('[data-key="' + key + '"]'));
    if (again) {
      var target = again.querySelector('[data-act="' + act + '"]') || again.querySelector("[data-act]");
      if (target) target.focus();
      else if (!wasInSlot) document.getElementById("order-close").focus();
    }
  });

  document.getElementById("order-open").addEventListener("click", function () {
    renderList();
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute("open", "");
  });
  document.getElementById("order-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (ev) { if (ev.target === dialog) dialog.close(); });
  document.getElementById("order-clear").addEventListener("click", function () {
    order = {}; save(); render(); renderList();
    live.textContent = "Your list is now empty.";
    document.getElementById("order-close").focus();
  });
  document.getElementById("order-copy").addEventListener("click", function () {
    var lines = Object.keys(order).map(function (k) { var e = catalogue[k]; return order[k] + " × No. " + e.no + " " + label(e); });
    var text = lines.join("\n") + "\nTotal: " + fmt(totals().total);
    var btn = this;
    function done(ok) { btn.textContent = ok ? "Copied" : "Couldn't copy"; setTimeout(function () { btn.textContent = "Copy list"; }, 2000); }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    else done(false);
  });
  render();

  /* Search */
  var search = document.getElementById("menu-search");
  var status = document.getElementById("search-status");
  var timer;
  function runSearch() {
    var q = search.value.trim().toLowerCase();
    var shownPerCat = {}, total = 0;
    searchIndex.forEach(function (row) {
      var match = !q || row.no === q || row.text.indexOf(q) !== -1;
      row.li.hidden = !match;
      if (match) { shownPerCat[row.cat] = (shownPerCat[row.cat] || 0) + 1; total++; }
    });
    SITE.menu.forEach(function (cat) {
      var show = !!shownPerCat[cat.id];
      document.getElementById("cat-" + cat.id).hidden = !show;
      catList.querySelector('[data-cat="' + cat.id + '"]').hidden = !show;
    });
    updateCurrent();
    if (!q) { status.textContent = ""; noResults.hidden = true; return; }
    status.textContent = total ? total + (total === 1 ? " dish matches" : " dishes match") + " “" + search.value.trim() + "”" : "";
    noResults.hidden = total > 0;
    noResults.textContent = "No dishes match “" + search.value.trim() + "”. Try another word, or call us on " + biz.phoneDisplay + ".";
  }
  search.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(runSearch, 120); });
})();
