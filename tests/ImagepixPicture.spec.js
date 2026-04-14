import { shallowMount } from '@vue/test-utils'
import ImagepixPicture from '../components/ImagepixPicture.vue'

const BASE_URL = 'https://test.imagepix.app'
const IMAGE_URL = 'https://example.com/images/photo.jpg'
const PATH = 'images/photo.jpg'

const mountComponent = (props) =>
  shallowMount(ImagepixPicture, {
    propsData: {
      url: IMAGE_URL,
      width: 300,
      height: 200,
      alt: 'test image',
      ...props
    }
  })

describe('ImagepixPicture', () => {
  describe('HTML structure', () => {
    it('renders a picture element', () => {
      const wrapper = mountComponent()
      expect(wrapper.element.tagName).toBe('PICTURE')
    })

    it('renders two source elements and one img element', () => {
      const wrapper = mountComponent()
      expect(wrapper.findAll('source')).toHaveLength(2)
      expect(wrapper.findAll('img')).toHaveLength(1)
    })

    it('first source has type image/webp', () => {
      const wrapper = mountComponent()
      const sources = wrapper.findAll('source')
      expect(sources.at(0).attributes('type')).toBe('image/webp')
    })

    it('second source has no type attribute (fallback)', () => {
      const wrapper = mountComponent()
      const sources = wrapper.findAll('source')
      expect(sources.at(1).attributes('type')).toBeUndefined()
    })

    it('img has loading="lazy"', () => {
      const wrapper = mountComponent()
      expect(wrapper.find('img').attributes('loading')).toBe('lazy')
    })
  })

  describe('img attributes', () => {
    it('sets alt attribute', () => {
      const wrapper = mountComponent({ alt: 'a cat photo' })
      expect(wrapper.find('img').attributes('alt')).toBe('a cat photo')
    })

    it('sets width and height from props', () => {
      const wrapper = mountComponent({ width: 640, height: 480 })
      const img = wrapper.find('img')
      expect(img.attributes('width')).toBe('640')
      expect(img.attributes('height')).toBe('480')
    })

    it('multiplies dimensions by scale', () => {
      const wrapper = mountComponent({ width: 300, height: 200, scale: 2 })
      const img = wrapper.find('img')
      expect(img.attributes('width')).toBe('600')
      expect(img.attributes('height')).toBe('400')
    })

    it('sets img src to the fallback (jpeg) URL', () => {
      const wrapper = mountComponent({ width: 300, height: 200 })
      const expected = `${BASE_URL}/fit/300/200/jpeg/90/${PATH}`
      expect(wrapper.find('img').attributes('src')).toBe(expected)
    })
  })

  describe('type="fit" (default)', () => {
    it('generates fit webp srcset with 1x and 2x', () => {
      const wrapper = mountComponent({ width: 300, height: 200 })
      const expected = [
        `${BASE_URL}/fit/300/200/webp/90/${PATH}`,
        `${BASE_URL}/fit/600/400/webp/90/${PATH} 2x`
      ].join(', ')
      expect(wrapper.findAll('source').at(0).attributes('srcset')).toBe(expected)
    })

    it('generates fit jpeg srcset with 1x and 2x', () => {
      const wrapper = mountComponent({ width: 300, height: 200 })
      const expected = [
        `${BASE_URL}/fit/300/200/jpeg/90/${PATH}`,
        `${BASE_URL}/fit/600/400/jpeg/90/${PATH} 2x`
      ].join(', ')
      expect(wrapper.findAll('source').at(1).attributes('srcset')).toBe(expected)
    })
  })

  describe('type="fill"', () => {
    it('generates fill webp srcset with gravity center', () => {
      const wrapper = mountComponent({ type: 'fill', width: 300, height: 200 })
      const expected = [
        `${BASE_URL}/fill/300/200/c/webp/90/${PATH}`,
        `${BASE_URL}/fill/600/400/c/webp/90/${PATH} 2x`
      ].join(', ')
      expect(wrapper.findAll('source').at(0).attributes('srcset')).toBe(expected)
    })

    it('generates fill jpeg srcset with gravity center', () => {
      const wrapper = mountComponent({ type: 'fill', width: 300, height: 200 })
      const expected = [
        `${BASE_URL}/fill/300/200/c/jpeg/90/${PATH}`,
        `${BASE_URL}/fill/600/400/c/jpeg/90/${PATH} 2x`
      ].join(', ')
      expect(wrapper.findAll('source').at(1).attributes('srcset')).toBe(expected)
    })
  })

  describe('type="fill_pad"', () => {
    it('generates fill_pad webp srcset with transparent background', () => {
      const wrapper = mountComponent({ type: 'fill_pad', width: 300, height: 200 })
      const expected = [
        `${BASE_URL}/fill_pad/300/200/c/transparent/webp/90/${PATH}`,
        `${BASE_URL}/fill_pad/600/400/c/transparent/webp/90/${PATH} 2x`
      ].join(', ')
      expect(wrapper.findAll('source').at(0).attributes('srcset')).toBe(expected)
    })

    it('generates fill_pad jpeg srcset with transparent background', () => {
      const wrapper = mountComponent({ type: 'fill_pad', width: 300, height: 200 })
      const expected = [
        `${BASE_URL}/fill_pad/300/200/c/transparent/jpeg/90/${PATH}`,
        `${BASE_URL}/fill_pad/600/400/c/transparent/jpeg/90/${PATH} 2x`
      ].join(', ')
      expect(wrapper.findAll('source').at(1).attributes('srcset')).toBe(expected)
    })
  })

  describe('URL path extraction', () => {
    it('extracts path from the url prop', () => {
      const wrapper = mountComponent({ url: 'https://s3.amazonaws.com/bucket/uploads/image.png' })
      const src = wrapper.find('img').attributes('src')
      expect(src).toContain('bucket/uploads/image.png')
    })
  })
})
