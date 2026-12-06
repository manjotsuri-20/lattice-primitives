# Notes

- Preferences (2026-11-12): workspace outside the repo; share as plain HTML files only (nothing published to claude.ai);
  shared docs are for nav-team engineers; started with "reference doc + 1 lesson".
- User asks to be asked clarifying questions at the start of each new task.
- Build: reference pages are generated. Edit `src/*.src.html`, then run `python3 tools/build.py`, which inlines
  `assets/style.css` and `<!--INCLUDE fig.svg-->` figures into `reference/*.html` (single-file, emailable).
  Lessons link `../assets/` directly and are not meant to be emailed on their own.
- Components in `assets/`: style.css (tokens, light/dark, print), quiz.js (`.quiz-q[data-answer]`),
  primitive.js (`Primitive.solve/sample`, same geometry as trajectory_generator.py), fig-*.svg.
- Lesson 2 candidate: the minimality filter - predict kept/dropped and the primitive count (output.json 832 vs output_diff 104).
