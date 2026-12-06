# Minimum trajectory length is one lattice-wide number, not per primitive

The user first read `min_trajectory_length` as depending on a primitive's own start/end headings (so 0°->0° would give 0). Corrected: it is R x the smallest gap between neighbouring headings, used only to place the first wavefront ring; it guarantees the tightest turn has yawed more than half a bin (pi/N) by the time it passes the first kept straight, so the minimality filter does not drop it (matters for large R; for R = 0.1 m the first ring is 1 cell anyway).

**Evidence**: asked on 2026-11-11 "if going from 0 to 0 degree, minimum_trajectory_length will become 0"; followed the explanation of num_of_headings vs turning_radius before that.

**Implications**: the minimality filter is the next thing to teach (it is why the first ring matters). Expect similar per-primitive vs lattice-wide confusion for `ROTATION_THRESHOLD` and `DISTANCE_THRESHOLD`.
