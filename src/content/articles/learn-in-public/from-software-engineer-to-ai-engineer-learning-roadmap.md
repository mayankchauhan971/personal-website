---
title: "From Software Engineer to AI Engineer — My Learning Roadmap"
category: "learn-in-public"
date: "2026-08-15"
summary: "Transitioning from traditional software engineering to AI engineering. A public learning roadmap covering LLM fundamentals, agentic engineering, evals, observability, security, and AI-assisted development."
featured: false
tags: ["ai-engineering", "learning-in-public", "llms", "career-transition"]
---

The so called "death" of software engineering has been looming for quite some time now. Frontier labs are pushing SOTA models every few weeks, and the market is flooded with increasingly capable models at pretty much every price point. You can build a pretty decent software product with these models today. Regardless of whether you're an AI fanatic or a critic, it's getting harder to ignore what's happening.

I've been a power user of LLMs for over two years now. At Uber, I've also spent time building systems around them to automate a good chunk of my day-to-day work. My alerts get triaged on it's own, I have a learning system in place to keep track of comments I get on my diffs (PRs) and design docs and ensuring those are not repeated again, have automated testing so all my changes go through an agent which plays around and test things on dev env. And of course writing code, maintaining context hygiene and doing minimum passes of codebase and pulling relevant things from MCP and codebase to keep prevent polluting context. Result of spending 2-3 hours every week to optimize the flows.

But there's a lot I still don't understand about the fundamentals. What exactly are Q, K and V? How do transformers work? How does multimodal processing work? How do I write automated tests and evals to verify that an LLM is actually behaving as expected?

I'm realising that just knowing how to operate these models and get work done won't cut it in the long run.

As the initial funding frenzy settles and the economics of running these models become more important, we'll probably see a lot more emphasis on inference costs. Getting the same results with fewer tokens, fewer model calls and cheaper infrastructure will matter a lot more.

As access to capable models becomes commoditised, the interesting engineering problem will be how to optimise the workflows built around them. That's what I'd like to prepare for. I don't particularly want to spend the next few months building yet another RAG project that fetches your documents. I want to understand what's happening under the hood and how to build systems that make good use of these models without blindly throwing tokens at every problem.

Having spent most of my career writing code by hand, I still enjoy opening IntelliJ or PyCharm and navigating through a codebase to feel relevant. It's something I've spent years getting comfortable with, and I don't particularly want to lose that connection with the craft. But there's clearly a new layer of engineering emerging, and I feel the need to understand it just as well.

"Aye, enough with the philosophy. What the fuck is this blog for?"

I'll try to learn in public and keep myself accountable. Over the next few months, I want to get to a point where I have a good understanding of AI systems and can answer a few questions:

1. **How does it work?** Understand the underlying mechanics well enough to explain why models behave the way they do. Not just how to use them, but what's actually happening under the hood.

2. **How do I know what I've built is correct?** I want to understand evals, testing, observability and reliability in AI systems. I have some experience with these concepts from traditional software engineering and distributed systems, but haven't had the opportunity to go as deep into the AI side of things as I'd like.

3. **How do I make these systems secure?** Everyone seems to be in a rush to build and ship AI systems. I think understanding the security implications and putting the right safeguards in place is an area worth investing time in. A lot of cybersecurity fundamentals carry over from traditional engineering, but AI introduces some new problems worth understanding.

I've started putting together a study plan to work through these topics. I'll share that here and document what I learn along the way.

| # | Area | Priority |
| --- | --- | --- |
| 1 | LLM fundamentals and architecture | Foundation |
| 2 | LLM application development (APIs, prompting, structured output, function calling) | High |
| 3 | Embeddings, vector databases and RAG | High |
| 4 | Agentic engineering and orchestration | High |
| 5 | AI evaluation, testing and quality | Very high |
| 6 | AI observability, reliability and production engineering | Very high |
| 7 | AI security, MCP and integrations | High |
| 8 | AI-assisted software development (Codex, Claude Code, coding agents) | High |

## Module 1 Study Table (SDE-3 Software/Product Engineer)

*Time estimates are approximate at 1× playback speed (~6 hrs straight through, or ~4–4.5 hrs at 1.25–1.5×).*

| # | Topic | What to Focus On (SDE-3 Depth) | Best Resource |
| :---- | :---- | :---- | :---- |
| **1** | **Neural nets, transformers & attention** | **Core focus:** **#5** (*LLMs explained briefly*, 7:58), **#6** (*Transformers*, 27:14), and **#7** (*Attention step-by-step*, 26:10) for embeddings, next-token prediction, and self-attention intuition. **Watch at 1.25–1.5×:** **#1–#3** (neural nets, gradient descent, intuitive backprop; ~52 min). **Optional / casual:** **#8** (*How might LLMs store facts*, 22:43) and **#4, #9, #10** (backprop calculus, cross-entropy, AI images/videos; ~1h 21m) | 3Blue1Brown 10-video [playlist](https://www.youtube.com/watch?v=aircAruvnKk&list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi) |
| **2** | **LLM lifecycle, hallucinations & system behavior** | Pre-training vs post-training/RLHF (turning a next-token simulator into an assistant), why models hallucinate, **parametric memory (weights) vs working memory (context window)**, and why LLMs require evaluation rather than blind trust | [Andrej Karpathy — Intro to Large Language Models](https://www.youtube.com/watch?v=zjkBMFhNj_g) (Nov 2023) |
| **3** | **Reasoning vs standard models** | Test-time compute ("thinking" tokens) and backtracking vs single-pass generation; configurable effort budgets; why reasoning models pay off on multi-step code/math/planning but typically add needless cost and latency on classification, extraction, and simple chat | [Reasoning models vs standard LLMs: which one? — Vercel](https://vercel.com/i/reasoning-models-vs-standard-llms) (Aug 2026) |
| **4** | **Tokenization & token cost/speed asymmetry** | Words ≠ tokens; why JSON, code, and non-English text consume more tokens; why **output tokens are typically several times pricier and slower** than input tokens (parallel input processing vs sequential token-by-token generation) | [Tiktokenizer](https://tiktokenizer.vercel.app/) — paste an English paragraph, a JSON payload, and a code snippet side by side |
| **5** | **Inference knobs & prompt/prefix caching** | `temperature` (controls randomness; low ≠ strictly deterministic), streaming UX (**TTFT** vs total latency), **KV cache** as a one-liner (caches past token states so decode doesn't recompute them), and **prefix caching** ordering (`tools` → `system` → `messages`, putting static content first for major input-token discounts) | [Prompt caching — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (skim overview + core principles) |
| **6** | **Statelessness & growing conversation cost** | Underlying LLM calls are stateless—client-managed arrays resend history every turn, driving up input tokens, latency, and cost by turn 20 unless trimmed or summarized (server-side stateful wrappers like `previous_response_id` trade convenience for data retention) | [Conversation state — OpenAI API Docs](https://developers.openai.com/api/docs/guides/conversation-state) (skim stateless vs stateful options) |
| **7** | **Context rot & "lost in the middle"** | Why stuffing 100K tokens into a long context window degrades accuracy even when everything fits (adding a *search* burden alongside *reasoning*, plus task-dependent position effects); treating context as a finite budget | [Context Rot — Chroma Research](https://www.trychroma.com/research/context-rot) (Jul 2025, skim intro/findings) + opening sections of [Effective context engineering for AI agents — Anthropic](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) (Sep 2025) |
| **8** | **Embeddings vs generative models, multimodality & RAG vs fine-tuning** | **Embedding/encoder models** return numeric vectors for similarity/search (no prose); **generative/decoder LLMs** produce text; multimodal inputs (images, PDFs, audio) also consume token budgets; one-line rule: **prompting/RAG** injects fresh or private facts at runtime, while **fine-tuning** shifts model style, format, or narrow behavior | [Embeddings — Claude Platform Docs](https://platform.claude.com/docs/en/build-with-claude/embeddings) (just the intro concepts; skip vendor setup) |

If any feedback, feel free to let me know!