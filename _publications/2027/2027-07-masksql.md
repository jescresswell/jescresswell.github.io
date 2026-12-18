---
title: "MaskSQL: Safeguarding Privacy for LLM-Based Text-to-SQL"
collection: publications
permalink: /publication/2027-07-masksql
bird: cardinal
excerpt: 
date: 2027-07-19
authors: 'Sepideh Abedini, Masoumeh Shafieinejad, David B. Emerson, <b>Jesse C. Cresswell</b>, Shubhankar Mohapatra, Xi He'
note:
venueshort: 'PoPETs 2027'
venue: 'Proceedings on Privacy Enhancing Technologies 2027'
paperurl: 'https://arxiv.org/abs/2509.23459'
pdf: 'https://arxiv.org/pdf/2509.23459'
codeurl: 'https://github.com/sepideh-abedini/MaskSQL'
videourl:
slidesurl:
citation: 'Sepideh Abedini, Masoumeh Shafieinejad, David B. Emerson, Jesse C. Cresswell, Shubhankar Mohapatra, Xi He. MaskSQL: Safeguarding Privacy for LLM-Based Text-to-SQL. Proceedings on Privacy Enhancing Technologies 2027'
---
Current state-of-the-art Text-to-SQL approaches rely on large language models (LLMs) and achieve strong translation accuracy. However, deploying these systems with remotely hosted LLM APIs raises significant privacy risks, since both database schemas and user queries must leave the data owner’s trusted environment. In domains such as healthcare, finance, and enterprise analytics, these inputs may reveal sensitive information about individuals as well as the structure and contents of the underlying databases. In this work, we formulate the privacy-preserving Text-to-SQL problem and introduce MaskSQL, a framework that enables the use of untrusted LLMs while substantially reducing the exposure of schema information and database values. MaskSQL operates as a privacy layer around existing Text-to-SQL systems by first sanitizing database schemas and user questions before SQL query generation with a powerful untrusted LLM. SQL queries are then reconstructed locally from the LLM’s output. To evaluate privacy-preserving Text-to-SQL, we introduce a benchmark with human-verified schema link annotations and privacy-specific evaluation metrics. Our experimental results show that MaskSQL provides effective privacy protection while outperforming local Text-to-SQL baselines and narrowing the accuracy gap to frontier LLM-based methods. Overall, our work establishes privacy-preserving Text-to-SQL as a quantifiable and optimizable problem and demonstrates that frontier LLMs can be leveraged for high-accuracy Text-to-SQL translation while substantially reducing privacy leakage.
