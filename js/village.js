/*
 * Gingerbread Village renderer.
 *
 * Reads the generated manifest and draws the village as SVG. No dependencies,
 * no build step: the page has to work from a static file server.
 */
(function () {
  "use strict";

  var FIELD = { left: 0, right: 1000, top: 300, base: 545, depth: 150 };
  var SCALE = 0.72;
  var MANIFEST = "houses/manifest.json";

  function el(name, attrs, parent) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs || {}).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
    if (parent) { parent.appendChild(node); }
    return node;
  }

  function groundY(yPercent) {
    // y is the depth of the house: 20 is far back and higher on the field,
    // 85 stands right by the road.
    var t = (Math.max(20, Math.min(85, yPercent)) - 20) / 65;
    return FIELD.base - (1 - t) * FIELD.depth;
  }

  function drawSky(svg) {
    var stars = [
      [60, 40], [140, 90], [225, 35], [300, 120], [410, 60], [520, 30],
      [610, 100], [700, 55], [790, 115], [880, 45], [950, 95], [120, 165],
      [350, 190], [680, 175], [900, 160]
    ];
    stars.forEach(function (p) {
      el("circle", { cx: p[0], cy: p[1], r: 2.2, fill: "#fdf6e8", opacity: 0.9 }, svg);
    });
    el("circle", { cx: 860, cy: 70, r: 34, fill: "#fdf6e8", opacity: 0.92 }, svg);
    el("circle", { cx: 846, cy: 60, r: 30, fill: "#24386b", opacity: 0.55 }, svg);

    // Rolling snow field.
    el("path", {
      d: "M0," + FIELD.top + " Q 250," + (FIELD.top - 40) + " 500," + FIELD.top +
         " T 1000," + FIELD.top + " L1000,620 L0,620 Z",
      fill: "#f3f7fd"
    }, svg);
    el("path", {
      d: "M0," + (FIELD.base + 6) + " Q 500," + (FIELD.base - 22) + " 1000," +
         (FIELD.base + 6) + " L1000,620 L0,620 Z",
      fill: "#ffffff"
    }, svg);

    // Candy-striped road.
    el("path", {
      d: "M0," + (FIELD.base + 18) + " Q 500," + (FIELD.base + 2) + " 1000," +
         (FIELD.base + 18),
      stroke: "#e0559a", "stroke-width": 16, fill: "none", opacity: 0.75
    }, svg);
    el("path", {
      d: "M0," + (FIELD.base + 18) + " Q 500," + (FIELD.base + 2) + " 1000," +
         (FIELD.base + 18),
      stroke: "#ffffff", "stroke-width": 6, fill: "none",
      "stroke-dasharray": "10 22", opacity: 0.9
    }, svg);
  }

  function drawHouse(svg, house) {
    var w = house.width * SCALE;
    var h = house.height * SCALE;
    var x = (house.x / 100) * FIELD.right;
    var bottom = groundY(house.y);
    var top = bottom - h;
    var roofH = w * 0.62;
    var icing = house.icing || "#fdf6e8";
    var wall = house.wall || "#d59a5f";
    var roof = house.roof || "#8c3b2a";
    var candy = house.candy || "#e0559a";

    var group = el("g", { class: "house" }, svg);
    el("title", {}, group).textContent = house.name + " - " + (house.note || "");

    // Shadow on the snow.
    el("ellipse", {
      cx: x, cy: bottom + 4, rx: w * 0.62, ry: 9, fill: "#9fb0d0", opacity: 0.35
    }, group);

    // Walls, with a darker gingerbread edge.
    el("rect", {
      x: x - w / 2, y: top, width: w, height: h, rx: 6,
      fill: wall, stroke: "#8a5a30", "stroke-width": 3
    }, group);

    // Icing trim along the bottom of the walls.
    el("rect", {
      x: x - w / 2, y: bottom - 10, width: w, height: 10, rx: 5, fill: icing
    }, group);

    // Roof: an iced outer triangle with the roof colour inside it.
    el("polygon", {
      points: (x - w * 0.62) + "," + top + " " + x + "," + (top - roofH) + " " +
              (x + w * 0.62) + "," + top,
      fill: icing
    }, group);
    el("polygon", {
      points: (x - w * 0.5) + "," + top + " " + x + "," + (top - roofH * 0.8) + " " +
              (x + w * 0.5) + "," + top,
      fill: roof
    }, group);

    // Candy buttons marching up the roof.
    var steps = 4;
    for (var i = 0; i < steps; i++) {
      var t = (i + 1) / (steps + 1);
      var cx = x - w * 0.5 + w * t;
      var cy = top - roofH * 0.8 * (1 - t) + 6;
      el("circle", { cx: cx, cy: cy, r: 5, fill: candy, stroke: "#ffffff",
                     "stroke-width": 1.5 }, group);
    }

    // Door.
    var doorW = w * 0.22;
    var doorH = h * 0.46;
    el("rect", {
      x: x - doorW / 2, y: bottom - doorH, width: doorW, height: doorH, rx: 6,
      fill: "#7b3f2a", stroke: icing, "stroke-width": 4
    }, group);
    el("circle", { cx: x + doorW / 4, cy: bottom - doorH / 2, r: 3.5,
                   fill: "#ffd9a8" }, group);

    // Windows.
    var winW = w * 0.18;
    var winH = h * 0.22;
    [-1, 1].forEach(function (side) {
      var wx = x + side * w * 0.28 - winW / 2;
      var wy = top + h * 0.26;
      el("rect", {
        x: wx, y: wy, width: winW, height: winH, rx: 3,
        fill: "#ffe6a8", stroke: icing, "stroke-width": 3
      }, group);
      el("line", {
        x1: wx + winW / 2, y1: wy, x2: wx + winW / 2, y2: wy + winH,
        stroke: icing, "stroke-width": 2
      }, group);
      el("line", {
        x1: wx, y1: wy + winH / 2, x2: wx + winW, y2: wy + winH / 2,
        stroke: icing, "stroke-width": 2
      }, group);
      el("circle", { cx: wx + winW / 2, cy: wy + winH / 2, r: 3.5, fill: candy },
         group);
    });

    // Chimney and smoke.
    if (house.smoke) {
      var chx = x + w * 0.26;
      el("rect", {
        x: chx, y: top - roofH * 0.55, width: 16, height: roofH * 0.55,
        fill: "#b2503a", stroke: icing, "stroke-width": 3
      }, group);
      [0, 1, 2].forEach(function (i) {
        el("circle", {
          cx: chx + 8 + i * 7, cy: top - roofH * 0.62 - i * 18, r: 7 + i * 2,
          fill: "#ffffff", opacity: 0.45 - i * 0.1
        }, group);
      });
    }

    // A small candy post in front of the door.
    el("rect", {
      x: x - w * 0.42, y: bottom - 26, width: 6, height: 26, rx: 3, fill: candy
    }, group);
    el("circle", { cx: x - w * 0.42 + 3, cy: bottom - 30, r: 6, fill: "#ffffff" },
       group);
  }

  function drawVillage(svg, houses) {
    drawSky(svg);
    var ordered = houses.slice().sort(function (a, b) { return a.y - b.y; });
    ordered.forEach(function (house) { drawHouse(svg, house); });
  }

  function listHouses(houses) {
    var list = document.getElementById("house-list");
    list.innerHTML = "";
    if (!houses.length) {
      var empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent = "No houses yet. Run tools/build_village.py.";
      list.appendChild(empty);
      return;
    }
    houses.forEach(function (house) {
      var item = document.createElement("li");
      var name = document.createElement("strong");
      name.textContent = house.name;
      item.appendChild(name);
      item.appendChild(document.createTextNode(" - " + (house.note || "")));
      list.appendChild(item);
    });
  }

  function load() {
    var svg = document.getElementById("village");
    fetch(MANIFEST, { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) { throw new Error("manifest " + response.status); }
        return response.json();
      })
      .then(function (manifest) {
        var houses = manifest.houses || [];
        drawVillage(svg, houses);
        listHouses(houses);
      })
      .catch(function (error) {
        svg.innerHTML = "";
        var text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", "500");
        text.setAttribute("y", "300");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("fill", "#fdf6e8");
        text.setAttribute("font-size", "22");
        text.textContent = "Could not load houses/manifest.json (" + error.message +
          "). Serve the folder over http:// instead of file://.";
        svg.appendChild(text);
        listHouses([]);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();
