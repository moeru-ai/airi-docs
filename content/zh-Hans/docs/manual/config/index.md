---
title: 服务商配置指南
description: 为 Project AIRI 配置聊天、视觉、语音合成和语音识别服务
---

要让 AIRI 与你对话，至少需要配置一个聊天 <AiriProvider /> 并在 <AiriConsciousness /> 中选定聊天模型。<TechTTS /> 让 AIRI 能够说话；<TechASR /> 让它能够听懂麦克风输入。这两项是可选的，但要获得完整的语音交互体验，建议一并配置。

## 先完成最小可用配置

<Steps>
<Step title="打开服务商设置" icon="i-lucide-plug">

打开 AIRI 的 **设置 → 服务商** 管理后端接口与密钥。

</Step>
<Step title="配置聊天服务商" icon="i-lucide-key-round">

在 **聊天** 分类中选择一个 <AiriProvider />，填写凭据并完成验证。

</Step>
<Step title="在意识模块中绑定模型" icon="i-lucide-brain">

打开 **设置 → 模块 →** <AiriConsciousness />，选择刚才配置的服务商和模型。

</Step>
<Step title="发送测试消息" icon="i-lucide-message-circle">

发送一条消息，确认 AIRI 可以正常回复。

</Step>
</Steps>

完成聊天配置后，再按需要配置语音、视觉或搜索能力：

* **[通用说明](./common.md)**：了解配置流程、字段含义、验证结果与常见问题。
* **[配置聊天模型](./llm.md)**：配置 LLM，并在 <AiriConsciousness /> 中选择模型。
* **[配置语音输入与输出](./audio.md)**：配置 <TechTTS /> 和 <TechASR />，并在 <AiriSpeech /> 和 <AiriHearing /> 中启用它们。
* **[配置视觉理解](./vision.md)**：让 AIRI 通过 <AiriVision /> 使用支持图像输入的模型。
* **[配置网络搜索](./web-search.md)**：使用 Tavily 让 AIRI 在需要时联网搜索最新信息。
* **服务商与模块**：从侧栏展开“服务商”保存各 <AiriProvider /> 的凭据，再在对应 <AiriModule /> 页面选择实际启用的模型与音色。艺术创作需要本地工作流时选择 ComfyUI；需要云端生成时选择 Replicate 或 Nano Banana。

> [!TIP]
> 如果你只想先验证 AIRI 能否工作，请先配置聊天服务商。TTS 和 ASR 可以在聊天正常后再添加，这样更容易定位问题。

## 设置

服务商配置完成后，你还可以在设置中更改 AIRI 的主题颜色，或切换 <TechLive2D />（2D）与 <TechVRM />（3D）模型。

<video autoplay loop muted>
 <source src="/assets/tutorial-basic-open-settings.mp4" type="video/mp4">
</video>

配置服务商时，优先使用服务商文档提供的默认地址和模型名称。不要猜测 Base URL、模型 ID 或区域参数；它们因服务商而异。

### 更换模型

你可以将默认模型替换为其他 Live2D（2D）模型或 VRM（3D 模型，与 Grok Companion 类似，前提是你拥有这些模型）。

模型设置位于 [设置] -> [模型] 中。

::: tip 正在从 VTuber Studio 导入模型？
我们用于渲染 Live2D 模型的库，在读取由 VTuber Studio 打包的 ZIP 文件时可能会遇到问题，这是因为 VTuber Studio 使用了一些 Live2D 引擎无法识别的文件。
因此，在导入之前，将 VTuber Studio 模型压缩为 ZIP 文件时，请确保排除以下文件：

-`items_pinned_to_model.json`
:::

<br />

::: tip 现在还有一些 Bug
目前模型场景重载功能尚未按预期工作。
加载模型后，你需要重启 AIRI 才能生效。
:::
<br />

<video autoplay loop muted>
 <source src="/assets/tutorial-settings-change-model.mp4" type="video/mp4">
</video>
