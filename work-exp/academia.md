# Academic experience (2013-2020)

Before I called myself a **Data Scientist**, most of my serious coding lived in fusion experiments and in a plasma spectroscopy lab. This page is the DS-relevant half: Python and MATLAB against live data, leading time on a shared machine, science communication, and my first WordPress site plus my first real ML interpolation tool.

## What I actually learned

- **Batch over hero shots:** shot lists, `try`/`except` per channel, campaigns with missing signals, Savitzky-Golay and safe logs so loops do not die mid-run.
- **Two speeds of tool:** my script this week vs MATLAB GUIs (**REcheck**, **REcompare**) other people can click - validate input, separate layout from plotting.
- **Integration, not rewriting:** thin drivers for **NORSE** / **SYRUP**; **mex** + GSL when MATLAB was correct but slow.
- **Shared resource:** calendars, session descriptions, campaign folders, hardware that becomes a signal name in the database.
- **Small data products:** WordPress catalog + WP-CLI migration; spectral **convolution batch** then **SVR + GPR + spline hybrid** when one big net failed (Bayesian Methods context in [2019 blogs](/blogs-2019/old_blogs.html)).

---

## PhD - COMPASS tokamak (2013-2017)

*Joint PhD in Fusion Science and Engineering (Ghent University, IPP Prague, CTU Prague) - Python, MATLAB*

**November 2013 - November 2017** on **COMPASS** at IPP Prague (runaway electrons program). The operating loop: measure, book the machine, shot lists, figures, yearly writing.

**Python / pyCDB:** ~**60 scripts** on NumPy, SciPy, Matplotlib - shot list → database → per-signal error handling → figures at fixed DPI. IR camera batches, hard X-rays with plasma scalars, magnetics, list-mode neutron reads; **HDF5** sketches beside production `pyCDB`.

**GUIs:** **REcheck** / **REcompare** (MATLAB GUIDE) for single-shot and multi-shot signal groups.

**Upstream codes:** NORSE and SYRUP drivers; mex acceleration where the integral was the bottleneck.

**Program lead:** EUROfusion proposals, shooting calendars, campaign scope, detector commissioning as named channels.

**Comms:** discharge summaries, talks, thesis chapters aligned on which shots count; joint-degree abstracts in three languages.

---

## Institute of Physics Belgrade (2017-2019)

*Associate Research Scientist, PSL - WordPress, Python*

**2017-2019** at **Institute of Physics Belgrade** (Plasma Spectroscopy and Lasers). Public site plus spectral interpolation for line-profile work.

**WordPress:** draft on WordPress.com → self-hosted [psl-lab.ipb.ac.rs](http://psl-lab.ipb.ac.rs/); **WP-CLI** migration, permalinks, staff pages from CVs (I'm still oddly proud of the hover on the personal icons :), handover runbook (local ops detail, not on this page).

**Line profiles (flagship):** Colleagues study how a spectral "line" spreads (shape and width) when plasma conditions change - useful, but tedious to recompute by hand. I automated a big set of reference plots and tables (~**260** cases), then a **Python** lookup: "given density and the other knobs we care about, what line shape should we expect?" One catch-all ML model was **not** trustworthy across the full range of conditions. What worked was uglier but honest: separate small models per spectral line, glued together with simple curve shapes and the same instrument-blur step as the batch job. Fine for interpolation inside what we measured; I never shipped a hard "do not guess outside that box" warning, and the code is a 2019 time capsule.