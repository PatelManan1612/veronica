import { platformIdentity } from "../config/identity.js";

export function handleHealthRequest(request: Request): Response {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not supported", {
      status: 405,
      headers: { Allow: "GET, HEAD" },
    });
  }
  const body = { status: "ok", ...platformIdentity };
  if (request.method === "HEAD") {
    return new Response(null, { status: 200 });
  }
  return Response.json(body);
}
