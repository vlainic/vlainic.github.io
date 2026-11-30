# LZR league scheduler (2023-2025)

*Side project for a weekend sports league - Python, OR-Tools (MIP), pandas, PyInstaller*

A friend runs the **LZR** weekend leagues in Novi Sad. Every few days he needs a new **round** of matches across leagues and halls. For years that meant hours in Excel. I built a small **optimization program** that reads his workbook, respects the league rules, and writes the next round back into the sheet.

## What I actually learned

- **Optimization framing:** hard rules become constraints; nice-to-haves become what you optimize for; sometimes you only fill part of a weekend when there are more pairings than courts.
- **Mixed-integer solver:** set a time limit; a **good enough** schedule beats waiting forever for "perfect."
- **Incremental work:** solve **this** weekend from **last** weekend's file, not one giant season-long solve.
- **Dirty data:** typos in team names, teams that quit mid-season, sanity checks before anyone publishes the draw.
- **Deliverable:** a post-friendly text export and a Windows app for a non-programmer, not just a solver log line.

---

## The problem

**143 teams in 6 leagues**, on the order of **80+ court-time slots** per weekend - same league only, season pairing rules, one game per team per round, venue wishes, and history carried over from older round sheets. Soft scoring for preferred kickoff times and courts; a bit of fairness so the same teams are not always stuck with byes or the best slots.

---

## The model

**Excel in, Excel out.** The program loads tables with pandas, builds a legal-match map and preference costs (who plays whom, when, where), and maps awkward kickoff times through a small config file when the sheet is messy. Each weekend is a **partial** solve: not every remaining pairing fits the courts you actually have. Runs take on the order of **two and a half minutes**; I am fine stopping at feasible when the clock runs out.

It has been used live for many rounds in a row (chained workbooks, fuzzy name matching, text export for social posts).

---

## Shipping to a non-programmer

A small folder of scripts plus frozen **Windows executables**: run the solver, export the announcement text, run a duplicate checker. I built on real Windows, not Wine - packing scientific Python for distribution is picky about the OS.

## Still open

"Linked teams" (always schedule together) is sketched but not hooked up; some stats code is duplicated; double-round and retired-team lists still live as magic numbers in the source; a tidier config format is half-designed but Excel stays the source of truth.