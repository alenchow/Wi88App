export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/sitemap.xml/") {
      url.pathname = "/sitemap.xml";
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);

    if (response.status !== 404) {
      return response;
    }

    url.pathname = "/";
    url.search = "";

    return Response.redirect(url.toString(), 302);
  },
};
