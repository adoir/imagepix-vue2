# imagepix-vue2

Vue 2 向け Imagepix コンポーネントライブラリ。`ImagepixPicture` コンポーネント単体を提供する。

## コマンド

```bash
npm run build   # Rollup でビルド (dist/ に ESM/CJS を出力)
npm test        # Jest でテスト実行
```

## 構成

- `components/ImagepixPicture.vue` — コンポーネント本体
- `src/index.ts` — エントリーポイント（`install` を付与してプラグインとして使えるようにしている）
- `dist/` — ビルド成果物（ESM: `imagepix-vue2.esm.js`、CJS: `imagepix-vue2.cjs.js`）
- `tests/` — Jest + `@vue/test-utils` によるテスト

## インストール方法

npm の GitHub 参照でバージョンタグを指定してインストールする。

```bash
npm install github:adoir/imagepix-vue2#v1.0.0
```

## テスト

`IMAGEPIX_SUBDOMAIN` 環境変数を `test` にセットして Jest を実行する（`tests/setup.js` で設定済み）。テストは `@vue/test-utils` の `shallowMount` を使用。`tests/setup.js` では `@vue/composition-api` のグローバル登録も行っている。

## ビルド

Rollup で ESM と CJS の 2 形式を出力する。Vue と `@vue/composition-api` は external 扱い（バンドルに含めない）。
