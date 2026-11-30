# WIN.gg (2019-2022)

*Machine Learning consultant*

WIN.gg was my first real data job - roughly mid-2019 through early 2022, right after the re-qualification story in my [2019 education blogs](/blogs-2019/old_blogs.html). The company sits at the intersection of **esports media** and **betting-adjacent products**: news, match pages, and tools on the betting side of the group.

The work was not one product. It was a stretch of applied ML where the same four questions kept coming back:

1. **Who wins?** Pre-match and live win probability for Dota 2, CS:GO, and League of Legends.
2. **How good is this player or team right now?** A skill rating that updates after every series and decays when someone stops playing.
3. **What should a reader see next?** News recommendation with almost no rating history - only clicks, tags, and a knowledge graph of players, teams, and tournaments.
4. **Is it good enough to run?** Compare model probabilities to bookmaker odds, measure **yield**, then wrap what works for writers or bettors.

I worked as a consultant, mostly in a tight loop with **one main ML collaborator**, plus product and editorial people who knew what readers and the sportsbook cared about.

## What I actually learned

- **Domain first:** Dota economy patches, CS:GO rounds and loss bonus, LoL as the main yield-test title - or the next balance change deletes your features.
- **Leakage:** one column that is "too good" (gold vs net worth); fix by time slices and train-dev splits, not one headline AUC.
- **Live vs draft:** LightGBM/CatBoost on live snapshots; draft-only stays weak without a **skill prior** underneath.
- **Ratings:** Elo → **TrueSkill-based** updates (factor-graph style), weekly exports for three games, priors from match history in the prediction path.
- **Serving:** MongoDB, Redis, Docker on a remote box - feature order and training code had to match.
- **Betting lens:** yield and calibration when the product touches odds, not a leaderboard score.

## What I did there

- Classical and boosted models on tabular esports data; catch leakage before you trust importance.
- **TrueSkill-based** player and team ratings and weekly ranking tables for CS:GO, Dota 2, and LoL.
- Knowledge-graph embeddings (OpenKE, RotatE) for news when collaborative filtering had no matrix yet.
- Prediction service skeleton: collector, ratings API, model score, cache, container.
- Explain results in meetings - contribution percentiles, why draft-only is a coin flip without ratings.

## Projects

### Dota 2 - live win probability (flagship)

sklearn pipelines, then **LightGBM / CatBoost** after cleaning. Naive Bayes and mis-tuned forests were weak or misleading.

Leakage from gold that tracked net worth; re-fit without it. Team-difference features helped.

Held-out live matches: useful AUC only after cleanup; **time slicing** mattered more than one number (early game near coinflip, mid-game stronger). LightGBM, CatBoost, logistic regression in the mix.

### Dota 2 - draft-only

Sparse hero features and counters from public data; boosted models stayed near **AUC ~0.55**. Ratings became central instead of a side quest.

### Player and team ratings

Reading track on Elo, Glicko, and TrueSkill-style factor models; parameter sweeps on real snapshots. Weekly ranking exports and rich **player priors** for the service (tier, contribution stats, recency).

### CS:GO

Heavy domain homework (economy, maps, ticks, demo vs feed). **TrueSkill-based** ranking tables from commercial feed and demos; feature ideas reused from Dota position work.

### News recommendation

Tags and clicks, no stars - cold start. **OpenKE** (TransE, RotatE) on news metadata; embedding dim and metric choices without publishing the full bake-off recipe.

### Prediction service and yield

By 2021: collector from **MongoDB**, ratings API, **Redis**, **Docker**. **Yield tests** on LoL vs a fixed split - market framing, not AUC alone. Product fork: internal sportsbook tool vs public surface; pre-match saner than live vs bookmaker speed.

**Data plumbing:** REST/WebSocket live snapshots, hero mapping, Redis warmup, fields promised in DB vs on the wire.

### Smaller threads

**Pageview** models for editorial (baselines matter). **Player matting** with DeepLab/Xception for PNG cutouts. **Engagement workshops** - fantasy and gamification ideas, legal separation between media and betting.

## Unfinished edges

Draft models never sharpened. Live feed **subset** of internal schema. Series-to-odds matching unsolved. News stopped at embeddings. Tipster stuck between internal tool and product.