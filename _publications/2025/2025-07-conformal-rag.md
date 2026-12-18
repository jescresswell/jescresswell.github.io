---
title: "Response Quality Assessment for Retrieval-Augmented Generation via Conditional Conformal Factuality"
collection: publications
permalink: /publication/2025-07-conformal-rag
bird: baltimore-oriole
excerpt: 
date: 2025-07-13
authors: 'Naihe Feng, Yi Sui, Shiyi Hou, <b>Jesse C. Cresswell</b>, Ga Wu'
note:
venueshort: 'SIGIR 2025'
venue: 'SIGIR Conference on Research and Development in Information Retrieval 2025'
paperurl: 'https://dl.acm.org/doi/10.1145/3726302.3730244'
pdf: 'https://arxiv.org/pdf/2506.20978'
codeurl: 'https://github.com/n4feng/ResponseQualityAssessment'
videourl:
slidesurl:
citation: 'Naihe Feng, Yi Sui, Shiyi Hou, Jesse C. Cresswell, Ga Wu. Response Quality Assessment for Retrieval-Augmented Generation via Conditional Conformal Factuality. SIGIR 2025'
---
Existing research on Retrieval-Augmented Generation (RAG) primarily focuses on improving overall question-answering accuracy, often overlooking the quality of sub-claims within generated responses. Recent methods that attempt to improve RAG trustworthiness, such as through auto-evaluation metrics, lack probabilistic guarantees or require ground truth answers. To address these limitations, we propose Conformal-RAG, a novel framework inspired by recent applications of conformal prediction (CP) on large language models (LLMs). Conformal-RAG leverages CP and internal information from the RAG mechanism to offer statistical guarantees on response quality. It ensures group-conditional coverage spanning multiple sub-domains without requiring manual labelling of conformal sets, making it suitable for complex RAG applications. Compared to existing RAG auto-evaluation methods, Conformal-RAG offers statistical guarantees on the quality of refined sub-claims, ensuring response reliability without the need for ground truth answers. Additionally, our experiments demonstrate that by leveraging information from the RAG system, Conformal-RAG retains up to 60% more high-quality sub-claims from the response compared to direct applications of CP to LLMs, while maintaining the same reliability guarantee.