# Freelance gigs (2018-now)

Side jobs and consulting that ran next to - and sometimes before - my full-time data roles. Below are gigs from **2018 through 2020**: the largest power-market archive first, then three shorter ML contracts.

## What I actually learned

- **Regimes before models** - hour, month, holiday, weekend are different objects; pool them and you lie.
- **Residuals over vanity metrics** - merit-order thinking, ±MW tolerance, border spreads vs absolute price.
- **One expert reader** - short notes with contradictions left in when the data is messy.
- **ML when labels bite** - TradeButler alignment beat bigger nets; MOLEAC needed honest "no" with evidence.
- **Esports betting** - LightGBM on tabular lagged state; **TrueSkill-based** map ratings; beat dumb baselines, report weak markets.

---

## Balkan Energy / SEEEA (2018)

*Power-market analyst, freelance (MATLAB)*

Roughly **February through November 2018**, between PhD work and my [2019 education blogs](/blogs-2019/old_blogs.html). Balkan Energy / **SEEEA** hired me to stress-test and extend how a trader already forecast South-East European power.

The job was not a product. It was: hour by hour, separate regimes, fit a small curve inside each regime, and say in plain language **when a plant turns on, when load jumps with temperature, and when power crosses a border**.

**The question:** day-ahead price on **HUPX**, Romanian, and Greek markets from merit order - coal and gas online, temperature-driven load, border congestion, wind and hydro. The trader had working rules; I **checked them on data, quantified them, and extended** them from Romania across the Balkans.

**My role:** on the order of **~410 MATLAB scripts** on **2015-2017** hourly data, **eleven markets**; ENTSO-E and trader sheets into documented structs; short notes for **one expert reader**.

**House style (names only):** do not pool unlike hours; fit small curves (temperature, coal vs price) and read residuals; cluster-by-hand then name; borders on **yesterday's spread**, not absolute price.

**Markets I touched:** Romania coal and gas regimes; load-versus-temperature curves for all eleven countries (target **±150 MW** where measurable); Slovenia **TEŠ** coal vs price; Rovinari/Turceni on/off diaries; Greek border vs **HUPX−SMP** spreads. Gas and some plant diaries were messier than coal - price was often not the switch driver except holidays and fleet replacement.

**Side research (not deliverable):** delay embedding + **SVR** on Hungarian price - **did not beat** the trader's hand-fitted curves; first serious **Python ML** on the side.

---

## TradeButler (spring 2019)

*Pattern recognition, Keras / TensorFlow (~4 weeks)*

**TradeButler** wanted Buy/Sell/HOLD on short multivariate SMA windows for a live assistant - extreme class imbalance, recall mattered, false alarms costly.

**Stack:** LightGBM, MLP, CNN / FilterNet-style nets, **MCC loss**, Ladder nets on MNIST only.

**Flagship lesson:** mock train/test aligned → perfect scores; real test → **1/23** hits until window alignment and label cadence were fixed - then an MLP reached most true positives. **Data and labels were the bottleneck**, not model size. Reused FilterNet thinking later on **HUPX** from the SEEEA gig.

---

## MOLEAC (summer-autumn 2019)

*LC-MS data analysis (Python)*

**MOLEAC** (Singapore biopharma): untargeted **LC-MS** from three animals, three timepoints - systemic absorption after botanical dosing.

**Toolchain:** Thermo `.RAW` → **MZmine** → **mzML** → Python; cumulative integration when scan counts did not line up.

**Outcome:** I signed a report that said **no** to systemic absorption on this design - nothing convincing in positive-ion mode, one faint negative-ion band, and their named peaks sat in the noise. I pushed **predose controls** and **targeted LC-MS/MS**, not another round of cutoffs on the same extracts. They ran that follow-up in-house and got the quantifiable markers these untargeted files were never built to show.

---

## eBlitz.gg (2020)

*Live CS:GO betting (Python, LightGBM)*

**eBlitz:** in-play round and map probabilities from an undocumented JSON stream - **~9k maps**, **~256k rounds**, causal lag features, whole-match holds.

**TrueSkill-based** map ratings (~0.66 pre-match AUC); round-level ratings weak. LightGBM map winner **~0.71** test AUC vs scoreboard baseline ~0.59; kill markets weak. Missing mid-round economy/positions was a known feed gap.

**Impact:** I handed over an honest read - the in-play odds MVP was not going to work on that feed. The founder pivoted the product entirely toward matchmaking: *"Swipe, chat and game with non-toxic, community-rated gamers in seconds!"* Last I checked the business was still running on that direction, not on live CS:GO prices.