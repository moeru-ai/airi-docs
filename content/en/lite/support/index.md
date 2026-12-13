---
layout: page
title: AIRI Lite Support
description: "For help with AIRI Lite on iOS, email support-airi@moeru.ai."
gitChangelog: false
support:
  faqTitle: "Frequently asked questions"
  faq:
    - question: "How do I contact support?"
      answer: "Go to App Settings → About → Contact Support. You can open your mail app or copy support-airi@moeru.ai. Describe the issue and remove private details from screenshots before sending."
    - question: "Can I import a Live2D or VRM model?"
      answer: "In Model Library, tap "Import Live2D ZIP" and select a Cubism 4 archive containing model3.json, a moc3 file and the textures. If the archive contains several ZIPs, unpack it and import each model separately. This iOS importer does not accept VRM files."
    - question: "Why is my character silent?"
      answer: "Check media volume and Bluetooth output. Use the speaker icon at the top of chat to unmute the character. Local replies currently have no speech playback. For cloud replies, check your connection and preview a voice under Voice on the character screen before sending a new message."
    - question: "How do I use "Look at me" or take a photo with my character?"
      answer: "On a supported device, go to Character → App Settings → Theme & Colors → Look at me. Allow camera access and return to the main stage. In versions with AR Photo Booth, open Camera from the stage menu, take a photo, then choose whether to save or share it. Photos work with "Look at me" turned off."
    - question: "How do I play white noise or music in the background?"
      answer: "Turn off Portrait Orientation Lock and rotate your phone to landscape on the main stage. Swipe to the White Noise widget and tap Rain, or import and play a local track in Music. Once you hear it, return to the Home Screen. If playback stops, check the widget volume and sleep timer, then end any voice conversation and try again."
    - question: "How do I sync characters, chats and pictures?"
      answer: "Sign in to the same AIRI account on both devices and enable Cloud Sync in App Settings on each one. Character cards and chat text sync automatically. Enable "Upload chat images" on the sending device for new pictures. Cloud images download automatically. Already synced messages do not get their images uploaded retroactively. Manage models separately under Model Files."
    - question: "What is the difference between Flux and Capacitor?"
      answer: "Flux is a balance spent as you use services. Capacitor is a subscription allowance that refreshes periodically. An active subscription uses its allowance first. If you enable the Flux fallback, further use draws on your existing Flux once the allowance runs out. It never purchases more Flux for you."
    - question: "Apple confirmed my purchase. Where is my Flux?"
      answer: "Check that you are signed in to the AIRI account used for the purchase. If the purchase page says the balance is still syncing, reconnect and tap Retry Sync. Avoid buying again. If the credit is still missing, keep your Apple receipt and email us the purchase time, pack and app version. Redact unrelated personal details."
    - question: "How do I restore purchases or cancel a subscription?"
      answer: "Use the original AIRI and Apple accounts. In subscription management, tap Restore Purchases to sync subscription benefits. To stop renewals, tap Manage Subscription or use the Apple subscriptions link above. Manage subscriptions purchased elsewhere on the original platform. Restoring a subscription does not replenish spent Flux."
    - question: "How do I delete my account or cloud data?"
      answer: "To remove individual items, use the corresponding cloud deletion controls. Turning off sync or uninstalling the app leaves cloud copies in place. To delete your account, tap your profile at the top of Settings, select Delete Account and follow the confirmation steps. Deletion is irreversible and does not cancel Apple subscriptions."
    - question: "What if I forget my password or cannot sign in?"
      answer: "For email sign-in, tap "Forgot Password?" on the password screen. Look for the reset email in your inbox and spam folder. For third-party sign-in, use the same provider as before. If you still need help, tell support which method you used and what error appeared. Never share a password, verification code or reset link."
  intro: "Need help with AIRI Lite on iOS? Email us with your questions or feedback."
  copy: "Copy email"
  copied: "Copied"
  failed: "Select the email address to copy it manually."
  language: "Language"
  accounts: "Accounts and purchases"
  deletion: "Account Deletion"
  subscription: "Manage Apple subscriptions"
  refund: "Request an Apple refund"
  legal: "Privacy and terms"
  privacy: "Privacy Policy"
  face: "How we handle face data"
  terms: "Terms of Service"
  help: "Reporting a problem"
---

<script setup>
import LiteSupport from '../../../../.vitepress/components/LiteSupport.vue'
</script>

<LiteSupport>

Include your device model, iOS and AIRI Lite versions, what you did, and what happened. If you attach a screenshot, hide personal details first. Never send passwords, verification codes, or payment card details.

</LiteSupport>
