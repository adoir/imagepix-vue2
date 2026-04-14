import Component from '../components/ImagepixPicture.vue'

;(Component as any).install = (Vue: any) => {
  Vue.component('ImagepixPicture', Component)
}

export { Component as ImagepixPicture }
export default Component
