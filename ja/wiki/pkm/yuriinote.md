# YuriiNote：紙の方法のデジタル化

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[PKMの全体像](index.md) · [年表](timeline.md) · [保管庫の比較](vaults.md)

**確認時期：** 11月7〜14日を中心に

## 方法と構造

紙の操作をCUIで再現することが本質だという前提を見直し、GUIを使う方向へ転換する。タイムスタンプによるファイル識別とFolgezettel、Topic、TopicBranch、ParentBranch、ChildBranchを共存させた。

旧版は0 Indexによる親IDの索引一覧、新版はグループ索引を廃止してグローバルキーワード一覧を残す変更を行った。独立ボタンで新IDと参照を作る試みや、紙とデジタルの索引を別管理する案も実装された。チャットメモはすべてノート化しない。

![YuriiNote：紙の方法のデジタル化の模式図](figures/yuriinote.svg)

*説明用の再構成。線は記載された関連・操作を表し、固定した手順や実際の画面を意味しない。*

## 利点と残された問題

GUIによる視覚的な位置把握、参照操作の自動化、即時メモの保存を重視。

媒体の共通化のための規則が増えると、学習・操作コストが増す。旧版と新版、案と実装を区別する。

## 関連ページ

[PaperPKM：紙を基準にする](paper-pkm.md) · [網状記法とBURESUTO・webbing](network-writing.md)

## 根拠

B05 §5–8、B06 §6。 前工程で照合した資料に基づく公開用の編集記事。

## 分野を横断して読む

- [folgezettel-image-renamer — 開発史](../software/image-renamer.md)
- [YuriiNote — 開発史](../software/yuriinote.md)

[資料番号の説明と検証範囲](../sources.md)
