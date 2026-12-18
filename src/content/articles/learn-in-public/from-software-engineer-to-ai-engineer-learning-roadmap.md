---
title: "From Software Engineer to AI Engineer — My Learning Roadmap"
category: "learn-in-public"
date: "2026-08-15"
summary: "Transitioning from traditional software engineering to AI engineering. A public learning roadmap covering LLM fundamentals, agentic engineering, evals, observability, security, and AI-assisted development."
featured: false
tags: ["ai-engineering", "learning-in-public", "llms", "career-transition"]
---

The death of software engineering has been looming for quite some time now. Frontier labs are pushing SOTA models every few weeks, and the market is flooded with increasingly capable models at pretty much every price point. You can build a pretty decent software product with these models today. Regardless of whether you're an AI fanatic or a critic, it's getting harder to ignore what's happening.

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


<table>
  <thead>
    <tr>
      <th>#</th>
      <th>Area</th>
      <th>Priority</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>LLM fundamentals and architecture</td><td>Foundation</td></tr>
    <tr><td>2</td><td>LLM application development (APIs, prompting, structured output, function calling)</td><td>High</td></tr>
    <tr><td>3</td><td>Embeddings, vector databases and RAG</td><td>High</td></tr>
    <tr><td>4</td><td>Agentic engineering and orchestration</td><td>High</td></tr>
    <tr><td>5</td><td>AI evaluation, testing and quality</td><td>Very high</td></tr>
    <tr><td>6</td><td>AI observability, reliability and production engineering</td><td>Very high</td></tr>
    <tr><td>7</td><td>AI security, MCP and integrations</td><td>High</td></tr>
    <tr><td>8</td><td>AI-assisted software development (Codex, Claude Code, coding agents)</td><td>High</td></tr>
  </tbody>
</table>


## Module 1 Study Table (SDE-3 Software/Product Engineer)

*Time estimates are approximate at 1× playback speed (~6 hrs straight through, or ~4–4.5 hrs at 1.25–1.5×).*

<table>
  <thead>
    <tr>
      <th>#</th>
      <th>Topic</th>
      <th>What to Focus On (SDE-3 Depth)</th>
      <th>Best Resource</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1</strong></td>
      <td><strong>Neural nets, transformers & attention</strong></td>
      <td>
        <strong>Core focus:</strong> <strong>#5</strong> (<a href="https://www.youtube.com/watch?v=aircAruvnKk&list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi&index=5" target="_blank">LLMs explained briefly</a>, 7:58), <strong>#6</strong> (<a href="https://www.youtube.com/watch?v=aircAruvnKk&list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi&index=6" target="_blank">Transformers</a>, 27:14), and <strong>#7</strong> (<a href="https://www.youtube.com/watch?v=aircAruvnKk&list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi&index=7" target="_blank">Attention step-by-step</a>, 26:10) for embeddings, next-token prediction, and self-attention intuition.<br>
        <strong>Watch at 1.25–1.5×:</strong> <strong>#1–#3</strong> (neural nets, gradient descent, intuitive backprop; ~52 min).<br>
        <strong>Optional / casual:</strong> <strong>#8</strong> (<a href="https://www.youtube.com/watch?v=aircAruvnKk&list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi&index=8" target="_blank">How might LLMs store facts</a>, 22:43) and <strong>#4, #9, #10</strong> (backprop calculus, cross-entropy, AI images/videos; ~1h 21m)
      </td>
      <td><a href="https://www.youtube.com/watch?v=aircAruvnKk&list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi" target="_blank">3Blue1Brown 10-video playlist</a></td>
    </tr>
    <tr>
      <td><strong>2</strong></td>
      <td><strong>LLM lifecycle, hallucinations & system behavior</strong></td>
      <td>
        Pre-training vs post-training/RLHF (turning a next-token simulator into an assistant), why models hallucinate, <strong>parametric memory (weights) vs working memory (context window)</strong>, and why LLMs require evaluation rather than blind trust
      </td>
      <td><a href="https://www.youtube.com/watch?v=zjkBMFhNj_g" target="_blank">Andrej Karpathy — Intro to Large Language Models</a> (Nov 2023)</td>
    </tr>
    <tr>
      <td><strong>3</strong></td>
      <td><strong>Reasoning vs standard models</strong></td>
      <td>
        Test-time compute ("thinking" tokens) and backtracking vs single-pass generation; configurable effort budgets; why reasoning models pay off on multi-step code/math/planning but typically add needless cost and latency on classification, extraction, and simple chat
      </td>
      <td><a href="https://vercel.com/i/reasoning-models-vs-standard-llms" target="_blank">Reasoning models vs standard LLMs: which one? — Vercel</a> (Aug 2026)</td>
    </tr>
    <tr>
      <td><strong>4</strong></td>
      <td><strong>Tokenization & token cost/speed asymmetry</strong></td>
      <td>
        Words ≠ tokens; why JSON, code, and non-English text consume more tokens; why <strong>output tokens are typically several times pricier and slower</strong> than input tokens (parallel input processing vs sequential token-by-token generation)
      </td>
      <td><a href="https://tiktokenizer.vercel.app/" target="_blank">Tiktokenizer</a> — paste an English paragraph, a JSON payload, and a code snippet side by side</td>
    </tr>
    <tr>
      <td><strong>5</strong></td>
      <td><strong>Inference knobs & prompt/prefix caching</strong></td>
      <td>
        <code>temperature</code> (controls randomness; low ≠ strictly deterministic), streaming UX (<strong>TTFT</strong> vs total latency), <strong>KV cache</strong> as a one-liner (caches past token states so decode doesn't recompute them), and <strong>prefix caching</strong> ordering (<code>tools</code> → <code>system</code> → <code>messages</code>, putting static content first for major input-token discounts)
      </td>
      <td><a href="https://platform.claude.com/docs/en/build-with-claude/prompt-caching" target="_blank">Prompt caching — Claude Platform Docs</a> (skim overview + core principles)</td>
    </tr>
    <tr>
      <td><strong>6</strong></td>
      <td><strong>Statelessness & growing conversation cost</strong></td>
      <td>
        Underlying LLM calls are stateless—client-managed arrays resend history every turn, driving up input tokens, latency, and cost by turn 20 unless trimmed or summarized (server-side stateful wrappers like <code>previous_response_id</code> trade convenience for data retention)
      </td>
      <td><a href="https://developers.openai.com/api/docs/guides/conversation-state" target="_blank">Conversation state — OpenAI API Docs</a> (skim stateless vs stateful options)</td>
    </tr>
    <tr>
      <td><strong>7</strong></td>
      <td><strong>Context rot & "lost in the middle"</strong></td>
      <td>
        Why stuffing 100K tokens into a long context window degrades accuracy even when everything fits (adding a <em>search</em> burden alongside <em>reasoning</em>, plus task-dependent position effects); treating context as a finite budget
      </td>
      <td><a href="https://www.trychroma.com/research/context-rot" target="_blank">Context Rot — Chroma Research</a> (Jul 2025, skim intro/findings) + opening sections of <a href="https://www.anthropic.com/research/effective-context-engineering-for-ai-agents" target="_blank">Effective context engineering for AI agents — Anthropic</a> (Sep 2025)</td>
    </tr>
    <tr>
      <td><strong>8</strong></td>
      <td><strong>Embeddings vs generative models, multimodality & RAG vs fine-tuning</strong></td>
      <td>
        <strong>Embedding/encoder models</strong> return numeric vectors for similarity/search (no prose); <strong>generative/decoder LLMs</strong> produce text; multimodal inputs (images, PDFs, audio) also consume token budgets; one-line rule: <strong>prompting/RAG</strong> injects fresh or private facts at runtime, while <strong>fine-tuning</strong> shifts model style, format, or narrow behavior
      </td>
      <td><a href="https://platform.claude.com/docs/en/build-with-claude/embeddings" target="_blank">Embeddings — Claude Platform Docs</a> (just the intro concepts; skip vendor setup)</td>
    </tr>
  </tbody>
</table>

If any feedback, feel free to let me know!