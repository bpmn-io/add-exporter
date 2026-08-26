import bpmnIoPlugin from 'eslint-plugin-bpmn-io';

const files = {
  ignored: [
    'coverage',
    'dist'
  ],
  build: [
    'karma.conf.js'
  ],
  source: [
    'add-exporter.js',
    'index.js'
  ],
  test: [
    'test/**/*.js'
  ]
};

export default [
  {
    ignores: files.ignored
  },
  ...bpmnIoPlugin.configs.node.map(config => ({
    ...config,
    files: files.build,
    languageOptions: {
      ...config.languageOptions,
      sourceType: 'commonjs'
    }
  })),
  ...bpmnIoPlugin.configs.browser.map(config => ({
    ...config,
    files: [ ...files.source, ...files.test ]
  })),
  ...bpmnIoPlugin.configs.esm.map(config => ({
    ...config,
    files: [ ...files.source, ...files.test ]
  })),
  ...bpmnIoPlugin.configs.mocha.map(config => ({
    ...config,
    files: files.test
  }))
];
