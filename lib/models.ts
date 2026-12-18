export type Model={id:string;name:string;developer:string;family:string;release:string;configuration:string;context:number|null;status:string;source:string;specSource?:string;benchmarks:{name:string;score:number;n:number|null;note:string}[]};
export const models:Model[]=[
  {
    "id": "gpt-4.1",
    "name": "GPT-4.1",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2025-04-14",
    "configuration": "Standard",
    "context": 1047576,
    "status": "Historical release",
    "source": "https://openai.com/index/gpt-4-1/",
    "specSource": "https://developers.openai.com/api/docs/models/gpt-4.1",
    "benchmarks": [
      {
        "name": "AIME 2024",
        "score": 48.1,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "GPQA Diamond",
        "score": 66.3,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "MMLU",
        "score": 90.2,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "Aider polyglot (whole)",
        "score": 51.6,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "MultiChallenge",
        "score": 38.3,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "IFEval",
        "score": 87.4,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "SWE-bench Verified",
        "score": 54.6,
        "n": 477,
        "note": "23 of 500 tasks excluded."
      }
    ]
  },
  {
    "id": "gpt-4.1-mini",
    "name": "GPT-4.1 mini",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2025-04-14",
    "configuration": "Standard",
    "context": 1000000,
    "status": "Historical release",
    "source": "https://openai.com/index/gpt-4-1/",
    "benchmarks": [
      {
        "name": "AIME 2024",
        "score": 49.6,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "GPQA Diamond",
        "score": 65,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "MMLU",
        "score": 87.5,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "Aider polyglot (whole)",
        "score": 34.7,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "MultiChallenge",
        "score": 35.8,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "IFEval",
        "score": 84.1,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "SWE-bench Verified",
        "score": 23.6,
        "n": 477,
        "note": "23 of 500 tasks excluded."
      }
    ]
  },
  {
    "id": "gpt-4.1-nano",
    "name": "GPT-4.1 nano",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2025-04-14",
    "configuration": "Standard",
    "context": 1000000,
    "status": "Historical release",
    "source": "https://openai.com/index/gpt-4-1/",
    "benchmarks": [
      {
        "name": "AIME 2024",
        "score": 29.4,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "GPQA Diamond",
        "score": 50.3,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "MMLU",
        "score": 80.1,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "Aider polyglot (whole)",
        "score": 9.8,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "MultiChallenge",
        "score": 15,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      },
      {
        "name": "IFEval",
        "score": 74.5,
        "n": null,
        "note": "OpenAI April 2025 evaluation; developer-reported."
      }
    ]
  },
  {
    "id": "claude-3.7-sonnet",
    "name": "Claude 3.7 Sonnet",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "2025-02-24",
    "configuration": "Standard",
    "context": null,
    "status": "Retired",
    "source": "https://www.anthropic.com/research/claude-3-7-sonnet",
    "benchmarks": []
  },
  {
    "id": "claude-3.7-sonnet-thinking",
    "name": "Claude 3.7 Sonnet",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "2025-02-24",
    "configuration": "Extended thinking",
    "context": null,
    "status": "Retired",
    "source": "https://www.anthropic.com/research/claude-3-7-sonnet",
    "benchmarks": []
  },
  {
    "id": "deepseek-r1",
    "name": "DeepSeek-R1",
    "developer": "DeepSeek",
    "family": "DeepSeek",
    "release": "2025-01-20",
    "configuration": "Reasoning",
    "context": null,
    "status": "Historical release",
    "source": "https://api-docs.deepseek.com/updates/",
    "benchmarks": [
      {
        "name": "AIME 2025",
        "score": 70,
        "n": null,
        "note": "Developer-reported; May 28 2025 comparison cohort."
      },
      {
        "name": "GPQA",
        "score": 71.5,
        "n": null,
        "note": "Developer-reported; May 28 2025 comparison cohort."
      },
      {
        "name": "LiveCodeBench v6",
        "score": 63.5,
        "n": null,
        "note": "Developer-reported; May 28 2025 comparison cohort."
      },
      {
        "name": "Aider",
        "score": 57,
        "n": null,
        "note": "Developer-reported; May 28 2025 comparison cohort."
      }
    ]
  },
  {
    "id": "gpt-4o",
    "name": "GPT-4o",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "gpt-4o-mini",
    "name": "GPT-4o mini",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "gpt-4",
    "name": "GPT-4",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "gpt-3-5-turbo",
    "name": "GPT-3.5 Turbo",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "o1",
    "name": "o1",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "o1-mini",
    "name": "o1-mini",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "o3",
    "name": "o3",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "o3-mini",
    "name": "o3-mini",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "o4-mini",
    "name": "o4-mini",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "gpt-4-5",
    "name": "GPT-4.5",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "gpt-5",
    "name": "GPT-5",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "gpt-5-mini",
    "name": "GPT-5 mini",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "gpt-5-nano",
    "name": "GPT-5 nano",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://platform.openai.com/docs/models",
    "benchmarks": []
  },
  {
    "id": "claude-3-opus",
    "name": "Claude 3 Opus",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.anthropic.com/en/docs/about-claude/models/overview",
    "benchmarks": []
  },
  {
    "id": "claude-3-sonnet",
    "name": "Claude 3 Sonnet",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.anthropic.com/en/docs/about-claude/models/overview",
    "benchmarks": []
  },
  {
    "id": "claude-3-haiku",
    "name": "Claude 3 Haiku",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.anthropic.com/en/docs/about-claude/models/overview",
    "benchmarks": []
  },
  {
    "id": "claude-3-5-sonnet",
    "name": "Claude 3.5 Sonnet",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.anthropic.com/en/docs/about-claude/models/overview",
    "benchmarks": []
  },
  {
    "id": "claude-3-5-haiku",
    "name": "Claude 3.5 Haiku",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.anthropic.com/en/docs/about-claude/models/overview",
    "benchmarks": []
  },
  {
    "id": "claude-opus-4",
    "name": "Claude Opus 4",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.anthropic.com/en/docs/about-claude/models/overview",
    "benchmarks": []
  },
  {
    "id": "claude-sonnet-4",
    "name": "Claude Sonnet 4",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.anthropic.com/en/docs/about-claude/models/overview",
    "benchmarks": []
  },
  {
    "id": "claude-opus-4-1",
    "name": "Claude Opus 4.1",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.anthropic.com/en/docs/about-claude/models/overview",
    "benchmarks": []
  },
  {
    "id": "gemini-1-0-pro",
    "name": "Gemini 1.0 Pro",
    "developer": "Google DeepMind",
    "family": "Gemini",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://ai.google.dev/gemini-api/docs/models",
    "benchmarks": []
  },
  {
    "id": "gemini-1-5-pro",
    "name": "Gemini 1.5 Pro",
    "developer": "Google DeepMind",
    "family": "Gemini",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://ai.google.dev/gemini-api/docs/models",
    "benchmarks": []
  },
  {
    "id": "gemini-1-5-flash",
    "name": "Gemini 1.5 Flash",
    "developer": "Google DeepMind",
    "family": "Gemini",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://ai.google.dev/gemini-api/docs/models",
    "benchmarks": []
  },
  {
    "id": "gemini-2-0-flash",
    "name": "Gemini 2.0 Flash",
    "developer": "Google DeepMind",
    "family": "Gemini",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://ai.google.dev/gemini-api/docs/models",
    "benchmarks": []
  },
  {
    "id": "gemini-2-0-flash-lite",
    "name": "Gemini 2.0 Flash-Lite",
    "developer": "Google DeepMind",
    "family": "Gemini",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://ai.google.dev/gemini-api/docs/models",
    "benchmarks": []
  },
  {
    "id": "gemini-2-5-pro",
    "name": "Gemini 2.5 Pro",
    "developer": "Google DeepMind",
    "family": "Gemini",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://ai.google.dev/gemini-api/docs/models",
    "benchmarks": []
  },
  {
    "id": "gemini-2-5-flash",
    "name": "Gemini 2.5 Flash",
    "developer": "Google DeepMind",
    "family": "Gemini",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://ai.google.dev/gemini-api/docs/models",
    "benchmarks": []
  },
  {
    "id": "gemini-2-5-flash-lite",
    "name": "Gemini 2.5 Flash-Lite",
    "developer": "Google DeepMind",
    "family": "Gemini",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://ai.google.dev/gemini-api/docs/models",
    "benchmarks": []
  },
  {
    "id": "grok-2",
    "name": "Grok 2",
    "developer": "xAI",
    "family": "Grok",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.x.ai/docs/models",
    "benchmarks": []
  },
  {
    "id": "grok-3",
    "name": "Grok 3",
    "developer": "xAI",
    "family": "Grok",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.x.ai/docs/models",
    "benchmarks": []
  },
  {
    "id": "grok-3-mini",
    "name": "Grok 3 mini",
    "developer": "xAI",
    "family": "Grok",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.x.ai/docs/models",
    "benchmarks": []
  },
  {
    "id": "grok-4",
    "name": "Grok 4",
    "developer": "xAI",
    "family": "Grok",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.x.ai/docs/models",
    "benchmarks": []
  },
  {
    "id": "deepseek-v2",
    "name": "DeepSeek-V2",
    "developer": "DeepSeek",
    "family": "DeepSeek",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/deepseek-ai",
    "benchmarks": []
  },
  {
    "id": "deepseek-v2-5",
    "name": "DeepSeek-V2.5",
    "developer": "DeepSeek",
    "family": "DeepSeek",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/deepseek-ai",
    "benchmarks": []
  },
  {
    "id": "deepseek-v3",
    "name": "DeepSeek-V3",
    "developer": "DeepSeek",
    "family": "DeepSeek",
    "release": "2024-12-26",
    "configuration": "Standard",
    "context": null,
    "status": "Historical release",
    "source": "https://api-docs.deepseek.com/updates/",
    "benchmarks": [
      {
        "name": "MMLU-Pro",
        "score": 75.9,
        "n": null,
        "note": "Developer-reported; March 24 2025 comparison cohort."
      },
      {
        "name": "GPQA (March 2025 cohort)",
        "score": 59.1,
        "n": null,
        "note": "Developer-reported; March 24 2025 comparison cohort."
      },
      {
        "name": "AIME (March 2025 cohort)",
        "score": 39.6,
        "n": null,
        "note": "Developer-reported; March 24 2025 comparison cohort."
      },
      {
        "name": "LiveCodeBench (March 2025 cohort)",
        "score": 39.2,
        "n": null,
        "note": "Developer-reported; March 24 2025 comparison cohort."
      }
    ]
  },
  {
    "id": "deepseek-r1-0528",
    "name": "DeepSeek-R1-0528",
    "developer": "DeepSeek",
    "family": "DeepSeek",
    "release": "2025-05-28",
    "configuration": "Reasoning",
    "context": null,
    "status": "Historical release",
    "source": "https://api-docs.deepseek.com/updates/",
    "benchmarks": [
      {
        "name": "AIME 2025",
        "score": 87.5,
        "n": null,
        "note": "Developer-reported; May 28 2025 comparison cohort."
      },
      {
        "name": "GPQA",
        "score": 81,
        "n": null,
        "note": "Developer-reported; May 28 2025 comparison cohort."
      },
      {
        "name": "LiveCodeBench v6",
        "score": 73.3,
        "n": null,
        "note": "Developer-reported; May 28 2025 comparison cohort."
      },
      {
        "name": "Aider",
        "score": 71.6,
        "n": null,
        "note": "Developer-reported; May 28 2025 comparison cohort."
      }
    ]
  },
  {
    "id": "deepseek-v3-1",
    "name": "DeepSeek-V3.1",
    "developer": "DeepSeek",
    "family": "DeepSeek",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/deepseek-ai",
    "benchmarks": []
  },
  {
    "id": "llama-2-7b",
    "name": "Llama 2 7B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-2-13b",
    "name": "Llama 2 13B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-2-70b",
    "name": "Llama 2 70B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-8b",
    "name": "Llama 3 8B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-70b",
    "name": "Llama 3 70B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-1-8b",
    "name": "Llama 3.1 8B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-1-70b",
    "name": "Llama 3.1 70B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-1-405b",
    "name": "Llama 3.1 405B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-2-1b",
    "name": "Llama 3.2 1B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-2-3b",
    "name": "Llama 3.2 3B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-2-11b-vision",
    "name": "Llama 3.2 11B Vision",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-2-90b-vision",
    "name": "Llama 3.2 90B Vision",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-3-3-70b",
    "name": "Llama 3.3 70B",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-4-scout",
    "name": "Llama 4 Scout",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "llama-4-maverick",
    "name": "Llama 4 Maverick",
    "developer": "Meta",
    "family": "Llama",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/meta-llama",
    "benchmarks": []
  },
  {
    "id": "qwen2-5-7b",
    "name": "Qwen2.5 7B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "qwen2-5-14b",
    "name": "Qwen2.5 14B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "qwen2-5-32b",
    "name": "Qwen2.5 32B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "qwen2-5-72b",
    "name": "Qwen2.5 72B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "qwq-32b",
    "name": "QwQ-32B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "qwen3-8b",
    "name": "Qwen3 8B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "qwen3-14b",
    "name": "Qwen3 14B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "qwen3-32b",
    "name": "Qwen3 32B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "qwen3-30b-a3b",
    "name": "Qwen3 30B-A3B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "qwen3-235b-a22b",
    "name": "Qwen3 235B-A22B",
    "developer": "Alibaba",
    "family": "Qwen",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/QwenLM",
    "benchmarks": []
  },
  {
    "id": "mistral-7b",
    "name": "Mistral 7B",
    "developer": "Mistral AI",
    "family": "Mistral",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.mistral.ai/getting-started/models/models_overview/",
    "benchmarks": []
  },
  {
    "id": "mixtral-8x7b",
    "name": "Mixtral 8x7B",
    "developer": "Mistral AI",
    "family": "Mistral",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.mistral.ai/getting-started/models/models_overview/",
    "benchmarks": []
  },
  {
    "id": "mixtral-8x22b",
    "name": "Mixtral 8x22B",
    "developer": "Mistral AI",
    "family": "Mistral",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.mistral.ai/getting-started/models/models_overview/",
    "benchmarks": []
  },
  {
    "id": "mistral-large",
    "name": "Mistral Large",
    "developer": "Mistral AI",
    "family": "Mistral",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.mistral.ai/getting-started/models/models_overview/",
    "benchmarks": []
  },
  {
    "id": "mistral-small-3",
    "name": "Mistral Small 3",
    "developer": "Mistral AI",
    "family": "Mistral",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.mistral.ai/getting-started/models/models_overview/",
    "benchmarks": []
  },
  {
    "id": "codestral",
    "name": "Codestral",
    "developer": "Mistral AI",
    "family": "Mistral",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.mistral.ai/getting-started/models/models_overview/",
    "benchmarks": []
  },
  {
    "id": "magistral-small",
    "name": "Magistral Small",
    "developer": "Mistral AI",
    "family": "Mistral",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.mistral.ai/getting-started/models/models_overview/",
    "benchmarks": []
  },
  {
    "id": "magistral-medium",
    "name": "Magistral Medium",
    "developer": "Mistral AI",
    "family": "Mistral",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://docs.mistral.ai/getting-started/models/models_overview/",
    "benchmarks": []
  },
  {
    "id": "phi-2",
    "name": "Phi-2",
    "developer": "Microsoft",
    "family": "Phi",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://huggingface.co/microsoft",
    "benchmarks": []
  },
  {
    "id": "phi-3-mini",
    "name": "Phi-3 mini",
    "developer": "Microsoft",
    "family": "Phi",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://huggingface.co/microsoft",
    "benchmarks": []
  },
  {
    "id": "phi-3-medium",
    "name": "Phi-3 medium",
    "developer": "Microsoft",
    "family": "Phi",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://huggingface.co/microsoft",
    "benchmarks": []
  },
  {
    "id": "phi-4",
    "name": "Phi-4",
    "developer": "Microsoft",
    "family": "Phi",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://huggingface.co/microsoft",
    "benchmarks": []
  },
  {
    "id": "phi-4-mini",
    "name": "Phi-4-mini",
    "developer": "Microsoft",
    "family": "Phi",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://huggingface.co/microsoft",
    "benchmarks": []
  },
  {
    "id": "kimi-k2",
    "name": "Kimi K2",
    "developer": "Moonshot AI",
    "family": "Kimi",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/MoonshotAI",
    "benchmarks": []
  },
  {
    "id": "kimi-k1-5",
    "name": "Kimi k1.5",
    "developer": "Moonshot AI",
    "family": "Kimi",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/MoonshotAI",
    "benchmarks": []
  },
  {
    "id": "glm-4",
    "name": "GLM-4",
    "developer": "Zhipu AI",
    "family": "GLM",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/THUDM",
    "benchmarks": []
  },
  {
    "id": "glm-4-5",
    "name": "GLM-4.5",
    "developer": "Zhipu AI",
    "family": "GLM",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/THUDM",
    "benchmarks": []
  },
  {
    "id": "glm-4-5-air",
    "name": "GLM-4.5-Air",
    "developer": "Zhipu AI",
    "family": "GLM",
    "release": "Unknown",
    "configuration": "Default (not pinned)",
    "context": null,
    "status": "Catalog entry — source review pending",
    "source": "https://github.com/THUDM",
    "benchmarks": []
  },
  {
    "id": "deepseek-v3-0324",
    "name": "DeepSeek-V3-0324",
    "developer": "DeepSeek",
    "family": "DeepSeek",
    "context": null,
    "release": "2025-03-24",
    "configuration": "Standard",
    "status": "Historical release",
    "source": "https://api-docs.deepseek.com/updates/",
    "benchmarks": [
      {
        "name": "MMLU-Pro",
        "score": 81.2,
        "n": null,
        "note": "Developer-reported; March 24 2025 comparison cohort."
      },
      {
        "name": "GPQA (March 2025 cohort)",
        "score": 68.4,
        "n": null,
        "note": "Developer-reported; March 24 2025 comparison cohort."
      },
      {
        "name": "AIME (March 2025 cohort)",
        "score": 59.4,
        "n": null,
        "note": "Developer-reported; March 24 2025 comparison cohort."
      },
      {
        "name": "LiveCodeBench (March 2025 cohort)",
        "score": 49.2,
        "n": null,
        "note": "Developer-reported; March 24 2025 comparison cohort."
      }
    ]
  }
];
