/**
 * 在生产环境 代理是无法生效的，所以这里没有生产环境的配置，生产环境需要在nginx或apache虚拟主机配置中配置和这里对应的反向代理
 * The agent cannot take effect in the production environment
 * so there is no configuration of the production environment
 * For details, please see
 * https://pro.ant.design/docs/deploy
 */

export default {
  dev: {
      '/wldos/' : {
          target: 'http://localhost:8080/wldos',
          changeOrigin: true,
          pathRewrite: {
              '^/wldos/' : '',
          },
      },
    '/store/' : {
      target: 'http://localhost:8080/store',
      changeOrigin: true,
      pathRewrite: {
        '^/store/' : '',
      },
    },
    '/doc/' : {
      target: 'http://localhost:8080/doc',
      changeOrigin: true,
      pathRewrite: {
        '^/doc/' : '',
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
      '/wldos': {
          target: 'http://localhost:8080/wldos',
          changeOrigin: true,
          pathRewrite: {
              '^/wldos': '',
          },
      },
  },
};
