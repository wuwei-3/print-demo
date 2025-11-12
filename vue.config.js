const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  publicPath: "./",
  transpileDependencies: true,
  lintOnSave: false,
  devServer: {
    port: 8020,
    //本地测试使用的跨域
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
  // 子应用第二步
  configureWebpack: {
    output: {
      library: `childrenApplication2`,
      libraryTarget: "umd", // 把微应用打包成 umd 库格式
    },
  },
});
