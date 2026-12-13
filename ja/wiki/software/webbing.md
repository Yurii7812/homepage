# webbing — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 12月11〜12日

## 目的

網状記法だけを独立させる。PKMの全機能を必要としない用途のための道具。

![設計の模式図](figures/webbing.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

12月11日の切り出しコミットでは旧 `app.js` 等を除き、BURESUTOのキャンバスを使う方式へ変更した。READMEにはPKM・グループ等を外し、ボード一覧・画像とQRによる共有・複数形式の出力を加えたと明記。続く共同編集の差分では共有サーバーの開始と終了、ElectronのIPC、ブラウザ参加画面を追加した。

## 改善と限界

アプリを分けることで用途を限定できるが、共有の同期・接続・安全性という別の要件が生まれる。共有リンクの安全性や公開サーバーの稼働は確認していない。

## テストと資料の検証

切り出しのREADMEと98ファイルの変更一覧、旧コードの削除差分を再確認。共同編集はB06の差分調査を参照。GUI・ネットワーク試験未実施。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [921ce38](https://github.com/Yurii7812/webbing/commit/921ce38928f39c65e45c3ccf6fa7b42c4d318171) — 12/11 — webbing：共同編集 — main.js、preload.js、src/app/collab.ts（B06）

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [文章と図・網状記法・GUI](../themes/visualization.md)

[資料番号の説明と検証範囲](../sources.md)
