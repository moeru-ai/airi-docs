---
title: AIRI Lite Privacy Policy
description: "Privacy Policy for the AIRI Lite iOS app."
sidebar: false
community: false
pageMeta: false
gitChangelog: false
---

[Support](/en/lite/support/) · [Terms of Service](https://neko-233.github.io/airi-pocket-privacy/en/terms/) · [Account Deletion](https://neko-233.github.io/airi-pocket-privacy/en/account-deletion/)

[简体中文](/zh-Hans/lite/privacy/) · [繁體中文](/zh-Hant/lite/privacy/) · **English** · [日本語](/ja/lite/privacy/)

Effective: December 13, 2026 · Version 1.3

This policy explains data handling for AIRI Lite accounts, AI chat, voice, cloud sync, purchases, optional weather and calendar features, and product analytics. Availability depends on your app version and settings.

- **Product analytics is off by default** and can be changed in the app at any time.
- **Chat content is excluded from product analytics**, with no advertising tracking.
- **Memories and custom backgrounds stay on your device** and remain under your control.

## Technical support and feedback {#support}

For help with AIRI Lite, bug reports, or suggestions, email [support-airi@moeru.ai](mailto:support-airi@moeru.ai). Include your app version, platform, and a description of the issue. Do not send passwords, verification codes, or payment card details.

## 1. Scope {#scope}

This policy applies only to the AIRI Lite iOS app and its official mobile services. It does not replace the separate privacy policies for the Project AIRI website, desktop apps, or third-party services.

In this policy, "we" means the AIRI Lite developer and Project AIRI maintainers who provide the app's official services. When you use a third-party service, that service's terms and privacy policy may also apply.

## 2. Data we process {#data}

- **Account and sign-in data:** name or display name, email address, backend user ID, sign-in method, and access credentials required to keep you signed in. Credentials are stored in the iOS Keychain or protected app storage.
- **AI feature content:** when you use cloud AI features, text, images, relevant conversation context, and selected memories are sent over encrypted connections to AIRI services and the third-party AI services needed to fulfill your request. Web search sends queries to upstream search services; speech synthesis sends the text to be spoken to speech services. Encryption in transit does not prevent the receiving services from reading the content.
- **Purchases and entitlements:** products, transaction or receipt-verification identifiers, purchase and renewal status, expiration dates, Flux balances, and fulfillment records. Apple processes payments. RevenueCat receives the backend user ID and purchase, subscription, and entitlement records to validate and synchronize subscriptions. We do not receive full payment-card information.
- **Optional product analytics:** when enabled, app version, page categories, feature actions and outcomes, entry points, sign-in or input methods, model or service categories, performance timings, message counts, Flux balance, selected plans and purchase-flow stages, and an account or device analytics identifier. Analytics excludes chat content, prompts, response text, names, email addresses, tokens, full URLs, user-entered labels, and raw error details.
- **Network and security data:** servers may process IP addresses, request times, response status, and abuse-prevention security records when receiving requests.
- **On-device data:** conversation history, confirmed memories, memory suggestions, custom chat backgrounds, preferences, caches, logs, and temporary context are stored in the app container. Relevant memories may be included as context in a chat request when they are useful to that request.
- **Cloud chat synchronization and service records:** eligible chat text and replies are linked to your account and stored on the server to synchronize and restore conversations. The server also stores records such as user ID, model, request status, duration, token usage, and Flux consumption. These records are separate from optional product analytics and do not stop being stored when product analytics is disabled.
- **Character and model cloud sync:** when you enable sync, character names, settings, prompts, model references, and related configuration may be uploaded to AIRI services and linked to your account. Imported models you explicitly upload, or enable for automatic upload, are stored as model files and necessary metadata in the cloud. This does not automatically upload bundled model files.

> AIRI Lite does not request precise location, sell personal data, or use data for cross-app advertising tracking.

## 2.1 Optional system features {#device-features}

- **Voice input and voice conversations:** when you start dictation or a voice conversation, Apple speech recognition converts speech into text. Recognition may run on your device or send audio to Apple servers for processing. AIRI Lite does not send microphone recordings to AIRI or third-party AI models. You can edit dictated text before sending it. In voice conversations, the app may send the transcript automatically when you finish speaking. Section 2 explains how cloud chat processes these messages.
- **Photos:** you can take or select a picture for chat. Section 2 applies to images you send to cloud AI. In versions that support photos with your character, the app combines the images on your device. You can save photos or Live Photos to your photo library or share them. This feature does not use tracking data from “Look at me”.
- **Weather and location:** when setting up weather, you can authorize a single foreground coarse-location fix or select a city manually. City search and place-name lookup use Apple Maps services. Forecast requests go directly from your device to MET Norway with coordinates rounded to about two decimal places. MET Norway logs the request IP address and the coordinates. The selected location stays on your device for future forecasts. If you revoke location access or a one-time grant expires, AIRI Lite removes the saved automatic location when you next open or return to the app. You can still use a city you selected manually. There is no continuous background location tracking, and weather location is not automatically added to chat or product analytics.
- **Calendar:** only after you connect and authorize your calendar does the app use EventKit to read today's remaining events for the on-device companion panel. The panel does not upload event titles to AIRI, AI services, or product analytics, or persist them. iOS manages any synchronization performed by your system calendar account.
- **Calendar events and alarms in chat**. When you send an event or time to cloud AI, it is processed as part of the conversation. After you confirm and grant the necessary permissions, AIRI Lite can save events to Calendar or schedule system alarms on iOS 26 and later. Earlier versions use local notifications for reminders. The app stores alarm titles, times and identifiers on your device by account so you can review and cancel alarms. The tool reports the action status to the model without sharing other calendar entries.
- **Background audio and the Lock Screen**. White noise and imported music can keep playing in the background. Importing a track saves a local copy. Playback does not upload audio or filenames or require microphone access. Lock Screen controls or Live Activities may show track titles derived from filenames, ambient sound names and playback status. You can pause playback in the app.
- **Device motion**. Stage effects can use changes in device tilt and orientation locally to adjust the character’s gaze, head movement and shadow, as well as the scene’s viewing angle. These effects do not need to send motion readings to AI providers.
- **Proactive messages and local notifications**. If you enable proactive messages and select a character, the app can generate short messages in advance based on relevant conversations and schedule local notifications. Cloud generation follows Section 2 and may use subscription allowance or Flux. If notifications are allowed, message previews may appear on your Lock Screen. You can disable proactive messages per character or for the app in App Settings. Hiding previews or turning off notifications in iOS leaves proactive messages enabled.

## 2.2 Cloud sync and local copies {#cloud-sync}

Cloud Sync is off by default. When enabled, it syncs character cards and chat text and automatically downloads chat images already in the cloud. "Upload chat images" is a separate option, off by default. When enabled, the app uploads images to AIRI before first syncing the associated message. It does not add images to previously synced messages. Turning off uploads leaves existing cloud images in place. You can still choose to send images to cloud AI.

Character cloud sync and automatic upload of newly imported models have separate controls. Disabling sync stops new synchronization work; it does not automatically delete earlier uploads. Removing a model locally or uninstalling the app also does not automatically delete its cloud copy. Use the relevant cloud-deletion control or contact support to request removal.

Product analytics is separate from cloud AI, character and model sync, and chat sync. Disabling analytics does not stop cloud requests, enabled sync, necessary purchase validation, or service records.

## 2.3 Face Data (ARKit and TrueDepth) {#face-data}

Only after you turn on "Look at me" and grant camera access does AIRI Lite use ARKit and the front camera, including the TrueDepth camera on supported devices, to track one face while the main stage is visible in the foreground. The app reads the face position and tracking status and converts the position to screen coordinates solely to direct the character's gaze toward you. We do not identify you or create a facial profile.

Tracking data is processed temporarily in device memory only. New positions replace previous ones, and the target position is cleared when tracking stops. We do not save tracking images, facial geometry or position histories, upload this data to AIRI, or share it with any third party, including AI or analytics providers. There is no stored face data to delete later. The device remembers the feature setting, not your face.

You can turn off "Look at me" at any time in appearance settings. Tracking also stops when you leave the main stage or move the app to the background. Sending chat images and saving or sharing photos are separate actions described in Section 2.1.

## 3. Product analytics {#analytics}

Product analytics is **off by default** in release builds. The app creates and sends allow-listed events only after you explicitly enable it under Settings → Data & Privacy. Turning it off immediately stops new analytics delivery and clears PostHog analytics state stored by the app on your device.

The app does not capture screen images, and SDK-level automatic screen-view capture, element capture, session replay, surveys, and advertising uses are disabled. When enabled, only allow-listed events are sent, including page categories, principal feature actions, performance, and purchase-flow events, to diagnose failures, measure performance, and improve account and sign-in, launch, chat, voice, model and personalization settings, memory, and purchase flows.

## 4. Why we use data {#purpose}

- Create and maintain accounts, authenticate sign-ins, and provide services across sessions.
- Generate AI responses, speech, and other features you actively request.
- Process purchases, verify entitlements, maintain Flux balances, and prevent fraud.
- Analyze product use and performance when you consent.
- Protect the service, troubleshoot problems, and comply with legal obligations.
- Synchronize characters and models under your enabled settings, and provide weather, on-device calendar display, and local notifications.

## 5. Service providers and sharing {#sharing}

We transfer data to service providers only as needed to provide a feature, keep the service secure, or meet legal obligations. Providers may include Apple for sign-in, app distribution, and in-app purchases; the AIRI official backend; third-party AI and speech service providers; and PostHog only when you enable analytics.

Cloud chat uses OpenAI models via OpenRouter by default. Other configurations can use Amazon Bedrock. AIRI sends the relevant provider the messages, images you select, context and memory excerpts needed for the request. When you use web search, OpenRouter's search tool and downstream search services may receive queries derived from your conversation. You can disable web search in App Settings.

The speech synthesis provider depends on the selected voice, model and service configuration. Providers may include StepFun, Volcengine, Alibaba Cloud CosyVoice and Fish Audio. The provider processes the text to read aloud, voice selection and synthesis settings. Voice input uses Apple speech recognition as described in Section 2.1. The recipients depend on your choices and the service configuration. Third parties may retain inputs, images, queries or outputs under their policies and account settings. We cannot guarantee zero data retention for every request.

We require every third party that can access user data to provide the same or an equivalent level of protection as this policy and Apple's requirements.

We do not sell or rent personal data. We do not disclose it to other parties except when required by law, necessary to protect users or the service, or part of a business transfer that remains subject to this policy.

RevenueCat provides subscription validation, entitlement synchronization, purchase restoration, and subscription operations. The app identifies a subscription account using the AIRI backend user ID and provides purchase and entitlement information. This necessary subscription processing is separate from the optional PostHog product-analytics switch.

When weather is enabled, Apple Maps services process city searches or approximate coordinates, and MET Norway processes approximate coordinates and request IP addresses for forecasts. MET Norway service logs may be stored in Norway; see its official terms and privacy notice.

AI-content retention and use for model training depend on the actual route, downstream model provider, applicable agreements, and deployment settings. We do not promise that every third party has zero retention or excludes all training use. Contact support about a particular model before sending sensitive content if you need that assurance.

- [Apple Privacy Policy](https://www.apple.com/legal/privacy/)
- [PostHog Privacy Policy](https://posthog.com/privacy)
- [RevenueCat Privacy Policy](https://www.revenuecat.com/privacy/)
- [OpenRouter Privacy Policy](https://openrouter.ai/privacy)
- [MET Norway service and privacy information](https://api.met.no/doc/TermsOfService)

## 6. Retention {#retention}

Use the in-app controls to clear local data, delete cloud conversations, or initiate account deletion. Deleting local copies or uninstalling the app does not automatically delete cloud content.

Some historical chat content and backups may remain after account deletion. Transaction, usage, diagnostic, and security records may be retained for fulfillment, refunds, troubleshooting, fraud prevention, or legal obligations. Third-party data is handled under the relevant privacy policies and settings.

Manage character cards and uploaded models through the relevant cloud controls; disabling sync does not automatically delete uploaded content. For questions about data retention or deletion, contact [support-airi@moeru.ai](mailto:support-airi@moeru.ai).

## 7. Your choices and rights {#choices}

- In versions with AI sharing controls, AIRI Lite asks for permission before sharing your content with third-party AI services for the first time. You can decline and keep using a local model. Choose App Settings → Data & Privacy → Revoke AI sharing to stop new requests on this device for the current account. This does not recall data already sent or change cloud sync or product analytics.
- You can turn off "Look at me" in appearance settings, or revoke camera or speech recognition access in iOS Settings. End a voice conversation to stop microphone capture.
- Enable or disable product analytics under Settings → Data & Privacy.
- Review, edit, unpin, or delete local memories in the app, and remove a custom chat background.
- Manage Photos, Microphone, Location, Calendar, and Notifications permissions in iOS Settings. Weather can use a manually selected city. You can also disable character cloud sync and automatic upload of newly imported models.
- Manage chat image uploads and model files in App Settings → Cloud Sync. Review or cancel AIRI alarms in Alarms & Calendar. Manage saved events in Calendar.
- Request account deletion inside the app. You may also request access, correction, or deletion where applicable law provides those rights.

## 8. Security and international processing {#security}

We use measures such as HTTPS, the iOS Keychain, data minimization, and access controls. No internet transmission or storage method can be guaranteed completely secure.

AIRI services and their providers may process data outside your country or region. We use reasonable safeguards where required by applicable law.

## 9. Children {#children}

AIRI Lite is not directed to children below the minimum age of digital consent in their region. If you believe a child provided personal data without appropriate consent, please contact us using the method below.

## 10. Changes and contact {#changes-contact}

We may update this policy when app features or legal requirements change. The effective date on this page will be updated, and material changes will be communicated through an appropriate notice.

You can delete your account directly in the app. For personal-data access, correction, deletion, or other privacy questions, contact [support-airi@moeru.ai](mailto:support-airi@moeru.ai). Do not send passwords or verification codes, or post personal data in public GitHub issues.

[AIRI Lite documentation on GitHub](https://github.com/moeru-ai/airi-docs/tree/main/content/en/lite)
