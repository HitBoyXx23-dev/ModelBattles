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
    "status": "Deprecated",
    "source": "https://openai.com/index/gpt-4-1/",
    "specSource": "https://developers.openai.com/api/docs/models/gpt-4.1",
    "benchmarks": [
      {
        "name": "SWE-bench Verified",
        "score": 54.6,
        "n": 477,
        "note": "Developer-reported; 23 of 500 tasks excluded."
      },
      {
        "name": "MultiChallenge",
        "score": 38.3,
        "n": null,
        "note": "Developer-reported."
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
    "benchmarks": []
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
    "benchmarks": []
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
  },
  {
    "id": "deepseek-v4.1-flash-1214",
    "name": "DeepSeek V4.1 Flash 1214",
    "developer": "DeepSeek",
    "family": "DeepSeek",
    "release": "2026-12-14",
    "configuration": "Release configuration",
    "context": null,
    "status": "Released",
    "source": "https://api-docs.deepseek.com/updates/",
    "benchmarks": [
      {
        "name": "OSWorld V2.1 offline subset",
        "score": 83.3,
        "n": 82,
        "note": "Developer-reported; offline subset."
      },
      {
        "name": "THU-ResearchMath",
        "score": 65.7,
        "n": 65,
        "note": "Developer-reported; private test set."
      }
    ]
  }
];