import type { GlossaryTerm } from '../types'

import { defineTerms } from '../define'

/** Display model formats, voice standards, and ecosystem technologies referenced in AIRI docs. */
export const techTerms: GlossaryTerm[] = [
  ...defineTerms({ kind: 'tech', family: 'model' }, [
    {
      id: 'live2d',
      component: 'TechLive2D',
      tone: 'model',
      name: 'Live2D',
      icon: 'i-lucide-smile',
      summary: {
        'en': '2D rigged character format widely used by VTubers (.model3.json / ZIP packages). Supported natively on AIRI\'s stage with lip-sync and gaze tracking.',
        'zh-Hans': 'VTuber 领域广泛使用的 2D 骨骼立绘格式（.model3.json / ZIP 包）。AIRI 舞台原生支持口型同步与视线追踪。',
      },
      links: {
        guide: 'docs/manual/config/index.md#change-model',
      },
    },
    {
      id: 'vrm',
      component: 'TechVRM',
      tone: 'model',
      name: 'VRM',
      icon: 'i-lucide-box',
      summary: {
        'en': 'Open glTF-based 3D humanoid avatar standard (.vrm). Supports full 3D expressions, blendshapes, and motion in AIRI.',
        'zh-Hans': '基于 glTF 的开源 3D 人形虚拟形象标准（.vrm），在 AIRI 中支持完整的 3D 表情与动作驱动。',
      },
      links: {
        guide: 'docs/manual/config/index.md#change-model',
      },
    },
    {
      id: 'spine',
      component: 'TechSpine',
      tone: 'model',
      name: 'Spine',
      icon: 'i-lucide-layers',
      summary: {
        'en': '2D skeletal animation format commonly used in games and anime illustrations, supported as an AIRI display model renderer.',
        'zh-Hans': '常用于游戏与二次元动态立绘的 2D 骨骼动画格式，AIRI 已支持作为展示模型加载。',
      },
      links: {
        guide: 'docs/manual/config/index.md',
      },
    },
    {
      id: 'mmd',
      component: 'TechMMD',
      tone: 'model',
      name: 'MMD',
      icon: 'i-lucide-person-standing',
      summary: {
        'en': 'MikuMikuDance 3D character model format (.pmx / .pmd), supported alongside Live2D and VRM in AIRI\'s model selector.',
        'zh-Hans': 'MikuMikuDance 生态的 3D 角色模型格式（.pmx / .pmd），与 Live2D、VRM 并列支持。',
      },
      links: {
        guide: 'docs/manual/config/index.md',
      },
    },
  ]),
  ...defineTerms({ kind: 'tech', family: 'audio' }, [
    {
      id: 'tts',
      component: 'TechTTS',
      tone: 'audio',
      name: { 'en': 'TTS', 'zh-Hans': '语音合成（TTS）' },
      aliases: { 'en': ['Text-to-Speech', 'Speech Synthesis'], 'zh-Hans': ['TTS', '语音合成'] },
      icon: 'i-lucide-audio-waveform',
      summary: {
        'en': 'Text-to-Speech synthesis that converts AIRI\'s generated text replies into spoken audio.',
        'zh-Hans': '文本转语音技术，将 AIRI 生成的文字回复合成为可播放的人声语音。',
      },
      links: {
        config: 'docs/manual/config/audio.md',
      },
    },
    {
      id: 'asr',
      component: 'TechASR',
      tone: 'audio',
      name: { 'en': 'ASR / STT', 'zh-Hans': '语音识别（ASR/STT）' },
      aliases: { 'en': ['ASR', 'STT', 'Speech-to-Text'], 'zh-Hans': ['ASR', 'STT', '语音识别'] },
      icon: 'i-lucide-captions',
      summary: {
        'en': 'Automatic Speech Recognition (Speech-to-Text) that transcribes your microphone input into text for AIRI.',
        'zh-Hans': '自动语音识别技术，将你的麦克风语音实时转写为文本交给 AIRI 理解。',
      },
      links: {
        config: 'docs/manual/config/audio.md',
      },
    },
  ]),
  ...defineTerms({ kind: 'tech', family: 'integration' }, [
    {
      id: 'mcp',
      component: 'TechMCP',
      tone: 'integration',
      name: 'MCP',
      icon: 'i-lucide-cpu',
      summary: {
        'en': 'Model Context Protocol — an open standard for connecting external tools, data sources, and local apps into AIRI\'s agent loop.',
        'zh-Hans': 'Model Context Protocol，用于将外部工具、数据源和本地应用接入 AIRI 智能体循环的开放协议。',
      },
      links: {
        reference: 'https://modelcontextprotocol.io/',
      },
    },
    {
      id: 'ollama',
      component: 'TechOllama',
      tone: 'provider',
      name: 'Ollama',
      icon: 'i-lucide-terminal',
      summary: {
        'en': 'Local LLM runner that serves open-weight models over HTTP on your own machine with zero cloud token fees.',
        'zh-Hans': '本地大语言模型运行工具，可在自己电脑上通过本地 HTTP 接口运行开源模型，无需云端 Token 费用。',
      },
      links: {
        config: 'docs/manual/config/providers/consciousness/ollama.md',
      },
    },
  ]),
]
