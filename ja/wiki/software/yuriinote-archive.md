# YuriiNote-archive — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 11月7〜12日

## 目的

紙のPKMの操作をGUIに取り込む旧版。索引・参照・書き込みの安全性を扱った。

![設計の模式図](figures/yuriinote-archive.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

11月9日の `persistence.js` では書き込み完了が確認されるまでジョブを保持するSaveQueueを追加した。書き込み中に編集が更新された場合は、旧版の成功によって新しいジョブを消さない。`save-lifecycle.js` では終了を一度止め、保存の確認後のみ閉じる。失敗・タイムアウト時は閉じない。

同日の部分参照は不変IDと引用範囲・前後の文脈から位置を再特定する。12日の0 Indexは親IDの索引一覧を生成する。

## 改善と限界

文章消失を防ぐための複雑さは、分類の複雑さとは性格が異なる。保存の安全性は重要な要件だが、この差分だけであらゆる消失を防げるとはいえない。

## テストと資料の検証

`test/save-lifecycle.test.js` の閉じる操作、別画面の応答、書込失敗、時間切れ、成功を検査するケースを再確認。ほかにpersistence・renderer・storeの試験変更が存在。未実行。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [7c0647c](https://github.com/Yurii7812/YuriiNote-archive/commit/7c0647c8b5de95ae38df7700c23f901821fd1d1c) — 11/9 — 旧版 7c0647c — src/app.js：索引が存在し複数IDがあるときにだけ赤点追加を許す条件。（B05）
- [27be929](https://github.com/Yurii7812/YuriiNote-archive/commit/27be9295bfe21920ec3ef5fab38f08ab8d4d9e44) — 11/9 — 旧版 27be929 — persistence.js：書き込みが確認されるまでジョブを保持するSaveQueue。save-lifecycle.js：終了前に保存の成功を確認。ノート切替・終了による文章消失対策。（B05）
- [ca1de1f](https://github.com/Yurii7812/YuriiNote-archive/commit/ca1de1ff731d66d3a75092e637d24152cce53c97) — 11/9 — 旧版 ca1de1f — link-core.js：複数参照を不変IDで管理し、引用文字列と前後の文脈で範囲を再特定。曖昧なら誤った箇所へ解決しない。本文展開は複製しない構想。（B05）
- [3cfd270](https://github.com/Yurii7812/YuriiNote-archive/commit/3cfd270af27d243d22b970a9915cdcca4541b435) — 11/12 — 旧版 3cfd270 — 0 Index：親IDの索引一覧を自動生成。分岐やIDなしの索引を対象外とするテストも追加。（B05）

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

[資料番号の説明と検証範囲](../sources.md)
