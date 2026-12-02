/* 首頁第一屏的主打活動：倒數、捲動顯現保險。換主打活動時，改 START／END 和 index.html 的 #newyear 區塊。 */
(() => {
  const sec = document.getElementById("newyear");
  if (!sec) return;
  const $ = (id) => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 倒數：2027-01-01 14:00 台北時間 */
  const START = Date.parse("2027-01-01T14:00:00+08:00"), END = Date.parse("2027-01-01T17:00:00+08:00");
  const pad = (n) => String(n).padStart(2, "0");
  let timer;
  const tick = () => {
    const now = Date.now();
    if (now >= START) {
      $("nyCount").innerHTML = `<span class="cl">${now < END ? "音樂會正在進行中" : "感謝每一位有緣人，這場祝福已圓滿"}</span>`;
      return clearInterval(timer);
    }
    let s = Math.floor((START - now) / 1000);
    $("cdD").textContent = Math.floor(s / 86400); s %= 86400;
    $("cdH").textContent = pad(Math.floor(s / 3600)); s %= 3600;
    $("cdM").textContent = pad(Math.floor(s / 60));
    $("cdS").textContent = pad(s % 60);
  };
  timer = setInterval(tick, 1000);
  tick();

  /* 保險：捲動顯現若沒被觸發（部分瀏覽器），依位置自己補上，內容一定會出現 */
  const rvs = [...sec.querySelectorAll(".reveal")];
  const sweep = () => {
    const vh = innerHeight;
    for (const el of rvs) {
      if (el.classList.contains("in")) continue;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > 0) el.classList.add("in");
    }
  };
  addEventListener("scroll", sweep, { passive: true });
  setTimeout(sweep, 3500);

})();
