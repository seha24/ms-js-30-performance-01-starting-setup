const path = require('path');
const CleanPlugin = require('clean-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: {
    // shop: './src/non-optimized/shop.js',
    shop: './src/optimized/shop.js',
  },

  target: 'browserslist',
  output: {
    // filename: '[name].[contenthash].js',
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist', 'assets', 'scripts'),
    publicPath: 'assets/scripts/',
  },
  devtool: 'cheap-source-map',
  // devtool: 'source-map',
  // devtool: false,
  module: {
    rules: [
      {
        test: /\.(?:js|mjs|cjs)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [['@babel/preset-env', { useBuiltIns: 'usage', corejs: { version: 3 } }]],
          },
        },
      },
    ],
  },

  plugins: [new CleanPlugin.CleanWebpackPlugin()],
};
