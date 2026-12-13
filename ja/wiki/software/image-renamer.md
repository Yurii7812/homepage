# folgezettel-image-renamer — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 9月27日

## 目的

紙の記録を画像として取り込み、フォルゲゼッテル順に配置する作業を支援する。

![設計の模式図](figures/image-renamer.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

9月27日の `folgezettel_renamer.py` の差分では、ドラッグ中に実際に移動したかどうかを `drag_moved` で保持する。対象行の上下半分から挿入位置を判断し、クリックしただけで並べ替えを確定しないように変更した。

## 改善と限界

紙のIDと画像の並びは別の問題である。正しい並びの操作を支援しても、紙の意味やトピック分類を自動的に決めるわけではない。全画像の改名や取り込み成功は未検証。

## テストと資料の検証

当該差分はPythonファイル1件。自動試験の変更は確認されていない。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [52e4a68](https://github.com/Yurii7812/folgezettel-image-renamer/commit/52e4a68291671b303769ff8d51cc864efa78799c) — 9/27 image-renamer — ドラッグ順序の改善：挿入位置を判定、移動しなければ確定しない（B03）

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [YuriiNote：紙の方法のデジタル化](../pkm/yuriinote.md)

[資料番号の説明と検証範囲](../sources.md)
