---
title: "A Santa hat for Chat-RefinedTPP v1.0.0"
description: "A year and a half in thermal proteomics, two labmates I’m very proud of, and a Christmas release."
---

The last few seconds of the [launch film](https://chat-refinedtpp.com/#film) are my favorite. A little Santa hat drops into the frame. I wondered if that was a bit much for a piece of proteomics software. I’m glad I kept it.

Last night I wrote a little preview of today’s release. It began with these two lines.

> 小小预告一下～<br>
> 算是我对热蛋白质组的郑重告别

I suppose [Chat-RefinedTPP v1.0.0](https://github.com/SongHaoru-max/Chat-RefinedTPP/releases/tag/v1.0.0) is my way of saying a proper goodbye to thermal proteomics. Well, as proper as a goodbye with a Santa hat can be. This little release means a great deal to me.

A year and a half ago, **Guoli Wang (王国力)**, or 国力师兄 as I call him, introduced me to thermal proteome profiling (TPP). I’ve lost count of the times I’ve read papers by Savitski, Jafari and others and thought, *How on earth did they come up with that?*

Some ideas I really liked had to wait because I had no way to test them. Other times I finally got the data, only to find that they looked nothing like what I’d expected. And then there were nights when I’d wake up with an idea, climb out of bed and try it right away.

Guoli developed glyco-dependent thermal shift profiling (GTSP), the method behind G2, and is the first author of [our paper in *JACS*](https://doi.org/10.1021/jacs.5c08065). I learned a lot trying to standardize and automate the analysis. Even when we limited ourselves to N-glycosylation sites, getting the method to work in practice was hard enough!

Chat-RefinedTPP started with the scripts I used to analyze Refined-TPP experiments. The part I wanted to make easier came *after* the scripts finished.

Say you’ve picked out an interesting glycosylation site. Where is it on the protein? Is there a structure that includes it? When a paper mentions a different residue number, could the authors be talking about the very same site?

Here’s a small example you can try without uploading any data. In the G2 workbench, go to **Learn → Open site explorer**. Load the EGFR N361 example and choose **1IVO**. In the [UniProt sequence](https://www.uniprot.org/uniprotkb/P00533/entry), the asparagine is at position 361. In chain A of [PDB 1IVO](https://www.rcsb.org/structure/1IVO), the authors numbered it 337. You can see both numbers on the same screen, right next to the PubMed results.

<figure>
  <a href="/images/blog/chat-refinedtpp-egfr-n361.png"><img src="/images/blog/chat-refinedtpp-egfr-n361.png" alt="Chat-RefinedTPP showing EGFR N361 highlighted on PDB 1IVO, chain A Asn337, beside a site-specific PubMed search." width="1440" height="1080" style="height:auto"></a>
  <figcaption>Site explorer in v1.0.0. The example uses public reference data. Click the screenshot to enlarge it.</figcaption>
</figure>

If I had gone straight to residue 361 in that structure, I would have been looking in the wrong place. That’s the kind of check I want to be able to make before putting a figure in a report.

I especially want to thank two of my younger labmates, 小王 and 小萧.

**Yisheng Wang (王奕升)** took the lead in optimizing the experimental conditions for G2 and running the main experiments. He was under a lot of pressure, and he kept at it, trying one set of conditions after another. In the end he managed to work on a much larger scale and characterize the sites in far more detail than we had in our *JACS* study.

I still remember **Hanxiang Xiao (萧瀚翔)** following me around the lab in his first year of graduate school, learning one technique after another. He helped me refine the data analysis and worked with me at the bench. What I’ve always admired about him is how quickly he spots a problem and how carefully he thinks it through. Now he can take on a project of his own. I’m looking forward to seeing where his curiosity takes him.

You’ve both put so much into this, and I’ve seen how much you’ve grown along the way.

**小王、小萧，辛苦了！**

My advisor asked me to explain why it’s so hard to tell which glycosylation sites matter. I’m grateful for that nudge. It changed the opening of the film.

A special thank-you to ChatGPT (Codex) for helping me track down the duplicate reports, test the release and catch a missing line in the subtitles.

There’s one more project I can’t wait to share with you. Then I’ll be a beginner again, learning my way around a new field. I hope I can contribute a little something there, too. 💪

Merry Christmas from Shanghai! I left a little [Christmas card](/life/) here, too.

Haoru

P.S. Please keep an eye on Yisheng’s work! He’ll keep working on TPP methods and data analysis, and I’ll still be around to help. Earlier this year I actually tried to talk him out of going in this direction. He went ahead anyway, well outside his comfort zone. Seeing what he’s done since then, I’m very glad he didn’t listen to me.
