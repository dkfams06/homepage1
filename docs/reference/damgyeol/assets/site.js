// 담결성형외과 레퍼런스 사이트 — 헤더, 모바일 메뉴, 오늘 진료 상태, 목차 표시
(() => {
  const header = document.querySelector(".header");
  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const menuBtn = document.querySelector(".menu-btn");
  menuBtn?.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  // 진료시간: 표(.hours)의 data-open / data-close 값을 그대로 읽는다. 텍스트가 원본이다.
  const table = document.querySelector(".hours");
  const today = document.querySelector(".today");
  if (table && today) {
    const now = new Date();
    const row = table.querySelector(`tr[data-day~="${now.getDay()}"]`);
    const label = today.querySelector(".label");
    if (row) row.classList.add("is-today");
    const open = row?.dataset.open;
    const close = row?.dataset.close;
    if (!open) {
      today.dataset.state = "closed";
      label.textContent = "오늘은 휴진입니다";
    } else {
      const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
      const cur = now.getHours() * 60 + now.getMinutes();
      if (cur < toMin(open)) { today.dataset.state = "closed"; label.textContent = `오늘 ${open}부터 진료합니다`; }
      else if (cur < toMin(close)) { today.dataset.state = "open"; label.textContent = `지금 진료 중 · 오늘 ${close}까지`; }
      else { today.dataset.state = "closed"; label.textContent = "오늘 진료가 끝났습니다"; }
    }
  }

  // 시술 페이지 목차: 현재 읽는 섹션 표시
  const links = [...document.querySelectorAll(".toc a")];
  if (links.length && "IntersectionObserver" in window) {
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.remove("is-active"));
        map.get(e.target.id)?.classList.add("is-active");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }
})();
