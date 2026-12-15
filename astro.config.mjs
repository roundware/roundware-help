// @ts-check
// help.roundware.app. Page addresses are what the Admin links to, so once
// one is in use, keep it (or add a redirect in netlify.toml).
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://help.roundware.app",
  integrations: [
    starlight({
      title: "Roundware Help",
      logo: { src: "./src/assets/roundware-r.png", alt: "" },
      favicon: "/favicon.ico",
      customCss: ["./src/styles/custom.css"],
      sidebar: [
        {
          label: "Getting started",
          items: [
            "start/finding-your-way-around",
            "start/creating-your-first-project",
            "start/tags-filters-and-menus",
            "start/managing-contributions",
            "start/playback",
            "start/look-and-feel",
            "start/publishing",
          ],
        },
        {
          label: "How Roundware works",
          items: [
            "concepts/projects",
            "concepts/contributions-and-speakers",
            "concepts/tags",
            "concepts/playback",
            "concepts/test-and-live",
            "concepts/participants",
            "concepts/languages",
          ],
        },
        {
          label: "How to…",
          items: [
            { label: "Content", items: ["guides/bulk-upload", "guides/notifications"] },
            { label: "Launch", items: ["guides/custom-url", "guides/embed", "guides/versions"] },
            { label: "Organization", items: ["guides/team", "guides/plan"] },
          ],
        },
        { label: "For developers", items: ["developers/api"] },
      ],
    }),
  ],
});
