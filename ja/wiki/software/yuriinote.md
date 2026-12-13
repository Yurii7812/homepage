# YuriiNote — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 11月12〜19日を中心に

## 目的

複数索引や専門化、紙とデジタルの分離を試行し、盤面による網状記法へ発展する。

![設計の模式図](figures/yuriinote.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

11月12〜14日は任意の索引番号、グループ索引の廃止、赤点の独立、トピック独立の操作、媒体別の索引を実装。紙のIDとデジタル側の参照を無条件に一体化しない。

11月19日（日本時間）の `board-core.js` は位置、文字、線、ペンの線を共通モデルにまとめる。v1の文字とペンの記録をv2へ読み替え、存在しないノードへの線、自己ループ、向き違いの重複を除く。`lib.js` はブレストの盤面から検索・参照に使う木状テキストを生成する。盤面そのものと閲覧用表現は別である。

## 改善と限界

木状の文章は網状の関係を読むための派生表現で、原本の全ての線や空間的位置を文章で表現できるとは限らない。旧版との互換性の全範囲は未確認。

## テストと資料の検証

`test/board-core.test.js` にv1→v2、無効な線の除去、索引地図の往復、木状テキスト化の試験があることを再確認。未実行。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [df5853d](https://github.com/Yurii7812/YuriiNote/commit/df5853d8a13aea925a11c98eed7c731142ea1a8b) — 11/12 — 新版 df5853d — core.js：索引のIDを固定の末尾-1から任意の正の番号へ拡張。複数索引はオプション。（B05）
- [e6b25c0](https://github.com/Yurii7812/YuriiNote/commit/e6b25c08257eb47fe3e129943c5bf47e79a47bc8) — 11/13 — 新版 e6b25c0 — src/app.js：グループIndexの切替を除去し、グローバル索引のキーワード一覧を残す。（B05）
- [e9a33d7](https://github.com/Yurii7812/YuriiNote/commit/e9a33d795e648d6be9eefc56bdd8428745061cef) — 11/14 — 新版 e9a33d7 — src/app.js：グローバル赤点の変更を各トピック索引本文へ波及させる処理を除去。（B05）
- [42a66a4](https://github.com/Yurii7812/YuriiNote/commit/42a66a47fa6bf4cbab6d414f580da33b76be45bb) — 11/14 — 新版 42a66a4 — src/app.js：独立ボタンと入力画面を追加。新IDと往復の案内を一度に書く。（B05）
- [b6b1497](https://github.com/Yurii7812/YuriiNote/commit/b6b1497444531731d4e999ed1edeec898634e0ef) — 11/14 — 新版 b6b1497 — lib.js・src/app.js：紙・デジタルの索引への登録を同じ側に限定。異なる側のIDは星の関連として表す。（B05）
- [7efbf09](https://github.com/Yurii7812/YuriiNote/commit/7efbf09784ce96bd1953af24a62857be62494be8) — 11/19 — YuriiNote：共通ボードエンジン — board-core.js、lib.js（B06）

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [YuriiNote：紙の方法のデジタル化](../pkm/yuriinote.md)
- [識別子・所在・名前の分離](../themes/identity.md)
- [紙とデジタル・出先問題](../themes/paper.md)

[資料番号の説明と検証範囲](../sources.md)
