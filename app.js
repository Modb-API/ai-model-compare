"use strict";
const $ = (id) => document.getElementById(id),
  form = document.querySelector("form"),
  inputs = [...form.querySelectorAll("input,textarea,select")];
const json = (obj) => JSON.stringify(obj, null, 2);
function validModel(model) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,149}$/.test(model))
    throw Error("请核对模型 ID。");
}
let sequence = 0;
let dataset = {
  snapshot: "2026-12-13",
  source:
    "https://github.com/Modb-API/ai-model-guide/blob/main/data/history/2026-12-13.json",
  editorial: "https://github.com/Modb-API/ai-model-guide/tree/main/data",
  items: [
    {
      id: "claude-fable-5",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-fable-5-1",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-haiku-4-5",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-haiku-4-5-20251001",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-haiku-4.5",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-haiku-5-5",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-opus-4-5-20251101",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-opus-4-6",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-opus-4-7",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-opus-4-8",
      category: "code",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-opus-5",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-opus-5-5",
      category: "code",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-sonnet-4-5-20250929",
      category: "code",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-sonnet-4-6",
      category: "code",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-sonnet-5",
      category: "code",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "codex-auto-review",
      category: "code",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-asr",
      category: "audio",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
        "deepseek-asr",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-fetch",
      category: "tools",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
        "deepseek-fetch",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-flash",
      category: "vision",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-ocr",
      category: "tools",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
        "deepseek-ocr",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-search",
      category: "tools",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
        "deepseek-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-tts",
      category: "audio",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
        "deepseek-tts",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-v3.2",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-v4-flash",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-v4-flash-0731",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-v4-pro",
      category: "chat",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-v4-pro-0813",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-v4.1-flash",
      category: "chat",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "deepseek-v4.1-flash-1017",
      category: "vision",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "doubao-seed-2-1-pro-260628",
      category: "chat",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
        "doubao",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "doubao-seed-2.0-code",
      category: "code",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "Doubao-Seed-2.0-lite",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "doubao-seed-2.0-mini",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "Doubao-Seed-2.0-pro",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "doubao_seed_2_1_pro_260628",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-2.5-flash",
      category: "vision",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-2.5-flash-image",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-2.5-flash-image-preview",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-2.5-pro",
      category: "vision",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3-flash",
      category: "vision",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3-flash-preview",
      category: "vision",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3-pro-image",
      category: "image",
      listed: true,
      protocols: ["gemini", "openai", "image-generation"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3-pro-image-preview",
      category: "image",
      listed: true,
      protocols: ["gemini", "openai", "image-generation"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3-pro-preview",
      category: "vision",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.1-flash-image",
      category: "image",
      listed: true,
      protocols: ["gemini", "openai", "image-generation"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.1-flash-image-preview",
      category: "image",
      listed: true,
      protocols: ["gemini", "openai", "image-generation"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.1-flash-lite",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.1-flash-tts-preview",
      category: "audio",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.1-pro-preview",
      category: "vision",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.5-flash",
      category: "vision",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.5-flash-lite",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.6-flash",
      category: "chat",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.7-flash",
      category: "vision",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.8-flash",
      category: "chat",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.8-flash-high",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.8-flash-low",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.8-flash-medium",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-3.8-flash-tiered",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-argon",
      category: "chat",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-carbon",
      category: "chat",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-hydrogen",
      category: "chat",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-hydrogen-high",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-hydrogen-low",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-hydrogen-medium",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-hydrogen-sonar",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-hydrogen-tiered-high",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-hydrogen-tiered-xhigh",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-hydrogen-xhigh",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-neon",
      category: "chat",
      listed: true,
      protocols: ["gemini", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-neon-high",
      category: "code",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-neon-low",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-neon-medium",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-neon-xhigh",
      category: "chat",
      listed: true,
      protocols: ["openai", "gemini"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-flash-lite-latest",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-nano-banana-2.1",
      category: "image",
      listed: true,
      protocols: ["gemini", "openai", "image-generation"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "GLM-5.0",
      category: "code",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "glm-5.2",
      category: "code",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "glm-5.3",
      category: "chat",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "glm-5.3-flash",
      category: "vision",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "glm-5v-turbo",
      category: "vision",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "GLM4.6V",
      category: "vision",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-5.3-codex-spark",
      category: "code",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-5.4",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-5.4-mini",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-5.4-openai-compact",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-5.5",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-5.5-openai-compact",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-5.6-sol",
      category: "chat",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-6-astra",
      category: "code",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-6-sol",
      category: "chat",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-6.1-sol",
      category: "chat",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-6.2-astra",
      category: "code",
      listed: true,
      protocols: ["openai", "openai-response"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-6.2-sol",
      category: "vision",
      listed: true,
      protocols: ["openai", "openai-response"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-6.3-astra",
      category: "code",
      listed: true,
      protocols: ["openai", "openai-response"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-image-2",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: ["1k"],
      durations_sec: [],
    },
    {
      id: "gpt-image-2.5",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: ["1k"],
      durations_sec: [],
    },
    {
      id: "gpt-image-2.5-flare",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-image-2.5-sunburst",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-image-2.6",
      category: "image",
      listed: true,
      protocols: ["image-generation", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "grok-4.3",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "grok-4.5",
      category: "chat",
      listed: true,
      protocols: ["openai", "openai-response"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "grok-4.6",
      category: "chat",
      listed: true,
      protocols: ["openai", "openai-response"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "grok-4.7",
      category: "chat",
      listed: true,
      protocols: ["openai", "openai-response"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "grok-build",
      category: "code",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "grok-build-0.1",
      category: "code",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "grok-imagine-image",
      category: "image",
      listed: true,
      protocols: ["image-generation", "openai", "openai-response"],
      resolutions: ["1k", "2k"],
      durations_sec: [],
    },
    {
      id: "grok-imagine-image-2.0",
      category: "image",
      listed: true,
      protocols: ["image-generation", "openai", "openai-response"],
      resolutions: ["1k", "2k"],
      durations_sec: [],
    },
    {
      id: "grok-imagine-image-quality",
      category: "image",
      listed: true,
      protocols: ["image-generation", "openai", "openai-response"],
      resolutions: ["1k", "2k"],
      durations_sec: [],
    },
    {
      id: "grok-imagine-video",
      category: "video",
      listed: true,
      protocols: ["openai-video", "openai"],
      resolutions: ["480p", "720p"],
      durations_sec: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    },
    {
      id: "grok-imagine-video-1.5",
      category: "video",
      listed: true,
      protocols: ["openai-video", "openai"],
      resolutions: ["480p", "720p", "1080p"],
      durations_sec: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    },
    {
      id: "grok-imagine-video-1.5-lite",
      category: "video",
      listed: true,
      protocols: ["openai-video", "openai"],
      resolutions: ["480p", "720p", "1080p"],
      durations_sec: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    },
    {
      id: "Kimi-K2-Thinking",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "kimi-k2.6",
      category: "chat",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "kimi-k2.7-code",
      category: "code",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "kimi-k2.7-code-highspeed",
      category: "code",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "kimi-k3",
      category: "chat",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "kimi-k3.1-pro",
      category: "vision",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "kimi-k3.1-pro-highspeed",
      category: "chat",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "mimo-v2.6-pro",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "minimax-m3",
      category: "code",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "minimax-m4",
      category: "code",
      listed: true,
      protocols: [
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "nano-banana-2",
      category: "image",
      listed: true,
      protocols: ["gemini", "openai", "image-generation"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "nano-banana-2.1",
      category: "image",
      listed: true,
      protocols: ["gemini", "openai", "image-generation"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "nano-banana-pro",
      category: "image",
      listed: true,
      protocols: ["gemini", "openai", "image-generation"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "qwen3-tts-flash",
      category: "audio",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "Qwen3.5",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "qwen3.5-plus",
      category: "vision",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "qwen3.7-max",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "qwen3.8-flash",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "qwen3.8-max",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "qwen3.8_flash",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "qwen3.8_max",
      category: "chat",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "doubao-seedance-2-5-260628",
      category: "video",
      listed: false,
      protocols: [],
      resolutions: ["480p", "720p", "1080p"],
      durations_sec: [
        4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
        23, 24, 25, 26, 27, 28, 29, 30,
      ],
    },
    {
      id: "seedance2.0",
      category: "video",
      listed: true,
      protocols: ["openai", "volcengine", "openai-video"],
      resolutions: ["480p", "720p", "1080p"],
      durations_sec: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    },
    {
      id: "seedance2.0fast",
      category: "video",
      listed: true,
      protocols: ["openai", "volcengine", "openai-video"],
      resolutions: ["480p", "720p"],
      durations_sec: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    },
    {
      id: "seedance2.0mini",
      category: "video",
      listed: true,
      protocols: ["openai", "volcengine", "openai-video"],
      resolutions: ["480p", "720p"],
      durations_sec: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    },
    {
      id: "seedance2.5",
      category: "video",
      listed: true,
      protocols: ["openai", "volcengine", "openai-video"],
      resolutions: ["480p", "720p", "1080p"],
      durations_sec: [
        4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
        23, 24, 25, 26, 27, 28, 29, 30,
      ],
    },
    {
      id: "doubao-seedream-4.0",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "doubao-seedream-4.5",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "doubao-seedream-5-0-pro",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "doubao-seedream-5.0-lite",
      category: "image",
      listed: false,
      protocols: [],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-fable-5-2",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-opus-4-5",
      category: "chat",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "claude-sonnet-5-5",
      category: "code",
      listed: true,
      protocols: ["anthropic", "openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-carbon-high",
      category: "chat",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-carbon-low",
      category: "chat",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gemini-4-carbon-medium",
      category: "chat",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "glm-5.4",
      category: "chat",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-5.6-terra",
      category: "chat",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-6.1-terra",
      category: "code",
      listed: true,
      protocols: ["openai"],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-image-2.6-flare",
      category: "image",
      listed: true,
      protocols: [
        "image-generation",
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "gpt-image-2.6-sunburst",
      category: "image",
      listed: true,
      protocols: [
        "image-generation",
        "openai",
        "openai-response",
        "openai-response-compact",
        "anthropic",
        "gemini",
        "openai-alpha-search",
      ],
      resolutions: [],
      durations_sec: [],
    },
    {
      id: "grok-4.7-build-fast",
      category: "code",
      listed: true,
      protocols: ["openai", "openai-response"],
      resolutions: [],
      durations_sec: [],
    },
  ],
};
const priceView = false;
const guide = "https://modb-api.github.io/ai-model-guide/";
async function getFile(file) {
  const res = await fetch(guide + file, {
    credentials: "omit",
    cache: "no-cache",
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw Error();
  return res.text();
}
$("refresh").onclick = async () => {
  $("refresh").disabled = true;
  $("status").textContent = "正在读取指南…";
  try {
    let next = JSON.parse(
      await getFile(priceView ? "pricing.json" : "capabilities.json"),
    );
    if (
      !next.items?.length ||
      !next.snapshot ||
      next.snapshot < dataset.snapshot
    )
      throw Error();
    let ids = next.items.map((r) => r.id);
    if (priceView) {
      const days = new Map();
      const csv = await getFile("prices.csv");
      const changes = JSON.parse(await getFile("changes.json"));
      if (changes.snapshot !== next.snapshot) throw Error();
      for (const change of changes.items) days.set(change.date, []);
      for (const row of csv.trim().split(/\r?\n/).slice(1)) {
        const [date, id, x, y] = row.split(",");
        if (!/^\d{4}-\d\d-\d\d$/.test(date) || !id || !(+x > 0 && +y > 0))
          throw Error();
        if (!days.has(date)) days.set(date, []);
        days
          .get(date)
          .push({ id, input_usd_per_million: +x, output_usd_per_million: +y });
        ids.push(id);
      }
      days.set(next.snapshot, next.items);
      next.items = Array.from(days.keys())
        .sort()
        .filter((date) => date <= next.snapshot)
        .map((date) => ({ date, rows: days.get(date) }));
    } else if (
      !next.items.every((m) =>
        [m.protocols, m.durations_sec, m.resolutions].every(Array.isArray),
      )
    )
      throw Error();
    if (!ids.every((id) => typeof id === "string" && id)) throw Error();
    for (const field of inputs.filter((el) => el.tagName === "SELECT")) {
      const old = field.value,
        original =
          Array.from(field.options).find((o) => o.defaultSelected)?.value ||
          field.options[0].value;
      field.replaceChildren(
        ...[...new Set(ids)].map(
          (id) => new Option(id, id, id === original, id === old),
        ),
      );
    }
    dataset = next;
    await render();
    $("status").textContent = "已载入指南快照 " + dataset.snapshot;
  } catch {
    $("status").textContent =
      "未能更新，继续使用 " + dataset.snapshot + " 快照。";
  } finally {
    $("refresh").disabled = false;
  }
};

async function compute([a, b, c, d, e, f, g, h, i]) {
  const pair = [a, b].map((key) => dataset.items.find((m) => m.id === key));
  if (pair.some((m) => !m)) throw Error("该 ID 不在当前数据中。");
  const show = (x) => (x.length ? x.join(", ") : "未提供");
  return [
    "共同协议：" +
      (pair[0].protocols
        .filter((x) => pair[1].protocols.includes(x))
        .join(", ") || "未找到"),
    pair
      .map(
        (m) =>
          `${m.id} · ${m.listed ? "目录列出" : "历史记录"}\n任务：${m.category}\n协议：${show(m.protocols)}\n分辨率：${show(m.resolutions)}\n时长（秒）：${show(m.durations_sec)}`,
      )
      .join("\n\n"),
    "目录快照 " + dataset.snapshot,
  ];
}
async function render() {
  const run = ++sequence;
  $("status").textContent = "";
  try {
    if (
      !form.checkValidity() ||
      inputs.some((x) => x.required && x.type === "textarea" && !x.value.trim())
    )
      throw Error("请填写必填项，并检查数字范围。");
    const [title, result, note = ""] = await compute(
      inputs.map((x) => (x.type === "number" ? x.valueAsNumber : x.value)),
    );
    if (run !== sequence) return;
    $("headline").textContent = title;
    $("output").textContent = result;
    $("tip").textContent = note;
    $("copy").disabled = false;
  } catch (error) {
    if (run !== sequence) return;
    $("headline").textContent = "请检查输入";
    $("output").textContent = error.message;
    $("tip").textContent = "";
    $("copy").disabled = true;
  }
}
form.addEventListener("input", render);
form.addEventListener("reset", () => queueMicrotask(render));
form.addEventListener("submit", (event) => event.preventDefault());
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("output").textContent);
    $("status").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("output"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("status").textContent = "已选中，请手动复制";
  }
};
render();
