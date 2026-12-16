const API_ORIGIN = "https://tk777-api.dhmatelecom.workers.dev";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Keep the existing API and D1 database on the dedicated tk777-api Worker.
    // Forward the original method, headers, query string, authorization token and body.
    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      const upstreamUrl = new URL(url.pathname + url.search, API_ORIGIN);
      const upstreamRequest = new Request(upstreamUrl.toString(), request);
      return fetch(upstreamRequest);
    }

    // Serve the website's static files from the Cloudflare Pages asset binding.
    return env.ASSETS.fetch(request);
  }
};
