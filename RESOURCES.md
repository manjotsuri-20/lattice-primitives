# Lattice primitives Resources

## Knowledge

- [Paper: Pivtoraiko & Kelly (2005), _Generating Near Minimal Control Sets for Constrained Motion Planning in Discrete State Spaces_](https://www.ri.cmu.edu/pub_files/pub4/pivtoraiko_mihail_2005_1/pivtoraiko_mihail_2005_1.pdf)
  The method the generator follows. Use for: what "minimal control set" means and why it preserves reachability.
- [Nav2 upstream generator README](https://github.com/ros-navigation/navigation2/blob/main/nav2_smac_planner/lattice_primitives/README.md)
  Upstream of our copy. Use for: parameter intent, output format, and differences (upstream adds `trajectory_distinctness_ratio`). Its radius-check sentence ("less than") contradicts the code.
- Repo: `Navigation/global_planner/smac_planner/lattice_primitives/*.py`
  Ground truth for every formula. Use for: anything the docs and the code disagree on.
- Repo: `smac_planner/src/nav2_smac_planner/node_lattice.cpp`, `smac_planner_lattice.cpp`, `include/nav2_smac_planner/utils.hpp`
  How the JSON is consumed. Use for: bins, costs, resolution and radius handling.

## Wisdom (Communities)

- [ROS Discourse, Navigation category](https://discourse.ros.org/c/navigation/44)
  Where Nav2 maintainers discuss planners. Use for: design questions about lattice vs hybrid.
- [navigation2 GitHub issues/discussions](https://github.com/ros-navigation/navigation2/issues)
  Use for: known generator bugs, upstream fixes to backport.
- Internal: amr-dynamo navigation team reviews. Use for: which primitive set fits each robot model.

## Gaps

- Official Nav2 docs page for configuring the lattice planner: the docs.nav2.org URLs tried on 2026-11-12 returned 404; find the current location.
