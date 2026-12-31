![Dictionary of the Khazars title](/new-blogs/hr_title/title.png)

# Dictionary of the Khazars

I read this book 3 years ago, and I really wanted to make some kind of graph visualisation and analysis of it… And my idea is finally coming to life.

The book is written in a dictionary-like way, where certain entities and phenomena represent sections that cite each other. The reader can read the sections in sequence as they are, but that is boring… not in the sense of the book content being boring, but rather that the book was written in this network-like (as mathematics would call it, graph-like) way, which makes reading a non-linear experience.

This kind of experience made the book popular on both sides of the Iron Curtain, as it was published in 1984 by Yugoslavian (now Serbian) writer Milorad Pavić. There is a local claim that it was the first book to be a New York Times bestseller, and at the same time the writer was being honored in Moscow (USSR at the time). Moreover, the book still has theater adaptations in Russia on a yearly basis, while in the US it was huge but quick hype as it usually goes there.

When I took the book in my hands, I looked at its structure:
- Intro
- 3 books divided by religion (hence the title design):
    - Red book, Christian version of the story
    - Green book, Islamic version of the story
    - Yellow book, Jewish version of the story
- Appendices and note

I noticed that all 3 books have 4 mutual sections, and one of them was called “Khazars” themselves. Therefore, I decided to read in the following order: Intro first, then I start with Khazars from each book in order and read in depth from there. Depth means that when I reach an unread section that is mentioned, I jump to it first before I finish the current section. And then go down the rabbit hole.

The book has 48 sections including the intro and appendices, with 38 unique entities due to the mutual sections. With the above “rule,” I got like 8 disjoint tree-like paths, aka the forest. But I was not happy with my choice, as it seems too much for 48 sections. So I decided to see what math would say. In other words, what is the best choice to encompass all sections under one reading tree? This is where things get tricky with combinatorics and operations research in general: **what paths are allowed?**

First of all, one can take the allowed transition to be between mentions only, or succeeding sections are also allowed. Moreover, is branching/forking from one section allowed or not? If not, then we do not have a tree as I had, but only a chain (aka the linear sequence) of sections. Do you allow “passing through” an already read section, or is there no repeating at all? Finally, who says that one needs to start from the Intro? As the book is made for a non-linear experience, the reader can start wherever.

Here is what I settled on: the intro is always the start; no repetition of sections (as you want to read it only once), while letting subsequent sections as legal paths makes the problem trivial. The maximum path length depends on whether we allow a tree or not:
- Chain = 27 sections
- Tree = 38 sections

Letting the reader start anywhere else doesn't improve either number.
We see that one can’t simply read all sections in one path even though the book has large interconnectivity: each section mentions ~4 others (and is mentioned by ~4).

And just to give you a taste of how wild combinatorics gets: there are about 4.2 quintillion (4.2 × 10¹⁸) different ways to build a tree over those same 38 unique graph nodes, starting from the Intro. If I also allow moving on to the next section, all 48 sections fit into one tree in about 9 septillion (9 × 10²⁴) different ways. So covering the whole book becomes easy, but picking just one tree… not so much.

I played around with visualisation of the graph that contains nodes (sections) and edges (mentioning or being mentioned). There are 3 different visualisations: [2D fixed](https://vlainic.github.io/hazarski-recnik/index2Da.html), [2D flexible](https://vlainic.github.io/hazarski-recnik/index2Dr.html) and [3D flexible](https://vlainic.github.io/hazarski-recnik/index3D.html), where flexible means that nodes are movable with the mouse. Also, each visualization page has several layouts for you to play with.

I also added a visualization of reading paths. Click **Draw Reading Path** in the top right corner and pick one from the **Order** menu:
- **Book order** – the sections in the order they appear in the book
- **Vlainic path** – my own reading, the forest of 8 trees
- **Longest chain** – the calculated 27-section chain
- **Largest tree** – the calculated 38-section tree

The chosen path is highlighted on the graph, and the sections it leaves out stay in the **Unused** list. Click any section in either list to find it on the graph.

And finally, you can make your own path. Start from **Empty** and drag sections from **Unused** into **Path**, or pick **Custom** and rearrange the whole book. Drag a section up or down to change its place, and drag it sideways to indent it under an earlier section and build your own tree. If one of your jumps isn't in the graph, it shows up as a dashed line. Enjoy :)

**Open the graphs:** [2D fixed](https://vlainic.github.io/hazarski-recnik/index2Da.html) · [2D flexible](https://vlainic.github.io/hazarski-recnik/index2Dr.html) · [3D flexible](https://vlainic.github.io/hazarski-recnik/index3D.html)