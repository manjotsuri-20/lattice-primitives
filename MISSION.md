# Mission: Lattice motion primitives in amr-dynamo's smac planner

## Why
Understand exactly how `smac_planner/lattice_primitives` generates the State Lattice motion primitives, well enough to choose generator parameters for our robots with confidence and to explain the method to the navigation team.

## Success looks like
- Can build a primitive by hand (feasibility, radius, length) and predict whether the generator keeps it.
- Can predict how `turning_radius`, `num_of_headings`, `grid_resolution` and `stopping_threshold` change the primitive set and its size.
- Can regenerate a primitive file, sanity-check it, and wire it into `SmacPlannerLattice` without breaking the build.
- Has a shareable explainer the team can read without the author present.

## Constraints
- Workspace lives outside the repo (`~/learning/lattice-primitives`); shared as plain HTML files, nothing published.
- Audience for shared material: nav team engineers who know ROS/move_base but not lattice generation.

## Out of scope
- Hybrid-A* internals (`SmacPlannerHybrid`), except where the contrast helps.
- Smoother and costmap tuning.
