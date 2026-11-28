/* Shelf - optional enhancements for directory listings. MIT license.
   Without JavaScript the styled listing is shown as it is.
   With JavaScript:
   - nginx and Apache: the plain listing becomes a table with full file names and a folder path at the top
   - all servers (nginx, Apache, Caddy): a search box that filters the folder as you type */
(function () {
  "use strict";

  // nginx and Apache list files in a <pre> block. Turn it into the same table Caddy's template renders.
  function tableFromPre(pre) {
    var rows = [];
    var links = pre.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute("href");
      // The text after each link holds the date and size, e.g. "   27-Nov-2026 22:55     12M"
      var info = (a.nextSibling && a.nextSibling.nodeType === 3) ? a.nextSibling.nodeValue.trim() : "";
      var parts = info.split(/\s+/);
      var isParent = href === "../" || a.textContent.trim() === "Parent Directory"; // nginx / Apache
      var name;
      if (isParent) {
        if (location.pathname === "/") continue; // nothing above the top folder
        href = "../";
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
      [["name", null], ["date", r.date], ["size", r.size]].forEach(function (col) {
        var td = document.createElement("td");
        td.className = col[0];
        if (col[0] === "name") {
          var link = document.createElement("a");
          link.setAttribute("href", r.href);
          link.textContent = r.name;
          td.appendChild(link);
        } else {
          td.textContent = col[1];
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    pre.parentNode.insertBefore(table, pre);
    pre.remove();
    return table;
  }

  // Show the current folder as a clickable path: Home / Videos / 2016
  function folderPath(beforeElement) {
    var h1 = document.querySelector("main h1");
    if (!h1) { // Apache doesn't add a heading
      h1 = document.createElement("h1");
      beforeElement.parentNode.insertBefore(h1, beforeElement);
    }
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

  function addSearch(table) {
    var tbody = table.tBodies[0];
    if (!tbody) return;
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
        var link = tr.querySelector("td.name a");
        var isParent = link && link.getAttribute("href") === "../";
        var text = link && !isParent ? link.textContent.toLowerCase() : "";
        var match = !q || text.indexOf(q) !== -1;
        tr.hidden = !match;
        if (match) shown++;
      });
      empty.hidden = shown > 0;
    });

    table.parentNode.insertBefore(search, table);
    table.parentNode.insertBefore(empty, table.nextSibling);
  }

  function init() {
    var pre = document.querySelector("main pre");
    var table;
    if (pre) {
      table = tableFromPre(pre);
      folderPath(table);
    } else {
      table = document.querySelector("main table.listing-table"); // Caddy renders the table itself
    }
    if (table) addSearch(table);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
