# simple-yurii-pkm — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 10月11日

## 目的

Vimの操作を維持しつつMarkdownの見た目で読む・書く。

![設計の模式図](figures/simple-yurii-pkm.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

`08-web.md` の差分を再確認した。既定Electronとブラウザ編集を持つ設計から、本物のVimのバッファをMarkdownとして描画する設計に変更。カーソル行は生のMarkdown、既存のVim操作を作り直さないと記載された。対応する旧SYNの実装差分は次のGnosisページを参照。

## 改善と限界

このコミットで変更されたのは設計文書1件のみ。設計変更と実行可能なソフトウェアの完成を混同しない。

## テストと資料の検証

該当差分内に試験コードなし。旧SYN側のbridgeの実行試験も未実施。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [c27b193](https://github.com/Yurii7812/simple-yurii-pkm/commit/c27b1936bb0d9764881b9af1bc83bc1696ef33b2) — 10/11 simple-yurii-pkm — GUI設計文書の改定：別実装の編集・同期モデルからVimをそのまま使う設計へ（B03）

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [SYN：本文中心の個別ノート](../pkm/syn.md)

[資料番号の説明と検証範囲](../sources.md)
