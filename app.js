/*SELETORES */
const form = document.getElementById("searchForm");
const input = document.getElementById("q");
const luckyBtn = document.getElementById("luckyBtn");

/*FUNCOES */
function goSearch(query) {
  const q = (query ?? "").trim();
  if (!q) {
    input.focus();
    return;
  }
  window.location.href = `https://www.google.com/search?q=${encodeURIComponent(q)}`;
}

function goLucky(query) {
  const q = (query ?? "").trim();
  if (!q) {
    input.focus();
    return;
  }
  window.location.href = `https://www.google.com/search?btnI=I&q=${encodeURIComponent(q)}`;
}

/*EVENTOS */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  goSearch(input.value);
});

luckyBtn.addEventListener("click", () => {
  goLucky(input.value);
});

/*UX*/
window.addEventListener("load", () => {
  input.focus();
});

(function () {
  const chips = document.querySelectorAll(".chip, #btnIA");

  chips.forEach((el) => {
    el.style.willChange = "background";
    let targetDeg = 0;
    let currentDeg = 0;
    let rafId = null;

    const shortestAngle = (from, to) => {
      const delta = ((to - from + 540) % 360) - 180;
      return from + delta;
    };

    const tick = () => {
      currentDeg += (targetDeg - currentDeg) * 0.01;
      el.style.setProperty("--a", `${currentDeg}deg`);
      if (Math.abs(targetDeg - currentDeg) > 0.1) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onMove = (ev) => {
      const rect = el.getBoundingClientRect();

      const x = ev.clientX - (rect.left + rect.width / 2);
      const y = ev.clientY - (rect.top + rect.height / 2);

      let deg = Math.atan2(y, x) * (180 / Math.PI) + 90;
      if (deg < 0) deg += 360;

      targetDeg = shortestAngle(currentDeg, deg);

      if (!rafId) rafId = requestAnimationFrame(tick);

      el.classList.add("is-hot");
    };

    const onLeave = () => {
      el.classList.remove("is-hot");
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    el.addEventListener(
      "touchmove",
      (e) => {
        const t = e.touches?.[0];
        if (!t) return;
        onMove({ clientX: t.clientX, clientY: t.clientY });
      },
      { passive: true },
    );

    el.addEventListener("touchend", onLeave);
    el.addEventListener("touchcancel", onLeave);
  });
})();
