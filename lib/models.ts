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
    "source": "https://api-docs.deepseek.com/news/news250120/",
    "benchmarks": []
  }
];
