# the-note — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 12月10〜13日

## 目的

記録を時間軸に置き、必要な部分への参照を後から分類する。Vim、MarkdownとAIの連携を中心とする。

![設計の模式図](figures/the-note.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

12月11日にはブロック区切り `---` と任意の `###` 名を導入。名前は本文の前提ではなく参照のための手掛かりとなった。日付識別を `diary:` へ移し、題の変更で別日記が生成されないようにする。チェック機能はグループのYAMLに保存し、本文を書き換えない。

12月12日には検索・未分類・除外の画面を改定し、同時保存の競合対策として三方向マージを導入。元の内容・現在のバッファ・外部の版を比較する。両方が同じ位置に追記した場合は外部→自分の順で残し、同一範囲の異なる変更では終了値1を返す。競合した場合の出力は自分側の内容を含むため、呼び出し側は終了値を必ず扱う必要がある。

12月13日朝のバックリンク差分は、題の直後にある無名ブロックも代表文で表示する。その後、日付ノートでは代表文、個別ノートの先頭では題を使うよう修正された。検索の範囲切り替え廃止、自動命名、グループ編集の変更も同日のコードで確認した。代表文と内部識別キーの分離は、名前をあらかじめ強制しない設計と関係する。旧GUIは10日にアーカイブ、新GUIは11日にVim本体を使うEngineとして再開発。

## 改善と限界

分類のAI委任は本人の検討・運用指示と区別し、全自動の完成機能とは扱わない。最新GUIの検索・分類などは実装段階があるが、APKや三種類の同期の全完成は未確認。

## テストと資料の検証

12月12日のVim・Python・GUIの差分、テストとGUI設計を再確認。`bin/the-note-merge` の原本をGit blobハッシュで照合し、独立した7ケースを実行した結果は[検証ページ](verification.md)に記載。アプリ全体の試験ではない。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [59f7976](https://github.com/Yurii7812/the-note/commit/59f79763370c5fe69de11d01d77b81facb1f41dc) — 12/11 ブロック方式・任意の名前（B07）
- [dd5fffa](https://github.com/Yurii7812/the-note/commit/dd5fffab155b11c91efe866a0e47e78a69c7c027) — 12/11 diaryメタデータによる日付識別（B07）
- [f473465](https://github.com/Yurii7812/the-note/commit/f4734653cb920b722fa74ba4b4f4a9cd706e68b9) — 12/11 チェック付きグループと戻る操作の試験（B07）
- [635f59f](https://github.com/Yurii7812/the-note/commit/635f59fd96e906ff0526650ec3f7c319a980cfab) — 12/12 三方向マージ・検索・GUI・MCP（B07）
- [123a39a](https://github.com/Yurii7812/the-note/commit/123a39ad61219cd384e94974a1e9f1848ad37a10) — 12/12 検索と除外・代表文（B07）
- [049af79](https://github.com/Yurii7812/the-note/commit/049af79e707579d407dcaf083c613b819d1e4c01) — 12/13 先頭の無名ブロック（B07）
- [fd1e1b5](https://github.com/Yurii7812/the-note/commit/fd1e1b58754ce498d5f61bd9c29a9ababc104729) — 12/11 新GUIのVim Engine（B07）

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [デジタルでの実践：the-note](../current/digital.md)
- [現在の方針・実装・未解決事項](../current/status.md)
- [トピックインデックス：本文ではなく参照を分類する](../current/topics.md)
- [時間の流れ・過去の構造からの自由](../themes/flow.md)
- [未解決事項・検証の計画](../themes/open-questions.md)

[資料番号の説明と検証範囲](../sources.md)
