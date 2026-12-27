// Ghim dự án: có "pin" thì lên đầu (1, 2, 3...), còn lại xếp ngẫu nhiên
(() => {
  const keys = new WeakMap(); // giữ nguyên số ngẫu nhiên để thứ tự không nhảy khi nạp thêm dữ liệu
  const rnd = (p) => {
    if (!keys.has(p)) keys.set(p, Math.random());
    return keys.get(p);
  };
  const pinOf = (p) => Number(p.pin) > 0 ? Number(p.pin) : Infinity;

  function sortPinned() {
    (window.PRODUCTS || []).sort((a, b) => {
      const x = pinOf(a), y = pinOf(b);
      if (x !== y) return x < y ? -1 : 1;
      return rnd(a) - rnd(b);
    });
  }

  document.addEventListener("products:ready", sortPinned);
  document.addEventListener("products:all", sortPinned);
  sortPinned();
})();