# the-note — CUI版の使い方

> このページは2026年12月10日時点の操作を含む。12月13日に検索・自動命名等が変更された。[現在のデジタルでの実践](../wiki/current/digital.md)・[確認状況](../wiki/current/status.md)を参照。

2026年12月10日

the-note は Vim で動く、ジャーナリング式PKMのためのノートアプリである。このページでは実際の操作を順に覚える。GUI版はここでは扱わない。

[GitHub — ソースコードとREADME](https://github.com/Yurii7812/the-note) · [紙での実践](../journaling/guide.md)

## 1. インストールして起動する

Linux の端末で次を実行する。インストーラーは必要な Vim、Python、Git、fzf などの導入を案内する。

```sh
git clone https://github.com/Yurii7812/the-note.git ~/the-note
sh ~/the-note/install/install.sh
the-note
```

通常は ~/notes にノートが作られる。更新は `the-note --update`、現在の端末内で起動するなら `the-note --here`。

最初に開くのは index（索引の入口）である。

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>Linux terminal</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line">$ the-note</div></div></div><div class="cui-arrow"><kbd>起動</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>index.md</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># index</span></div><div class="cui-line">&nbsp;</div><div class="cui-line"><span class="cui-link">日記</span></div></div></div></div><figcaption>起動すると最初に索引の入口が開く。</figcaption></figure>

以下の画面図は操作を説明するために簡略化したもの。実際の端末の配色や幅、リンクの表示名は異なる。

## 2. 今日のジャーナリングを書く

Vim のノーマルモードで `gj`（g、j の順）を押す。今日の日付ノートが開き、本文末尾の空行で入力モードになる。なければ新規作成される。

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>index.md</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># index</span></div><div class="cui-line">&nbsp;</div><div class="cui-line"><span class="cui-link">日記</span></div></div></div><div class="cui-arrow"><kbd>gj</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>2026-12-10</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># 2026-12-10</span></div><div class="cui-line"><span class="cui-meta">group:</span></div><div class="cui-line"><span class="cui-link">日記</span></div><div class="cui-line">&nbsp;</div><div class="cui-line">中国史の本を読んだ。</div><div class="cui-line">秦は各地を統一した。</div><div class="cui-line">文字や度量衡も統一した。</div><div class="cui-line">&nbsp;</div><div class="cui-line">昼食を食べて散歩した。</div><div class="cui-line">&nbsp;</div><div class="cui-line">自由とは選べることなのか？</div></div><div class="cui-foot">-- INSERT --</div></div></div><figcaption>gj を押すと今日のノートが開き、末尾から書き始められる。</figcaption></figure>

日記も読書の記録も思索も、すべて同じ日付ノートに書く。


話題ごとに新しいノートを作る必要はない。次の日に gj を押せばその日の日付ノートが開く。

Vim に不慣れなら、まず Esc で入力モードから抜けること、i で入力すること、:w と Enter で保存することを覚えればよい。the-note は手を止めたときやノートを移動したときにも自動保存する。zw は現在のノートの本文末尾から入力する操作。

## 3. 後で参照したい話に印を付ける

例えば秦の統一について、後で見つけられるようにしたいとする。その話の最初の行の上に、短いキーワードを置く。

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>保存前</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-mark">秦の統一*</span></div><div class="cui-line">秦は各地を統一した。</div><div class="cui-line">文字や度量衡も統一した。</div></div></div><div class="cui-arrow"><kbd>:w</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>保存後</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-mark">### 秦の統一</span></div><div class="cui-line">&nbsp;</div><div class="cui-line">秦は各地を統一した。</div><div class="cui-line">文字や度量衡も統一した。</div><div class="cui-line">&nbsp;</div><div class="cui-line">昼食を食べて散歩した。</div><div class="cui-line">&nbsp;</div><div class="cui-line"><span class="cui-mark">### 自由と選択</span></div><div class="cui-line">自由とは選べることなのか？</div></div></div></div><figcaption>印は話の最初に置く。後から別の印を付けてもよい。</figcaption></figure>

図のように保存すると、行末の * が印に変わる。


最初から `### 秦の統一` と入力してもよい。印は下の文章を指す。## や #### は印にならない。

すでに書いた文章にも印を付けられる。ノーマルモードで話の最初の行にカーソルを置き、O（大文字）で上に行を作って入力し、Esc で戻る。

図のように、別の話にも印を付けられる。


`go` を押すと現在のノートの印の一覧が開き、選んだ印へ移動できる。印は話題の目印であり、厳密な章立てを作る必要はない。

## 4. 印を分類する

秦の統一を歴史という分類に載せる。ノーマルモードで `gc` を押す。

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>印を選ぶ（gc）</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-selected">&gt; 秦の統一</span></div><div class="cui-line">  自由と選択</div></div><div class="cui-foot">印&gt; </div></div><div class="cui-arrow"><kbd>Enter</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>分類先を選ぶ</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line">＋ 新しいグループ</div><div class="cui-line"><span class="cui-selected">&gt; 歴史</span></div><div class="cui-line">  哲学</div></div><div class="cui-foot">分類先&gt; </div></div></div><figcaption>印を選んでから、所属先を選ぶ。</figcaption></figure>

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>2026-12-10</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># 2026-12-10</span></div><div class="cui-line"><span class="cui-meta">group:</span></div><div class="cui-line"><span class="cui-link">日記</span></div><div class="cui-line">&nbsp;</div><div class="cui-line"><span class="cui-mark">### 秦の統一</span></div><div class="cui-line"><span class="cui-meta">group:</span></div><div class="cui-line"><span class="cui-link">歴史</span></div><div class="cui-line">&nbsp;</div><div class="cui-line">秦は各地を統一した。</div><div class="cui-line">文字や度量衡も統一した。</div></div></div><div class="cui-arrow"><kbd>参照</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>歴史</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># 歴史</span></div><div class="cui-line"><span class="cui-meta">group:</span></div><div class="cui-line"><span class="cui-link">index</span></div><div class="cui-line">&nbsp;</div><div class="cui-line"><span class="cui-meta">down:</span></div><div class="cui-line"><span class="cui-link">秦の統一</span></div></div></div></div><figcaption>日付ノートに所属先が表示され、歴史から印へ移動できる。</figcaption></figure>

印と分類先の画面では文字を入力して検索できる。Ctrl+J / Ctrl+K で選択し、Enter で決定する。Esc で中止する。

歴史がまだ存在しない場合は分類先画面の「＋ 新しいグループ」を選ぶ。名前を入力して作成する。分類先の画面で検索欄が空なら index 直下からたどり、右矢印で中へ、左矢印で上へ移動する。名前を打てば階層をまたいで検索できる。

分類後は、図のように日付ノートの印の下に所属先が表示される。


同じ印を別のグループにも載せられる。元の文章を切り取ったり移動したりすることはない。分類するのは印であり、日付ノート全体ではない。

所属を解除するときは印の group: の該当リンクを削除して保存する。グループが一つも残らないなら空の group: 行も消してよい。元の印と本文は残る。

## 5. Index から読み返す

`gi` を押すと index が開く。Tab で次のリンク、Shift+Tab で前のリンクへ移動し、Enter でリンク先を開く。端まで移動すると止まる。

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>index.md</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># index</span></div><div class="cui-line">&nbsp;</div><div class="cui-line"><span class="cui-link">日記</span></div><div class="cui-line"><span class="cui-link">歴史</span></div><div class="cui-line"><span class="cui-link">哲学</span></div></div></div><div class="cui-arrow"><kbd>Enter</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>歴史</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># 歴史</span></div><div class="cui-line"><span class="cui-meta">down:</span></div><div class="cui-line"><span class="cui-link">秦の統一</span></div></div></div><div class="cui-arrow"><kbd>Enter</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>2026-12-10</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># 2026-12-10</span></div><div class="cui-line"><span class="cui-meta">group:</span></div><div class="cui-line"><span class="cui-link">日記</span></div><div class="cui-line">&nbsp;</div><div class="cui-line"><span class="cui-mark">### 秦の統一</span></div><div class="cui-line">秦は各地を統一した。</div></div></div></div><figcaption>gi で index を開き、歴史から日付ノートの印に直接進む。</figcaption></figure>

歴史のノートは本文を書く場所ではなく、索引として働く。新しい参照は上に並ぶ。Backspace で戻る、g. で進む、_ で直前のノートと往復する。

日記の印に直接飛ぶため、長い日付ノートを先頭から読む必要はない。

## 6. 分類を細分化する・組み替える

例えば歴史の下に中国史を作りたいなら `gc` の分類先画面で歴史の中に入り、「＋ 新しいグループ」を選べる。

分類全体を編集する場合は `gz` を押す。グループの木がテキストで表示される。

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>gz：編集前</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line">歴史  〔20261210080001〕</div><div class="cui-line">  中国史  〔20261210080003〕</div><div class="cui-line">哲学  〔20261210080002〕</div></div></div><div class="cui-arrow"><kbd>:w</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>編集後</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line">歴史  〔20261210080001〕</div><div class="cui-line">  中国史  〔20261210080003〕</div><div class="cui-line"><span class="cui-mark">  西洋史</span></div><div class="cui-line">哲学  〔20261210080002〕</div><div class="cui-line"><span class="cui-mark">  中国史  〔20261210080003〕</span></div></div></div></div><figcaption>緑の行は追加したもの。西洋史は新規、中国史は同じ識別子をコピーして複数所属にする。</figcaption></figure>

<figure class="cui-figure"><div class="cui-tree"><div>index</div><ul><li>日記 → 日付ノート</li><li>歴史<ul><li>中国史</li><li>西洋史</li></ul></li><li>哲学<ul><li>中国史（同一グループ）</li></ul></li></ul></div><figcaption>論理的な階層。グループ名は重複させず、同じグループが複数の親を持てる。</figcaption></figure>

これは字下げの仕組みを説明する模式図。実際の既存グループ行には識別子が付いている。その識別子を消さずに行を移す。

- 新規グループ：識別子なしの名前の行を追加する。
- 移動：既存行を移して字下げを変更する。
- 複数所属：同じ識別子付き行を別の親の下にも置く。
- 改名：識別子を残して題を変更する。
- 解体：そのグループの行をすべて削除する（確認あり。子や印は親へ引き継がれる）。

:w で反映する。変更前のバックアップが作られる。分類の変更は本文を書いた位置とは独立している。


## 7. 検索で見つける

`gs` を押すと検索画面が開く。ノートの題、印、本文から探せる。本文が一致した場合はその行へ移動できる。

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>gs：検索結果</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-selected">&gt; 秦の統一</span></div><div class="cui-line">  2026-12-10</div><div class="cui-line">  秦は各地を統一した。</div></div><div class="cui-foot">開く&gt; 秦</div></div><div class="cui-window"><div class="cui-title"><span>プレビュー</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-mark">### 秦の統一</span></div><div class="cui-line">秦は各地を統一した。</div><div class="cui-line">文字や度量衡も統一した。</div></div></div></div><figcaption>左から候補を選び、右のプレビューを見て Enter で開く。</figcaption></figure>

文字を入力して絞り込み、Enter で開く。検索の開始範囲は現在の所属グループなどによる。Ctrl+A で全体、Ctrl+D で下位グループを含めるか切り替え、左右矢印で階層移動。Tab でノートのみ／印を含む表示を切り替え、Shift+Tab で関係も表示する。-語 で除外検索できる。

## 8. 別の文章を参照する

後日、文字の統一について書き、以前の「秦の統一」を参照したいとする。カーソルを置いて `gl` を押し、検索で印を選ぶ。

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>gl：リンク先を選ぶ</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-selected">&gt; 秦の統一</span></div><div class="cui-line">  自由と選択</div></div><div class="cui-foot">リンク&gt; 秦</div></div><div class="cui-arrow"><kbd>Enter</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>編集中のノート</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line">文字の統一について考えた。</div><div class="cui-line"><span class="cui-link">秦の統一</span></div></div></div></div><figcaption>リンクは元の印のある行を指す。gk はこのノートの印を検索する。</figcaption></figure>

通常の gl はカーソル行の直下にリンクを入れる。文章の途中の言葉そのものをリンクにしたいなら、Vim のビジュアルモードで文字を選択して gl を押す。

同じ日付ノートの印を参照したい場合にも gl が使える。自分のノートの印だけを探すなら `gk` が使える。


リンクの実体は Markdown。例えば次の形で保存される（IDは例）。

```markdown
[秦の統一](20261210090000.md#秦の統一)
```

普通の画面ではリンク名だけが見える。Enter で指定した印へ飛べる。リンク先にはバックリンクが自動表示されるため、逆にどこから参照されたかも分かる。

## 9. 必要なときに補足やまとめを書く

長い補足やまとめを本文に混ぜたくない場合は、子ノートを作ってリンクできる。カーソルを置いて `gn` を押す。選択した文字を題にするなら、範囲選択から gn を押す。印の行にカーソルがある場合はその印の子になる。

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>2026-12-10</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># 2026-12-10</span></div><div class="cui-line"><span class="cui-meta">group:</span></div><div class="cui-line"><span class="cui-link">日記</span></div><div class="cui-line">&nbsp;</div><div class="cui-line"><span class="cui-mark">### 秦の統一</span></div><div class="cui-line"><span class="cui-meta">down:</span></div><div class="cui-line"><span class="cui-link">秦の統一についての補足</span></div><div class="cui-line">&nbsp;</div><div class="cui-line">秦は各地を統一した。</div></div></div><div class="cui-arrow"><kbd>gn</kbd><b>→</b></div><div class="cui-window"><div class="cui-title"><span>子ノート</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># 秦の統一についての補足</span></div><div class="cui-line"><span class="cui-meta">context:</span></div><div class="cui-line"><span class="cui-link">秦の統一</span></div><div class="cui-line">&nbsp;</div><div class="cui-line">補足を書く。</div></div></div></div><figcaption>印の行で gn を押すと、その印の子ノートを作れる。</figcaption></figure>

AIがまとめや回答を作る場合には、リンク付きの印として本文の流れに結ぶことができる。

```markdown
### [ここまでのまとめ：秦の統一](20261210180000.md)
```

印からまとめを開き、まとめから元の印をたどれる。同じリンクを down: と本文にも重ねて置く必要はない。まとめのためだけの分類は設けない。

自分で本文中にまとめを書いてもよい。毎回まとめを作る必要はない。

## 10. ノートに表示される関係を読む

印やノートには関係が表示される。意味は次のとおり。

| 表示 | 意味 |
|---|---|
| context: | 親となるノート・印 |
| group: | 所属する分類 |
| down: | 子ノート・グループや分類された印 |
| backlinks: | そのノートや印を参照している箇所 |

<figure class="cui-figure"><div class="cui-flow"><div class="cui-window"><div class="cui-title"><span>2026-12-10</span><span class="cui-dots">● ● ●</span></div><div class="cui-body"><div class="cui-line"><span class="cui-link"># 2026-12-10</span></div><div class="cui-line"><span class="cui-meta">group:</span></div><div class="cui-line"><span class="cui-link">日記</span></div><div class="cui-line">&nbsp;</div><div class="cui-line"><span class="cui-mark">### 秦の統一</span></div><div class="cui-line"><span class="cui-meta">group:</span></div><div class="cui-line"><span class="cui-link">歴史</span></div><div class="cui-line"><span class="cui-meta">down:</span></div><div class="cui-line"><span class="cui-link">秦の統一についての補足</span></div><div class="cui-line"><span class="cui-meta">backlinks:</span></div><div class="cui-line"><span class="cui-link">文字の統一について</span></div><div class="cui-line">&nbsp;</div><div class="cui-line">秦は各地を統一した。</div></div></div><div class="cui-explain"><p><b>group:</b> 所属する分類</p><p><b>down:</b> この印の子ノート</p><p><b>backlinks:</b> この印を参照した箇所</p></div></div><figcaption>関係は印の直下に表示される。元の本文はそのまま残る。</figcaption></figure>

down: と backlinks: はアプリが管理する。リンクを重複して書き足す必要はない。日付ノートには日記への所属があり、各印はそれぞれ別の分類に載せられる。

## 11. AIを使う場合

AIは必須ではない。手動の gc、gz、gl などで使える。

AIを連携したい場合は `gC`（大文字 C）で接続画面を開く。MCPを通じてAIに読ませたり、依頼した整理・まとめをさせたりできる。Vimが起動している間に接続できる。接続URLには鍵が含まれるので公開しない。

AI向けマニュアルは :TheNoteManual で開く。AIはマニュアルを最初に読み、更新された場合は読み直す。整理は利用者から頼まれたときだけ行い、元の本文を移動・書き換えない。

## 操作の早見表

ここまでの操作を覚えれば日常的に使える。キーはノーマルモードで押す（入力中なら Esc）。

| キー | 操作 |
|---|---|
| gj | 今日の日付ノートを開き、末尾に書く |
| gi | Indexを開く |
| gh | 操作ガイドを開く |
| gs | ノート・印・本文を検索 |
| go | このノートの印一覧 |
| gc | 印を分類する |
| gz | 分類の木を編集する |
| gl | リンクを検索して入れる |
| gk | このノートの印へのリンク |
| gn | 子ノートを作りリンクする |
| Enter | リンクを開く |
| Tab / Shift+Tab | 次／前のリンク |
| Backspace / g. | 戻る／進む |
| _ | 直前のノートとの往復 |
| zw | 本文末尾から入力 |
| nt / nT | 題を設定／現在の題から変更 |
| Ctrl+T | 時刻を入力 |
| Ctrl+D（入力モード） | 日付を入力 |
| gy | YAML表示の切り替え |
| gm / gx | 指定のアプリで開く |
| gp / gP | クリップボードから下／上へ貼る |
| gt | 親子パネルを切り替える（現行コードに残る操作） |
| g+ / g- / g= | 文字サイズを調整／戻す |
| gC | AI接続画面 |
| :TheNoteVault | ノート保存先を切り替える |
| :TheNoteRebuild | 外部編集後などに関係を再構築 |
| :TheNoteOpenApp アプリ | 開くアプリを指定 |

gh は j/k、矢印、PageUp/PageDown でスクロールし、Esc、q、再度 gh で閉じる。現行のヘルプには一部古いキー表記が残るため、上の一覧はREADMEと実際のキー割り当てを照合したもの。

## ファイルとデータ

ノートは通常のMarkdownファイルとして保存される。ファイル名は秒までのタイムスタンプで、最初の # 見出しが題となる。index.md は例外。分類グループは YAML の type: group で区別する。保存先のフォルダは :TheNoteVault や起動時の --vault オプションで変更できる。

コードのインストールとノートの保存は別である。別のPCへ移る場合はノートのフォルダもコピーする。

この仕組みは思考の流れを止めないためのもの。すべての記録に印を付けたり分類したりする必要はない。

[紙での実践とジャーナリングの思想](../journaling/guide.md) · [the-note GitHub](https://github.com/Yurii7812/the-note)
