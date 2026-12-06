// Reusable primitive geometry: same construction as trajectory_generator.py
// (_calculate_trajectory_params), written as ideal geometry (no 5-decimal rounding).
// window.Primitive.solve({th0, x, y, th1, R}) -> result object, angles in radians.
(function () {
  function wrap(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a <= -Math.PI) a += 2 * Math.PI; return a; }
  function cross(a, b) { return a[0] * b[1] - a[1] * b[0]; }

  function solve(p) {
    var u = [Math.cos(p.th0), Math.sin(p.th0)];      // line 1 direction, through origin
    var v = [Math.cos(p.th1), Math.sin(p.th1)];      // line 2 direction, through end point P
    var P = [p.x, p.y];
    var d = wrap(p.th1 - p.th0);                     // signed heading change (left > 0)
    var res = { valid: false, turn: d };

    if (Math.abs(cross(u, v)) < 1e-9) {              // parallel headings
      var along = P[0] * u[0] + P[1] * u[1];
      if (Math.abs(cross(u, P)) < 1e-9 && along > 0 && Math.cos(d) > 0) {
        return { valid: true, straightOnly: true, turn: 0, r: 0, arc: 0, s1: along, s2: 0, total: along, I: null };
      }
      res.reason = 'Parallel headings and the end point is not straight ahead: no straight line, and no single arc, joins them.';
      return res;
    }
    // Intersection I = a*u = P + b*v  ->  solve a*u - b*v = P
    var den = cross(u, v);
    var a = cross(P, v) / den;                       // distance origin -> I along line 1
    var b = cross(P, u) / den;                       // P = I + (-b)*v, so d2 = -b
    var I = [a * u[0], a * u[1]];
    var d1 = a, d2 = -b;
    res.I = I; res.d1 = d1; res.d2 = d2;
    if (d1 < -1e-9) { res.reason = 'Lines meet behind the start (I is before the origin on line 1).'; return res; }
    if (d2 < -1e-9) { res.reason = 'Lines meet beyond the end point (I is after P on line 2).'; return res; }
    var D = Math.abs(d);
    if (D >= Math.PI - 1e-9) { res.reason = 'Turn of 180 degrees or more: not a single-arc primitive.'; return res; }
    var tmin = p.R * Math.tan(D / 2);                // shortest tangent length the radius allows
    res.tmin = tmin;
    var t = Math.min(d1, d2);
    if (t < 1e-9) {
      res.reason = 'The lines meet at the start (or end) point itself, so there is no room for an arc: d1 or d2 is 0, below R*tan(dtheta/2) = ' + tmin.toFixed(4) + ' m.';
      return res;
    }
    if (t < tmin - 1e-9) {
      res.reason = 'min(d1, d2) = ' + t.toFixed(4) + ' m < R*tan(dtheta/2) = ' + tmin.toFixed(4) + ' m, so the arc would be tighter than the minimum turning radius.';
      return res;
    }
    var r = t / Math.tan(D / 2);
    var A0 = [I[0] - t * u[0], I[1] - t * u[1]];     // arc start, on line 1
    var A1 = [I[0] + t * v[0], I[1] + t * v[1]];     // arc end, on line 2
    var left = d > 0;
    var n = left ? [-u[1], u[0]] : [u[1], -u[0]];    // normal toward the centre
    var C = [A0[0] + r * n[0], A0[1] + r * n[1]];
    var arc = r * D;
    return {
      valid: true, straightOnly: false, turn: d, left: left, I: I, d1: d1, d2: d2, tmin: tmin, t: t,
      r: r, A0: A0, A1: A1, C: C, arc: arc, s1: d1 - t, s2: d2 - t, total: arc + (d1 - t) + (d2 - t)
    };
  }

  // Sample poses for drawing.
  function sample(p, sol, n) {
    var pts = [];
    if (!sol.valid) return pts;
    if (sol.straightOnly) { return [[0, 0], [p.x, p.y]]; }
    var k, th;
    pts.push([0, 0]);
    pts.push(sol.A0);
    var start = Math.atan2(sol.A0[1] - sol.C[1], sol.A0[0] - sol.C[0]);
    var sweep = sol.turn;                            // CCW when left
    for (k = 1; k <= n; k++) {
      th = start + sweep * k / n;
      pts.push([sol.C[0] + sol.r * Math.cos(th), sol.C[1] + sol.r * Math.sin(th)]);
    }
    pts.push([p.x, p.y]);
    return pts;
  }

  window.Primitive = { solve: solve, sample: sample, wrap: wrap };
})();
