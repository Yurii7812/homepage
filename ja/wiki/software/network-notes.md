# Network-Notes — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 8月31日〜9月

## 目的

ノートとノート間の関係を別々に表現する。ファジーな関係の検討の後に、意味を詳細に指定できるモデルが現れた。

![設計の模式図](figures/network-notes.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

8月31日の `app.py` に任意の `node_type` が追加された。論点・見解・支持・反対・補足・まとめ・カテゴリーはノートの属性であり、Parent/Childの関係ラベルと独立している。未指定ならメタデータを書かない。後の差分で属性名を `file_type` へ変更し、旧形式も読む。

## 改善と限界

関係の表現力を増やす設計だが、入力時の属性選択や複数の関係ラベルの維持が必要になる。これは構造からの分析で、利用者の実測負担ではない。

## テストと資料の検証

`tests/test_node_type.py` を追加した差分を再確認。一時保管庫で属性の読み書きとChild作成の独立性を検査する。試験は未実行。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [c1cbd7d](https://github.com/Yurii7812/Network-Notes/commit/c1cbd7d771b5638ae99a731de148e31c613eee8f) — 8/31 Network-Notes — 属性と関係の分離：app.py、属性の入力、テスト（B03）
- [eb78ecd](https://github.com/Yurii7812/Network-Notes/commit/eb78ecd5baf9165c8a797c6293d4665ac523c7d7) — 8/31 Network-Notes — file_typeへの変更：旧名も解釈、属性別表示（B03）

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [ファジーな設計と型付き関係](../pkm/fuzzy-network.md)

[資料番号の説明と検証範囲](../sources.md)
