import { defineConfig } from "cf/config";

export default defineConfig({
   worker: {
      name: "usehop",
      compatibilityDate: "2026-12-12",
      domains: ["usehop.app"],
   },
});
