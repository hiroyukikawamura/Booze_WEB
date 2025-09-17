# インストール

1. 必要なパッケージインストール

```bash
$ npm install
```

# ディレクトリ構成

```bash
.
├── src                    # src
│   ├── img                # 画像一式
│   ├── css                # インクルードする css
│   ├── js                 # インクルードする js
│   ├── scss               # scss一式
├── dist                   # dist (リリースファイル)
│   ├── img                # 画像一式 (圧縮後)
│   ├── js                 # コンパイル後の js
│   ├── js                 # コンパイル後の css
├── .gitignore             # gitignore
├── package.json           # package.json
├── README.md              # README
```

# プロジェクト起動

開発環境の起動

```bash
$ npm run build
$ npm run imagemin:watch
$ npm run start
```

<!-- ターミナルに表示されたアドレスにブラウザでアクセス。 -->

# 開発

root ディレクトリ配下で `npm run start` を実行すると開発状態になります。
`npm run build` で js ファイルと scss ファイル変更毎にコンパイルされます。
`npm run imagemin:watch` で src 内にある img ディレクトリにファイルを置くと、自動的にファイル圧縮され dist/img に圧縮後の画像が保存されます。
