import { VueConstructor } from 'vue'

declare const ImagepixPicture: VueConstructor & {
  install(vue: VueConstructor): void
}

export { ImagepixPicture }
export default ImagepixPicture
