/* Shelf - optional enhancements for nginx autoindex. MIT license.
   Without JavaScript the plain, styled nginx listing is shown.
   With JavaScript this turns it into a table with full file names and a search box. */
(function () {
  "use strict";

  function init() {
    var pre = document.querySelector("main pre");
    if (!pre) return;

    var rows = [];
    var links = pre.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute("href");
      // The text after each link holds the date and size, e.g. "   27-Nov-2026 22:55     12M"
      var info = (a.nextSibling && a.nextSibling.nodeType === 3) ? a.nextSibling.nodeValue.trim() : "";
      var parts = info.split(/\s+/);
      var name;
      if (href === "../") {
        if (location.pathname === "/") continue; // nothing above the top folder
        name = "Parent folder";
      } else {
        // nginx cuts long names at 50 characters; the link itself has the full name
        try { name = decodeURIComponent(href.replace(/\/$/, "")); } catch (e) { name = a.textContent; }
      }
      rows.push({
        href: href,
        name: name,
        date: parts.length >= 2 ? parts[0] + " " + parts[1] : "",
        size: parts.length >= 3 && parts[2] !== "-" ? parts[2] : ""
      });
    }

    var table = document.createElement("table");
    table.className = "listing-table";
    table.innerHTML = '<thead><tr><th class="name">Name</th><th class="date">Date</th><th class="size">Size</th></tr></thead>';
    var tbody = document.createElement("tbody");
    rows.forEach(function (r) {
      var tr = document.createElement("tr");
      var tdName = document.createElement("td");
      tdName.className = "name";
      var link = document.createElement("a");
      link.setAttribute("href", r.href);
      link.textContent = r.name;
      tdName.appendChild(link);
      var tdDate = document.createElement("td");
      tdDate.className = "date";
      tdDate.textContent = r.date;
      var tdSize = document.createElement("td");
      tdSize.className = "size";
      tdSize.textContent = r.size;
      tr.appendChild(tdName);
      tr.appendChild(tdDate);
      tr.appendChild(tdSize);
      tr.dataset.search = r.href === "../" ? "" : r.name.toLowerCase();
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    var search = document.createElement("input");
    search.type = "search";
    search.className = "search";
    search.placeholder = "Search this folder";
    search.setAttribute("aria-label", "Search this folder");

    var empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No matching files.";
    empty.hidden = true;

    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      Array.prototype.forEach.call(tbody.rows, function (tr) {
        var match = !q || (tr.dataset.search && tr.dataset.search.indexOf(q) !== -1);
        tr.hidden = !match;
        if (match) shown++;
      });
      empty.hidden = shown > 0;
    });

    pre.parentNode.insertBefore(search, pre);
    pre.parentNode.insertBefore(table, pre);
    pre.parentNode.insertBefore(empty, pre);
    pre.remove();

    // Show "Index of /WoW/Streamers/" as a clickable path
    var h1 = document.querySelector("main h1");
    if (h1) {
      var path = decodeURIComponent(location.pathname).split("/").filter(Boolean);
      h1.textContent = "";
      var home = document.createElement("a");
      home.href = "/";
      home.textContent = "Home";
      h1.appendChild(home);
      var url = "/";
      path.forEach(function (p) {
        url += encodeURIComponent(p) + "/";
        var sep = document.createElement("span");
        sep.className = "sep";
        sep.textContent = "/";
        h1.appendChild(sep);
        var seg = document.createElement("a");
        seg.href = url;
        seg.textContent = p;
        h1.appendChild(seg);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
