// Builds cytoscape-fcose.mjs, the ES module build that the "import"
// condition of the "exports" map in package.json points at. webpack.config.js
// builds the UMD build, cytoscape-fcose.js, which "main" and the "require"
// condition point at. cose-base stays an external dependency, as in the
// production UMD build.
//
// Rollup rather than webpack keeps the output free of a bundler runtime, so it
// stays plain ES5 apart from its import and export.
// @rollup/plugin-commonjs keeps its default strictRequires: true, so CommonJS
// initialisation order stays as it was.
import commonjs from '@rollup/plugin-commonjs';
import { babel } from '@rollup/plugin-babel';

export default {
  input: 'src/index.js',
  external: ['cose-base'],
  output: {
    file: 'cytoscape-fcose.mjs',
    format: 'es',
    generatedCode: 'es5',
  },
  plugins: [commonjs(), babel({ babelHelpers: 'bundled' })],
};
