import type { GlossaryTerm } from '../types'

import { defineTerms } from '../define'

/** Core Project AIRI surfaces, modules, providers, and character concepts. */
export const airiTerms: GlossaryTerm[] = [
  ...defineTerms({ kind: 'airi', family: 'surface' }, [
    {
      id: 'stage',
      component: 'AiriStage',
      name: { 'en': 'Stage', 'zh-Hans': '舞台（Stage）' },
      icon: 'i-lucide-sparkles',
      summary: {
        'en': 'The interactive canvas where AIRI renders your character model, handles speech and chat, and runs across Web, Desktop, and Mobile.',
        'zh-Hans': 'AIRI 渲染虚拟角色模型、承载对话与语音交互的核心画布，统一运行于网页端、桌面端与移动端。',
      },
      links: {
        guide: 'docs/overview/index.md',
      },
    },
    {
      id: 'tamagotchi',
      component: 'AiriTamagotchi',
      name: { 'en': 'Desktop ver.', 'zh-Hans': '桌面端（Tamagotchi）' },
      aliases: { 'en': ['Tamagotchi', 'Desktop'], 'zh-Hans': ['桌面端', 'Tamagotchi'] },
      icon: 'i-lucide-laptop',
      summary: {
        'en': 'The Electron desktop app (stage-tamagotchi) that pins AIRI to your desktop with click-through, fade-on-hover, local models, and system tray controls.',
        'zh-Hans': '基于 Electron 的桌面应用（stage-tamagotchi），支持角色常驻桌面、窗口穿透、悬停淡化、系统托盘与本地模型接入。',
      },
      links: {
        guide: 'docs/manual/tamagotchi/index.md',
        reference: 'docs/contributing/tamagotchi.md',
      },
    },
    {
      id: 'web',
      component: 'AiriWeb',
      name: { 'en': 'Web Version', 'zh-Hans': '网页端' },
      aliases: { 'en': ['Web', 'stage-web'], 'zh-Hans': ['网页版'] },
      icon: 'i-lucide-app-window',
      summary: {
        'en': 'The browser-hosted edition (airi.moeru.ai) for zero-install chatting, PWA access, and browser-side WebAudio and WebGPU capabilities.',
        'zh-Hans': '无需安装的浏览器版本（airi.moeru.ai），打开即可配置模型开聊，适合快速体验和移动端访问。',
      },
      links: {
        guide: 'docs/manual/web/index.md',
        reference: 'docs/contributing/webui.md',
      },
    },
    {
      id: 'controls-island',
      component: 'AiriControlsIsland',
      name: { 'en': 'Controls Island', 'zh-Hans': '控制岛' },
      icon: 'i-lucide-sliders-horizontal',
      summary: {
        'en': 'The floating action cluster in the corner of the desktop character window for opening chat, settings, hearing controls, and window pinning.',
        'zh-Hans': '桌面端主角色窗口右下角的悬浮操作条，用于快速打开聊天、设置、听觉控制、置顶与悬停淡化。',
      },
      links: {
        guide: 'docs/manual/tamagotchi/index.md#controls-island',
      },
    },
  ]),
  ...defineTerms({ kind: 'airi', family: 'provider' }, [
    {
      id: 'provider',
      component: 'AiriProvider',
      name: { 'en': 'Provider', 'zh-Hans': '服务商（Provider）' },
      aliases: { 'en': ['Providers', 'Service Provider'], 'zh-Hans': ['服务商', '提供商'] },
      icon: 'i-lucide-plug',
      summary: {
        'en': 'A configured backend credential and endpoint (such as OpenAI, Anthropic, Ollama, or ElevenLabs). Providers store credentials; Modules choose which one is active.',
        'zh-Hans': '保存后端 API 凭据与地址的配置项（如 OpenAI、DeepSeek、Ollama、ElevenLabs）。服务商负责存凭据，模块负责选实际启用哪一个。',
      },
      links: {
        guide: 'docs/manual/config/index.md',
        config: 'docs/manual/config/common.md',
      },
    },
  ]),
  ...defineTerms({ kind: 'airi', family: 'module' }, [
    {
      id: 'module',
      component: 'AiriModule',
      name: { 'en': 'Module', 'zh-Hans': '模块（Module）' },
      aliases: { 'en': ['Modules'], 'zh-Hans': ['模块'] },
      icon: 'i-lucide-blocks',
      summary: {
        'en': 'A functional capability slot in Settings → Modules (Consciousness, Speech, Hearing, Vision) that binds a configured Provider and specific model or voice.',
        'zh-Hans': '设置 → 模块中的能力插槽（意识、发声、听觉、视觉），用于指定当前激活哪个已配置的服务商和具体模型/音色。',
      },
      links: {
        guide: 'docs/manual/config/index.md',
        config: 'docs/manual/config/common.md',
      },
    },
    {
      id: 'consciousness',
      component: 'AiriConsciousness',
      name: { 'en': 'Consciousness', 'zh-Hans': '意识（Consciousness）' },
      icon: 'i-lucide-brain',
      summary: {
        'en': 'AIRI\'s primary chat and reasoning module. Select your active Chat provider and LLM here so AIRI can think and reply.',
        'zh-Hans': 'AIRI 的核心对话与推理模块。在这里选定当前启用的聊天服务商和大语言模型，AIRI 才能思考和回复。',
      },
      links: {
        config: 'docs/manual/config/llm.md',
        guide: 'docs/manual/config/index.md',
      },
    },
    {
      id: 'speech',
      component: 'AiriSpeech',
      name: { 'en': 'Speech', 'zh-Hans': '发声（Speech）' },
      tone: 'audio',
      icon: 'i-lucide-volume-2',
      summary: {
        'en': 'The voice-output module that connects a Speech (TTS) provider, model, and voice so AIRI speaks replies aloud with lip-sync.',
        'zh-Hans': '负责语音输出的模块，绑定语音合成（TTS）服务商、模型和音色，让 AIRI 开口说话并驱动口型同步。',
      },
      links: {
        config: 'docs/manual/config/audio.md',
      },
    },
    {
      id: 'hearing',
      component: 'AiriHearing',
      name: { 'en': 'Hearing', 'zh-Hans': '听觉（Hearing）' },
      tone: 'audio',
      icon: 'i-lucide-mic',
      summary: {
        'en': 'The voice-input module that pairs your microphone with a Transcription (ASR/STT) provider so AIRI hears and transcribes your speech.',
        'zh-Hans': '负责语音输入的模块，将麦克风与语音识别（ASR/STT）服务商结合，让 AIRI 听懂你的实时语音。',
      },
      links: {
        config: 'docs/manual/config/audio.md',
      },
    },
    {
      id: 'vision',
      component: 'AiriVision',
      name: { 'en': 'Vision', 'zh-Hans': '视觉（Vision）' },
      icon: 'i-lucide-eye',
      summary: {
        'en': 'Visual understanding capability that lets AIRI inspect images or screen context through an image-capable multimodal model.',
        'zh-Hans': '让 AIRI 理解图片与屏幕画面的视觉能力，由支持图像输入的多模态模型驱动。',
      },
      links: {
        config: 'docs/manual/config/vision.md',
      },
    },
  ]),
  ...defineTerms({ kind: 'airi', family: 'character' }, [
    {
      id: 'character-card',
      component: 'AiriCharacterCard',
      name: { 'en': 'Character Card', 'zh-Hans': '角色卡' },
      aliases: { 'en': ['Profile', 'Character Profile'], 'zh-Hans': ['角色配置'] },
      icon: 'i-lucide-id-card',
      summary: {
        'en': 'A reusable persona profile bundling AIRI\'s name, system prompt, speaking style, and per-character model or voice choices.',
        'zh-Hans': '可复用的角色人设档案，打包角色名称、性格提示词、说话风格以及专属的模型和音色配置。',
      },
      links: {
        guide: 'docs/manual/tamagotchi/character-card-template.md',
      },
    },
  ]),
]
