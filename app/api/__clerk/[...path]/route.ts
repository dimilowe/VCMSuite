import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const CLERK_FRONTEND_API = "https://frontend-api.clerk.dev";
const CLERK_PROXY_PREFIX = "/api/__clerk";

async function proxyClerkRequest(request: NextRequest): Promise<Response> {
  if (process.env.NODE_ENV !== "production") {
    return NextResponse.json({ error: "The Clerk proxy is only available in production." }, { status: 404 });
  }

  const secretKey = process.env.CLERK_SECRET_KEY;
  if (!secretKey) {
    console.error("[auth] Clerk proxy is missing its server key.");
    return NextResponse.json({ error: "Authentication proxy is not configured." }, { status: 503 });
  }

  const path = request.nextUrl.pathname.slice(CLERK_PROXY_PREFIX.length);
  const upstreamUrl = `${CLERK_FRONTEND_API}${path}${request.nextUrl.search}`;
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim()
    || request.headers.get("host");
  const forwardedProtocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";

  if (!forwardedHost) {
    return NextResponse.json({ error: "Unable to resolve the public host." }, { status: 400 });
  }

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("connection");
  headers.delete("content-length");
  headers.delete("accept-encoding");
  headers.set("Clerk-Proxy-Url", `${forwardedProtocol}://${forwardedHost}${CLERK_PROXY_PREFIX}`);
  headers.set("Clerk-Secret-Key", secretKey);

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwardedFor) headers.set("X-Forwarded-For", forwardedFor);

  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const upstream = await fetch(upstreamUrl, {
    method: request.method,
    headers,
    body: hasBody ? await request.arrayBuffer() : undefined,
    redirect: "manual",
    cache: "no-store",
  });

  const responseHeaders = new Headers(upstream.headers);
  for (const header of ["connection", "keep-alive", "transfer-encoding", "content-encoding", "content-length"]) {
    responseHeaders.delete(header);
  }

  const bodyless = request.method === "HEAD" || upstream.status < 200 || upstream.status === 204 || upstream.status === 304;
  const body = bodyless ? null : await upstream.arrayBuffer();
  if (body) responseHeaders.set("content-length", String(body.byteLength));

  return new Response(body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}

export {
  proxyClerkRequest as GET,
  proxyClerkRequest as POST,
  proxyClerkRequest as PUT,
  proxyClerkRequest as PATCH,
  proxyClerkRequest as DELETE,
  proxyClerkRequest as OPTIONS,
  proxyClerkRequest as HEAD,
};
