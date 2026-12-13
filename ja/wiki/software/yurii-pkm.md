# Yurii_PKM — 開発史

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

**確認期間：** 3〜9月

## 目的

Vim上のMarkdownを、知識の発展と分類に使う。初期の8分類式、N/K、Parent/Childの変更は、同一のソフトウェアの機能や操作にも影響した。

![設計の模式図](figures/yurii-pkm.svg)

*説明用に再構成。線は変更・依存・関係を示し、実際の画面やコードの呼び出し順ではない。*

## 実装の前後

4月10日の差分では `yurii_pkm#note_template` が種類を引数として受け取り、YAMLへ `filetype` を記録するようになった。READMEの `mp` も「ファイル名変更と全リンク更新」から「YAMLの変更」へ変わった。4月14日の追加修正は、先の変更で取り残された作成経路があったことを示す。

5月には単一Upを機械的に選ぶ方式から、有効な手動Upを優先する方式へ移った。6月にはUp/DownをParent/Childへ改め、索引のChild欄を不要にした。9月9日のv2で型付き関係を導入した後、9月26日には操作とグループを統合し、Childの手書き順を保護する方向に改めた。

## 改善と限界

単なるキー変更ではなく、ファイル名と分類、関係の意味とその自動生成の境界を変更した。ただし全作成経路の互換性や旧保管庫の移行成功は確認していない。

## テストと資料の検証

4月10日の差分はREADME・Vim本体の変更を再確認。今回そのコミット内の新規テストは確認されなかった。9月のテストはB03の調査記録を参照。実行はしていない。

## コード出典

次の一覧はB01〜B07の確認済み差分を再整理し、今回の追加確認を加えたもの。全履歴の一覧ではない。

- [736a3d6](https://github.com/Yurii7812/Yurii_PKM/commit/736a3d6da90e5fabd350036cc6187dedc1182269) — 4/8 — 736a3d6 — READMEにタイトルを1行追加 — Git公開の初期点。3月のコードはこれより古い（B01）
- [cc60fc5](https://github.com/Yurii7812/Yurii_PKM/commit/cc60fc5562776ae2dc56c4055bf57657f9725598) — 4/10 — cc60fc5 — N/K作成時のファイル名を日時のみとし、YAML `filetype` に種類を追加。種類変更処理もfront matterへ移行 — 分類とファイルの識別を分ける。全経路への適用はこの一件から断定不可（B01）
- [05e62b6](https://github.com/Yurii7812/Yurii_PKM/commit/05e62b603b5e2d8c55c3fd89c2ded52e465066fb) — 4/10 — 05e62b6 — `outbound_links_until_back` はBackの見出しに到達したら走査を止める — 自動生成される逆リンクを、新たな元リンクとして扱わない境界を設定（B01）
- [96d3b64](https://github.com/Yurii7812/Yurii_PKM/commit/96d3b64b78c840735be086d4d2893fef0bde5db6) — 4/10 — 96d3b64 — Index新規作成フラグ、タイマーによる遅延open/redrawを追加 — 4/6のIndex初期化問題と同種の操作上の摩擦。最終修正・動作保証は未確認（B01）
- [c9faa8e](https://github.com/Yurii7812/Yurii_PKM/commit/c9faa8e42eedfb636fa6ecc96bb31d92a978464b) — 4/10 — c9faa8e — 新規ノートのカーソルを固定行からBack直前の適切な空行へ変更する関数を追加 — 構造を維持しながら書き始める位置を自動化。自動Indexリンク等のテンプレート変更も含む（B01）
- [66d0331](https://github.com/Yurii7812/Yurii_PKM/commit/66d03314f57e928087e819df8861d023ea1575ed) — 4/14 — 66d0331 — Visual `\l` で作るノートも日時名＋`filetype: N`へ変更 — 4/10の移行後にも旧ファイル名を生成する経路が残っていた（B01）
- [8555f06](https://github.com/Yurii7812/Yurii_PKM/commit/8555f061e5ecf6d430ca243aeecfd194b5b048bc) — 4/16 — 8555f06 — Backリンクのcategory/note区分を維持し、日時の降順へ変更。旧ファイル名・YAML・mtimeを参照 — 新旧の情報にアクセスするための表示規則。旧形式への対応も必要（B01）
- [739e76a](https://github.com/Yurii7812/Yurii_PKM/commit/739e76a5713fecc25d6bc859538e2a2bdd308f5c) — 5/2 — 単一Upの自動同期 — Pythonのbuild_single_upを追加。候補の解決済みパスをソートして一つ選ぶ（B02）
- [0d5a15f](https://github.com/Yurii7812/Yurii_PKM/commit/0d5a15f4bda13277fd0d5f996a39d109669ff4d6) — 5/21 — 手動変更したUpを保持 — 有効な現在のUpを優先。なければ更新時刻等で候補を選ぶ。READMEにも仕様を記載（B02）
- [06915f3](https://github.com/Yurii7812/Yurii_PKM/commit/06915f3248efd9a13faede407fea53f2d5cfc431) — 5/29 — 相対リンク再解決 — VimとPythonのリンク解決で、リンク元のディレクトリにない場合のPKMルート基準の解決を追加（B02）
- [b83d410](https://github.com/Yurii7812/Yurii_PKM/commit/b83d410f5af5ed7e0d9bbdc46790d68652c69282) — 6/12 — Parent/Childへの改名 — Vim・Pythonで旧名Up/Down/Branchを別名として認識。新しい見出しと操作名を追加（B02）
- [3725550](https://github.com/Yurii7812/Yurii_PKM/commit/3725550c29b502736391dddf82e0e865446fec43) — 6/13 — IndexのChild見出しを不要に — IndexのテンプレートからChildを外し、通常本文リンクも構造リンクとして取得。Indexへの逆方向のChild追加を抑止（B02）
- [451cde8](https://github.com/Yurii7812/Yurii_PKM/commit/451cde890b2796513d0243228d71e743a5888a3d) — 6/13 — ChildのないIndexにリンク追加 — IndexではChild見出しがなくても末尾に追加できるよう、Vimの挿入位置判定を変更（B02）
- [d0a8e43](https://github.com/Yurii7812/Yurii_PKM/commit/d0a8e4381c986a1905641b0259b239636fd29c03) — 9/9 Yurii_PKM — v2導入：NOTE_FORMAT、parse/render/sync、テスト（B03）
- [664eb7a](https://github.com/Yurii7812/Yurii_PKM/commit/664eb7a948aa2e8b27c77537bc2d4e5c4aed704a) — 9/26 Yurii_PKM — 作成操作とグループの統合：関係を後書き、旧属性の読み替え（B03）
- [91d61a9](https://github.com/Yurii7812/Yurii_PKM/commit/91d61a95b1714b391c24451fa4e24c064c2f2092) — 9/26 Yurii_PKM — Childの位置保持：空行・見出し・順番を尊重するrender処理（B03）

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [デジタルフォルゲゼッテル・上下への発展](../pkm/digital-folgezettel.md)
- [N/K方式と文中リンク](../pkm/nk.md)
- [分類と記録の自由](../themes/classification.md)
- [文脈・所属・意味的な関連](../themes/context.md)

[資料番号の説明と検証範囲](../sources.md)
