# homepage — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 12月13日まで

## 目的

思想・方法論を読み手が追える説明へ再構成する公開サイト。原本の保管庫と公開用文章を分ける。

![設計の模式図](figures/homepage.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

12月13日（日本時間）の `9920053` はホームに進化記事へのリンクを追加し、Markdown記事と12点のSVGを追加した。取得した `reader.js` ではMarkedでMarkdownを解釈し、DOMPurifyのHTMLプロファイルでサニタイズし、画像の相対URLを解決する。図解は独立SVGを相対画像リンクとして使う。

## 改善と限界

サイトは元の保管庫ではない。資料・分析・公開用表現を区別し、私的な記録を出さない。このWikiは、原資料を公開せずに歴史を読めるように構成している。

## テストと資料の検証

ホーム追加差分とSVGのファイル一覧、reader.jsの取得版を確認。実ブラウザでの表示確認は別途必要である。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [9920053](https://github.com/Yurii7812/homepage/commit/9920053bafbd0d6a5e805e148d53d6904b2785d5) — 12/13 公開記事と12点のSVG（C03）
- [reader.js](https://github.com/Yurii7812/homepage/blob/main/reader.js) — 取得時blob `b3711bbe2f4ad9484e0fc4a074282b4b4c43d4e1`。mainは更新され得る。

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

[資料番号の説明と検証範囲](../sources.md)
