# name-studio で仕事をするときの決まり（AI エージェント向け）

ネームを作るための専用ツール（Rust + Tauri 2）です。漫画の作者が、CSP の外で手が止まらずにネームを作り、
CLIP STUDIO PAINT（CSP）の原稿へ損なわずに渡すためにあります。

## まず読む: 要求定義書

コードからは読めない「なぜ」「変えてはいけないこと」「作者が却下したこと」は、要求定義書にあります。作業の前に読みます。

- [docs/requirements/README.md](docs/requirements/README.md) — プロジェクト全体（name-studio・csp-format。name-blockout はサブモジュールで別、csp-name-splitter は引退）の目的・上位要求・制約・進め方・置き換わった決定。**正本**
- [docs/requirements/name-studio.md](docs/requirements/name-studio.md) — このリポジトリの下位要求（NS）と要求仕様
- [docs/requirements/non-functional.md](docs/requirements/non-functional.md) — 非機能要求（NF。速さ・壊れにくさ・互換・使用性・安全・保守・移植の目標値と測り方）

新しい機能を足す・要求とぶつかる変更をするときは、README の 9 章の手順で**先に要求定義書を直し**、同じ PR に入れます。
PR の本文には関係する要求の ID（例: NS8.2）を書きます。書式は `python3 tools/check_requirements.py docs/requirements/README.md docs/requirements/name-studio.md docs/requirements/non-functional.md` が CI で確かめます。

## とくに守ること（詳しくは要求定義書）

- 作品・元のファイルには書かない、作品をリポジトリに入れない（C2・C3）。テストは合成のデータだけ。
- CSP 本体には手を入れない。CSP にキーやマウスを送らない、閉じない（C1）。
- CSP の見た目にかかわる変更は、PC の CSP EX で開いて確かめるまで「できた」と言わない（C7・W4）。確認はスレッド自身が行い、作者にスクリーンショットを頼まない。
- 妥当性確認をゲートにする。テストのためのテストにしない、テストを飛ばして緑にしない（W2）。
- 依存・素材のライセンスを 1 件ずつ確かめる（C4）。ライセンスのないコードは写さない。
- 作品の絵を外へ送る・PC に何かを入れるのは、作者本人の言葉があるときだけ（C6）。

## 作り方と確かめ方

- 構成と層の決まり: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)、ビルド・テスト・リリース: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)、使い方: [docs/guide.md](docs/guide.md)

```sh
cargo test --workspace --all-features
(cd app && npm test && npm run lint)
(cd app && npm run e2e)
python3 tools/check_requirements.py docs/requirements/README.md docs/requirements/name-studio.md docs/requirements/non-functional.md
```
