# gnosis（旧SYNを含む） — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 9月末〜11月6日

## 目的

本文中心の個別ノートから文脈・所属・索引・番号・視覚化を組み合わせる方式へ。旧SYNの履歴も現在のgnosisに残る。

![設計の模式図](figures/gnosis.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

旧SYNではRelatedの対称削除、Vimのbridge、紙の手書きを保護する自動生成、日記への個別ノート登録を確認した。

10月22日の `python/mandala_view.py` と `autoload/gnosis/mview.vim` では、従来GroupとBranchGroupを所属方向として扱っていた表示順を変更した。中心がノートならBranchGroupを先、Groupを後にし、中心が索引ならそれを持つ入口ノートへの逆方向を表示する。ダブルインデックスの経路が閲覧機能に実装された。10月30日には語彙ベースの関連度へ変更。11月3日は紙のスキャン番号も再採番から保護した。

## 改善と限界

ビューは原本を生成する機能とは区別する。多様な関係と番号があるため整合性処理は必要だったが、どの機能が実際に使われたかは暗号化された実保管庫から検証できない。

## テストと資料の検証

10月22日の `python/test_mandala_view.py` と `test/mview_check.vim` を再確認。前者は索引経路と順序、後者は画面からの移動を検査する。ユーザーガイドも同時に更新。未実行。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [e2fce74](https://github.com/Yurii7812/gnosis/commit/e2fce74fffd06beae7ce89588e7c42aba1b3f5c7) — 10/4 旧SYN（gnosis） — Relatedの対称削除：片側だけ残るリンクを除外するPython/JS処理とテスト（B03）
- [3e021e0](https://github.com/Yurii7812/gnosis/commit/3e021e0173a4403f47cfab43ae09689175dceeff) — 10/11 旧SYN（gnosis） — 紙の自動生成における手書き保護：paper_pkm.py のmerge_note_body（B03）
- [3d1e98c](https://github.com/Yurii7812/gnosis/commit/3d1e98c9b72c4fcb19ed0810d9540515c59e5315) — 10/12 旧SYN（gnosis） — 日記へのノート登録：新規作成・保存時の日記配置フック（B03）
- [6d43467](https://github.com/Yurii7812/gnosis/commit/6d43467fa35264be845d35a539e393b534288b45) — 10/12 旧SYN（gnosis） — リンク表示名による局所検索：Vimから表示名を渡しPythonで検索・順位付けに利用（B03）
- [718c032](https://github.com/Yurii7812/gnosis/commit/718c032b4c245d6d9f925377ee85d330a25b4998) — 10/13 — 718c032：Context/Groupへの変更。Vim操作・生成ガイドの差分（B04）
- [e13cb13](https://github.com/Yurii7812/gnosis/commit/e13cb132e63c6a6ffc891af02efb421415a0b374) — 10/15 — e13cb13：`_take_group_block` の空行境界とVimのリンク挿入（B04）
- [48b79ab](https://github.com/Yurii7812/gnosis/commit/48b79ab923ea2ce80b0364e3c1aca3618d170dda) — 10/19 — 48b79ab：`context_parent` とContextから親への移行（B04）
- [c9a9990](https://github.com/Yurii7812/gnosis/commit/c9a9990957fcc3ee33cb8fca2de59e47d09aef22) — 10/20 — c9a9990：曼荼羅の生成・同期・セルのリンク化コマンド（B04）
- [b43899e](https://github.com/Yurii7812/gnosis/commit/b43899e6af415aaecec9c41d7340b54f800292ec) — 10/22 — b43899e：`items()` のBranchGroup優先・索引からの逆方向（B04）
- [38c8f8f](https://github.com/Yurii7812/gnosis/commit/38c8f8fe70cb58f994f355e18cd21d2f3103eeec) — 10/30 — 38c8f8f：本文・題の語彙ベース関連度、正の得点を持つ結果の表示（B04）
- [0a6e10f](https://github.com/Yurii7812/gnosis/commit/0a6e10f54ccdb244946bc3467e56198f6cc466a5) — 10/31 — 0a6e10f：`zk`廃止、`zn → g`への統合（B04）
- [6cf4546](https://github.com/Yurii7812/gnosis/commit/6cf4546a6347b22d50a8a2522af0edc7b45a2ba3) — 11/3 — 6cf4546：`is_paper()` がスキャン番号も認識（B04）
- [1623756](https://github.com/Yurii7812/gnosis/commit/1623756dedc39bb7ee78a5d7693a3c8bb91ad263) — 11/3 — 1623756：グループ間のリンクを本文でなく対称Relatedへ（B04）

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [Gnosis：文脈・所属・番号・曼荼羅](../pkm/gnosis.md)
- [文脈・所属・意味的な関連](../themes/context.md)
- [索引・再帰的な構造・一覧性](../themes/indexing.md)

[資料番号の説明と検証範囲](../sources.md)
