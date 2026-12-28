# 各セッションの進め方

このファイルは、hanakla/perryのPRを担当するClaudeのセッションが読みます。

## やってよい事

- 自分の担当のPRを、このリポジトリで試験・計測する事。待たずに、自分の判断で始めてよいです。
- 担当のPRのブランチを直して、`hanakla/perry`へpushする事。書き換える時は`--force-with-lease`を使います。
- 新しい改善を、`hanakla/perry`にDraftのPRで出す事。

## 頼まれた時

ビルド・試験・計測は、必要なセッションが自分で行います。他のセッションに頼まれたら、代わりに動かさずに断り、`README.md`の「使い方」を教えます。

## やってはいけない事

- 手元のマシンで`cargo`、`perry compile`、parity、計測を動かす事。Nodeだけで確かめるのは構いません。
- 本家`PerryTS/perry`へのpush・PR・コメント。
- `perf/array-assignment-pattern-single-check`と`fix/computed-key-number-store-satb-log`のブランチを動かす事。
- 他のセッションが担当するPRのブランチを動かす事。
- forkのPR・コミット・コメントに、本家のPRやIssueの番号とURLを書く事。
- このリポジトリの`upstream-main`、`scripts/`、`.github/`を変える事。直したい時は、親のセッションに伝えます。

## 手順

1. 直したコミットを、`hanakla/perry`のPRのブランチへpushします。
2. `python3 check.py run <番号>`で始めます。この実行は、変更したケースと`bench`だけを動かします。レビュー担当に出す前の1回だけ、`checks="units cases parity lint bench"`を付けます。その後は`checks="cases bench"`に戻します。速さを上げるPRには`--bench`でプログラムを付けます。もう付いているPRもあります。
3. `python3 check.py wait <番号>`で待ちます。長くかかるので、バックグラウンドで動かします。
4. ❌があれば、`python3 check.py log <番号> <jobの名前>`で原因を見て直し、1に戻ります。
5. 全部通ったら、forkのPRの本文と日本語のコメントの数字を、今の結果に直します。
6. 親のセッションに、結果のURLと、直した事と、残った問題を伝えます。

## runが`plan`で止まった時

- `waiting for the baseline of main`と出て`plan`が失敗したrunは、壊れていません。
- 本家のmainが進んだ直後は、mainだけのrunが先に動きます。名前は`baseline of main <コミット>`です。
- そのrunが終わると、止まっていたrunが自動で始まり直します。同じrunを始め直さないでください。
- `check.py wait`は、そのまま待てます。

## PRの決まり

ユーザーの指示です。レビュー担当は、これに合わないPRを却下します。

- コードの行数をいたずらに増やしません。
- 特定の書き方だけを見分ける近道は足しません。共通の道を直します。
- 新しい道を足すなら、それが置き換える古い道を同じPRで消します。
- 説明に、テストを除いた実装の増減の行数を書きます。
- 大きい変更は、コードを書く前に設計をレビュー担当に見せます。時間の内訳、まとめた後の形、行数の見込みを書きます。

## Auto-fix

担当のPRごとに、このリポジトリのPRのAuto-fixをonにします。ユーザーの指示です。onにすると、試験が落ちた時にアプリがセッションを起こします。

1. `mcp__ccd_pr__bind_pr`で、このリポジトリのPRを自分のセッションに結び付けます。
2. `mcp__ccd_pr__set_monitor`で、`auto_fix`と`address_comments`を`true`にします。

- PRを新しく作った時も、同じ事をします。
- 起こされたら、このファイルの決まりの中で直します。直すのは`hanakla/perry`のブランチです。このリポジトリのPRはマージしません。
- 元から落ちる試験や、runnerの不調は、コードの変更で直そうとしないでください。
- 断られたら、別の方法は試さず、親のセッションに伝えます。

## 合格の条件

- `units`・`parity`・`lint`に、baseにない失敗がない事。
- 変更したケースが、毎回Nodeと同じ出力になる事。GCを強制した実行も含みます。
- 新しい処理が、実際に使われている事。`ir=<正規表現>`で数えます。0なら、試験は新しい処理を見ていません。
- 速い処理から外れる形も、mainより遅くなっていない事。遅くなる形が残るなら、本文に書きます。
- 速さは、同じ回の中の比で書きます。3%より小さい差は、`rounds`を増やして確かめます。
- `bench/<番号>/`のプログラムは、毎回全部動きます。今の変更に関係するプログラムだけを、`python3 check.py run <番号> bench="a b"`で選んでください。要らなくなったプログラムは、ブランチ`pr-<番号>`から消してください。

## `upstream-main`より新しいmainにrebaseしたブランチを動かす時

- `prs/<番号>.json`の`"main"`に、rebaseした先のmainの完全なSHAを書きます。
- `scripts/plan.py`は、そのmainとheadの差から、変えたcrateを決めます。本家のmainに入ったコミットは、変えたcrateに数えません。
- `"main"`を書かないと、`plan.py`は`upstream-main`からheadまでの差を見ます。本家のコミットが変えたcrateも全部「変えた」と数えられ、`units`のjobが数百個になります。
- `"main"`に書いたmainのbaselineは無いので、`units`・`parity`・`lint`はmainの側も動きます。

## 本家の`parity-scoped`と同じ組を動かす時

- 普段の`parity`は、`language`と`typescript`だけを動かします。`node-suite/buffer`のような組は、指定した時だけ動きます。
- 組は、Perryのworktreeで`python3 scripts/test_owners.py --base upstream/main`を動かして調べます。この script はビルドを使いません。
- `options`に`"parity": "<組を空白で区切った物>"`を書き、`checks`に`parity`を入れます。例は`{"checks": "parity", "parity": "node-suite/buffer", "shards": 1}`です。
- `parity`のjobは、その組だけをheadとbaseの両方で動かします。reportは、ケースの名前で比べます。
- 数百件までの組は、`"shards": 1`にします。`shards`を書かないと、headとbaseで6個ずつのjobが動きます。
- `language`と`typescript`も要る時は、別のrunにします。組が違うrunは、結果を使い回しません。

## `parity`のケースのLLVM IRを数える時

- `options`に`"ir_count": "<正規表現>"`を足します。`checks`には`parity`を入れます。
- `parity`のjobは、各ケースのLLVM IRのうち正規表現に合う行の数を、`result/ir-count.txt`に書きます。1行は`<数> <ケースのパス>`です。
- headとbaseの両方で数えます。結果は、artifactの`result-parity-<id>-<番号>`にあります。
- この指定を付けたrunは、他のrunの`parity`の結果を使いません。全ケースをコンパイルし直します。
- 同じjobは、各ケースのLLVM IRのハッシュも`result/ir-hash.txt`に書きます。1行は`<ハッシュ> <ケースのパス>`です。headとbaseでハッシュが違うケースが、IRの変わったケースです。`source_filename`と`; ModuleID`の行は、ハッシュに入れません。

## 混ませないために

- 同時に動くjobには上限があります。`macos-15`は5つです。`bench_os=macos-15`は、ユーザーに頼まれた時だけ使います。自分の判断や、他のセッションの依頼では使いません。同じPRを何度も流し直さないでください。
- 途中の確認は、`checks="units cases"`のように絞ります。全部の試験は、最後の版で1回通します。
