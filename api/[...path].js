const BACKEND_URL = (process.env.BACKEND_URL || "http://82.112.234.108:3005").replace(/\/$/, "");
const FORWARD_REQUEST_HEADERS = ["content-type", "authorization", "accept"];
const FORWARD_RESPONSE_HEADERS = ["content-type", "content-disposition"];
const readBody = (req) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
module.exports = async (req, res) => {
  try {
    const headers = {};
    FORWARD_REQUEST_HEADERS.forEach((name) => {
      if (req.headers[name]) headers[name] = req.headers[name];
    });
    const hasBody = !["GET", "HEAD"].includes(req.method);
    const targetPath = req.url.startsWith("/api")
      ? req.url
      : `/api${req.url.startsWith("/") ? req.url : `/${req.url}`}`;
    const response = await fetch(`${BACKEND_URL}${targetPath}`, {
      method: req.method,
      headers,
      body: hasBody ? await readBody(req) : undefined
    });
    res.statusCode = response.status;
    FORWARD_RESPONSE_HEADERS.forEach((name) => {
      const value = response.headers.get(name);
      if (value) res.setHeader(name, value);
    });
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    res.statusCode = 502;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ message: "Could not reach the API server" }));
  }
};
