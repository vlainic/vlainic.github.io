# Welcome *ablog*

<!-- I will use the GitHub Pages to write what am I generally experiencing as **Machine Learning Analyst** and **Prediction Engineer**. -->

I will use this GitHub Pages to write about my 7-year journey so far as a **Data Scientist**. In my initial version of this website (spring 2019) I was avoiding this term as it was *a "unicorn" position and the buzz-word*, but now I am more comfortable with it :)

A Data Scientist should have knowledge of the following things:
- good understanding of math and statistics
- programming languages: Python/R, SQL, etc.
- knowledge of machine learning models
- business/industry-relevant domain knowledge

I could say that I was covering the first three with decent experience before even starting my Data Science endeavour. SQL was the weakest of them all. Since then I acquired domain knowledge in several fields:
- betting and esports industry
- bookstore retail
- meat industry

Besides that, sports and physics are domains I have always been interested in.

**One thing I'm not: an AI Engineer**. I think a big part of the AI Engineer role boom is FOMO, and the role itself is not for me. I tried it and didn't like it. I'm happy to set up Cursor (or any other agentic tool) harnesses for my projects and build RAGs, but fine-tuning LLMs and validating them after deployment? Hard pass. If you need an AI Engineer rather than a Data Scientist, let's spare each other the time.

**Now let's focus on who I am!** As I was told at my current job, I am a jack of all trades - I would rephrase that to **jack of many trades, master of few**. I must say that I really enjoyed the OR part of my job at Volur, where I became an expert, and I will use that in my games too. I think my mastery lies in an analytical, critical and data-driven approach to any problem that has some data collected. I like starting new projects from scratch, to experiment with something few or no one have ever done before. However, I also thrive when thrown into the fire to understand an existing business and its complex systems.

On the other hand, my Data Science experience so far never gave me true deployment/production experience. I could say it was by my wish and design - there was always someone like an MLOps or ML Engineer who would handle that. But above all - my two full-time jobs were high-risk start-ups that did not really meet expectations, so not many things ended up in production. That's why I started with game development - it's fun and nobody can stop me from deploying things to production :)

Finally, you might say - but Milos, your 2026 looks empty, why is that so? Well, I needed a few months' break due to burnout. Then a shift happened in the job market that I did not expect, and most DS jobs became AI Engineering ones. I tried to adapt, but it felt more like FOMO than something I want to do. And why do I not bite on the AI hype? I will quote people smarter and more successful than me in this field. First, from ["Why AlphaFold Didn't Solve Protein Folding"](https://www.youtube.com/watch?v=NufiHZfMwaw), where they say several things:

- "we will just optimize the model and that is broken"
- "so it's not just about big data it's about good data"
- "I'm lazy so I'm going to work with what's available"
- "we think about solutions in a very religious way"

and from ["How to Raise Kids Who Won't Be Replaced by AI"](https://www.youtube.com/watch?v=DYm87BG4mkE):

- "It feels like you know what it's telling you, but you really don't."
- "if you don't understand why it's doing it, then you can't really participate"
- "they want to make you happy, and they want to keep you engaged"

We, engineers, need to rethink whether we are actually helping business and society together.

Then one may say that I could build something of my own with agents, if I am as good with them as I claim. This is easier said than done. I am an easy-going person with a lowkey lifestyle, so by design there are not many problems in my life to solve - and solving your own problem is the most common reason why start-ups succeed. I also wanted this year for time with my kids. And building some dashboard or app just for the portfolio's sake? Gamedev is way more fun. And if I had something bigger of my own, I would not be asking for a job :)

## New blogs

### Dictionary of the Khazars

I read this like 3 years ago (during the autumn 2023), and recorded my reading path and finally found time and will to make its visualisation the reality! [Click here](/new-blogs/hazarski-recnik.html)

## Work experience

Currently I am working as Business Analyst at *Intens*, where I am a data-driven bridge between business needs and development team.

### Volur (2021-2025)

As Senior Data Scientist / AI Researcher I spent four years helping meat plants decide how to cut, sort, and schedule animals so they get more value from each carcass, or fill the same orders with fewer animals. I started with reinforcement learning and ended up mostly building MIP, constraint programming, and network flow models, plus the yield statistics they need, and presenting those to stakeholders. [Click here](/work-exp/volur.html) for more details.

### WIN.gg (2019-2022)

My first real data job, as a Machine Learning consultant for an esports media and betting company. I built win-probability models for Dota 2, CS:GO and LoL, ran TrueSkill-style player ratings, researched news recommendation, and helped turn the useful parts into a prediction service judged by yield, not AUC. [Click here](/work-exp/wingg.html) for more details.

### Hyperplane (2021-2022)

Mostly recommender systems, for a bookstore chain and a magazine distributor. I built hybrid recommenders (collaborative plus text and product features), handled cold start for new customers, books and shops, and built all three query types: what to show a user, who to email about a book, and "because you liked this". [Click here](/work-exp/hyperplane.html) for more details.

### Freelance gigs (2018-2020)

Side jobs and consulting next to my full-time roles. The largest was half a year of power-market analysis for a Balkan energy trader in 2018. Then came shorter gigs: trading-pattern recognition, mass-spectrometry data for a pharma company, and live CS:GO betting odds. [Click here](/work-exp/freelance.html) for more details.

### Academic experience (2013-2020)

Before data science I was an experimental plasma physicist. My PhD (2013-2017) was on a tokamak in Prague: I led the experimental campaigns, wrote the Python and MATLAB that turned a live shot database into figures, and wrote the reports and papers. Then I spent two years at the Institute of Physics Belgrade, where I built the lab website in WordPress and my first ML tool, a Gaussian-process interpolator for spectral line shapes. [Click here](/work-exp/academia.html) for more details.

## My projects & interests

### GameDev & Fusion 29

Since late 2024 I have been making games, and in 2025 I founded **Fusion 29**, a small indie studio in Novi Sad. It is also where I finally got production experience on my own terms: CI/CD to itch.io and Steam, Steamworks releases, and a properly structured agentic-coding setup (Cursor subagents, rules, memory banks, MCP). [Click here](/my-projects/gamedev.html) for more details.

### LZR league scheduler (2023-2025)

A side project for a friend's weekend sports league: each round used to be built by hand in Excel. I turned it into an OR-Tools mixed-integer program that reads the workbook, respects leagues, courts, time wishes and fairness, and writes the next round. It ran a live season week by week and ships as a Windows exe for a non-programmer. [Click here](/my-projects/lzr-scheduler.html) for more details.

### RapidTipster

A small sports-tips product I ran with a partner. It watched a tipster Telegram channel, scraped current bookmaker odds from OddsPortal, and posted a tip only when the dropped price was still good value. Around it: a subscription bot, a midnight "kicker", a Blazor admin site, and Docker + Traefik on a small server. It ran live with paying subscribers for a while. [Click here](/my-projects/rapidtipster.html) for more details.

### FOM-FEN

My three-year passion project next to the PhD: with a handful of fellow fusion PhD students abroad, I co-founded a student-led Fusion Education Network in Serbia. We ran three fusion schools (2015-2017) with European lecturers and a remotely operated tokamak experiment, sent the best students to a summer practical in Prague, and wrote for EUROfusion. I handled the experiment, the money, the juniors and the paperwork, and later became the association's legal representative. [Click here](/my-projects/fom-fen.html) for more details.

### Podcasts

Most of my "keeping up" happens with headphones on, while biking or doing dishes. For AI/ML I follow the long-form research talks (**Dwarkesh Podcast**, **Lex Fridman Podcast**, **Interconnects** by Nathan Lambert, **Building 32** from MIT CSAIL), the history behind it all (**Machine Learning: How Did We Get Here?** and **How We Got Here with NLW**), and the news/industry side (**The AI Daily Brief**, **Latent Space: The AI Engineer Podcast**, **Hard Fork**). Yes, I listen to the AI Engineer podcast too - it is a big part of why I think a lot of that role boom is FOMO ;)

For a wider science angle there is **Sean Carroll's Mindscape**, and for how I work, **Cortex**. The game dev ones (Jonas Tyroller, Thomas Brush, Scope Creepers) are a story for the [GameDev page](/my-projects/gamedev.html).

## Old blogs

Those are from 2019 - from before I was a Data Scientist, i.e. before my first full-time data job. If you are interested, see all three of them [here](/blogs-2019/old_blogs.html).

<!--
## Welcome to GitHub Pages
You can use the [editor on GitHub](https://github.com/vlaki1989/vlaki1989.github.io/edit/master/README.md) to maintain and preview the content for your website in Markdown files.
Whenever you commit to this repository, GitHub Pages will run [Jekyll](https://jekyllrb.com/) to rebuild the pages in your site, from the content in your Markdown files.
### Markdown
Markdown is a lightweight and easy-to-use syntax for styling your writing. It includes conventions for
```markdown
Syntax highlighted code block
# Header 1
## Header 2
### Header 3
- Bulleted
- List
1. Numbered
2. List
**Bold** and _Italic_ and `Code` text
[Link](url) and ![Image](src)
```
For more details see [GitHub Flavored Markdown](https://guides.github.com/features/mastering-markdown/).
### Jekyll Themes
Your Pages site will use the layout and styles from the Jekyll theme you have selected in your [repository settings](https://github.com/vlaki1989/vlaki1989.github.io/settings). The name of this theme is saved in the Jekyll `_config.yml` configuration file.
### Support or Contact
Having trouble with Pages? Check out our [documentation](https://help.github.com/categories/github-pages-basics/) or [contact support](https://github.com/contact) and we’ll help you sort it out.
-->
