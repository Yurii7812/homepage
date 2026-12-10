# the-note

[GitHub — ソースコード・最新の説明](https://github.com/Yurii7812/the-note)

the-note はジャーナリングの流れを重視した、Vim を使う小さな Markdown ノートアプリである。

日付ノートに自由に書き、話の後に印を付け、必要な箇所だけを分類する。本文を分割・移動しなくても、索引やリンクを通して再び参照できる。

## 基本的な使い方

- `gj`：今日の日付ノートを開く。
- 話のあとに `### キーワード` と書いて印を付ける。
- `gc`：印を選択し、分類先のグループに載せる。
- `gi`：Index を開く。
- `gs`：ノートや印を探す。
- `gl`：リンクを入れる。
- `gh`：操作ガイドを開く。

グループは索引として使い、日付ノートの本文はそのままにする。AIとの連携も可能だが、AIを使わなくても操作できる。機能やキーは更新されることがあるため、最新情報はGitHubのREADMEを参照する。

## インストール（Linux）

Vim 8.2以上が必要。ripgrep があると検索が速くなる。

```sh
git clone https://github.com/Yurii7812/the-note.git ~/the-note
sh ~/the-note/install/install.sh
the-note
```

更新は `the-note --update`。

[ジャーナリングという思想](../journaling/guide.md)
