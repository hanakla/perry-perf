# perry-perf

[hanakla/perry](https://github.com/hanakla/perry)のPRを、GitHub Actionsで並列にビルド・試験・計測します。

## 仕組み

- このリポジトリのPR1本が、hanakla/perryのPR1本に対応します。どのPR用かは、説明文のリンクに書きます。
- PRには`prs/<番号>.json`、計測の`bench/<番号>/`、Nodeと出力を比べる`programs/<番号>/`だけを入れます。PRを作るかpushすると、試験が始まります。
- ビルドするのは、本家[PerryTS/perry](https://github.com/PerryTS/perry)のmainに、forkのPRをマージした版です。
- 結果は、このリポジトリのPRにコメントで付きます。
- PRはマージしません。`main`にはworkflowとスクリプトだけを置きます。

| 試験 | 内容 | 比べる相手 |
|---|---|---|
| `units` | 変更したcrateのlibテスト | base |
| `cases` | 変更したparityのケースと`programs/<番号>/`。繰り返し実行と、GCを強制した実行 | Nodeとbase |
| `parity` | `tests/parity`のうち`language`と`typescript` | base |
| `lint` | `run_lint_gates.sh`と`cargo fmt --check` | base |
| `bench` | `bench/<番号>/`のプログラム。順番に交代で動かした最小値 | main・base・Node |

baseは、本家のmainです。積んだPRなら、同じmainに1つ下のPRをマージした版です。元から落ちる試験は、失敗に数えません。同じ版のビルドと試験の結果は、PRの間で使い回します。

## 使い方

新しい版を試す時は、`prs/<番号>.json`の`head`を書き換えてpushします。`main`は、本家のmainのコミットです。同じ`main`の版は、ビルドの結果を使い回します。

```json
{"main": "<commit>", "head": "<commit>", "options": {"checks": "units cases bench", "rounds": 30}}
```

`options`に書ける物は次の通りです。書かない物は既定値です。

| 名前 | 既定値 |
|---|---|
| `checks` | `units cases parity lint bench` |
| `parity` | `language typescript`。`changed`なら変更したフォルダだけ |
| `shards` | 6。parityを分ける数 |
| `os` | `ubuntu-24.04`。`ubuntu-24.04-arm`と`macos-15`も使えます |
| `bench_os` | `macos-15` |
| `rounds` | 15。計測とケースを繰り返す回数 |
| `ir` | 空。変更したケースのLLVM IRで数える正規表現 |

PRのないforkのコミットは、手で動かします。

```bash
gh workflow run check.yml --repo hanakla/perry-perf -f changes="name=<head>..<base>"
```

速さは共有のrunnerで測ります。同じjobの中の比だけを使ってください。
