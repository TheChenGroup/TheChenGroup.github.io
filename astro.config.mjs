// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import { unified } from "@astrojs/markdown-remark";

import rehypeExternalLinks from "rehype-external-links";
import Icons from "unplugin-icons/vite";
import mdx from "@astrojs/mdx";
import remarkSmartypants from "remark-smartypants";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Inter",
      cssVariable: "--font-inter",
      options: {
        variants: [
          {
            src: ["@fontsource/inter/files/inter-latin-400-normal.woff2"],
            weight: "400",
            style: "normal",
          },
          {
            src: ["@fontsource/inter/files/inter-latin-500-normal.woff2"],
            weight: "500",
            style: "normal",
          },
          {
            src: ["@fontsource/inter/files/inter-latin-600-normal.woff2"],
            weight: "600",
            style: "normal",
          },
          {
            src: ["@fontsource/inter/files/inter-latin-700-normal.woff2"],
            weight: "700",
            style: "normal",
          },
          {
            src: ["@fontsource/inter/files/inter-latin-400-italic.woff2"],
            weight: "400",
            style: "italic",
          },
        ],
      },
    },
  ],
  integrations: [mdx()],
  security: {
    csp: true,
  },
  markdown: {
    processor: unified({
      syntaxHighlight: false,
      remarkPlugins: [
        // dashes limilar to LaTeX
        // @ts-ignore
        [remarkSmartypants, { dashes: "oldschool" }],
        remarkMath,
      ],
      rehypePlugins: [[rehypeExternalLinks, { target: "_blank" }], rehypeKatex],
    }),
  },
  vite: {
    plugins: [
      Icons({
        compiler: "astro",
      }),
    ],
  },
});
