const observer = new MutationObserver(() => {
  const skipButton = document.querySelector(".ytp-ad-skip-button");
  if (skipButton) {
    skipButton.click();
    console.log("⏩ Skipped ad!");
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
