# imagepix-vue2

Vue 2 向け [Imagepix](https://github.com/vook/imagepix) コンポーネントライブラリです。WebP と JPEG の自動切り替え、2x Retina 対応、リサイズモードの指定などをサポートする `<ImagepixPicture>` コンポーネントを提供します。

## インストール

```bash
npm install github:adoir/imagepix-vue2#v1.0.0
```

### ピアデペンデンシー

```bash
npm install vue@^2.6.11 @vue/composition-api@^1.2.4
```

## セットアップ

### グローバル登録

```js
import Vue from 'vue'
import VueCompositionAPI from '@vue/composition-api'
import ImagepixPicture from 'imagepix-vue2'

Vue.use(VueCompositionAPI)
Vue.use(ImagepixPicture)
```

### ローカル登録

```js
import { ImagepixPicture } from 'imagepix-vue2'

export default {
  components: { ImagepixPicture }
}
```

## 使い方

```vue
<ImagepixPicture
  url="/images/photo.jpg"
  :width="800"
  :height="600"
  alt="サンプル画像"
/>
```

## Props

| Prop | 型 | デフォルト | 必須 | 説明 |
|------|------|---------|------|------|
| `url` | `String` | — | ✓ | 元画像のパスまたは URL |
| `width` | `Number` | — | ✓ | 表示幅 (px) |
| `height` | `Number` | — | ✓ | 表示高さ (px) |
| `alt` | `String` | — | ✓ | img 要素の alt テキスト |
| `type` | `'fit' \| 'fill' \| 'fill_pad'` | `'fit'` | | リサイズモード |
| `gravity` | `Gravity` | `'c'` | | トリミング基準位置 (`fill` / `fill_pad` 時) |
| `background` | `String` | `'transparent'` | | 背景色 (`fill_pad` 時) |
| `quality` | `Number` | `90` | | 出力品質 (1–100) |
| `scale` | `Number` | `1` | | img の width/height 属性に掛けるスケール係数 |

### リサイズモード

| 値 | 説明 |
|----|------|
| `fit` | アスペクト比を保ったまま指定サイズに収める |
| `fill` | 指定サイズにトリミングして埋める |
| `fill_pad` | アスペクト比を保ちつつ余白を背景色で埋める |

## 開発

```bash
# ビルド
npm run build

# テスト
npm test
```

## ライセンス

MIT
