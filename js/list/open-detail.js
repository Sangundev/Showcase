// Bấm vào thẻ sản phẩm -> mở trang chi tiết dùng chung
document.addEventListener("click", (e) => {
  const card = e.target.closest(".card, .wcard");
  if (!card) return;

  // không chuyển trang khi bấm nút ‹ ›, chấm báo trang, hoặc link thật bên trong thẻ
  if (e.target.closest(".gal-btn, .gal-dots")) return;
  if (e.target.closest('a[href]:not([href="#"])')) return;

  const nameEl = card.querySelector(".name, .wname");
  if (!nameEl) return;

  const name = nameEl.textContent.trim();
  const p = (window.PRODUCTS || []).find((x) => String(x.name).trim() === name);
  if (!p) return;

  // project có detail.popup = true -> mở popup iPhone Duo, không chuyển trang
  if (p.detail && p.detail.popup && typeof window.openDuoPopup === "function") {
    window.openDuoPopup(p);
    return;
  }

  location.href = "detail.html?p=" + encodeURIComponent(p.file || p.id || p.name);
});

// vào bằng link index.html?p=<slug> (nút back từ trang chi tiết) -> mở thẳng popup Duo của dự án đó
(function () {
  const takeOpenKey = () => {
    try {
      const [k, t] = (sessionStorage.getItem("openProject") || "").split("|");
      return k && Date.now() - Number(t) < 30000 ? k : null;
    } catch (e) { return null; }
  };
  const key = new URLSearchParams(location.search).get("p") || takeOpenKey();
  if (!key) return;
  let done = false;
  const go = () => {
    if (done || !window.projectSlug) return;
    const p = (window.PRODUCTS || []).find((x) => window.projectSlug(x) === key);
    if (!p || !(p.detail && p.detail.popup) || typeof window.openDuoPopup !== "function") return;
    done = true;
    window.openDuoPopup(p);
    try { sessionStorage.removeItem("openProject"); } catch (e) {}
    // xóa ?p= khỏi thanh địa chỉ để bấm refresh không mở lại, giữ nguyên #tab
    history.replaceState(null, "", location.pathname + location.hash);
  };
  go();
  document.addEventListener("products:ready", go);
  document.addEventListener("products:all", go);
})();