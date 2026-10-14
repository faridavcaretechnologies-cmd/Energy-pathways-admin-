const { createProxyMiddleware } = require("http-proxy-middleware");
const BACKEND_URL = process.env.BACKEND_URL || "http://82.112.234.108:3005";
module.exports = function (app) {
  app.use(
    "/api",
    createProxyMiddleware({
      target: BACKEND_URL,
      changeOrigin: true,
      onProxyReq: (proxyReq) => {
        proxyReq.removeHeader("origin");
        proxyReq.removeHeader("referer");
      }
    })
  );
};
