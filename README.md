# perry-perf

[hanakla/perry](https://github.com/hanakla/perry)のPRを、GitHub Actionsで並列にビルド・試験・計測します。

## 仕組み

- このリポジトリのPR1本が、hanakla/perryのPR1本に対応します。どのPR用かは、説明文のリンクに書きます。
- PRには`prs/<番号>.json`、計測の`bench/<番号>/`、Nodeと出力を比べる`programs/<番号>/`だけを入れます。`check.py run`が、PRを作って試験を始めます。
- ビルドするのは、本家[PerryTS/perry](https://github.com/PerryTS/perry)のmainに、forkのPRをマージした版です。
- 結果は、このリポジトリのPRにコメントで付きます。
- PRはマージしません。`main`にはworkflowとスクリプトだけを置きます。

| 試験 | 内容 | 比べる相手 |
|---|---|---|
| `units` | 変更したcrateのlibテストと、変更した`crates/*/tests/`のファイル | base |
| `cases` | 変更したparityのケースと`programs/<番号>/`。繰り返し実行と、GCを強制した実行 | Nodeとbase |
| `parity` | `tests/parity`のうち`language`と`typescript` | base |
| `lint` | `run_lint_gates.sh`と`cargo fmt --check` | base |
| `bench` | `bench/<番号>/`のプログラム。順番に交代で動かした最小値。実行ファイルの大きさと、コンパイルの時間も出します | main・base・Node |

jobの名前は`lint | #58`の形です。`lint | #53 (baseline)`は、比べる相手の試験です。

baseは、本家のmainです。積んだPRなら、同じmainに1つ下のPRをマージした版です。元から落ちる試験は、失敗に数えません。同じ版のビルドと試験の結果は、PRの間で使い回します。

## 使い方

先に、試すコミットをhanakla/perryのPRのブランチにpushします。

```bash
# 試験を始めます。2回目からは、同じPRを新しいコミットで動かし直します。
python3 check.py run 40 --bench set.ts --program use.ts rounds=30

# 終わるのを待って、結果を出します。
python3 check.py wait 40

# 終わった実行の結果を、今のスクリプトで集計し直します。
python3 check.py report 40

# 落ちたjobのログの最後を見ます。
python3 check.py log 40 "units | #40"
```

- `--bench`は、`<名前> <数字>`の行を出すプログラムです。
- `--program`は、Nodeと同じ出力になるかを見るプログラムです。生成されたLLVM IRと機械語が、artifactの`result-cases-pr<番号>`の`code/`に入ります。
- 本家のmainは、`upstream-main`に書いたコミットを全員で使います。同じコミットなら、ビルドと試験の結果を使い回せます。
  - `upstream-main`が進むと、mainだけのビルド・parity・lintのrunが自動で始まります。名前は`baseline of main <コミット>`です。
  - そのrunが動いている間に始めたrunは、`plan`で止まります。runnerは使いません。
  - mainのrunが終わると、止まっていたrunが自動で始まり直します。`check.py wait`は、そのまま待てます。

PRのないコミットも試せます。先に、コミットを`hanakla/perry`の好きな名前のブランチにpushします。結果は、実行のページの一番下に出ます。

```bash
gh workflow run check.yml --repo hanakla/perry-perf --ref main \
  -f fork_pr=<forkのPRの番号> \
  -f title="<何を確かめるか>" \
  -f changes="<名前>=<試すコミット>..<比べるコミット>" \
  -f options='{"checks": "units"}'
```

- `fork_pr`は必ず書きます。実行と全部のjobの名前に、この番号が入ります。どのPRのための試験かを、一覧で見分けるためです。
- `changes`には、空白で区切って何組でも書けます。直しを外した版も、一緒に試せます。
- 試すのは、比べるコミットから変わったcrateです。

`名前=値`で書ける物は次の通りです。書いた値は、次の実行にも残ります。

| 名前 | 既定値 |
|---|---|
| `checks` | `cases bench`。レビューに出す前の実行だけ、`units cases parity lint bench`と書く |
| `parity` | `language typescript`。`changed`なら変更したフォルダだけ |
| `shards` | 6。parityを分ける数 |
| `os` | `ubuntu-24.04-arm`。`bench_os`と同じなので、headのビルドは1回です。`ubuntu-24.04`と`macos-15`も使えます |
| `bench_os` | `ubuntu-24.04-arm`。`macos-15`は、ユーザーに頼まれた時だけ使います |
| `rounds` | 15。`bench`のプログラムを繰り返す回数 |
| `bench` | 空。実行する`bench/<番号>/`のプログラムの名前を、空白で区切って書く。空なら全部 |
| `ir` | 空。`1`なら、`--program`のプログラムのLLVM IRと機械語を結果に残す |

ベンチマークはarm64のLinuxで動かします。`macos-15`は、ユーザーに頼まれた時だけ使います。

速さは共有のrunnerで測ります。同じjobの中の比だけを使ってください。
