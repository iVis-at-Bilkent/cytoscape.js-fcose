const path = require('path');
const pkg = require('./package.json');
const camelcase = require('camelcase');
const process = require('process');
const webpack = require('webpack');
const env = process.env;
const NODE_ENV = env.NODE_ENV;
const MIN = env.MIN;
const PROD = NODE_ENV === 'production';

let config = {
  devtool: PROD ? false : 'inline-source-map',
  entry: './src/index.js',
  output: {
    path: path.join( __dirname ),
    filename: pkg.name + '.js',
    library: camelcase( pkg.name ),
    libraryTarget: 'umd',
    globalObject: 'this',
    // Keep the UMD build ES5, as it has been. A target array such as
    // ['web', 'es5'] would do the same, but stops webpack-dev-server 3
    // from injecting its client, which only accepts a plain 'web' target.
    environment: {
      arrowFunction: false,
      asyncFunction: false,
      bigIntLiteral: false,
      const: false,
      destructuring: false,
      dynamicImport: false,
      forOf: false,
      methodShorthand: false,
      globalThis: false,
      module: false,
      optionalChaining: false,
      templateLiteral: false
    }
  },
  module: {
    rules: [
      { test: /\.js$/, exclude: /node_modules/, use: 'babel-loader' }
    ]
  },
  optimization: {
    minimize: MIN ? true : false,
  },
  externals: PROD ? { 
    'cose-base': {
      commonjs2: 'cose-base',
      commonjs: 'cose-base',
      amd: 'cose-base',
      root: 'coseBase'
    } 
  } : {}
};

module.exports = config;
