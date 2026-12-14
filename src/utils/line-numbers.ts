import type { ShikiConfig } from "astro";

type ShikiTransformer = NonNullable<ShikiConfig["transformers"]>[number];

/** Adds line number attributes to fenced code blocks marked with `showLineNumbers`. */
export const transformerLineNumbers: ShikiTransformer = {
  name: "line-numbers",
  code(node) {
    if (!this.options.meta?.__raw?.split(/\s+/).includes("showLineNumbers")) return;

    const lineCount = node.children.filter((child) => child.type === "element").length;
    node.properties["data-line-numbers"] = "";
    node.properties["data-line-numbers-max-digits"] = String(lineCount).length;
  },
};
