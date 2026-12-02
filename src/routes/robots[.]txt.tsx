import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () => {
        const body = [
          "User-agent: *",
          "Allow: /",
          "Disallow: /admin",
          "",
          "Sitemap: https://veepeeengr.com/sitemap-index.xml",
          "Sitemap: https://veepeeengr.com/sitemap.xml",
          "Sitemap: https://veepeeengr.com/sitemap-catalogue.xml",
          "Sitemap: https://veepeeengr.com/sitemap-services.xml",
          "",
        ].join("\n");
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
