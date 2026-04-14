module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.vue$': '@vue/vue2-jest',
    '^.+\\.(js|ts)$': 'babel-jest'
  },
  moduleFileExtensions: ['ts', 'js', 'vue', 'json'],
  setupFiles: ['./tests/setup.js']
}
