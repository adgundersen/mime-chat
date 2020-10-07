const path = require("path");
const WasmPackPlugin = require("@wasm-tool/wasm-pack-plugin");
const OptimizeWasmPlugin = require("optimize-wasm-webpack-plugin");

module.exports = {
  lintOnSave: false,
  configureWebpack: {
    optimization: {
      minimizer: [new OptimizeWasmPlugin()]
    },
    plugins: [
      new WasmPackPlugin({
        crateDirectory: path.resolve(__dirname, "crate")
      })
    ]
  },
  pluginOptions: {
    electronBuilder: {
      preload: "src/preload.ts"
    }
  }
};
