---
permalink: /
title: "Haoru Song"
excerpt: "Haoru Song is a Ph.D. candidate in analytical chemistry at Fudan University working on chemical proteomics, protein stability and scientific software."
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<div class="profile-intro" markdown="1">

<h1 id="about-me">About me</h1>

I’m **Haoru Song (宋昊儒)**, a Ph.D. candidate in analytical chemistry at [Fudan University](https://www.fudan.edu.cn/en/) in Shanghai, where I work with [Prof. Haojie Lu](https://chemistry.fudan.edu.cn/89/1f/c45942a690463/page.htm). I use thermal proteome profiling (TPP) to study how molecular interactions affect protein stability. I also develop software to analyze quantitative proteomics data.

[hrsong23@m.fudan.edu.cn](mailto:hrsong23@m.fudan.edu.cn)<span class="email-separator"> · </span>[songhaoru233@gmail.com](mailto:songhaoru233@gmail.com)

</div>

<div class="news-heading">
  <h1 id="-news">News</h1>
  <button type="button" id="news-toggle" aria-controls="news-feed" aria-expanded="false" hidden>Show all {{ site.data.news | size }}</button>
</div>
<div id="news-feed" class="news-feed" role="region" aria-labelledby="-news" tabindex="0">
  <ol>
    {% for item in site.data.news -%}
    <li>
      <time datetime="{{ item.date }}">{{ item.date | append: "-01" | date: "%b %Y" }}</time>
      <span>{{ item.text | markdownify | remove: '<p>' | remove: '</p>' | strip }}{% if item.emoji %}&nbsp;<span aria-hidden="true">{{ item.emoji }}</span>{% endif %}</span>
    </li>
    {%- endfor %}
  </ol>
</div>

<h1 id="research">Research interests</h1>

**Chemical proteomics.** I’m interested in how N-glycosylation affects protein stability. I compare the thermal response of each N-glycosite group with that of its parent protein to identify changes that are difficult to detect at the protein level.

**Cell-surface proteins.** I use structural modeling and protein–protein docking to help interpret changes in the accessibility of cell-surface proteins. Molecular dynamics simulations let me examine how these complexes change over time.

**Machine learning for proteomics.** I’m interested in deep learning for quantitative proteomics, particularly whether supervised transfer learning can improve predictions when labeled data are scarce.

<h1 id="software">Software</h1>

I’m the principal developer and maintainer of **[Chat-RefinedTPP](https://chat-refinedtpp.com/)**, a local workspace for TMT-based Refined-TPP data. P2 compares protein thermal shifts between treatments and a vehicle control. G2 compares N-glycosite groups with their matched proteins. You can explore a candidate site in a PDB structure or an AlphaFold model, search PubMed by protein or residue, and assemble a report with optional AI assistance.

**[Download v1.0.0](https://github.com/SongHaoru-max/Chat-RefinedTPP/releases/tag/v1.0.0)** · [Launch film](https://chat-refinedtpp.com/#film) · [Original demo](https://chat-refinedtpp.com/assets/videos/Chat-RefinedTPP-Demo-89s.mp4) · [Documentation](https://github.com/SongHaoru-max/Chat-RefinedTPP/blob/main/docs/README.md) · [GitHub](https://github.com/SongHaoru-max/Chat-RefinedTPP)

**Software citation** · Song, H. (2026). *Chat-RefinedTPP* (Version 1.0.0) [Computer software]. Zenodo. [10.5281/zenodo.25618161](https://doi.org/10.5281/zenodo.25618161)

<h1 id="-publications--manuscripts">Publications</h1>

<p class="author-key"><sup>&#42;</sup> Corresponding author</p>

## Highlights

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">Angew 2026</div>
      <img src="images/Angew-2026-BrIS.jpg" alt="BrIS graphical abstract" width="100%" loading="lazy">
    </div>
  </div>
  <div class="paper-box-text">
    <p><strong><a href="https://doi.org/10.1002/anie.1708018">BrIS: Visualizing Internal Standards at the MS1 Level via Bromine Fingerprint for Sensitive and Robust Proteomics Quality Control</a></strong></p>
    <p>Chenxin Li, Guoli Wang, Jiawei Fan, Bin Fu, <strong>Haoru Song</strong>, Chong Li, Jiale Li, Ying Zhang<sup>&#42;</sup>, Haojie Lu<sup>&#42;</sup>.<br>
    <em>Angew. Chem. Int. Ed.</em> <strong>2026</strong>, 65 (44), e1708018.</p>
    <p><strong>My contribution</strong><br>
    Contributed to cell processing and culture, manuscript revision, and chemical structure drawing.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">JACS 2026</div>
      <img src="images/ja5c14196_0006.png" alt="LiFT graphical abstract" width="100%" loading="lazy">
    </div>
  </div>
  <div class="paper-box-text">
    <p><strong><a href="https://doi.org/10.1021/jacs.5c14196">Living Cell Surfacome Lysine Footprinting (LiFT) Captures Virus-Induced Conformational Dynamics and Uncovers Influenza A Virus Host Factors</a></strong></p>
    <p>Shiyun Ma, Yuying Liang, <strong>Haoru Song</strong>, Ting Wang, Yuxiao Zhang, Lei Zhang, Jian Chen<sup>&#42;</sup>, Haojie Lu<sup>&#42;</sup>, Ying Zhang<sup>&#42;</sup>.<br>
    <em>J. Am. Chem. Soc.</em> <strong>2026</strong>, 148 (2), 2260–2272.</p>
    <p><strong>My contribution</strong><br>
    I modeled protein complexes, assessed structural quality, performed protein–protein docking and helped write the Methods section.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">JACS 2025</div>
      <img src="images/ja5c12360_0005.png" alt="Graphical abstract of the cell-surface biotinylation study" width="100%" loading="lazy">
    </div>
  </div>
  <div class="paper-box-text">
    <p><strong><a href="https://doi.org/10.1021/jacs.5c12360">Ultrafast Tyrosinase-Mediated Biotinylation of Living Cell Surface Analysis Reveals Novel Cell Surface Proteins Responsible for Influenza A Virus Entry</a></strong></p>
    <p>Yuying Liang, Jian Chen<sup>&#42;</sup>, Shiyun Ma, <strong>Haoru Song</strong>, Daobin Feng, Guo-Quan Yan, Ying Zhang<sup>&#42;</sup>, Haojie Lu<sup>&#42;</sup>.<br>
    <em>J. Am. Chem. Soc.</em> <strong>2025</strong>, 147 (35), 32263–32272.</p>
    <p><strong>My contribution</strong><br>
    I modeled membrane protein complexes, assessed their structures and performed protein–protein docking. I prepared the systems with CHARMM-GUI, ran molecular dynamics simulations in GROMACS, analyzed trajectories and calculated free energies. I also helped write the Methods section.</p>
  </div>
</div>

<div class="paper-box">
  <div class="paper-box-image">
    <div>
      <div class="badge">JACS 2025</div>
      <img src="images/ja5c08065_0007.png" alt="Graphical abstract of the Refined-TPP study" width="100%" loading="lazy">
    </div>
  </div>
  <div class="paper-box-text">
    <p><strong><a href="https://doi.org/10.1021/jacs.5c08065">A Chemoproteomic Approach for System-Wide and Site-Specific Uncovering of Functional Protein N-Glycosylation</a></strong></p>
    <p>Guoli Wang, Shiyun Ma, <strong>Haoru Song</strong>, Yuying Liang, Xinze Li, Lei Zhang, Haojie Lu<sup>&#42;</sup>, Ying Zhang<sup>&#42;</sup>.<br>
    <em>J. Am. Chem. Soc.</em> <strong>2025</strong>, 147 (27), 24127–24139.</p>
    <p><strong>My contribution</strong><br>
    During revision, I benchmarked Refined-TPP on publicly available datasets and helped refine the analysis.</p>
  </div>
</div>

## Others

[GlycoPro: A High-Throughput Sample-Processing Platform for Multi-Glycosylation-Omics Analysis](https://doi.org/10.1016/j.eng.2025.01.011)<br>
Xuejiao Liu, Yue Meng, Bin Fu, **Haoru Song**, Bing Gu<sup>&#42;</sup>, Ying Zhang<sup>&#42;</sup>, Haojie Lu<sup>&#42;</sup>. *Engineering* **2026**, 57, 43–57.

<span class="anchor" id="experience"></span>

<h1 id="-educations">Education</h1>
<ul class="schools">
  <li>
    <div class="institution">
      <a href="https://www.fudan.edu.cn/en/">Fudan University</a>
      <span>Shanghai, China</span>
      <span class="period">September 2023–present</span>
    </div>
    <div>Ph.D. program in Analytical Chemistry, <a href="https://chemistry.fudan.edu.cn/">Department of Chemistry</a></div>
    <div class="school-detail">Advised by <a href="https://chemistry.fudan.edu.cn/89/1f/c45942a690463/page.htm">Prof. Haojie Lu</a>. Advanced to candidacy in March 2026.</div>
  </li>
  <li>
    <div class="institution">
      <a href="https://www.nju.edu.cn/en/">Nanjing University</a>
      <span>Nanjing, China</span>
      <span class="period">September 2019–June 2023</span>
    </div>
    <div>B.S. in <a href="https://chem.nju.edu.cn/c4/6b/c12580a443499/page.htm">Chemistry (Chemical Biology)</a>, <a href="https://chem.nju.edu.cn/">School of Chemistry and Chemical Engineering</a></div>
    <div class="school-detail">Selected for the chemistry track of the <a href="https://chem.nju.edu.cn/bjjhwqjjh/list.htm">Top-Notch Student Training Program</a> (2020–2023).<br>Conducted undergraduate research with <a href="https://chem.nju.edu.cn/xdk_en/list.htm">Prof. Danke Xu</a>.</div>
  </li>
  <li>
    <div class="institution">
      <a href="https://www.nwnusch.cn/">The High School Attached to Northwest Normal University</a>
      <span>Lanzhou, China</span>
      <span class="period">August 2016–June 2019</span>
    </div>
    <div>Changxu Engineering Program <span class="program-name" lang="zh-CN">（昌绪工程实验班）</span></div>
  </li>
</ul>

<h1 id="-honors-and-awards">Honors and awards</h1>
<ul class="awards">
  <li><strong>2022</strong><span>Award of Excellence, Special Scholarship for Basic Disciplines, Nanjing University</span></li>
  <li><strong>2021 and 2022</strong><span>Second-Class People’s Scholarship, Nanjing University</span></li>
  <li><strong>2021</strong><span><a href="https://life.nju.edu.cn/74/01/c12937a553985/page.htm">iGEM Gold Medal</a>, Team Nanjing-China, Nanjing University</span></li>
  <li><strong>2021</strong><span>Outstanding Student, Nanjing University</span></li>
  <li><strong>2020</strong><span>First-Class People’s Scholarship, Nanjing University</span></li>
  <li><strong>2018</strong><span><span class="prize">First Prize in Gansu Province</span><span class="award-divider"> · </span>National High School Mathematics League (China)</span></li>
</ul>

<h1 id="-teaching-experiences">Teaching experience</h1>

**Teaching Assistant**, Department of Chemistry, Fudan University · February–July 2024<br>
Analytical Chemistry A II (CHEM130002) and its honors version (CHEM130002h)

[Lecture slides](https://drive.google.com/drive/folders/1zz2GFpPAo9aD8nOke5ZaqWHQkV49Q1C6?usp=drive_link) · [Reference answers to exercises](https://drive.google.com/drive/folders/1U99pqaiM6AK3-165ND4NXCIjM0KTUfDX?usp=drive_link)

<h1 id="-academic-conferencespresentations">Conferences</h1>

- **November 16–19, 2026** · [SMART Symposium on Decoding the Glycome: Illuminating Biology’s Last Uncharted Frontier](https://smart.org.cn/en/all-news/1493.html), Dongguan, China. *Student attendee*.
- **March 30–31, 2024** · [Second Conference on Multi-Omics Research and Clinical Applications](https://www.ebiotrade.com/newsf/2024-1/2024112105922758.htm), Shanghai, China. *Student attendee*.

<nav class="personal-links" aria-label="More from Haoru">
  {% for link in site.data.navigation.personal %}
    <a href="{{ link.url | relative_url }}" target="_self">{{ link.title }}</a>
  {% endfor %}
</nav>
