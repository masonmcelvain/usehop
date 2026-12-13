import { defineConfig } from "cf/config";

export default defineConfig({
   worker: {
      name: "usehop",
      compatibilityDate: "2026-12-12",
      domains: ["usehop.app"],
      // Off by default once a Worker has domains. Builds need it for branch
      // Preview URLs on workers.dev.
      previewUrls: true,
   },
});
