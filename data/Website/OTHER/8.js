// website other 8
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-8",
  file: "website-other-8",
  name: "Điện Cơ Nguyễn Huy - Electrical & Machinery Website",
  imgs: [
    "assets/img/website/21K29GfQ-Other-fields-EMG-main.webp",
    "assets/img/website/HT5B5kxQ-Other-fields-EMG-main1.webp"
  ],
  price: 0,
  color: "#d62828",
  dots: ["#d62828", "#3f9b4b"],
  isNew: 1,
  kind: "case",
  brand: "Điện Cơ Nguyễn Huy",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Other fields",

  detail: {
    popup: true,
    eyebrow: "CASE 31 · WEB DESIGN · OTHER FIELDS",
    title: "Điện Cơ Nguyễn Huy",
    lead: "A bold red website that presents industrial machines and repair services with confidence and gives customers a clear way to ask for advice.",
    desc: "Website design for Điện Cơ Nguyễn Huy in Bình Dương, built mobile-first: a red identity taken from the gear logo, large photos of welding machines and power tools, clear product cards, a short company introduction and an easy way to contact the shop for advice.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "assets/img/website/jk3jjBb9-Other-fields-EMG-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/twSssX8N-Other-fields-EMG-outer.webp",
      inner: "assets/img/website/Z6ygdYtx-Other-fields-EMG-inner.webp",
      portrait: "assets/img/website/Z6ygdYtx-Other-fields-EMG-inner.webp",
      seated: "assets/img/website/Z6ygdYtx-Other-fields-EMG-inner.webp",
      standing: "assets/img/website/1Jdz7D8g-Other-fields-EMG-system.webp",
      durability: "assets/img/website/jk3jjBb9-Other-fields-EMG-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Điện Cơ Nguyễn Huy thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng hiển thị trọn bố cục desktop: banner máy công nghiệp, lưới sản phẩm chính và phần giới thiệu.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên máy tính bảng, các nhóm sản phẩm cuộn dọc, dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ sản phẩm lớn và nút liên hệ tư vấn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh máy móc ở góc nhìn thoải mái, như đang lật một cuốn catalogue thiết bị.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu, kiểu chữ và logo bánh răng.",
        durability: "Màu đỏ từ logo Điện Cơ Nguyễn Huy được dùng nhất quán trên mọi màn hình, từ banner, thẻ sản phẩm đến nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/7YvbB9efpKnLBUw8ReeLCK/dienco_buithituyethong?node-id=3361-1463&t=731piUb9QCHHqVTK-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3361%3A1463",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "An electrical and machinery shop that needs a reliable, professional website",
        text: "Điện Cơ Nguyễn Huy repairs, maintains and installs electrical and mechanical equipment, and sells industrial machines and power tools. The website had to show products clearly, build trust in the service and make it easy to ask for advice.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Many machines and tools look alike, so each product needs a clear photo and name" },
              { n: "02", t: "Customers want proof that the shop is experienced and reliable" },
              { n: "03", t: "Repair, maintenance and sales are different needs and must be easy to tell apart" },
              { n: "04", t: "Visitors should be guided to one action: choose what they need and contact the shop" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Following the customer journey to find where people may leave",
        text: "The path from landing on the page to asking for advice has a few points where customers may drop off.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers need to see real products and a way to contact the shop on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on the page",    d: "Search · social media · referral",       c: 2, r: 1 },
              { id: "b", t: "First screen",        d: "Logo · machine photo · contact button",  c: 2, r: 2 },
              { id: "c", t: "Browse products",     d: "Power tools · welding machines",         c: 1, r: 3 },
              { id: "d", t: "Read about the shop", d: "Experience · services · area",           c: 3, r: 3 },
              { id: "e", t: "Ask for advice",      d: "Call button · message",                  c: 2, r: 4, hl: true }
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
        title: "Strong red with a green accent, applied consistently on every screen",
        text: "The identity grows from the gear logo: a confident red for energy and power, a green accent for secondary highlights and a white base that keeps the focus on machine photos. One clear type system keeps headings and product names easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/1Jdz7D8g-Other-fields-EMG-system.webp", alt: "Điện Cơ Nguyễn Huy color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Red for energy and power" },
              { v: "Green for secondary highlights" },
              { v: "White base to make product photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "First screens that show the machines, the services and how to get advice",
        text: "The layout is built in three steps: a banner with real machines, a product grid with clear photos and a short introduction that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with real machines",
            text: "A large photo of welding machines and power tools on a red background, with the logo and a contact button, shows what the shop sells at a glance.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "A real machine photo on the first screen" },
              { k: "Goal", v: "Build trust right away" }
            ],
            img: "assets/img/website/jk3jjBb9-Other-fields-EMG-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A product grid with clear photos",
            text: "Each power tool has its own card with a clear photo and a short name. A contact block sits next to the grid, so customers can ask for advice as soon as they find a product.",
            chips: [
              { k: "Before", v: "A text-only product list" },
              { k: "After", v: "One photo card per product" },
              { k: "Goal", v: "Find the right product faster" }
            ],
            img: "assets/img/website/Z6ygdYtx-Other-fields-EMG-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A short introduction that builds trust",
            text: "A welcome section with the shop name, main services and working area explains who the shop is and why customers can rely on it.",
            chips: [
              { k: "Before", v: "A long, dense company text" },
              { k: "After", v: "A short introduction with key services" },
              { k: "Goal", v: "A clear message that invites contact" }
            ],
            img: "assets/img/website/twSssX8N-Other-fields-EMG-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for an industrial equipment website",
        text: "The process moves from brand feeling to customer action, and can be reused for future machinery and repair service websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Red, green and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Choose a product or service, then ask for advice" }
            ]
          },
          { type: "image", src: "assets/img/website/HT5B5kxQ-Other-fields-EMG-main1.webp", alt: "Final website design for Điện Cơ Nguyễn Huy" }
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