const PORTFOLIO_ORIGIN = "https://portfolio-subpath-preview.omotech-graphic-portfolio.pages.dev";

export default {
  async fetch(request) {
    const incoming = new URL(request.url);

    if (incoming.pathname !== "/portfolio" && !incoming.pathname.startsWith("/portfolio/")) {
      return fetch(request);
    }

    const upstream = new URL(PORTFOLIO_ORIGIN);
    const strippedPath = incoming.pathname.replace(/^\/portfolio/, "") || "/";
    upstream.pathname = strippedPath;
    upstream.search = incoming.search;

    const upstreamRequest = new Request(upstream.toString(), request);
    const response = await fetch(upstreamRequest);

    const headers = new Headers(response.headers);
    headers.set("X-Omotech-Portfolio-Proxy", "1");

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};
