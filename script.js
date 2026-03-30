document.addEventListener("DOMContentLoaded", () => {
  const listItems = document.querySelectorAll(".chapter-list li");

  listItems.forEach((item, idx) => {
    setTimeout(() => {
      item.classList.add("revealed");
    }, idx * 90);
  });

  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\(", right: "\\)", display: false },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }
});
