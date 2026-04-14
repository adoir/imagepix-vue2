import vue from 'rollup-plugin-vue'
import { babel } from '@rollup/plugin-babel'
import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'

const external = ['vue', '@vue/composition-api']
const plugins = [
  resolve(),
  commonjs(),
  vue({ css: false }),
  babel({
    babelHelpers: 'bundled',
    extensions: ['.js', '.ts', '.vue'],
    presets: [['@babel/preset-typescript']]
  })
]

export default [
  {
    input: 'src/index.ts',
    output: { file: 'dist/imagepix-vue2.esm.js', format: 'esm' },
    external,
    plugins
  },
  {
    input: 'src/index.ts',
    output: { file: 'dist/imagepix-vue2.cjs.js', format: 'cjs', exports: 'named' },
    external,
    plugins
  }
]
