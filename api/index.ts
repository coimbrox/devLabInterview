// Função serverless da Vercel — adapta o req/res do Node ao handler `fetch`
// (Web) do TanStack Start. `apps/web/dist/server/server.js` é gerado por
// `bun run build`. Fica na raiz porque a Vercel exige `api/` na raiz do deploy.
// @ts-nocheck
export const config = { runtime: "nodejs" };

const serverPromise = import("../apps/web/dist/server/server.js");

export default async function handler(req, res) {
  const { default: server } = await serverPromise;

  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
  const url = `${proto}://${host}${req.url}`;

  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (Array.isArray(v)) v.forEach((vv) => headers.append(k, vv));
    else if (v != null) headers.set(k, v);
  }

  let body;
  if (req.method !== "GET" && req.method !== "HEAD") {
    body = await new Promise((resolve) => {
      const chunks = [];
      req.on("data", (c) => chunks.push(c));
      req.on("end", () => resolve(Buffer.concat(chunks)));
      req.on("error", () => resolve(undefined));
    });
  }

  const webRes = await server.fetch(new Request(url, { method: req.method, headers, body }));

  res.statusCode = webRes.status;
  webRes.headers.forEach((value, key) => res.setHeader(key, value));

  if (webRes.body) {
    const reader = webRes.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
  }
  res.end();
}
