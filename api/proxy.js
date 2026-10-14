const BACKEND_URL = (process.env.BACKEND_URL || "http://82.112.234.108:3005").replace(/\/$/, "");

const readBody = (req) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });

module.exports = async (req, res) => {
  try {
    const targetPath = `/api${req.url.startsWith("/") ? req.url : `/${req.url}`}`;
    const hasBody = !["GET", "HEAD"].includes(req.method);
    
    const headers = {
      "content-type": req.headers["content-type"] || "application/json",
      "host": new URL(BACKEND_URL).host,
    };
    if (req.headers["authorization"]) {
      headers["authorization"] = req.headers["authorization"];
    }

    const response = await fetch(`${BACKEND_URL}${targetPath}`, {
      method: req.method,
      headers,
      body: hasBody ? await readBody(req) : undefined,
    });

    res.statusCode = response.status;
    const ct = response.headers.get("content-type");
    if (ct) res.setHeader("content-type", ct);
    const cd = response.headers.get("content-disposition");
    if (cd) res.setHeader("content-disposition", cd);
    
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    res.statusCode = 502;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ message: "Could not reach the API server", error: error.message }));
  }
};
