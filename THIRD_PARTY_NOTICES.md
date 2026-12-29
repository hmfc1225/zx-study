# 第三方内容与许可声明

本项目代码采用 [MIT License](LICENSE)。以下内容并非项目作者原创，或有独立的授权条件，**不适用 MIT 许可**，须按其各自的条款使用。

## 运行时依赖

| 依赖 | 许可 | 说明 |
| --- | --- | --- |
| electron | MIT | 桌面外壳 |
| vue / vue-router / pinia | MIT | 前端框架 |
| primevue / @primevue/themes | MIT | UI 组件库 |
| better-sqlite3 | MIT | 本地数据库 |
| cnchar 系列 | MIT | 汉字笔画、部首、组词等数据 |
| hanzi-writer / hanzi-writer-data | MIT（代码）/ Arphic Public License（数据） | 见下方「汉字笔画数据」 |
| pdfjs-dist | Apache-2.0 | PDF 预览 |
| sherpa-onnx-node | Apache-2.0 | 本地语音识别 |
| msedge-tts | MIT | 在线语音合成客户端 |

Apache-2.0 组件在再分发时需保留其 LICENSE 与 NOTICE 文件。

## 汉字笔画数据（重点）

`hanzi-writer-data`（约 32MB，位于 `node_modules/hanzi-writer-data`）的授权**不是 MIT**，其 npm 包声明为：

```
SEE LICENSE IN ARPHICPL.TXT
```

该数据源自 Make Me a Hanzi 项目，按 **Arphic Public License** 分发。再分发时须：

- 保留 Arphic Public License 全文（见 `node_modules/hanzi-writer-data/ARPHICPL.TXT`）；
- 注明数据来源；
- 不得对该数据附加额外限制。

发布前请把上述许可文件复制到仓库可见位置（例如 `licenses/ARPHICPL.TXT`），并在打包产物中一并保留。

## 题库内容

`build/bank.db` 中的 74115 道题由内置生成器与若干外部数据集混合构成：

| 来源 | 数量（约） | 说明 |
| --- | --- | --- |
| `generator:*` | 55,000+ | 项目内置生成器产出 |
| 爱时智卫 | 3,207 | 来源与授权待核实 |
| TAL-SCQ5K | 2,409 | 学而思公开数据集，含竞赛真题出处标注 |
| CMATH | 600 | hkust-nlp/CMATH 公开数据集 |

- 上述外部数据集的授权条款可能要求署名、注明出处或限制商用。使用前请核对各自原始仓库的许可。
- 题目正文中可见「2020五年级卷第33题」「2021年新希望杯」等竞赛出处标注，原始竞赛题目的版权归对应机构所有。
- **「爱时智卫」这 3,207 道题的来源在仓库中没有任何说明**，对外分发前建议查清出处，或从题库中剔除。

## 预生成语音

`build/audio/en/*.mp3`（1,746 个文件）由脚本 `scripts/build-audio.ts` 通过 Edge TTS 在线合成后随包分发。

微软语音服务的条款通常不允许批量下载合成音频后重新分发，若介意，可从仓库中移除该目录，改为构建或运行时生成。

## 字体与图标

界面在打印场景使用系统字体；`build/icon.png`、`docs/images/` 下的截图与 `src/assets/logo.png` 为项目自有内容。
