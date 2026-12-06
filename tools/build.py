#!/usr/bin/env python3
"""Build reference/*.html from src/*.src.html: inline assets/style.css and <!--INCLUDE x.svg--> figures,
so each reference page is one self-contained file that can be emailed or put on a wiki."""
import pathlib, re
W = pathlib.Path(__file__).resolve().parents[1]
css = (W / "assets/style.css").read_text()
for src in sorted((W / "src").glob("*.src.html")):
    s = src.read_text()
    s = s.replace('<link rel="stylesheet" href="../assets/style.css">', "<style>\n" + css + "</style>")
    s = re.sub(r"<!--INCLUDE ([\w.-]+)-->", lambda m: (W / "assets" / m.group(1)).read_text(), s)
    assert "<!--INCLUDE" not in s and "../assets/" not in s, src
    out = W / "reference" / src.name.replace(".src.html", ".html")
    out.write_text(s)
    print("built", out, len(s), "bytes")
