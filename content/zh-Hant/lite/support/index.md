---
layout: page
title: AIRI Lite 技術支援
description: "使用 AIRI Lite iOS 版時遇到問題，或想提供建議，請來信至 support-airi@moeru.ai。"
gitChangelog: false
support:
  faqTitle: "常見問題"
  faq:
    - question: "如何聯絡支援？"
      answer: "在「應用設定 → 關於 → 聯絡支援」開啟郵件 App，或複製電子郵件地址 support-airi@moeru.ai。請描述遇到的問題，傳送截圖前先遮住私人資訊。"
    - question: "如何匯入 Live2D 或 VRM 模型？"
      answer: "在模型庫點選「導入 Live2D zip」，選取包含 model3.json、moc3 和材質貼圖的 Cubism 4 ZIP 檔。若壓縮檔內還有多個 ZIP，請先解壓縮再逐一匯入。目前 iOS 版的這個入口不支援 VRM 檔案。"
    - question: "為什麼角色沒有聲音？"
      answer: "先檢查媒體音量和藍牙輸出，再點選聊天頂端的揚聲器圖示，確認角色語音已開啟。本機回覆暫不支援朗讀。使用雲端回覆時，請檢查網路連線，到角色頁開啟「聲音」並試聽，再傳送新訊息。"
    - question: "如何讓角色看著我，或與角色合照？"
      answer: "在支援的裝置上開啟「角色 → 應用設定 → 主題與配色 → 看著我」，允許取用相機後回到主舞台。支援合照的版本可從舞台功能選單開啟「相機」，拍攝後再選擇儲存或分享。合照無需開啟「看著我」。"
    - question: "如何在背景播放白噪音或音樂？"
      answer: "關閉直向鎖定，在主舞台將裝置轉為橫向，滑動小工具找到「白噪音」，點選「雨聲」。也可以在音樂小工具匯入並播放本機音樂。聽到聲音後回到主畫面即可繼續播放。若沒有聲音，請檢查小工具音量與定時關閉設定，並先結束語音陪伴再試。"
    - question: "如何同步角色、聊天與圖片？"
      answer: "在兩台裝置登入相同的 AIRI 帳號，分別到「應用設定 → 雲端同步」開啟同步。角色卡與聊天文字會自動同步。要同步新圖片，請在傳送端開啟「上傳聊天圖片」。雲端圖片會自動下載，已同步的訊息不會補傳圖片。請到「模型檔案」管理模型。"
    - question: "Flux 和 Capacitor 有什麼差別？"
      answer: "Flux 是依用量扣除的餘額。Capacitor 是定期重設的訂閱額度。訂閱有效時會優先使用 Capacitor。若開啟額度用完後使用 Flux 的選項，接著會扣除現有的 Flux，不會自動儲值。"
    - question: "Apple 已確認購買，為什麼還沒收到 Flux？"
      answer: "請確認登入的是購買時使用的 AIRI 帳號。若購買頁顯示款項仍在同步，請在網路恢復後點選「重新同步」，不要重複購買。仍未收到時，請來信告知購買時間、方案和 App 版本，保留 Apple 交易憑證並遮住無關個資。"
    - question: "如何恢復購買或取消訂閱？"
      answer: "使用原來的 AIRI 帳號和購買時的 Apple 帳號，在訂閱管理中點選「恢復購買」同步訂閱權益。若要停止續訂，請點選「管理訂閱」或使用上方的 Apple 管理訂閱連結。其他平台的訂閱請在原平台取消。恢復訂閱不會退回已用的 Flux。"
    - question: "如何刪除帳號或雲端資料？"
      answer: "只想移除特定內容時，請使用對應的雲端刪除功能。關閉同步或移除 App 仍會保留雲端副本。要刪除帳號，請開啟設定頂端的帳號資料，點選「刪除帳號」並依提示確認。刪除無法復原，也不會自動取消 Apple 訂閱。"
    - question: "忘記密碼或無法登入怎麼辦？"
      answer: "以電子郵件登入時，請在密碼頁點選「忘記密碼？」，查收重設郵件並查看垃圾郵件匣。使用第三方登入時請選擇原本的登入方式。若仍無法登入，請告知支援團隊登入方式和錯誤訊息，請勿傳送密碼、驗證碼或重設連結。"
  intro: "使用 iOS 版時遇到問題，或想提供建議？歡迎來信。"
  copy: "複製信箱"
  copied: "已複製"
  failed: "請長按或選取信箱地址，手動複製。"
  language: "語言"
  accounts: "帳號與購買"
  deletion: "帳號刪除"
  subscription: "Apple 管理訂閱"
  refund: "Apple 申請退款"
  legal: "隱私權與條款"
  privacy: "隱私權政策"
  face: "臉部資料的處理方式"
  terms: "服務條款"
  help: "如何回報問題"
---

<script setup>
import LiteSupport from '../../../../.vitepress/components/LiteSupport.vue'
</script>

<LiteSupport>

請註明裝置型號、iOS 版本、AIRI Lite 版本、操作步驟及實際遇到的問題。附上截圖前請遮住個人資料。請勿傳送密碼、驗證碼或信用卡資訊。

</LiteSupport>
