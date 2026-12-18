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
  },
  {
    "id": "gpt-6.3-astra",
    "name": "GPT-6.3 Astra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-12-11",
    "context": 1050000,
    "source": "https://openai.com/index/introducing-gpt-6-3-astra/",
    "specSource": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "configuration": "Published comparison configuration (unspecified)",
    "status": "Released",
    "benchmarks": [
      {
        "name": "Vals Index v2.3",
        "score": 71.7,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "AA Intelligence Index v5.0.2",
        "score": 64,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "Terminal-Bench 4.1",
        "score": 67.3,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "FrontierCode-AA 2.0",
        "score": 48.4,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      }
    ]
  },
  {
    "id": "claude-opus-5.5",
    "name": "Claude Opus 5.5",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "2026-09-22",
    "context": 1000000,
    "source": "https://openai.com/index/introducing-gpt-6-3-astra/",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Published comparison configuration (unspecified)",
    "status": "Released",
    "benchmarks": [
      {
        "name": "Vals Index v2.3",
        "score": 68.6,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "AA Intelligence Index v5.0.2",
        "score": 59.1,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "Terminal-Bench 4.1",
        "score": 65.8,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "FrontierCode-AA 2.0",
        "score": 46.9,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      }
    ]
  },
  {
    "id": "claude-fable-5.2",
    "name": "Claude Fable 5.2",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "2026-11-09",
    "context": 1000000,
    "source": "https://openai.com/index/introducing-gpt-6-3-astra/",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Published comparison configuration (unspecified)",
    "status": "Released",
    "benchmarks": [
      {
        "name": "Vals Index v2.3",
        "score": 70.4,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "AA Intelligence Index v5.0.2",
        "score": 64.8,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "Terminal-Bench 4.1",
        "score": 65.8,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "FrontierCode-AA 2.0",
        "score": 48.8,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      }
    ]
  },
  {
    "id": "gemini-4-neon",
    "name": "Gemini 4 Neon",
    "developer": "Google",
    "family": "Gemini",
    "release": "2026-11-18",
    "context": null,
    "source": "https://openai.com/index/introducing-gpt-6-3-astra/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Published comparison configuration (unspecified)",
    "status": "Released",
    "benchmarks": [
      {
        "name": "Vals Index v2.3",
        "score": 69.8,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "AA Intelligence Index v5.0.2",
        "score": 61.5,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "Terminal-Bench 4.1",
        "score": 61.2,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      },
      {
        "name": "FrontierCode-AA 2.0",
        "score": 44.4,
        "n": null,
        "note": "OpenAI December 11 2026 published comparison; configuration not pinned."
      }
    ]
  },
  {
    "id": "gpt-6.2-astra",
    "name": "GPT-6.2 Astra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-11-17",
    "context": null,
    "source": "https://openai.com/index/gpt-6-astra/",
    "specSource": "https://openai.com/index/gpt-6-astra/",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "gpt-6.2-sol",
    "name": "GPT-6.2 Sol",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-11-17",
    "context": null,
    "source": "https://openai.com/index/gpt-6-astra/",
    "specSource": "https://openai.com/index/gpt-6-astra/",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "gpt-6.1-terra",
    "name": "GPT-6.1 Terra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "context": null,
    "source": "https://openai.com/index/gpt-6-astra/",
    "specSource": "https://openai.com/index/gpt-6-astra/",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "gpt-6-astra",
    "name": "GPT-6 Astra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "Unknown",
    "context": null,
    "source": "https://openai.com/index/gpt-6-astra/",
    "specSource": "https://openai.com/index/gpt-6-astra/",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "gpt-6-sol",
    "name": "GPT-6 Sol",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-09-22",
    "context": null,
    "source": "https://openai.com/index/gpt-6-astra/",
    "specSource": "https://openai.com/index/gpt-6-astra/",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "gpt-6-luna",
    "name": "GPT-6 Luna",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-09-22",
    "context": null,
    "source": "https://openai.com/index/gpt-6-astra/",
    "specSource": "https://openai.com/index/gpt-6-astra/",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "gpt-6.1-sol",
    "name": "GPT-6.1 Sol",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-09-29",
    "context": null,
    "source": "https://openai.com/index/gpt-6-astra/",
    "specSource": "https://openai.com/index/gpt-6-astra/",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "gpt-6.3-astra-low",
    "name": "GPT-6.3 Astra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-12-11",
    "context": 1050000,
    "source": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "specSource": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "configuration": "low",
    "status": "Released configuration; no pinned benchmark",
    "benchmarks": []
  },
  {
    "id": "gpt-6.3-astra-medium",
    "name": "GPT-6.3 Astra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-12-11",
    "context": 1050000,
    "source": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "specSource": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "configuration": "medium",
    "status": "Released configuration; no pinned benchmark",
    "benchmarks": []
  },
  {
    "id": "gpt-6.3-astra-high",
    "name": "GPT-6.3 Astra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-12-11",
    "context": 1050000,
    "source": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "specSource": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "configuration": "high",
    "status": "Released configuration; no pinned benchmark",
    "benchmarks": []
  },
  {
    "id": "gpt-6.3-astra-xhigh",
    "name": "GPT-6.3 Astra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-12-11",
    "context": 1050000,
    "source": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "specSource": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "configuration": "xhigh",
    "status": "Released configuration; no pinned benchmark",
    "benchmarks": []
  },
  {
    "id": "gpt-6.3-astra-max",
    "name": "GPT-6.3 Astra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-12-11",
    "context": 1050000,
    "source": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "specSource": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "configuration": "max",
    "status": "Released configuration; no pinned benchmark",
    "benchmarks": []
  },
  {
    "id": "gpt-6.3-astra-persistent",
    "name": "GPT-6.3 Astra",
    "developer": "OpenAI",
    "family": "GPT",
    "release": "2026-12-11",
    "context": 1050000,
    "source": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "specSource": "https://developers.openai.com/api/docs/models/gpt-6.3-astra",
    "configuration": "persistent",
    "status": "Released configuration; no pinned benchmark",
    "benchmarks": []
  },
  {
    "id": "claude-mythos-5.2",
    "name": "Claude Mythos 5.2",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "2026-11-09",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Restricted access",
    "status": "Verified organizations only; same underlying model as corresponding Fable",
    "benchmarks": []
  },
  {
    "id": "claude-mythos-5.1",
    "name": "Claude Mythos 5.1",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "2026-09-01",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Restricted access",
    "status": "Verified organizations only; same underlying model as corresponding Fable",
    "benchmarks": []
  },
  {
    "id": "claude-fable-5.1",
    "name": "Claude Fable 5.1",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "2026-09-01",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-mythos-5",
    "name": "Claude Mythos 5",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Restricted access",
    "status": "Verified organizations only; same underlying model as corresponding Fable",
    "benchmarks": []
  },
  {
    "id": "claude-fable-5",
    "name": "Claude Fable 5",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-sonnet-5.5",
    "name": "Claude Sonnet 5.5",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-haiku-5.5",
    "name": "Claude Haiku 5.5",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-opus-5",
    "name": "Claude Opus 5",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-sonnet-5",
    "name": "Claude Sonnet 5",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-opus-4.8",
    "name": "Claude Opus 4.8",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-opus-4.7",
    "name": "Claude Opus 4.7",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-opus-4.6",
    "name": "Claude Opus 4.6",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-sonnet-4.6",
    "name": "Claude Sonnet 4.6",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 1000000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "claude-haiku-4.5",
    "name": "Claude Haiku 4.5",
    "developer": "Anthropic",
    "family": "Claude",
    "release": "Unknown",
    "context": 200000,
    "source": "https://platform.claude.com/docs/en/models/overview",
    "specSource": "https://platform.claude.com/docs/en/models/overview",
    "configuration": "Default (not pinned)",
    "status": "Released; catalog entry",
    "benchmarks": []
  },
  {
    "id": "gemini-4-hydrogen",
    "name": "Gemini 4 Hydrogen",
    "developer": "Google",
    "family": "Gemini",
    "release": "2026-11-12",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "gemini-4-carbon",
    "name": "Gemini 4 Carbon",
    "developer": "Google",
    "family": "Gemini",
    "release": "2026-10-28",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "gemini-4-live",
    "name": "Gemini 4 Live",
    "developer": "Google",
    "family": "Gemini",
    "release": "2026-12-02",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "qwen4-max",
    "name": "Qwen4 Max",
    "developer": "Alibaba",
    "family": "Qwen4",
    "release": "2026-11-16",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "qwen4-35b-a3b",
    "name": "Qwen4-35B-A3B",
    "developer": "Alibaba",
    "family": "Qwen4-35B-A3B",
    "release": "2026-12-04",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "glm-5.4",
    "name": "GLM-5.4",
    "developer": "Zhipu",
    "family": "GLM-5.4",
    "release": "2026-12-02",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "minimax-m4",
    "name": "MiniMax M4",
    "developer": "MiniMax",
    "family": "MiniMax",
    "release": "2026-12-03",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "muse-ember-1.1",
    "name": "Muse Ember 1.1",
    "developer": "Meta",
    "family": "Muse",
    "release": "2026-12-08",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "kimi-k3.1-pro",
    "name": "Kimi K3.1 Pro",
    "developer": "Moonshot",
    "family": "Kimi",
    "release": "Unknown",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "amazon-ergo",
    "name": "Amazon Ergo",
    "developer": "Amazon",
    "family": "Amazon",
    "release": "2026-12-01",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "nemotron-4",
    "name": "Nemotron 4",
    "developer": "NVIDIA",
    "family": "Nemotron",
    "release": "2026-12-01",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  },
  {
    "id": "mistral-large-4",
    "name": "Mistral Large 4",
    "developer": "Mistral",
    "family": "Mistral",
    "release": "2026-10-29",
    "context": null,
    "source": "https://ageoresearch.com/llm-watch/dashboard/",
    "specSource": "https://ageoresearch.com/llm-watch/dashboard/",
    "configuration": "Default (not pinned)",
    "status": "Reported release; primary source review pending",
    "benchmarks": []
  }
];
