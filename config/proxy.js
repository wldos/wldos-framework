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
