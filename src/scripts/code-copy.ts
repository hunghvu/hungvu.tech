const FEEDBACK_MS = 2_500;

// The wrapper keeps the button in place while the code block itself scrolls.
for (const pre of document.querySelectorAll<HTMLPreElement>("pre.astro-code")) {
  const wrapper = document.createElement("div");
  wrapper.className = "code-block";
  pre.replaceWith(wrapper);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "code-copy";
  button.textContent = "Copy";
  button.setAttribute("aria-label", "Copy code");
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(pre.querySelector("code")?.textContent ?? "");
    button.textContent = "Copied";
    setTimeout(() => (button.textContent = "Copy"), FEEDBACK_MS);
  });

  wrapper.append(pre, button);
}
