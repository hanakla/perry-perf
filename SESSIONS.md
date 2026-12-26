# 各セッションの進め方

このファイルは、hanakla/perryのPRを担当するClaudeのセッションが読みます。

## やってよい事

- 自分の担当のPRを、このリポジトリで試験・計測する事。待たずに、自分の判断で始めてよいです。
- 担当のPRのブランチを直して、`hanakla/perry`へpushする事。書き換える時は`--force-with-lease`を使います。
- 新しい改善を、`hanakla/perry`にDraftのPRで出す事。

## やってはいけない事

- 手元のマシンで`cargo`、`perry compile`、parity、計測を動かす事。Nodeだけで確かめるのは構いません。
- 本家`PerryTS/perry`へのpush・PR・コメント。
- `perf/array-assignment-pattern-single-check`と`fix/computed-key-number-store-satb-log`のブランチを動かす事。
- 他のセッションが担当するPRのブランチを動かす事。
- forkのPR・コミット・コメントに、本家のPRやIssueの番号とURLを書く事。
- このリポジトリの`upstream-main`、`scripts/`、`.github/`を変える事。直したい時は、親のセッションに伝えます。

## 手順

1. 直したコミットを、`hanakla/perry`のPRのブランチへpushします。
2. `python3 check.py run <番号>`で始めます。速さを上げるPRには`--bench`でプログラムを付けます。もう付いているPRもあります。
3. `python3 check.py wait <番号>`で待ちます。長くかかるので、バックグラウンドで動かします。
4. ❌があれば、`python3 check.py log <番号> <jobの名前>`で原因を見て直し、1に戻ります。
5. 全部通ったら、forkのPRの本文と日本語のコメントの数字を、今の結果に直します。
6. 親のセッションに、結果のURLと、直した事と、残った問題を伝えます。

## 合格の条件

- `units`・`parity`・`lint`に、baseにない失敗がない事。
- 変更したケースが、毎回Nodeと同じ出力になる事。GCを強制した実行も含みます。
- 新しい処理が、実際に使われている事。`ir=<正規表現>`で数えます。0なら、試験は新しい処理を見ていません。
- 速い処理から外れる形も、mainより遅くなっていない事。遅くなる形が残るなら、本文に書きます。
- 速さは、同じ回の中の比で書きます。3%より小さい差は、`rounds`を増やして確かめます。

## 混ませないために

- 同時に動くjobには上限があります。`macos-15`は5つです。同じPRを何度も流し直さないでください。
- 途中の確認は、`checks="units cases"`のように絞ります。全部の試験は、最後の版で1回通します。
