# GameDev & Fusion 29 (2024-now)

*Founder / lead programmer, Fusion 29 (Novi Sad) - Godot, GitHub Actions, Cursor*

**Draft:** I expect to rewrite big chunks of this page as the studio story settles. Treat what follows as an honest snapshot, not a polished press release xD

After years in data science I mostly shipped notebooks, prototypes, and models that lived inside someone else's product. I said in the README that I had "no real production exp, by wish and design" - and that was mostly true on the job. **Indie gamedev** is where I chased the opposite: something I own, that people can actually download, with branches, builds, and store pages behind it.

In **spring 2025** I founded **Fusion 29** with my best friend, a writer. About six months later he left to focus on his own literature; within the next month, three others joined: an illustrator/animator, a narrative writer and game designer, and a composer. The games are the public face; what I want to document here is **agentic coding** and **deployment/production** - the stuff I can bring back to DS and R&D work without pretending to be an "AI Engineer who fine-tunes LLMs in prod."

## What I actually learned

- **Harness, not vibes:** `.cursor` rules, skills, memory bank, subagents; **Godot-MCP** / Unreal MCP so agents see the editor.
- **Real releases:** **GitHub Actions**, itch.io and **Steam** depots via branch names; secrets in environments, not the repo.
- **Template once:** Fusion29-Godot-Template so jams inherit menus, audio, options.
- **From DS:** MCTS / Q-learning for Animal Times bots; experiment logs → postmortems; baselines before fancy ML.
- **Still me:** game feel, scope in jams, playtest feedback - agents did not replace that.

---

## The short timeline

- **Late 2024 - early 2025:** Godot / Three.js learning games, first HTML5 exports.
- **Spring 2025:** UE 5.5 prototype; **godot-mcp**, UnrealMCP experiments.
- **2025 - 2026:** **Animal Times** on [Steam](https://store.steampowered.com/app/3915540/) - multiplayer, bots, festival path.
- **Dec 2025 - Apr 2026:** Godot Wild Jam, GGJ 2026, Ludum Dare 59 on the shared template.
- **2026:** **Kaze-ko** (Smart Start applied), **SubGrid** on [itch.io](https://fusion29dev.itch.io/subgrid).

---

## Agentic coding

Three itch drops where agents did most of the typing - from a 50-minute spike to multi-day refactors with tests:

- **[Breakout 3D](https://wlakinsson.itch.io/breakout-3d)** (~50 min)
- **[Surviving the Snake](https://wlakinsson.itch.io/surviving-the-snake)** (~40 h) - my [Vibe Jam](https://vibejam.com/) entry (Pieter Levels / @levelsio); longer loop: features, cleanup, tests, not just vibes.
- **[Tic-Tac-Toe TD](https://fusion29dev.itch.io/tictactoe-td?password=twodesperados)** (~15 h, passworded demo) - take-home **job task**, scoped tight and finished entirely in Cursor.

Serious repos: custom subagents, `.mdc` rules, skills, six-file memory bank. **MCP** for Godot and Unreal when scene truth matters. Engineering notes and a curated postmortem repo for Animal Times - context for agents and humans, not decoration.

Agents helped boilerplate and CI skeletons; wind physics, jam scope, and 11 pm lobby bugs stayed hand-owned.

---

## Deployment and production

**Branches → environments → artifacts:** `prod` (itch), `app` / `demo` / `playtest` (SteamCMD). **Steamworks** checklist: depots, keys, capsules (no KYC detail here). Optional export hardening research (encrypted PCK) - keys out of git. **GdUnit4** on SubGrid; Unity EditMode tests on a job-application homework repo. **GodotSteam** multiplayer on Animal Times.

---

## The games (short)

**Animal Times** - childhood Risk house rules, 2-6 players, Steam; Python self-play for bot tiers.

**Kaze-ko** - cozy wind / meditation loop from Godot Wild Jam; itch + Steam pipelines, Smart Start, Next Fest target.

**SubGrid** - 3D submarine tactics, itch prototype.

**Jams** - *Unmasking* (GGJ 2026), *Port Semaphore* (LD59) on the Fusion template.

---

## Non-code production

Kdenlive trailers, a GitHub Pages [presskit](https://vlainic.github.io/fusion29-presskit/) that is still **ugly WIP**, grant and mentorship packages - same deadline muscle as client reports.

I am still **not** an AI Engineer in the fine-tune-and-monitor sense. I **am** someone who will build the Cursor/MCP harness so the human can ship.