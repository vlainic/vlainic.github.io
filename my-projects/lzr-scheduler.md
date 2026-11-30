# LZR league scheduler (2023-2025)

*Side project for a weekend sports league - Python, OR-Tools (MIP), pandas, PyInstaller*

A friend runs the **LZR** weekend leagues in Novi Sad. Every few days he needs a new round (`kolo`) of matches across leagues and halls. For years that meant hours in Excel. I turned the workbook into a **mixed-integer program** that reads the sheet, respects the rules, and writes the next round back out.

## What I actually learned

- **OR framing:** hard rules as constraints, soft wishes as the objective; partial weekends when there are more pairings than courts.
- **OR-Tools MIP (SCIP):** time limit; **feasible** is fine when optimal is slow.
- **Incremental ops:** optimize this weekend from last weekend's file, not one heroic season solve.
- **Dirty data:** fuzzy team names, disbanded teams, roster asserts, duplicate-check before publish.
- **Deliverable:** readable post + Windows exe for a non-programmer, not just a solver status.

---

## The problem

**143 teams in 6 leagues**, on the order of **80+ court-time slots** per weekend - same league only, season pairing rules, one game per team per round, venue wishes, history from older `koloXX` sheets. Soft scores for time and court preferences; fairness for byes and recent good slots.

---

## The model

**Excel in, Excel out** via pandas. **OR-Tools** mixed-integer program: legal-pair matrix, preference costs over team-team-slot triples, **JSON time mapping** for messy kickoffs. Each weekend solve is **partial** (not every remaining pair fits on the available courts). Roughly **150 seconds** per run; accept feasible when needed.

`DataStorage` / `ScheduleLZR` in `schedule_lzr.py`; live season **kolo 4-15+** with chained workbooks, fuzzy names, and text export for posts.

---

## Shipping to a non-programmer

**`lzr-rasporedar/`** plus frozen **PyInstaller** exes on Windows: solver, text exporter, duplicate checker. Built on Windows (not Wine) because scientific Python + PyInstaller is OS-specific.

## Still open

`povezanostEkipa` not wired; some stats paths duplicated; double-round and disbanded lists still constants in code; cleaner JSON schema sketched but Excel remains canonical.