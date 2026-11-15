const snippets = {
  growing: `.box::before, .box::after {
  content: "";
  position: absolute;
  width: 17px;
  height: 17px;
  border: 2px solid #00bfff;
  transition: width .45s ease, height .45s ease;
}
.box:hover::before,
.box:hover::after {
  width: 100%;
  height: 100%;
}`,
  rotating: `.box::before {
  content: "";
  position: absolute;
  inset: -80%;
  background: conic-gradient(
    #22d3ee, #8b5cf6, transparent
  );
  animation: spin 3s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}`,
  pulsing: `.box::before, .box::after {
  content: "";
  position: absolute;
  width: 19px;
  height: 19px;
  border: 2px solid #ff9d32;
  animation: pulse 1.6s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.35); opacity: .4; }
}`,
  diagonal: `.box::before, .box::after {
  content: "";
  position: absolute;
  width: 19px;
  height: 19px;
  border-top: 1px solid #16a34a;
  border-left: 1px solid #16a34a;
  animation: diagonal 2s ease-in-out infinite;
}
@keyframes diagonal {
  0%, 100% { opacity: .3; }
  50% { opacity: 1; transform: translate(7px, 7px) rotate(45deg); }
}`,
  neon: `.box::before, .box::after {
  content: "";
  position: absolute;
  width: 22px;
  height: 22px;
  border: 3px solid #f3f7ff;
  filter: drop-shadow(0 0 5px #fff)
          drop-shadow(0 0 10px #a8c9ff);
  animation: neon 1.6s linear infinite alternate;
}
@keyframes neon {
  from { opacity: .45; }
  to { opacity: 1; }
}`
};

document.querySelectorAll(".copy").forEach(button => {
  button.addEventListener("click", async () => {
    const code = snippets[button.dataset.copy];
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(code);
      button.textContent = "Copied!";
    } catch {
      button.textContent = "Copy blocked";
    }
    setTimeout(() => button.textContent = original, 1200);
  });
});
