
(function () {
  // Unlocks at midnight on December 25, 2026.
  const unlockAt = new Date(2026, 11, 25, 0, 0, 0);

  const countdownPanel = document.getElementById("countdownPanel");
  const lockedPanel = document.getElementById("lockedPanel");
  const birthdayContent = document.getElementById("birthdayContent");

  function update() {
    const now = new Date();
    const diff = unlockAt - now;

    if (diff <= 0) {
      countdownPanel.classList.add("hidden");
      lockedPanel.classList.add("hidden");
      birthdayContent.style.display = "block";

      document.querySelector(".subtitle").textContent =
        "النهارده يومك… وفيه حاجة صغيرة مستنياكي 🤍";

      return;
    }

    const values = {
      days: Math.floor(diff / 86400000),
      hours: Math.floor(diff / 3600000) % 24,
      minutes: Math.floor(diff / 60000) % 60,
      seconds: Math.floor(diff / 1000) % 60
    };

    Object.entries(values).forEach(([id, value]) => {
      document.getElementById(id).textContent =
        String(value).padStart(2, "0");
    });
  }

  update();
  setInterval(update, 1000);

  document.getElementById("openBtn").addEventListener("click", function () {
    const inside = document.getElementById("giftInside");
    const opening = inside.classList.contains("hidden");

    inside.classList.toggle("hidden", !opening);
    this.textContent = opening ? "اقفلي الهدية" : "افتحي الهدية ✨";
  });

  document.getElementById("letterBtn").addEventListener("click", function () {
    const letter = document.getElementById("letter");
    const opening = letter.style.display !== "block";

    letter.style.display = opening ? "block" : "none";
    this.textContent = opening ? "اقفلي الجواب" : "افتحي جواب صغير 💌";
  });
})();
