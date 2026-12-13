# buresuto（BURESUTO） — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 11月後半〜12月

## 目的

一つの無限キャンバスに思考を書き、必要に応じてまとめる。ノードと線の網をMarkdownへ保存し、紙の記録や参照も扱う。

![設計の模式図](figures/buresuto.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

11月23日の紙PKMでは内部の `pid` と紙の `fz` を分離し、画像ハッシュで重複取り込みを検出する設計を導入。24日には `frame` を追加し、見た目の囲いは所属の変更ではないと定義。検索はグループ名、内容、ノードの順とした。

27日の `canvas.ts` で、箱に沿って線を曲げる方式を `ROUTE_AROUND = false` でやめ、`arrange.ts` で重なった文字だけ位置を変える補助にした。`outline.ts` は番号参照と矢印ラベルで木を越えた網状関係を受け入れる。30日には配置初期値を木の展開からストレス最小化へ変更した。

## 改善と限界

見た目の整理と意味の整理を分離する設計は重要。配置アルゴリズムが最適でも、考えの意味が正しいことや理解が深まることを保証しない。

## テストと資料の検証

27日の `test/e2e/app.spec.ts` と `test/e2e/fix15.spec.ts` を再確認。曲線回避の試験を文字移動へ変更し、直線・重なり・番号による網の貼付を検査する。未実行。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [11月23日：紙ページの識別と取り込み](https://github.com/Yurii7812/buresuto/commit/1675f0e0b5bd40b171dc62dd0b301d2188426a30)
- [11月24日：囲いと検索の変更](https://github.com/Yurii7812/buresuto/commit/056c933dc53665ec22d36b3c107f13509571ad42)
- [11月27日：配置補助・網状の貼り付け](https://github.com/Yurii7812/buresuto/commit/3a5a585864f4dbefb17b31f6b9cbc218f326cfac)
- [11月30日：ストレス最小化による配置](https://github.com/Yurii7812/buresuto/commit/a4894aa99260f224840c8d560c93770b3f39db65)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [網状記法とBURESUTO・webbing](../pkm/network-writing.md)

[資料番号の説明と検証範囲](../sources.md)
