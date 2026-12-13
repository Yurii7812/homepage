# ソフトウェアに共通する設計上の課題

[Wiki入口](../index.md) · [総合年表](../timeline.md) · [全ページ](../contents.md) · [資料と検証](../sources.md)

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

![設計の比較](figures/design.svg)

## 1. 識別子と分類

Yurii_PKMでは接頭辞からYAMLへ移した。Gnosisではデジタル番号を再採番する一方、紙の番号は維持した。BURESUTOの紙取り込みでは内部IDと紙IDが分離した。the-noteではファイル日時と日付のメタデータを別に持つ。分類や表示名が変化しても、参照先の識別を保つことが繰り返し問題となっている。

## 2. 関係と所属

Network-Notesでは属性と関係、GnosisではContextとGroup、BURESUTOでは見た目の囲いと所属、the-noteでは本文と索引の参照を区別した。これらは同一のデータ構造ではないが、異なる役割を一つの関係に押し込まないという共通点がある。

## 3. 自動化と原本

旧SYNの紙データ生成時の本文保護、YuriiNoteの保存確認、BURESUTOの位置だけの調整、the-noteの外部変更とのマージは、原本を保つための機能である。管理の手間を減らす設計と、保存・復旧のための処理量は別に評価する。

## 4. 多機能化と縮小

旧SYNのVim中心GUI、Gnosisの作業台撤回、BURESUTOからwebbingを分離、the-noteの旧GUIのアーカイブと再設計。GUIの有無だけで単純さを評価できない。何を操作の中心とするか、原本を読む処理を重複させないか、用途に必要な機能だけが現れるかが重要である。

## 5. 検証の境界

上述の共通点は比較による分析であり、個々の設計者の動機や効果を立証するものではない。コードの変更、仕様書の変更、実際の試験、利用者の経験を混同しない。使いやすさ・思考への効果の定量比較は実施していない。

[開発史の全体像](index.md) · [年表](timeline.md) · [設計上の共通課題](design.md) · [検証](verification.md)

## 分野を横断して読む

- [三層方式と刷新](../pkm/three-layers.md)
- [自動化・同期・原本の保護](../themes/automation.md)
- [複雑さ・操作コスト・手段の目的化](../themes/complexity.md)
- [文章と図・網状記法・GUI](../themes/visualization.md)

[資料番号の説明と検証範囲](../sources.md)
