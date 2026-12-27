# Android Quote for Paseo

Long-press a sentence in a finished assistant reply. Adjust the selection, then choose what to do with it. No custom APK or separate clipboard step.

| Android menu | What happens |
| --- | --- |
| 引用 · Quote | Append the passage to your current draft. Repeat to collect several passages. |
| 回复 · Reply | Write a reply with the passage attached. Send it or add it to the draft. |
| 支线 · Side chat | Ask a follow-up in a child chat without sending it into the main thread. |
| 复制 · Copy | Use the Android copy menu. |

## Install

Run on the machine hosting your Paseo daemon. Review the code first, as Paseo plugins run as trusted code.

```sh
paseo plugin install git:howoneai/paseo-android-quote
```

Connect the official Android app to that host and allow the plugin if prompted. Long-press plain text in a completed assistant reply. Check the overflow menu if your phone shows only Copy. The added actions use Chinese labels.

## Scope and privacy

Experimental, developed against Paseo 0.22.4. This plugin reuses the Android app’s EnrichedMarkdown view, an internal component that may change. Other timeline plugins can compete for the same messages. Disabling this plugin restores the usual renderer.

You can also select text inside a simple Draft card. Source toggles the Markdown source, and Copy copies the full draft. This works with a single literal Draft inside a Card, including surrounding prose. Streaming messages, images, Mermaid diagrams and more complex interactive blocks are left to their usual renderers. It does not extend terminal or file selection. Links and text formatting can differ from the default renderer. Desktop and iOS are left alone.

Quote only edits a draft. Direct replies use steer behavior. Starting a side chat sends your question, the passage and recent main-chat context to the agent using the parent’s provider. No analytics or diagnostic server is included.

```sh
paseo plugin disable android-quote
```

## 中文

在运行 Paseo 的电脑上执行上面的安装命令。手机连接这台主机后，长按已经生成完的普通 AI 回复或单张 Draft 草稿卡片中的文字，拖动选区，点「引用」「回复」或「支线」。有些安卓机型会把选项放在「更多」里。支线会带入近期对话上下文。

## Credits

Adapted from [Quote for Paseo](https://github.com/keefeere/paseo-quote) by Chechulin Serhii (MIT, see LICENSE). The Android selection integration uses a bundled JavaScript adapter derived from [Software Mansion’s React Native Enriched Markdown](https://github.com/software-mansion/react-native-enriched-markdown) as shipped in [Paseo v0.22.4](https://github.com/getpaseo/paseo/tree/v0.22.4/packages/react-native-enriched-markdown), with existing host views reused (MIT, see markdown-LICENSE).
