/* eslint-disable @typescript-eslint/no-var-requires */
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function setupProxy(app) {
  app.use(
    '/forbes',
    createProxyMiddleware({
      target: 'https://www.forbes.com',
      changeOrigin: true,
      secure: true,
      pathRewrite(path) {
        if (path.startsWith('/forbes/')) return path.replace(/^\/forbes/, '/forbesapi');
        return `/forbesapi${path}`;
      },
      on: {
        proxyReq(proxyReq) {
          proxyReq.setHeader('referer', 'https://www.forbes.com/30-under-30/2025/ai');
          proxyReq.setHeader(
            'user-agent',
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
          );
          proxyReq.setHeader('accept', 'application/json,text/plain,*/*');
        },
      },
    }),
  );

  app.use(
    '/bacon',
    createProxyMiddleware({
      target: 'https://bacon.forbes.com',
      changeOrigin: true,
      secure: true,
      pathRewrite(path) {
        return path.startsWith('/bacon/') ? path.replace(/^\/bacon/, '') : path;
      },
      on: {
        proxyReq(proxyReq) {
          proxyReq.setHeader('referer', 'https://www.forbes.com/30-under-30/2025/ai');
          proxyReq.setHeader(
            'user-agent',
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
          );
          proxyReq.setHeader('accept', 'application/json,text/plain,*/*');
        },
      },
    }),
  );
};
