# Model Quality Tiers & Downgrade Equivalence

Routing policy: TokenTrim never recommends a downgrade if the task complexity requires frontier reasoning or if the target model quality score falls below the task minimum threshold.

| Tier | Model | Quality Index | Context Window | Recommended Workload Fit |
|---|---|---|---|---|
| FRONTIER | OpenAI — GPT-5.4 | 94/100 | 10,00,000 | Best for complex multi-step reasoning, coding, & agentic synthesis |
| MID | OpenAI — GPT-4o | 86/100 | 1,28,000 | Best for general production chat, RAG, & structured extraction |
| BUDGET | OpenAI — GPT-4o mini | 76/100 | 1,28,000 | Best for high-volume classification, routing, & low-latency triage |
| FRONTIER | Anthropic — Claude Opus 5.6 | 95/100 | 10,00,000 | Best for complex multi-step reasoning, coding, & agentic synthesis |
| MID | Anthropic — Claude Sonnet 5.6 | 90/100 | 10,00,000 | Best for general production chat, RAG, & structured extraction |
| BUDGET | Anthropic — Claude Haiku 5.5 | 79/100 | 10,00,000 | Best for high-volume classification, routing, & low-latency triage |
| FRONTIER | Google Gemini — Gemini 4 Argon | 94/100 | 10,00,000 | Best for complex multi-step reasoning, coding, & agentic synthesis |
| MID | Google Gemini — Gemini 3.1 Pro | 91/100 | 20,00,000 | Best for general production chat, RAG, & structured extraction |
| BUDGET | Google Gemini — Gemini 3.1 Flash-Lite | 78/100 | 10,00,000 | Best for high-volume classification, routing, & low-latency triage |
| FRONTIER | Mistral — Magistral Medium | 88/100 | 1,28,000 | Best for complex multi-step reasoning, coding, & agentic synthesis |
| MID | Mistral — Mistral Large 3 | 85/100 | 2,62,000 | Best for general production chat, RAG, & structured extraction |
| BUDGET | Mistral — Mistral Small 4 | 77/100 | 1,28,000 | Best for high-volume classification, routing, & low-latency triage |
| FRONTIER | DeepSeek — DeepSeek V4 Pro | 91/100 | 10,00,000 | Best for complex multi-step reasoning, coding, & agentic synthesis |
| MID | DeepSeek — DeepSeek V4.1 Flash | 84/100 | 10,00,000 | Best for general production chat, RAG, & structured extraction |
| BUDGET | DeepSeek — DeepSeek Chat | 80/100 | 10,00,000 | Best for high-volume classification, routing, & low-latency triage |
| FRONTIER | Groq — GPT-OSS 120B (Groq) | 84/100 | 1,28,000 | Best for complex multi-step reasoning, coding, & agentic synthesis |
| MID | Groq — GPT-OSS 20B (Groq) | 77/100 | 1,28,000 | Best for general production chat, RAG, & structured extraction |
| BUDGET | Groq — Llama 3.1 8B Instant | 68/100 | 1,28,000 | Best for high-volume classification, routing, & low-latency triage |
