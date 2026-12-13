---
layout: page
title: AIRI Lite 技术支持
description: "使用 AIRI Lite iOS 版时遇到问题，或想反馈建议，请发邮件至 support-airi@moeru.ai。"
gitChangelog: false
support:
  faqTitle: "常见问题"
  faq:
    - question: "如何联系支持？"
      answer: "在「应用设置 → 关于 → 联系支持」打开邮件应用，或复制邮箱 support-airi@moeru.ai。请描述遇到的问题，发送截图前先遮住隐私信息。"
    - question: "如何导入 Live2D 或 VRM 模型？"
      answer: "在模型库点「导入 Live2D zip」，选择包含 model3.json、moc3 和纹理文件的 Cubism 4 ZIP 包。若压缩包内还有多个 ZIP，请先解压，再逐个导入。当前 iOS 版的这个入口不支持 VRM 文件。"
    - question: "为什么角色没有声音？"
      answer: "先检查媒体音量和蓝牙输出，再点聊天顶部的扬声器图标，确认角色语音已开启。本地回复暂不支持朗读。使用云端回复时，请检查网络连接，在角色页打开「声音」并试听，再发送新消息。"
    - question: "如何让角色看向我，或与角色合影？"
      answer: "在支持的设备上打开「角色 → 应用设置 → 主题与配色 → 看着我」，允许相机访问并回到主舞台。支持合影的版本可从舞台的功能菜单进入「相机」，拍摄后再选择保存或分享。合影无需开启「看着我」。"
    - question: "如何在后台播放白噪音或音乐？"
      answer: "关闭竖排方向锁定，在主舞台横屏，滑动小组件找到「白噪音」，点「雨声」。也可以在音乐小组件导入并播放本地音乐。听到声音后返回主屏幕即可继续播放。没有声音时，请检查小组件音量、定时关闭设置，并先结束语音陪伴再试。"
    - question: "如何同步角色、聊天和图片？"
      answer: "在两台设备登录同一 AIRI 账号，分别进入「应用设置 → 云同步」并开启同步。角色卡和聊天文字会自动同步。要同步新图片，请在发送端开启「上传聊天图片」。云端图片会自动下载，已同步的消息不会补传图片。模型文件请在「模型文件」中管理。"
    - question: "Flux 和 Capacitor 有什么区别？"
      answer: "Flux 是按使用量扣减的余额。Capacitor 是订阅额度，会定期刷新。订阅有效时优先使用 Capacitor。启用「Capacitor 放空后使用 Flux」后，额度用完会继续扣已有的 Flux，不会自动充值。"
    - question: "Apple 已确认购买，为什么 Flux 还没到账？"
      answer: "先确认登录的是购买时使用的 AIRI 账号。若购买页显示正在同步到账，网络恢复后点「重新同步」，不要重复购买。仍未到账时，请邮件告知购买时间、套餐和 App 版本，保留 Apple 交易凭证，遮挡无关个人信息。"
    - question: "如何恢复购买或取消订阅？"
      answer: "用原来的 AIRI 账号和购买时的 Apple 账号，在订阅管理中点「恢复购买」同步订阅权益。若要停止续费，点「管理订阅」或使用上方的 Apple 管理订阅入口。其他平台的订阅请在原平台取消。恢复订阅不会返还已用的 Flux。"
    - question: "如何删除账号或云端数据？"
      answer: "仅想删除某项内容时，请使用对应的云端删除入口。关闭同步或卸载 App 会保留云端副本。要删除账号，请打开设置顶部的账号资料，点「删除账号」并按提示确认。删除无法撤销，且不会自动取消 Apple 订阅。"
    - question: "忘记密码或无法登录怎么办？"
      answer: "邮箱登录请在密码页点「忘记密码？」，查看重置邮件和垃圾邮件文件夹。使用第三方登录时请选择原来的登录方式。仍无法登录时，请告知支持团队所用方式和报错内容，不要发送密码、验证码或重置链接。"
  intro: "使用 iOS 版时遇到问题，或想提建议？欢迎给我们写信。"
  copy: "复制邮箱"
  copied: "已复制"
  failed: "请长按或选中邮箱地址，手动复制。"
  language: "语言"
  accounts: "账号与购买"
  deletion: "账号删除"
  subscription: "Apple 管理订阅"
  refund: "Apple 申请退款"
  legal: "隐私与条款"
  privacy: "隐私政策"
  face: "面部数据的处理方式"
  terms: "服务条款"
  help: "如何反馈问题"
---

<script setup>
import LiteSupport from '../../../../.vitepress/components/LiteSupport.vue'
</script>

<LiteSupport>

请写明设备型号、iOS 版本、AIRI Lite 版本、操作步骤和实际遇到的问题。附截图前请遮挡个人信息。请勿发送密码、验证码或银行卡信息。

</LiteSupport>
