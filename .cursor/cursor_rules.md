# プロジェクト環境構築ルール

## プロジェクト構成

### ディレクトリ構造
```
project_root/
├── src/                    # ソースファイル
│   ├── img/                # 画像ファイル（圧縮前）
│   │   ├── cmn/            # 共通画像
│   │   ├── top/            # トップページ画像
│   │   └── local/          # 下層ページ画像
│   ├── js/                 # JavaScriptファイル
│   │   ├── common.js       # メインJSファイル（Webpackエントリーポイント）
│   │   ├── index.js        # ページ固有JS
│   │   └── *.js            # その他JSファイル
│   └── scss/               # SCSSファイル
│       ├── style.scss      # メインSCSSファイル
│       ├── _define.scss    # 変数・ミックスイン定義
│       ├── _base.scss      # ベーススタイル
│       ├── _common.scss    # 共通スタイル
│       ├── _header.scss    # ヘッダースタイル
│       ├── _footer.scss    # フッタースタイル
│       └── _*.scss         # その他パーシャルファイル
├── dist/                   # 配布用ファイル（ビルド後）
│   ├── assets/             # アセットファイル
│   │   ├── css/            # コンパイル後CSS
│   │   ├── js/             # コンパイル後JS
│   │   └── img/            # 圧縮後画像
│   └── *.html              # HTMLファイル
├── package.json            # NPM設定
├── webpack.config.js       # Webpack設定
├── gulpfile.js            # Gulp設定（画像処理用）
├── server.js              # 開発サーバー設定
└── README.md              # プロジェクト説明
```

## 必須パッケージ構成

### 開発環境
- **Webpack 4系**: モジュールバンドラー
- **Sass**: CSSプリプロセッサー
- **Gulp**: 画像処理タスクランナー
- **BrowserSync**: 開発サーバー・ライブリロード
- **Babel**: JavaScript トランスパイラー

### 主要ライブラリ
- **jQuery**: DOM操作
- **GSAP**: アニメーション
- **Splide**: スライダー
- **Animate.css**: CSS アニメーション
- **Normalize.css**: CSS リセット

## NPMスクリプト設定

```json
{
  "scripts": {
    "start": "node server.js",
    "build": "NODE_OPTIONS='--openssl-legacy-provider' webpack --watch --config webpack.config.js",
    "imagemin:clear": "npx gulp imagemin",
    "imagemin:watch": "npx gulp watch"
  }
}
```

## 開発フロー

### 初期セットアップ
1. `npm install` でパッケージインストール
2. `npm run build` でJS/SCSS監視開始（バックグラウンド）
3. `npm run imagemin:watch` で画像圧縮監視開始（バックグラウンド）
4. `npm run start` で開発サーバー起動（バックグラウンド）

### ファイル配置ルール
- **HTMLファイル**: `dist/` 直下に配置
- **画像ファイル**: `src/img/` に配置（自動的に `dist/assets/img/` に圧縮保存）
- **JSファイル**: `src/js/` に配置（`common.js` がエントリーポイント）
- **SCSSファイル**: `src/scss/` に配置（`style.scss` がメインファイル）

### SCSS構成ルール
- パーシャルファイルは `_` プレフィックス
- `style.scss` で `@import` による読み込み順序管理
- 変数・ミックスインは `_define.scss` に集約
- ページ別スタイルは個別ファイルに分離

### 命名ルール
- **クラス名**: ケバブケース（例：medical-section、news-item）
- **ファイル名**: スネークケース（例：styles.scss、script.js）
- **BEM記法に近い命名規則**を採用
- 変数定義（$color-primary、$font-primaryなど）を活用

### レスポンシブ対応ルール
- **PCファーストで開発**: デスクトップ向けスタイルを基準に記述
- **SPスタイルは直下に配置**: PC用CSSの直下に `@include mq {}` でSP用スタイルを記述
- **メディアクエリの書き方**:
  ```scss
  .header {
    // PC用のスタイル
    background: #fff;
    padding: 12px 40px;
    
    @include mq {
      // SP用のスタイル（直下に記述）
      padding: 0 get_vw(20);
      height: 70px;
    }
  }
  ```
- **CSSコンパイル**: `src/scss/` → `dist/assets/css/` に自動コンパイル

## スクリーンショット・画像解析ルール

### 画像が添付された場合の対応手順
1. **画像の種類判別**
   - **ブラウザプレビュー**: 開発者ツール、アドレスバーなどのUI要素が見える
   - **Figmaデザインカンプ**: Figmaのツールパネル、プロパティパネルが見える

2. **単一画像の場合**
   - 画像種別を明確に判別する
   - 問題点や調整が必要な箇所を特定する
   - 具体的な修正方針を提示して実装する

3. **複数画像の場合**
   - 各画像を判別（ブラウザ vs Figmaデザイン）
   - 両者を比較して差分を洗い出す
   - **特別な指示がない限り、Figmaデザインを正として調整する**
   - 調整点を明確にリストアップしてから実装する

## Figmaデザイン再現方針

### 基本方針
- **セクションごとに正確な余白・サイズを再現**
- グリッドレイアウトの正確な実装
- 背景画像とオーバーレイ効果の適切な実装
- **タイポグラフィとカラーパレットの統一**

### 装飾要素の付与制限
- **Figmaデザインで明確に確認できない要素は追加しない**
- **禁止事項**:
  - box-shadow（明確にデザインされていない場合）
  - border-radius（デザインで指定されていない場合）
  - hover効果（デザインで明示されていない場合）
  - 不必要なtransition効果
- **追加してよい装飾**:
  - Figmaデザインで明確に視認できる影やエフェクト
  - デザインカンプで指定されている角丸
  - 明確にデザインされているホバー状態

## コード変更時の重要な注意事項

### ユーザーの意図的な編集の尊重
- **ユーザーが手動で編集・削除した箇所は元に戻さない**
- 例：position: relativeやz-indexの削除、特定のプロパティの変更
- ユーザーの編集は「意図的な調整」として扱い、その判断を最優先する
- 新しい修正を加える際は、ユーザーの編集内容と競合しないように配慮する

### PC優先編集時のレスポンシブ対応
- **ユーザーはPC表示を優先して編集することが多い**
- PC向けの編集によりSP（スマートフォン）側でレイアウトが崩れる場合：
  - **AIが判断してSP側のみ調整を加えてOK**
  - PC側の編集内容は維持しつつ、SP側にメディアクエリで対応
  - 例：PC側でmargin/paddingを調整→SP側で適切な値に調整
  - 例：PC側でfont-sizeを変更→SP側で読みやすいサイズに調整

## 実装優先順位
1. **Figmaデザインの正確な再現**（最優先）
2. **ユーザーの意図的な編集内容の維持**
3. **レスポンシブ対応**
4. **パフォーマンス最適化**

## Webpack設定

### エントリーポイント
- `./src/js/common.js`

### 出力先
- JS: `dist/assets/js/bundle.js`
- CSS: `dist/assets/css/style.css`

### ローダー設定
- SCSS → CSS (sass-loader, postcss-loader, css-loader)
- Autoprefixer適用
- ソースマップ生成

## Gulp設定（画像処理）

### 処理内容
- `src/img/**/*` → `dist/assets/img/` に変換
- WebP形式に変換（quality: 70）
- 変更ファイルのみ処理（増分処理）

## BrowserSync設定

### 基本設定
- ベースディレクトリ: `./dist`
- インデックスファイル: `index.html`
- 監視対象: `./dist/**/*.{css,js,html}`

## 新規プロジェクト作成時の手順

1. **ディレクトリ構造作成**
2. **package.json設定** - 上記パッケージ構成を参考
3. **webpack.config.js作成** - 上記設定を適用
4. **gulpfile.js作成** - 画像処理設定
5. **server.js作成** - BrowserSync設定
6. **src/scss/style.scss作成** - SCSS構成
7. **src/js/common.js作成** - JSエントリーポイント
8. **README.md作成** - セットアップ手順記載

## 注意事項

- Node.js Legacy OpenSSL Provider使用（`NODE_OPTIONS='--openssl-legacy-provider'`）
- 画像は自動でWebP変換される
- すべてのプロセスはwatch モードで動作
- ファイル変更時の自動リロード対応
- **PC-first開発必須**: PCスタイルを先に書き、SP対応は `@include mq {}` で直下に記述
- SCSSファイルは自動的にCSSにコンパイルされる（手動でCSSを編集しない）

## 推奨開発環境

- Node.js 14系以上
- NPM 6系以上
- モダンブラウザでの動作確認
- VS Code / Cursor での開発 