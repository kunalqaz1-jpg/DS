import { SessionStudyNotes } from '../types';

export const GENAI_NOTES: Record<string, SessionStudyNotes> = {
  // ── Module 14: Introduction to Gen AI (gai-01..05) ──
  'gai-01': {
    overview:
      'Generative models learn underlying data distributions so they can synthesize realistic text, images, audio, or code rather than only labeling inputs.',
    topicNotes: [
      {
        topic: 'Discriminative vs Generative Models',
        explanation:
          'Discriminative models learn decision boundaries `P(y | x)` (e.g., spam vs ham). Generative models learn `P(x)` or `P(x, y)` to sample brand-new plausible examples.',
      },
    ],
    keyTakeaways: [
      'Use discriminative models when you just need accurate, cheap labels; generative when creating content or reasoning over open text.',
    ],
    commonMistake:
      'Using an expensive generative LLM for narrow binary classification that a tiny classifier solves faster.',
  },
  'gai-02': {
    overview:
      'Autoencoders compress inputs into compact latent vectors; Variational Autoencoders (VAEs) regularize that latent space to generate new samples smoothly.',
    topicNotes: [
      {
        topic: 'Encoder–Latent–Decoder & Losses',
        explanation:
          'Reconstruction loss (MSE or BCE) keeps decoded outputs sharp/faithful; KL-divergence pulls latent distributions toward a standard Gaussian so interpolating between points stays valid.',
      },
    ],
    keyTakeaways: [
      'The reparameterization trick (`z = μ + σ·ε`) lets gradients flow through random latent sampling.',
    ],
    commonMistake:
      'Omitting KL regularization and ending up with dead gaps in the latent space where random sampling creates garbage.',
  },
  'gai-03': {
    overview:
      'GANs pit a Generator against a Discriminator in a minimax game to synthesize crisp, realistic media in a single forward pass.',
    topicNotes: [
      {
        topic: 'Generator vs Discriminator',
        explanation:
          'D learns to distinguish real vs fake; G learns to fool D. Variants: DCGAN (conv blocks), StyleGAN (high-res control), CycleGAN (unpaired style transfer).',
      },
    ],
    keyTakeaways: [
      'Watch for **mode collapse**—when G discovers a few safe outputs that fool D and stops exploring diversity.',
    ],
    commonMistake:
      'Letting one network vastly overpower the other so gradients vanish and training oscillates.',
  },
  'gai-04': {
    overview:
      'Diffusion models learn to reverse gradual Gaussian noising, powering Stable Diffusion, inpainting, and super-resolution.',
    topicNotes: [
      {
        topic: 'Forward Noising & Reverse Denoising',
        explanation:
          'Training gradually adds noise across `T` steps; a U-Net/DiT learns to predict and subtract noise iteratively starting from pure static.',
      },
    ],
    keyTakeaways: [
      'Diffusion typically offers superior training stability and diversity vs GANs at the cost of slower multi-step inference.',
    ],
    commonMistake:
      'Confusing one-step GAN generation with iterative multi-step diffusion sampling.',
  },
  'gai-05': {
    overview:
      'Shipping GenAI safely in industry means balancing quality against latency, token costs, privacy, and verifiable guardrails.',
    topicNotes: [
      {
        topic: 'Industry Use Cases & Trade-Offs',
        explanation:
          'Text/code copilots, document parsing, image assets, and audio synthesis. Audit cost per 1k requests, p95 latency, PII handling, safety filtering, and evaluation benchmarks.',
      },
    ],
    keyTakeaways: [
      'Build a small golden evaluation dataset before comparing prompts or model providers.',
    ],
    commonMistake:
      'Shipping GenAI features judged only by 2–3 happy-path manual test prompts.',
  },

  // ── Module 15: Transformer Architecture & LLMs (llm-01..06) ──
  'llm-01': {
    overview:
      'Large Language Models predict next tokens autoregressively across wide context windows using self-attention.',
    topicNotes: [
      {
        topic: 'Tokens, Context Window & Temperature',
        explanation:
          '~1 English token ≈ 4 characters (~0.75 words). Context window caps input + output combined. Temperature near `0` keeps outputs deterministic; higher values boost randomness.',
      },
    ],
    keyTakeaways: [
      'Watch output token limits (`max_tokens`)—long outputs drive latency and billable cost.',
    ],
    commonMistake:
      'Sending entire un-pruned documents exceeding context limits and silently losing key instructions.',
  },
  'llm-02': {
    overview:
      'Understand the three core Transformer families so you pick the right architecture for classification, generation, or translation.',
    topicNotes: [
      {
        topic: 'BERT vs GPT vs T5',
        explanation:
          'BERT (encoder-only, bidirectional) excels at classification/NER/embeddings. GPT (decoder-only, causal masked) dominates chat/code/generation. T5 (encoder–decoder) suits translation and seq2seq summarization.',
      },
    ],
    keyTakeaways: [
      'Causal masking prevents decoder models from peeking at future tokens during training.',
    ],
    commonMistake:
      'Describing BERT and GPT as interchangeable—bidirectional vs causal attention changes what tasks they excel at.',
  },
  'llm-03': {
    overview:
      'Compare hosted proprietary APIs vs open-weights models running privately on local hardware via Ollama.',
    topicNotes: [
      {
        topic: 'Open vs Closed & Ollama',
        explanation:
          'Hosted APIs lead peak reasoning with zero GPU ops; local quantized models via Ollama (`ollama run llama3.2`) keep sensitive data strictly offline with zero per-token fees.',
      },
    ],
    keyTakeaways: [
      'Evaluate data privacy, latency, GPU VRAM, and quality together when choosing hosting.',
    ],
    commonMistake:
      'Self-hosting a huge model without budgeting GPU VRAM, monitoring, and cold-start latency.',
  },
  'llm-04': {
    overview:
      'Prompting guides pretrained LLMs with clear instructions or concise examples—no weight updates required.',
    topicNotes: [
      {
        topic: 'Zero-Shot vs Few-Shot',
        explanation:
          'Zero-shot states the task directly. Few-shot supplies 2–4 clean input → output examples to anchor exact tone, schema, or edge-case behavior.',
      },
    ],
    keyTakeaways: [
      'Showing concrete examples beats writing long abstract formatting paragraphs.',
    ],
    commonMistake:
      'Giving conflicting few-shot examples that confuse the model about expected output format.',
  },
  'llm-05': {
    overview:
      'Build a responsive Streamlit chat interface preserving conversation history cleanly across reruns.',
    topicNotes: [
      {
        topic: 'Chat State & Streaming',
        explanation:
          'Store `{"role", "content"}` turns inside `st.session_state.messages`, render via `st.chat_message`, and stream tokens to improve perceived responsiveness.',
      },
    ],
    keyTakeaways: [
      'Always keep LLM API keys strictly in server/secret environment variables.',
    ],
    commonMistake:
      'Storing chat history in a plain local Python list that wipes clean on every Streamlit rerun.',
  },
  'llm-06': {
    overview:
      'Target practical high-ROI LLM applications such as structured data extraction, SQL copilots, and support triage.',
    topicNotes: [
      {
        topic: 'Extraction & Copilots',
        explanation:
          'Constrain outputs to strict JSON schemas (`{name, role, years_exp}`) and validate with Pydantic before inserting into downstream databases.',
      },
    ],
    keyTakeaways: [
      'Include explicit `null` fallback instructions so models do not invent missing fields.',
    ],
    commonMistake:
      'Passing raw LLM text straight into `json.loads()` without validation or error recovery.',
  },

  // ── Module 16: LangChain for GenAI (lc-01..05) ──
  'lc-01': {
    overview:
      'LangChain standardizes prompt templates, LLM wrappers, output parsers, and composable chains.',
    topicNotes: [
      {
        topic: 'Prompt Templates & LCEL Chains',
        explanation:
          'Compose `prompt | model | parser` cleanly using LangChain Expression Language so components swap easily.',
      },
    ],
    keyTakeaways: [
      'If a feature is one simple API call, plain provider SDK code is often simpler and easier to debug.',
    ],
    commonMistake:
      'Adding heavy framework abstractions before validating the core prompt works.',
  },
  'lc-02': {
    overview:
      'Tools let LLMs query live data or run exact code; memory preserves relevant context across multi-turn chats.',
    topicNotes: [
      {
        topic: 'Tool Schemas & Bounded Memory',
        explanation:
          'Keep conversation memory bounded (last `K` turns or rolling summary) to control token cost and latency.',
      },
    ],
    keyTakeaways: [
      'Trim stale turns so old irrelevant context stops polluting current answers.',
    ],
    commonMistake:
      'Appending unlimited raw conversation history until hitting context overflow or huge bills.',
  },
  'lc-03': {
    overview:
      'Wire a clean multi-turn chatbot separating system guidance, user inputs, and assistant replies.',
    topicNotes: [
      {
        topic: 'System / User / Assistant Roles',
        explanation:
          'Keep system instructions crisp and authoritative; keep user content isolated from trusted directives.',
      },
    ],
    keyTakeaways: [
      'Provide a quick "Clear Chat" button to reset session context cleanly.',
    ],
    commonMistake:
      'Concatenating untrusted user input directly into the system prompt string.',
  },
  'lc-04': {
    overview:
      'Combine bounded chat memory with custom Python tools (like a deterministic calculator) for accurate math and data lookups.',
    topicNotes: [
      {
        topic: 'Custom Tool Binding',
        explanation:
          'Clear type hints + concise docstrings tell the model exact argument types and when to call the tool.',
      },
    ],
    keyTakeaways: [
      'Offload arithmetic, dates, and database counts to Python/SQL tools instead of LLM guessing.',
    ],
    commonMistake:
      'Using unsafe `eval()` inside a calculator tool—use `ast` parsing or explicit math helpers.',
  },
  'lc-05': {
    overview:
      'Connect a vector retriever to a Streamlit chat app so answers stay grounded strictly in your private documents.',
    topicNotes: [
      {
        topic: 'Grounded RAG Template',
        explanation:
          'Instruct the model explicitly: answer ONLY from the retrieved context, and say "I don\'t know" if missing.',
      },
    ],
    keyTakeaways: [
      'Show retrieved source snippets under the answer so users can verify facts.',
    ],
    commonMistake:
      'Omitting an abstention rule, causing the chatbot to fabricate answers on out-of-scope questions.',
  },

  // ── Module 17: Prompt Engineering (pe-01..05) ──
  'pe-01': {
    overview:
      'Clear prompts replace ambiguous guesses with explicit context, task scope, constraints, and expected output format.',
    topicNotes: [
      {
        topic: '4-Part Prompt Blueprint',
        explanation:
          'Combine Role + Context + Explicit Task + Constraints/Format. State what *to* do clearly rather than vague negatives.',
      },
    ],
    keyTakeaways: [
      'Track prompt revisions against a fixed 10–20 example test set.',
    ],
    commonMistake:
      'Tweaking one prompt word to fix a single bug without re-testing prior passing cases.',
  },
  'pe-02': {
    overview:
      'Structured outputs turn free-form prose into reliable bullets, Markdown tables, or strict JSON payloads.',
    topicNotes: [
      {
        topic: 'Tables & Strict JSON Contracts',
        explanation:
          'Define exact keys, allowed enum values, and nullable fields—prefer native API schema/JSON mode when supported.',
      },
    ],
    keyTakeaways: [
      'Validate JSON programmatically via Pydantic with one retry on parse error.',
    ],
    commonMistake:
      'Relying on fragile string splitting when structured JSON output is supported natively.',
  },
  'pe-03': {
    overview:
      'Choose zero-shot, one-shot, or few-shot prompting based on task complexity and formatting strictness.',
    topicNotes: [
      {
        topic: 'Zero / One / Few-Shot Trade-Offs',
        explanation:
          'Zero-shot saves tokens on simple tasks; one/few-shot dramatically boosts format compliance and tricky edge-case handling.',
      },
    ],
    keyTakeaways: [
      'Include at least one tricky/boundary example inside few-shot sets.',
    ],
    commonMistake:
      'Labeling every few-shot example with the same class (creating label bias).',
  },
  'pe-04': {
    overview:
      'System roles define guardrails and tone; Chain-of-Thought guides multi-step reasoning cleanly.',
    topicNotes: [
      {
        topic: 'Role, System & Chain-of-Thought',
        explanation:
          'Ask the model to break multi-step logic/math into concise checks before writing a marked `Final Answer:`.',
      },
    ],
    keyTakeaways: [
      'Keep reasoning prompts concise when latency or output token budgets matter.',
    ],
    commonMistake:
      'Assuming a role persona ("you are a genius doctor") magically adds facts the model never learned.',
  },
  'pe-05': {
    overview:
      'Reduce hallucinations via source grounding, explicit abstention, and verification rules (applied to a resume-tailoring project).',
    topicNotes: [
      {
        topic: 'Hallucination Controls & Resume Project',
        explanation:
          'Require quotes/citations tied to source text. In the resume project, explicitly forbid inventing unverified metrics, tools, or years of experience.',
      },
    ],
    keyTakeaways: [
      'Flag missing keyword gaps separately instead of fabricating fake experience.',
    ],
    commonMistake:
      'Using an LLM to judge its own factual accuracy with zero external source documents.',
  },

  // ── Module 18: RAG (rag-01..04) ──
  'rag-01': {
    overview:
      'Retrieval-Augmented Generation fetches fresh, relevant private snippets at query time to ground LLM answers with citations.',
    topicNotes: [
      {
        topic: 'Offline Indexing vs Online Query Flow',
        explanation:
          'Offline: Load -> Chunk -> Embed -> Store in Vector DB. Online: Embed Query -> Top-K Retrieve -> Pack Context -> Generate Cited Answer.',
      },
    ],
    keyTakeaways: [
      'Update facts instantaneously by re-indexing documents—no fine-tuning needed.',
    ],
    commonMistake:
      'Jumping straight to fine-tuning when the real problem is simply missing private knowledge.',
  },
  'rag-02': {
    overview:
      'Good chunking preserves semantic completeness; dense embeddings turn meaning into searchable numeric vectors.',
    topicNotes: [
      {
        topic: 'Chunk Size, Overlap & Embeddings',
        explanation:
          'Common starting point: ~500 chars/tokens with 10–20% overlap (`50–100`) so facts don\'t sever cleanly at boundaries. Use the exact same embedding model at index and query time.',
      },
    ],
    keyTakeaways: [
      'Store page/section metadata alongside every chunk for citations and filtering.',
    ],
    commonMistake:
      'Changing embedding models for querying without re-embedding the stored document index.',
  },
  'rag-03': {
    overview:
      'Vector databases (FAISS, ChromaDB) retrieve top-K semantically similar chunks fast, boosted further by hybrid keyword matching.',
    topicNotes: [
      {
        topic: 'FAISS, ChromaDB & Hybrid Search',
        explanation:
          'FAISS excels at blazing local ANN vector math; ChromaDB adds metadata filtering easily. Pair dense vectors with BM25 keywords so exact product IDs/acronyms never miss.',
      },
    ],
    keyTakeaways: [
      'Apply a similarity cutoff or reranker so noisy irrelevant chunks don\'t enter the prompt.',
    ],
    commonMistake:
      'Always stuffing `k=20` unfiltered chunks into context and drowning out the single right paragraph.',
  },
  'rag-04': {
    overview:
      'Ship an end-to-end PDF chatbot with clean ingestion, source page citations, and dual retrieval/generation checks.',
    topicNotes: [
      {
        topic: 'PDF Extraction & Citation UI',
        explanation:
          'Extract text preserving page numbers, handle scanned/table PDFs carefully, and render `[Source: file.pdf, p. X]` inline beneath answers.',
      },
    ],
    keyTakeaways: [
      'Evaluate RAG separately: Retrieval (`Recall@K`) vs Generation (faithfulness).',
    ],
    commonMistake:
      'Blaming the LLM when answers are wrong—half the time the retriever never fetched the right page.',
  },

  // ── Module 19: Fine-Tuning (ft-01..03) ──
  'ft-01': {
    overview:
      'Fine-tuning updates model parameters on curated domain examples to lock in specialized tone, structure, or narrow task skill.',
    topicNotes: [
      {
        topic: 'Pre-Trained vs Fine-Tuned',
        explanation:
          'Base/instruct models are broad generalists. Fine-tuning teaches compact repeatable style, rigid formatting, or specialized jargon efficiently.',
      },
    ],
    keyTakeaways: [
      'Start with Prompting -> add RAG for knowledge -> fine-tune only when behavior/latency/cost demand it.',
    ],
    commonMistake:
      'Using fine-tuning to memorize rapidly changing facts like daily inventory prices.',
  },
  'ft-02': {
    overview:
      'Compare Prompt Engineering, RAG, and Fine-Tuning across cost, latency, setup effort, and knowledge freshness.',
    topicNotes: [
      {
        topic: 'Trade-Off Decision Guide',
        explanation:
          'Prompt: minutes to ship, highest prompt tokens. RAG: dynamic knowledge, vector ops overhead. Fine-tune: tiny prompt + best style/skill, requires curated clean data & training budget.',
      },
    ],
    keyTakeaways: [
      'Strong production systems frequently combine Fine-Tuning (behavior/format) + RAG (live facts).',
    ],
    commonMistake:
      'Fine-tuning on noisy, unreviewed raw chat logs (garbage in, garbage out).',
  },
  'ft-03': {
    overview:
      'Parameter-Efficient Fine-Tuning (PEFT / LoRA / QLoRA) adapts huge LLMs by training tiny low-rank adapter matrices instead of all weights.',
    topicNotes: [
      {
        topic: 'LoRA, PEFT & QLoRA Math',
        explanation:
          'LoRA freezes original matrix `W (d×d)` and trains `A (d×r)` and `B (r×d)` (`r << d`), cutting trainable params over 95%. QLoRA stores frozen base weights in 4-bit precision to fit on one consumer GPU.',
      },
    ],
    keyTakeaways: [
      'Swap lightweight LoRA adapters per customer/task on top of one shared base model.',
    ],
    commonMistake:
      'Attempting full fp16 fine-tuning when LoRA/QLoRA achieves comparable task quality at a fraction of VRAM.',
  },

  // ── Module 20: Agentic AI & MCP (ag-01..24) ──
  'ag-01': {
    overview:
      'Agentic AI extends LLMs with tool access and iterative feedback loops so systems can plan, verify, and act toward a goal.',
    topicNotes: [
      {
        topic: 'Workflows vs Autonomous Agents',
        explanation:
          'Workflows follow fixed code paths; agents choose next actions dynamically. Use simple workflows whenever steps are predictable.',
      },
    ],
    keyTakeaways: [
      'Cap every autonomous loop with `max_steps`, timeouts, and token budgets.',
    ],
    commonMistake:
      'Using an unpredictable multi-step agent where a deterministic 3-step pipeline suffices.',
  },
  'ag-02': {
    overview:
      'Agents operate in a repeating Perceive → Think → Act cycle grounded by structured tool responses.',
    topicNotes: [
      {
        topic: 'Feedback Loop & Error Recovery',
        explanation:
          'Return structured JSON (`{"ok": true/false, "data": ..., "error": ...}`) so the model can adjust arguments cleanly when a call fails.',
      },
    ],
    keyTakeaways: [
      'Clear error messages help agents self-correct without crashing.',
    ],
    commonMistake:
      'Swallowing tool exceptions silently and returning empty strings.',
  },
  'ag-03': {
    overview:
      'Effective agents separate fleeting working memory from persistent long-term facts.',
    topicNotes: [
      {
        topic: 'Memory Types',
        explanation:
          'Short-term/working (active prompt window), Episodic (past interactions), Semantic (retrieved facts/vector DB).',
      },
    ],
    keyTakeaways: [
      'Retrieve only top-relevant memories rather than dumping entire logs into context.',
    ],
    commonMistake:
      'Storing unverified hallucinated outputs permanently into long-term memory.',
  },
  'ag-04': {
    overview:
      'Connect APIs and databases through prompt chaining and clear task decomposition.',
    topicNotes: [
      {
        topic: 'Decomposition & Chaining',
        explanation:
          'Break ambiguous goals into small verifiable stages (`Query -> Analyze -> Format`) rather than one monolithic prompt.',
      },
    ],
    keyTakeaways: [
      'Intermediate schema checks prevent early errors from cascading downstream.',
    ],
    commonMistake:
      'Expecting one giant prompt to query, analyze, critique, and render everything accurately at once.',
  },
  'ag-05': {
    overview:
      'State machines and safety gates keep agentic systems predictable and safe before executing side effects.',
    topicNotes: [
      {
        topic: 'Frameworks vs Custom Loops & Safety',
        explanation:
          'LangGraph/state machines enforce explicit transitions and retries. Require human-in-the-loop confirmation before irreversible writes, sends, deletes, or payments.',
      },
    ],
    keyTakeaways: [
      'Default tools to read-only permissions wherever possible.',
    ],
    commonMistake:
      'Letting an unreviewed autonomous agent send emails or mutate production databases automatically.',
  },
  'ag-06': {
    overview:
      'Function/tool calling relies on crisp JSON Schemas describing exact names, descriptions, and typed parameters.',
    topicNotes: [
      {
        topic: 'JSON Schema Declarations',
        explanation:
          'Clear descriptions, required fields, and enums drastically improve tool-selection accuracy.',
      },
    ],
    keyTakeaways: [
      'Write tool descriptions as if briefing a new teammate on *when* and *when not* to call it.',
    ],
    commonMistake:
      'Exposing 30 overlapping tools with vague descriptions to a single prompt.',
  },
  'ag-07': {
    overview:
      'Dispatch tool calls safely across Gemini, Hugging Face, or local models using an explicit allowlist registry.',
    topicNotes: [
      {
        topic: 'Allowlist Tool Dispatcher',
        explanation:
          'Map allowed tool names directly to Python callables (`TOOLS[name](**args)`) after validating arguments.',
      },
    ],
    keyTakeaways: [
      'Always catch unknown tool names and invalid JSON argument shapes cleanly.',
    ],
    commonMistake:
      'Using `eval()` or `exec()` to execute model-generated strings.',
  },
  'ag-08': {
    overview:
      'Wire an end-to-end Weather Assistant combining natural-language intent detection, live API lookup, and clean reply formatting.',
    topicNotes: [
      {
        topic: 'End-to-End Tool Call',
        explanation:
          'User asks -> model picks `get_weather(city)` -> Python fetches API -> tool result sent back -> model writes readable forecast.',
      },
    ],
    keyTakeaways: [
      'Cache identical city queries briefly to respect external API limits.',
    ],
    commonMistake:
      'Letting the model answer "live weather" from training weights when the tool call failed.',
  },
  'ag-09': {
    overview:
      'ReAct interleaves short reasoning traces with concrete tool actions and grounded observations.',
    topicNotes: [
      {
        topic: 'Thought -> Action -> Observation',
        explanation:
          'Each step grounds the next thought in real observed output, reducing hallucinated intermediate steps.',
      },
    ],
    keyTakeaways: [
      'Persist full execution traces to debug bad decisions quickly.',
    ],
    commonMistake:
      'Hiding intermediate tool observations during debugging, leaving no clue why the final reply failed.',
  },
  'ag-10': {
    overview:
      'Understand where LangChain/LangGraph and LlamaIndex fit before adopting heavy abstractions.',
    topicNotes: [
      {
        topic: 'LangChain vs LlamaIndex',
        explanation:
          'LlamaIndex focuses strongly on document indexing/retrieval; LangChain/LangGraph shine at stateful branching agent workflows.',
      },
    ],
    keyTakeaways: [
      'Know how to build the core 30-line tool loop yourself first.',
    ],
    commonMistake:
      'Mixing three overlapping agent frameworks inside one tiny prototype.',
  },
  'ag-11': {
    overview:
      'Multi-agent systems split narrow responsibilities across specialized roles (Planner, Researcher, Reviewer).',
    topicNotes: [
      {
        topic: 'Role Delegation',
        explanation:
          'Give each sub-agent only the tools and context it needs—keeping prompts focused and permissions isolated.',
      },
    ],
    keyTakeaways: [
      'Start with ONE strong agent before splitting into multiple handoffs.',
    ],
    commonMistake:
      'Spawning 5 chatting agents for a linear task, multiplying latency and token cost 5×.',
  },
  'ag-12': {
    overview:
      'Combine function calling, explicit planning, and self-correcting Agentic RAG retrieval.',
    topicNotes: [
      {
        topic: 'Agentic RAG Loop',
        explanation:
          'Retrieve chunks -> grade relevance -> rewrite weak query if insufficient -> generate grounded answer.',
      },
    ],
    keyTakeaways: [
      'Relevance grading prevents bad retrieval from silently corrupting answers.',
    ],
    commonMistake:
      'Allowing infinite query-rewrite loops with no max retry count.',
  },
  'ag-13': {
    overview:
      'Evaluate agents across both final answer correctness and execution trajectory safety/cost.',
    topicNotes: [
      {
        topic: 'Multi-Modal, Integrations & Evals',
        explanation:
          'Combine vision/audio inputs or workflow webhooks (e.g., Zapier). Track task success rate, tool-argument accuracy, step count, and cost per task.',
      },
    ],
    keyTakeaways: [
      'Test adversarial / prompt-injection inputs before letting agents browse external web content.',
    ],
    commonMistake:
      'Checking only final prose quality while ignoring redundant loops or wrong tool calls.',
  },
  'ag-14': {
    overview:
      'Model Context Protocol (MCP) standardizes how AI hosts connect to external tools, resources, and prompts over JSON-RPC.',
    topicNotes: [
      {
        topic: 'Host / Client / Server & Primitives',
        explanation:
          'Hosts run the AI app; Clients maintain 1:1 sessions; Servers expose **Tools** (actions), **Resources** (read-only data), and **Prompts** (templates) via `stdio` or HTTP transport.',
      },
    ],
    keyTakeaways: [
      'One MCP server works across any MCP-compatible host without rewriting glue code.',
    ],
    commonMistake:
      'Confusing MCP transport (`stdio` / HTTP) with business authorization—still enforce least-privilege access.',
  },
  'ag-15': {
    overview:
      'General study placeholder — portal row was collapsed in screenshot (`TODO_VERIFY`). Expand to confirm exact lab topics.',
    topicNotes: [
      {
        topic: 'Core Concept (General Context)',
        explanation:
          'Connecting MCP tool servers into stateful LangGraph nodes lets graphs discover tools dynamically while keeping explicit retry/human-approval edges.',
      },
    ],
    keyTakeaways: [
      'Re-capture Session 15 expanded in the TOPS portal to finalize exact subtopics.',
    ],
    commonMistake:
      'Exposing broad write-enabled MCP servers directly inside autonomous graph loops without approval gates.',
  },
  'ag-16': {
    overview:
      'General study placeholder — portal row collapsed (`TODO_VERIFY`).',
    topicNotes: [
      {
        topic: 'Core Concept (General Context)',
        explanation:
          'Business MCP servers expose narrow, well-validated domain operations (CRM lookups, invoice checks, KPI summaries) behind server-side auth.',
      },
    ],
    keyTakeaways: [
      'Re-capture Session 16 expanded in the TOPS portal.',
    ],
    commonMistake:
      'Skipping server-side schema validation on parameters arriving from LLM tool calls.',
  },
  'ag-17': {
    overview:
      'General study placeholder — portal row collapsed (`TODO_VERIFY`).',
    topicNotes: [
      {
        topic: 'Core Concept (General Context)',
        explanation:
          'Database MCP servers let agents inspect schemas and run parameterized queries using strictly **read-only** database credentials.',
      },
    ],
    keyTakeaways: [
      'Re-capture Session 17 expanded in the TOPS portal.',
    ],
    commonMistake:
      'Connecting an AI agent to a DB using an admin user capable of `DROP` or `DELETE`.',
  },
  'ag-18': {
    overview:
      'General study placeholder — portal row collapsed (`TODO_VERIFY`). Duplicate S18 exists later in portal.',
    topicNotes: [
      {
        topic: 'Core Concept (General Context)',
        explanation:
          'Filesystem MCP servers expose file read/list/write tools strictly sandboxed to an explicit allowlisted root directory.',
      },
    ],
    keyTakeaways: [
      'Resolve absolute paths and block `../` traversal outside the allowed workspace.',
    ],
    commonMistake:
      'Granting unrestricted access to `/` or home directories containing SSH keys and `.env` files.',
  },
  'ag-19': {
    overview:
      'General study placeholder — portal row collapsed (`TODO_VERIFY`). Duplicate S19 exists later in portal.',
    topicNotes: [
      {
        topic: 'Core Concept (General Context)',
        explanation:
          'GitHub MCP servers expose repo inspection, issue triage, PR diffs, and comment tools using fine-grained repo-scoped tokens.',
      },
    ],
    keyTakeaways: [
      'Re-capture Session 19 expanded in the TOPS portal.',
    ],
    commonMistake:
      'Using classic full-account GitHub PATs instead of minimal fine-grained repository scopes.',
  },
  'ag-20': {
    overview:
      'General study placeholder — portal row collapsed (`TODO_VERIFY`); title overlaps Session 11.',
    topicNotes: [
      {
        topic: 'Consolidation Note',
        explanation:
          'Compare against Session 11 (Multi-Agent Systems) once you expand this row in the TOPS portal.',
      },
    ],
    keyTakeaways: [
      'Keep one canonical multi-agent note once verified.',
    ],
    commonMistake:
      'Duplicating study effort on overlapping portal rows without comparing syllabi first.',
  },
  'ag-21': {
    overview:
      'Duplicate portal #18 — row collapsed (`TODO_VERIFY`); overlaps Session 12.',
    topicNotes: [
      {
        topic: 'Consolidation Note',
        explanation:
          'Expand in the TOPS portal to verify whether this matches Session 12 (Advanced Agentic Concepts Pt 1).',
      },
    ],
    keyTakeaways: [
      'See Session 12 notes for function calling, planning, and Agentic RAG.',
    ],
    commonMistake:
      'Confusing this duplicate entry with Filesystem MCP Server (#18 above).',
  },
  'ag-22': {
    overview:
      'Duplicate portal #19 — row collapsed (`TODO_VERIFY`); overlaps Session 13.',
    topicNotes: [
      {
        topic: 'Consolidation Note',
        explanation:
          'Expand in the TOPS portal to verify whether this matches Session 13 (Advanced Agentic Concepts Pt 2).',
      },
    ],
    keyTakeaways: [
      'See Session 13 notes for multi-modal agents, Zapier, and evaluation metrics.',
    ],
    commonMistake:
      'Confusing this duplicate entry with GitHub MCP Server (#19 above).',
  },
  'ag-23': {
    overview:
      'Case Study Pt 1 builds modular tools for a Personal Assistant Agent (portal placed this out of order between S13 and S14).',
    topicNotes: [
      {
        topic: 'Core Tool Suite',
        explanation:
          'Open-Meteo weather (no key needed), GNews headlines, local CSV reader/summarizer, and safe deterministic calculator—optionally backed by Gemini or OpenAI.',
      },
    ],
    keyTakeaways: [
      'Unit-test every Python tool function independently before wiring the LLM.',
    ],
    commonMistake:
      'Debugging tool parsing bugs inside live LLM loops instead of standalone unit tests.',
  },
  'ag-24': {
    overview:
      'Case Study Pt 2 wraps the multi-tool Personal Assistant inside an interactive Streamlit interface with transparent step logs.',
    topicNotes: [
      {
        topic: 'Streamlit Wrapper & Observability',
        explanation:
          'Render an expandable "Steps & Tools Used" panel underneath each reply so users can verify where numbers and headlines came from.',
      },
    ],
    keyTakeaways: [
      'Source visibility turns black-box agents into trustworthy tools.',
    ],
    commonMistake:
      'Hiding tool failures behind generic chat apologies without surfacing debug logs.',
  },
};
