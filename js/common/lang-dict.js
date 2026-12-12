// Đổi ngôn ngữ bằng Google Translate: bấm EN -> cả trang (kể cả nội dung do JS vẽ) tự dịch.
(() => {
  const KEY = "site-lang";
  const get = () => localStorage.getItem(KEY) || "vi";
  const EN = get() === "en";

  // các hàm cũ vẫn được gọi ở nav.js, subnav.js, title.js, layout.js, detail.js: giữ lại cho khỏi lỗi
  window.getSiteLang = get;
  window.tr = (s) => s;
  window.addDict = () => {};
  window.applySiteLang = () => {};

  // cookie mà Google Translate đọc để biết dịch sang ngôn ngữ nào
  const past = "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  const setCookie = (v) => {
    document.cookie = "googtrans=" + v + "; path=/";
    document.cookie = "googtrans=" + v + "; path=/; domain=" + location.hostname;
  };
  const clearCookie = () => {
    document.cookie = "googtrans" + past;
    document.cookie = "googtrans" + past + "; domain=" + location.hostname;
  };

  // bấm VI / EN: lưu lựa chọn, đặt cookie rồi tải lại trang
  window.setSiteLang = (l) => {
    if (l === get()) return;
    localStorage.setItem(KEY, l);
    if (l === "en") setCookie("/vi/en");
    else clearCookie();
    location.reload();
  };

  window.addEventListener(
    "click",
    (e) => {
      const box = e.target.closest && e.target.closest(".langtoggle");
      if (!box) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const b = e.target.closest("b");
      if (!b) return;
      window.setSiteLang(b.dataset.lang || (b === box.querySelector("b") ? "vi" : "en"));
    },
    true,
  );

  // tô đậm VI hoặc EN trên nút
  document.documentElement.classList.toggle("is-en", EN);

  // đang ở EN: nạp Google Translate (widget ẩn), nó tự dịch cả nội dung được thêm vào sau
  if (EN) {
    setCookie("/vi/en");
    window.googleTranslateElementInit = () => {
      new google.translate.TranslateElement(
        { pageLanguage: "vi", includedLanguages: "en", autoDisplay: false },
        "google_translate_element",
      );
    };
    const start = () => {
      const box = document.createElement("div");
      box.id = "google_translate_element";
      box.style.display = "none";
      document.body.append(box);
      const s = document.createElement("script");
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      document.head.append(s);
    };
    if (document.body) start();
    else document.addEventListener("DOMContentLoaded", start);
  } else {
    clearCookie();
  }
})();