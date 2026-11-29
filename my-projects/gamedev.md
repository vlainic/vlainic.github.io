# GameDev & Fusion 29 (2024-now)

*Founder / lead programmer, Fusion 29 (Novi Sad) - Godot, GitHub Actions, Cursor*

**Draft:** I expect to rewrite big chunks of this page as the studio story settles. Treat what follows as an honest snapshot, not a polished press release.

After years in data science I mostly shipped notebooks, prototypes, and models that lived inside someone else's product. I said in the README that I had "no real production exp, by wish and design" - and that was mostly true on the job. **Indie gamedev** is where I chased the opposite: something I own, that people can actually download, with branches, builds, and store pages behind it.

Why games? Because it is more fun than building a dashboard just to have one, and because I can work on it next to family time and a low-key life. *(I'll flesh out the personal motivation here when I get the wording right.)*

In **spring 2025** I founded **Fusion 29** - four people: me on programming and ML, plus an illustrator/animator, a narrative writer/game designer, and a composer. The games are the public face; what I want to document here is **agentic coding** and **deployment/production** - the stuff I can bring back to DS and R&D work without pretending to be an "AI Engineer who fine-tunes LLMs in prod."

---

## The short timeline

- **Late 2024 - early 2025:** Tutorial-scale learning games - Godot 4.3 (space shooter, snake, Mario-like), Three.js Breakout, first HTML5 exports.
- **Spring 2025:** Multi-engine experiments - Unreal Engine 5.5 C++ prototype, horror/grid POCs in Godot, **UnrealMCP** and **godot-mcp** so Cursor can see the editor instead of hallucinating scene trees.
- **2025 - 2026:** **Animal Times** on [Steam](https://store.steampowered.com/app/3915540/) - our first commercial store page, multiplayer, bots, trailers, festival submissions.
- **Dec 2025 - Apr 2026:** Jam streak - Godot Wild Jam (*Momentum* -> prototype that became Kaze-ko), Global Game Jam 2026 (*Mask* -> Unmasking), Ludum Dare 59 (*SIGNAL* -> Port Semaphore on our template).
- **2026 (ongoing):** **Kaze-ko** (cozy wind / meditation loop, Smart Start grant applied), **SubGrid** ([itch.io prototype](https://fusion29dev.itch.io/subgrid)), plus a Unity homework test (EditMode tests, mobile layout) from a studio job application.

---

## Agentic coding: how I actually work

### From vibe coding to a harness

**Snake Survival** (Three.js voxel terrain) went through `vibe0` / `vibe1` folders - fast AI-assisted spikes, then deliberate refactors into `engine/` / `entities/` / `utils/`. The lesson I kept: **raw prompting rots**. Without rules, memory, and tests, you re-explain the same architecture every session.

### The `.cursor/` stack on every serious repo

Our **Fusion29-Godot-Template** (and the larger game repos) copy the same pattern I use on this portfolio:

| Piece | What it does |
| --- | --- |
| Custom subagents | `godot-engine`, `game-designer`, `test-writer` - narrow tasks, not one giant chat |
| `.mdc` rules | Stack constraints (Godot 4.6, GDScript style, no drive-by refactors) |
| `SKILL.md` playbooks | Repeatable workflows (e.g. CI edits, jam scope) |
| Memory bank (6 files) | `project_brief`, `product_context`, `tech_context`, `system_patterns`, `active_context`, `progress` |

That is **not** "deploy an LLM." It is **harness design**: what the agent is allowed to touch, what context it always sees, and where human judgment stays mandatory.

### MCP: engine-aware agents

- **Godot-MCP** addon - inspect and edit nodes/scenes from the agent instead of pasting screenshots.
- **UnrealMCP** - compiled UE 5.5 plugin plus setup docs so the same idea works in C++ land.

When MCP works, the agent stops inventing node paths. When it does not, you still need the postmortem markdown.

### Docs as context, not decoration

Animal Times accumulated real engineering notes - multiplayer lockstep tradeoffs, popup input bugs, territory click blocking, NetworkX-shaped game-state experiments. The marketing side has a **reddit-repo** with ~80 curated postmortems, summary docs, and a sync skill so new case studies do not rot in a folder.

### Where agents helped vs where they did not

**Helped:** boilerplate (menus, CI YAML skeletons), refactors with tests, summarizing long threads, drafting grant/marketing outlines from my bullets.

**Did not replace me:** game feel (wind physics in Kaze-ko took many hand-tuned iterations), scope calls in jams, "why does Godot do that" debugging, and anything that needs blind playtest feedback.

*(I'll add sharper opinions here after the next release cycle.)*

---

## Deployment and production

This is the part I did not get from corporate DS roles.

### Fusion29-Godot-Template

I audited four community Godot templates, wrote a gap analysis, then built our own starter: splash, main menu, options/input remap, audio buses, pause/win/lose overlays, credits, debug shortcuts. **Port Semaphore**, **SubGrid**, and **Kaze-ko** all inherit from it so jam → product does not mean reinventing menus.

### CI/CD (GitHub Actions)

Branch naming is the release contract:

```text
prod     → Butler → itch.io (Linux, Windows, macOS, HTML5)
app      → SteamCMD → full Steam app (separate App ID)
demo     → SteamCMD → public demo depot
playtest → SteamCMD → closed playtest depot
```

Secrets live in **GitHub Environments**, not in the repo. Pushing to `prod` is "ship the web build"; merging to `app` / `demo` / `playtest` is "upload to the matching Steam container" without RDP-ing to a build machine.

### Steamworks lifecycle (high level)

For Animal Times we walked the boring parts on purpose: separate app IDs for demo/playtest, depots per OS, achievements, regional pricing (PPP-style CSV), key batches for creators and festivals, store capsules and trailers. None of the KYC or payment detail belongs on a portfolio page - the skill is knowing the checklist exists and automating everything around it.

### Protecting exports

Research track (not always enabled on every build): compile custom Godot export templates with **SCons**, **AES-256 PCK encryption**, and header hardening against common Godot reverse-engineering tools. Keys stay out of git and out of chat logs.

### Tests

- **SubGrid:** GdUnit4 in the Godot project.
- **Unity job test:** NUnit **EditMode** tests on pure C# game logic, mobile canvas scaler policy, scene flow - proof I can work outside Godot when needed.

### Multiplayer

**GodotSteam** + `steam-multiplayer-peer` for Animal Times. Documented tradeoffs between lockstep and heavier state sync - the kind of decision you only understand after a broken lobby at 11 pm.

---

## The games (short)

### Animal Times

Childhood **Risk** house rules turned into a 2-6 player strategy game on a custom map: blunder combat, comeback mechanics, missions/cards. On [Steam](https://store.steampowered.com/app/3915540/) with multiplayer and a bot roadmap.

**DS tie-in:** Python **MCTS** search and tabular **Q-learning** on a self-play board simulator (land-agnostic state, deploy/attack/spree phases) - the same "simulate, then ship heuristics" instinct as industrial RL, just on a board.

### Kaze-ko

Cozy wind game protecting a meditating monk from falling leaves - grew out of **Godot Wild Jam** (*Momentum*). v0.4 with spring micro-season levels, live **imgui-godot** tuning panel, CI to itch and Steam pipelines configured. Applied for Serbia **Smart Start** funding; targeting **Steam Next Fest** summer 2027.

### SubGrid

1v1 **3D submarine tactics** in a 15x15x15 volume - zero randomness, fog of war, simultaneous turns. v0.0 human vs random bot on [itch.io](https://fusion29dev.itch.io/subgrid); mentorship pitch deck recorded in 2026.

### Jams

**Unmasking** (GGJ 2026, *Mask*) - tower defense where you slide a mask over element pairs to buff projectiles. **Port Semaphore** (LD59, *SIGNAL*) - card-driven port signaling on the Fusion template.

---

## The non-code part of production

Still "production" in my book:

- Trailers cut in **Kdenlive** (Animal Times, grant pitches).
- Studio + game [presskit on GitHub Pages](https://vlainic.github.io/fusion29-presskit/) via `presskit.html`.
- Marketing treated like a dataset: Reddit/YouTube postmortems -> summary docs -> 12-month zero-budget Steam launch roadmap; creator outreach without dumping private CSVs here.
- Grant and mentorship packages (video scripts, filmed pitches) - business writing with deadlines, same as a client report.

---

## What carried over (and back) to data science

| From DS | Into gamedev |
| --- | --- |
| RL / MCTS intuition (Volur) | Tiered bots and Python self-play for Animal Times |
| Experiment logging habits | Memory bank + postmortem markdown |
| "Does it beat a baseline?" | Playtest notes and bot tiers before fancy ML |

| From gamedev | Back into how I work |
| --- | --- |
| Branch → environment → artifact | How I want data/ML repos to ship too |
| Agent harness (rules, skills, MCP) | Same pattern on this portfolio and client prototypes |
| Honest negative results | Failed jam mechanics and `_bad` notebooks kept on purpose |

I am still **not** an AI Engineer in the fine-tune-and-monitor sense. I **am** someone who will build the Cursor/MCP harness so the human can ship.

---

**This page will change. If something is wrong, missing, or too rosy, please tell me.**