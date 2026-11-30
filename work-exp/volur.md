# Volur (2021-2025)

*Senior Data Scientist / AI Researcher*

Volur helps meat plants plan how animals get cut, sorted, and scheduled so they get more value from each carcass, or fill the same orders with fewer animals. Almost every project I touched there was the same question in a different building:

> Given today's animals (or carcasses), a book of customer orders, and the plant's cutting rules - **which decision maximizes value** without breaking the floor?

I spent four years learning how to turn that sentence into math, then into code that runs on real warehouse data. The methods changed. The question did not.

## What I actually learned

- **Formulation:** planner English to constraints; wrong decomposition; continuous posteriors that have to become discrete bins for a MIP.
- **Data representation:** boxes vs pieces, hot vs cold scale, decimals and encodings, durations and yield tables that do not match the story the plant tells.
- **Solvers:** OR-Tools (MIP, CP-SAT, min-cost flow), CPMpy, PuLP, CVXPY, metaheuristics when you need them; read infeasibility instead of fighting the objective.
- **Uncertainty on the input:** Bayes, GMM, NGBoost, KDE, Monte Carlo when the optimizer needs a number, not a point guess.

## What I did there

There were **twelve** projects across beef, pork, and poultry. I led **six** of them as a kind of tech PM / customer engineer: in the room with the plant, writing the problem down, and owning the thread until we had something to show. The other six I sat on from the R&D side.

Day to day I would:

- Listen to a planner's constraint ("we cannot cut that label the day we kill it") and write it as a model.
- **Modeling:** assignment, network flow, MIP/CP where the shape fit.
- **Data design:** BOM as NetworkX DAGs; Petri-net views when the flow was divergent.
- Build solvers, heuristics, and yield/weight models when the optimizer needed a number. Nothing was deployed. We **presented** it to stakeholders.
- Pull extracts from **Snowflake**. I did not own dbt or the warehouse. I wrote requirements and handed them to data engineers.

I also taught RL basics to teammates and ran plenty of "wrong tree" experiments myself. That is part of the job :)

## How my toolbox grew

### Reinforcement learning - from Atari to cutting graphs

I joined knowing RL as Gym homework: Q-learning, DQN, actor-critic, LunarLander. Volur pushed me to treat RL as paths through cutting graphs with **action masks** and custom environments (TSP-style, JSSP-style, Petri-net assignment with PPO). Model-based RL (MuZero-style ideas) showed up in simulator work.

**Honest conclusion:** for a known order book and a known carcass, **MIP, CP, or min-cost flow beat my policy nets** on the sizes we had. RL stayed promising for adaptive or uncertain settings and for prototyping inside simulators. I am not going to pretend the neural net shipped when the solver did.

### Classical optimization - what actually ran in plants

Once the problem is variables and constraints, exact solvers and smart heuristics won on speed and trust.

I used **linear and mixed-integer programming** (OR-Tools SCIP, PuLP, CVXPY), **constraint programming** (CPMpy, CP-SAT) for breaks and sequences, **network flow** for cutting graphs, and **metaheuristics** (genetic algorithms, simulated annealing, CMA-ES) when combinations exploded. Greedy rules that match how the floor already thinks stayed the baseline every smart method had to beat.

### Statistics - because the solver eats a number

Optimizers want a yield. Plants give you a distribution.

I spent a lot of time on **EDA and yield matrices**, **Bayesian models** for hot-to-cold conversion and yield class, **Gaussian mixtures** for sorting work, **NGBoost** for probabilistic yield, and **Monte Carlo** for quick value-of-information questions.

Coverage and RMSE matter more than a leaderboard score when the model feeds an allocator for a week.

---

## Client work (anonymized)

Each plant taught a constraint the previous plant did not have.

### A large US beef processor - cutting, sorting, live weight

A side leaves the line with brand, grade, weight, and yield class. Orders want products in a tight weight window. You cannot upgrade a grade. Unused "realization" codes must land on damage products so the carcass is fully used.

I built a greedy baseline, a two-stage genetic algorithm, and a PPO agent with dynamic masking. **Sorting** was a separate thread (GMM, business-tuned clusters, floor-friendly splits). **Live model:** hot scale vs cold scale after the cooler (Bayes, moving averages, supervised regressors).

### An Australian beef plant - cube roll and allocation

Four weeks of sides, orders, and downgrade paths. I compared greedy vs revenue-optimized allocation, with and without corporate priorities.

### A French pork processor - lines and shared cutting order

This is the one I talk through in interviews.

The plant needed a **daily cutting schedule** across several lines: today's kill, opening stock, demand per line, which products can downgrade into which, and clock constraints ("this piece has to leave before 08:00"). The nasty extra: **every line had to follow the same category order**, counted in **pieces, not boxes**. A plan that looks fine in boxes can be illegal on the floor.

I built an **operations graph** (NetworkX DAG, on the order of a thousand nodes) and benchmarked simulated annealing, OR-Tools **min-cost flow**, CVXPY, CMA-ES, and a genetic algorithm. The answer we kept was a **hybrid**: domain heuristics plus exact optimization.

The plant replanned **five times a day**, so the model had to be fast enough to run again at lunch. This was also the first project where I was the **primary technical person in the room with the client**. We delivered it quickly, and that hybrid pattern became the template I reused on later short engagements.

### A beef quartering plant - lines and the shared collector

Quarters across many lines with different speeds, category switches that cost minutes, forbidden switches, and downstream **one collector** capped at about 20 pieces per minute for the shift.

CPMpy in stages, an OR-Tools MIP, a two-stage split when the full model got slow, and **SimPy** discrete-event simulation to stress-test schedules against the shared output cap.

### A European beef leg (Keule) - one MIP per sub-primal

Pick counts of cutting alternatives to maximize sales minus purchase cost; every primal used, every order filled, many reference scenarios.

OR-Tools SCIP with yields along a hierarchy; **each sub-primal group as its own MIP** instead of one monster model.

### Several Nordic and Spanish meat and poultry plants - data into one planner

Different languages, tables, and yield coverage (in one extract, yield rows covered a small fraction of orders; duration fields off by **100×**). Workcenters, eligibility many-to-many, shift horizons, overlap rules.

NetworkX DAGs, set logic for "which workcenters does this week need?", translation layers instead of hoping column names match, synthetic data when extracts were thin.

### A North American pork processor - BOM as a Petri net

Cold carcass in, demand products out, many legal paths, side products that consume the carcass whether or not anyone ordered them.

BOM as a NetworkX DAG and a **Petri-net** layer for divergent cutting flows; multi-primal pre-cuts were the recurring pain point.