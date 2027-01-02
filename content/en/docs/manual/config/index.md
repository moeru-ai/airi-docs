---
title: Provider configuration guide
description: Configure Chat, Vision, Speech, Transcription, and Artistry providers for Project AIRI
---

To chat with AIRI, configure at least one Chat <AiriProvider /> and select a chat model in <AiriConsciousness />. Speech synthesis (<TechTTS />) adds voice output, while automatic speech recognition (<TechASR />) adds microphone input. Voice input and output are optional and can be configured independently.

## Configure the minimum required setup

<Steps>
<Step title="Open Provider settings" icon="i-lucide-plug">

Open AIRI's **Settings → Providers** to manage credentials for your services.

</Step>
<Step title="Configure a Chat provider" icon="i-lucide-key-round">

Select a <AiriProvider /> in the **Chat** category, enter its credentials, and complete verification.

</Step>
<Step title="Bind a model in Consciousness" icon="i-lucide-brain">

Open **Settings → Modules →** <AiriConsciousness /> and pick the provider and model you configured.

</Step>
<Step title="Send a test message" icon="i-lucide-message-circle">

Send a message in chat to confirm AIRI replies as expected.

</Step>
</Steps>

After Chat is working, add voice, vision, or search capabilities as needed:

* **[General Instructions](./common.md)**: Understand the configuration process, field meanings, verification results and FAQs.
* **[Configure Chat Model](./llm.md)**: Configure an LLM and select the model in <AiriConsciousness />.
* **[Configure Speech Input and Output](./audio.md)**: Configure <TechTTS /> and <TechASR /> and enable them in <AiriSpeech /> and <AiriHearing />.
* **[Configure Visual Understanding](./vision.md)**: Configure a separate <AiriVision /> provider and select an image-capable model.
* **[Configure Web Search](./web-search.md)**: Use Tavily to let AIRI search the Internet for the latest information when needed.
* **Providers vs. Modules**: Expand **Providers** in the sidebar to save credentials per <AiriProvider />, then choose which provider and model each <AiriModule /> actively uses.

> [!TIP]
> Configure Chat first if you want to verify the basic setup. Add TTS and ASR afterward to isolate any voice-configuration problems.

## Additional setup

After configuring a provider, you can also change AIRI's theme or switch its display model. The current model selector supports <TechLive2D />, <TechSpine />, <TechVRM />, <TechMMD />, and Tachie.

<video autoplay loop muted playsinline preload="metadata" poster="/assets/tutorial-basic-open-settings-poster.avif">
 <source src="/assets/tutorial-basic-open-settings.mp4" type="video/mp4">
</video>

When configuring a service provider, use the default address and model name from its documentation whenever possible. Don't guess at the Base URL, model ID, or region parameters; they vary by provider.

### Change model

You can replace the default model with another supported 2D or 3D display model.

Model settings are located in **Settings → Models**.

::: tip Importing a model from VTube Studio?
Compress the complete Live2D model folder as a ZIP file. AIRI ignores VTube Studio's `items_pinned_to_model.json` metadata during import, so you do not need to remove it manually.
:::

<br />

::: tip Model changes
The stage observes model-setting changes and reloads the selected renderer automatically. If an imported model itself fails to load, check its package structure and assets before restarting AIRI.
:::
<br />

<video autoplay loop muted playsinline preload="metadata" poster="/assets/tutorial-settings-change-model-poster.avif">
 <source src="/assets/tutorial-settings-change-model.mp4" type="video/mp4">
</video>
