<template lang="pug">
picture
  source(:srcset="`${webpUrl}, ${webp2xUrl} 2x`" type="image/webp")
  source(:srcset="`${fallbackUrl}, ${fallback2xUrl} 2x`")
  img(:src="fallbackUrl" :width="width * scale" :height="height * scale" loading="lazy" :alt="alt")
</template>

<script lang="ts">
import { defineComponent, PropType, computed } from '@vue/composition-api'
import {
  OutputFormat,
  Gravity,
  getResizeToFitUrl,
  getResizeToFillUrl,
  getResizeToFillPadUrl
} from '@imagepix/client'

export default defineComponent({
  props: {
    type: {
      type: String as PropType<'fit' | 'fill' | 'fill_pad'>,
      default: 'fit'
    },
    url: {
      type: String,
      required: true
    },
    width: {
      type: Number,
      required: true
    },
    height: {
      type: Number,
      required: true
    },
    gravity: {
      type: String as PropType<Gravity>,
      default: 'c' as Gravity
    },
    background: {
      type: String,
      default: 'transparent'
    },
    quality: {
      type: Number,
      default: 90
    },
    scale: {
      type: Number,
      default: 1
    },
    alt: {
      type: String,
      required: true
    }
  },
  setup(props) {
    const { type, width, height, gravity, background, quality } = props

    let path: string
    try {
      path = new URL(props.url).pathname.replace(/^\//, '')
    } catch {
      path = props.url.replace(/^\//, '')
    }
    const url = (format: OutputFormat, width: number, height: number) => {
      switch (type) {
        case 'fit':
          return getResizeToFitUrl(path, { width, height, format, quality })
        case 'fill':
          return getResizeToFillUrl(path, {
            width,
            height,
            gravity,
            format,
            quality
          })
        case 'fill_pad':
          return getResizeToFillPadUrl(path, {
            width,
            height,
            gravity,
            background,
            format,
            quality
          })
      }
    }

    const webpUrl = computed(() => url('webp', width, height))
    const webp2xUrl = computed(() => url('webp', width * 2, height * 2))
    const fallbackUrl = computed(() => url('jpeg', width, height))
    const fallback2xUrl = computed(() => url('jpeg', width * 2, height * 2))

    return {
      webpUrl,
      webp2xUrl,
      fallbackUrl,
      fallback2xUrl
    }
  }
})
</script>
