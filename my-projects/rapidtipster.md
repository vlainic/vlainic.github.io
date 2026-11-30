# RapidTipster (2023)

*Side business with a partner - Python, Selenium, Telegram bots, Blazor, Docker*

**RapidTipster** was my first **product** attempt: a tipster **Telegram channel** drops odds moves; we read **OddsPortal** and post to **our** channel only when the price was still good value vs the best live quote. It **ran with paying subscribers for a while**, then we stopped.

*(Year approximate from pins - Python 3.7 / .NET 6 / Selenium 4.9.)*

## What I actually learned

- **Product loop:** Telethon fetch → parse → fuzzy league/team match → Selenium odds → recommend or skip with named tokens; **3-minute** schedule; shared JSON/CSV as the database between Python and Blazor.
- **Value vs plumbing:** partner rule in one place; everything else is two websites that do not share vocabulary.
- **Telegram three ways:** user session read, bot post, registration conversation handler (pinned library versions where needed).
- **Deploy:** Docker + Traefik on a small server; **`rt-test`** stack isolated from production.
- **Ops reality:** mapping debt, empty message bodies, secrets that should have been env vars; we stopped when ops + partner time added up.

---

## The pipeline

Tipster channel → **Telethon** → line parse → **match_finder** (fuzzy teams, league mapping JSON) → **Selenium** + BeautifulSoup on OddsPortal → value check → our channel + `recommendations.csv` + pipe log → **`logger.json`** for **Blazor Server** (MudBlazor) admin.

Skip lists, `collected_matches.json`, and failure tokens (`no-league`, `no-match`, `Too Late`) so midnight loops keep running.

---

## Value rule

Post only when the **dropped price from the source tip** is still attractive against the **best bookmaker price** we just scraped (net odds, not headline decimals). Near kickoff: log to CSV, do not send. No public formula here - that stayed between us and the subscribers.

---

## Scraping and mappings

OddsPortal DOM changes; settled on **URL + parse** with retries and ad dismissal. Sport/country/league/bet-type dictionaries and `league_mapping.json` because two sites never share names. Research notebooks counted where manual mapping was worth it.

---

## Subscribers and admin

**python-telegram-bot** registration flow; tiers sketched; access via **ban** on the tips channel; midnight **kicker** for renew/expiry. Admin: tables for recommendations, users, logger - no SQL.

---

## What broke

Empty Telethon bodies, three repo copies drifting apart, hand-graded `RESULT` in CSV, kicker scheduling edge cases. Stopped after a real run, not because the loop was untested.

Domain-wise: same industry as [WIN.gg](/work-exp/wingg.html) - consumer tips vs B2B models; **edge on the board**, not ROC-AUC.