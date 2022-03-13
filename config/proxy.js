/**
 * 在生产环境 代理是无法生效的，所以这里没有生产环境的配置
 * The agent cannot take effect in the production environment
 * so there is no configuration of the production environment
 * For details, please see
 * https://pro.ant.design/docs/deploy
 */

export default {
  dev: {
      '/wldos/' : {
          target: 'http://192.168.1.23:8080/wldos',
          changeOrigin: true,
          pathRewrite: {
              '^/wldos/' : '',
          },
      },
  },
  test: {
    '/api/': {
      target: 'http://localhost:8000',
      changeOrigin: true,
      pathRewrite: {
        '^': '',
      },
    },
  },
  pre: {
      '/gateway/wldos': {
          target: 'http://localhost:8080/gateway/wldos',
          changeOrigin: true,
          pathRewrite: {
              '^/gateway/wldos': '',
          },
      },
  },
};
