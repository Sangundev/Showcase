// website other 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-1",
  file: "website-other-1",
  name: "NBI Mechanical - Steel Mesh Website",
  imgs: [
    "assets/img/website/9k992JHh-Other-fields-steel-main.webp",
    "assets/img/website/ccNsRwbT-Other-fields-steel-main1.webp"
  ],
  price: 0,
  color: "#e0242c",
  dots: ["#e0242c", "#2b2b2b"],
  isNew: 1,
  kind: "case",
  brand: "NBI Mechanical",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Other fields",

  detail: {
    popup: true,
    eyebrow: "CASE 24 · WEB DESIGN · OTHER FIELDS",
    title: "NBI Mechanical",
    lead: "A sharp, industrial website that makes a steel mesh manufacturer look strong, reliable and easy to contact.",
    desc: "Website design for NBI Mechanical (Nguyễn Bình). A red and charcoal brand identity taken from the NBI logo, close-up photos of steel mesh, a clear product section and a simple working process, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2026" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/rGjZYt4k-Other-fields-steel-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/V0T4m4JG-Other-fields-steel-outer.webp",
      inner: "assets/img/website/jkF26d7y-Other-fields-steel-inner.webp",
      portrait: "assets/img/website/jkF26d7y-Other-fields-steel-inner.webp",
      seated: "assets/img/website/jkF26d7y-Other-fields-steel-inner.webp",
      standing: "assets/img/website/v6Z52k2K-Other-fields-steel-system.webp",
      durability: "assets/img/website/rGjZYt4k-Other-fields-steel-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website NBI Mechanical thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner lưới thép, sản phẩm tiêu biểu và quy trình làm việc trong một màn hình.",
        portrait: "Cầm dọc như một catalogue sản phẩm: bố cục thu gọn như trên tablet, các loại lưới thép cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, giới thiệu ngắn gọn và nút liên hệ báo giá ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh chi tiết các mẫu lưới ở góc nhìn thoải mái, như đang lật catalogue.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu đỏ và xám than, kiểu chữ và logo NBI nhìn rõ từ xa.",
        durability: "Đỏ và xám than từ logo NBI được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/HJVULILAmIUoIlbBc4GlDT/cokhi_nguyenquocvu?node-id=3842-1414&t=hoibtKUmru0i1hbL-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3842%3A1414",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A steel mesh manufacturer built on quality, and a website that must look as solid as the product",
        text: "Nguyễn Bình Production & Trading Co., Ltd. makes and supplies many kinds of steel mesh for construction, mechanics, industry and agriculture. The website had to show the products clearly and build trust with business buyers.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Steel mesh products look alike, so buyers need clear photos and names" },
              { n: "02", t: "Business buyers look for trust, quality and a clear working process" },
              { n: "03", t: "Industrial content can feel heavy and hard to scan on a phone" },
              { n: "04", t: "Visitors should be guided to one action: see the products and request a quote" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the buyer's journey to find where people drop off",
        text: "Looking at the path from landing on the page to requesting a quote, there are a few points where business buyers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: buyers must see who the company is, what mesh it makes and how to contact it on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",      d: "Search · referral · email",    c: 2, r: 1 },
              { id: "b", t: "First screen",      d: "Logo · mesh photo · promise",  c: 2, r: 2 },
              { id: "c", t: "View the products", d: "Mesh types · close-up photos", c: 1, r: 3 },
              { id: "d", t: "Check the process", d: "Steps · quality · delivery",   c: 3, r: 3 },
              { id: "e", t: "Request a quote",   d: "Phone · email · contact form", c: 2, r: 4, hl: true }
            ],
            edges: [
              ["a","b"], ["b","c"], ["b","d"], ["c","e"], ["d","e"]
            ]
          }
        ]
      },

      /* ---------- 03 ---------- */
      {
        label: "Brand System",
        title: "Strong red on a charcoal base, applied consistently on every screen",
        text: "The identity grows from the NBI logo: charcoal black for strength and precision, bold red for energy and highlights, and clean white space that keeps product photos in focus. A single structured type system keeps product names and details easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/v6Z52k2K-Other-fields-steel-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Charcoal for strength and precision" },
              { v: "Red for energy and highlights" },
              { v: "White space so product photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show the company, the products and the process",
        text: "The layout is built in three steps: a banner with a real steel mesh photo, an about section with the company promise, and a product grid with a clear working process.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real steel mesh photo",
            text: "A close-up of the mesh pattern with the NBI logo tells visitors what the company makes before they read a word.",
            chips: [
              { k: "Before", v: "Generic factory photos" },
              { k: "After", v: "Real mesh photo on the first screen" },
              { k: "Result", v: "Product understood right away" }
            ],
            img: "assets/img/website/rGjZYt4k-Other-fields-steel-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "An about section with a clear promise",
            text: "A bold company name, a short introduction and the promise of trust and quality explain who the company is in a few lines.",
            chips: [
              { k: "Before", v: "A long company profile" },
              { k: "After", v: "Short text with a clear promise" },
              { k: "Result", v: "Easier to understand quickly" }
            ],
            img: "assets/img/website/V0T4m4JG-Other-fields-steel-outer.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A product grid with a working process",
            text: "Mesh types sit in clean cards with a close-up photo and a short name, followed by a simple step-by-step process that shows how an order is handled.",
            chips: [
              { k: "Before", v: "Text-only product list" },
              { k: "After", v: "Photo cards and a process flow" },
              { k: "Result", v: "More credible, easier to scan" }
            ],
            img: "assets/img/website/jkF26d7y-Other-fields-steel-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a manufacturing company website",
        text: "The process moves from brand feeling to the buyer's action, and can be reused for future industrial and B2B websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Red, charcoal and white, used on every screen" },
              { k: "Key actions", v: "2", d: "View the products, then request a quote" }
            ]
          },
          { type: "image", src: "assets/img/website/ccNsRwbT-Other-fields-steel-main1.webp", alt: "Final result" }
        ]
      }
    ],
    contact: {
      email: "nguyenngocsang1682@email.com",
      chatLabel: "Zalo",
      chat: "037 405 9466",
      cv: "https://drive.google.com/file/d/1FMXgmO621BJzMf6jBqnUB1yMAn4HtWCn/view",
    },
  },
});