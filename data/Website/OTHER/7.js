// website other 7
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-7",
  file: "website-other-7",
  name: "Gia Nguyên Garden - Camping & Event Center Website",
  imgs: [
    "assets/img/website/xTBn5zk-Other-fields-garden-main.webp",
    "assets/img/website/tMzQsB70-Other-fields-garden-main1.webp"
  ],
  price: 0,
  color: "#5b8c3e",
  dots: ["#5b8c3e", "#a8c98a"],
  isNew: 1,
  kind: "case",
  brand: "Gia Nguyên Garden",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Other fields",

  detail: {
    popup: true,
    eyebrow: "CASE 30 · WEB DESIGN · OTHER FIELDS",
    title: "Gia Nguyên Garden",
    lead: "A fresh green website that shows a garden restaurant, camping area and event space in one easy place to book.",
    desc: "Website design for Gia Nguyên Garden, a camping and event center. A green identity taken from the tree logo, large photos of the garden and outdoor seating, a featured dishes section, and clear paths to book a table, a campsite or an event, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/DgLX0N7w-Other-fields-garden-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/yTZhjM0-Other-fields-garden-outer.webp",
      inner: "assets/img/website/YBYS38vR-Other-fields-garden-inner.webp",
      portrait: "assets/img/website/YBYS38vR-Other-fields-garden-inner.webp",
      seated: "assets/img/website/YBYS38vR-Other-fields-garden-inner.webp",
      standing: "assets/img/website/kFvtCrM-Other-fields-garden-system.webp",
      durability: "assets/img/website/DgLX0N7w-Other-fields-garden-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Gia Nguyên Garden thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner khuôn viên, món ăn nổi bật và các dịch vụ cắm trại, sự kiện trong một màn hình.",
        portrait: "Cầm dọc như một cuốn album khu vườn: bố cục thu gọn như trên tablet, các hạng mục cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ món ăn lớn và nút đặt bàn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh khuôn viên và khu cắm trại ở góc nhìn thoải mái, như đang lật một cuốn album du lịch.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh lá, kiểu chữ và logo cây nhìn rõ từ xa.",
        durability: "Màu xanh lá từ logo Gia Nguyên Garden được dùng nhất quán trên mọi màn hình, từ banner đến thẻ món ăn và nút đặt chỗ."
      },
      figma:
        "https://www.figma.com/proto/Ybq1pDsPmCmhDUq2Ulq09X/dalinhvuc_gianguyenviet?node-id=1697-2158&t=s3UTCMpg0CFczuNV-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1697%3A2158",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A garden with food, camping and events, and a website that must explain all three clearly",
        text: "Gia Nguyên Garden is a restaurant, a camping area and an event space in one place. The website had to show the green setting, present the dishes and make booking easy for each kind of visit.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Three services in one place can confuse visitors if they are mixed together" },
              { n: "02", t: "Customers want to see the real garden and seating before they travel" },
              { n: "03", t: "Groups and families need to know what to book: a table, a campsite or an event" },
              { n: "04", t: "Visitors should be guided to one action: choose a service and book" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the customer's journey to find where people drop off",
        text: "Looking at the path from landing on the page to booking, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see the real garden and a clear way to book on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",       d: "Search · social media · referral",     c: 2, r: 1 },
              { id: "b", t: "First screen",       d: "Logo · garden photo · booking button", c: 2, r: 2 },
              { id: "c", t: "Browse the menu",    d: "Featured dishes · prices",             c: 1, r: 3 },
              { id: "d", t: "Explore the garden", d: "Camping · events · photos",            c: 3, r: 3 },
              { id: "e", t: "Book a visit",       d: "Booking button · message",             c: 2, r: 4, hl: true }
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
        title: "Fresh greens from the tree logo, applied consistently on every screen",
        text: "The identity grows from the tree in the logo: a range of greens for nature and calm, with a warm accent from the red umbrellas and food photos, on a white base so the garden stays the hero. A single type system keeps dish names and headings easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/kFvtCrM-Other-fields-garden-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Greens for nature and calm" },
              { v: "Warm accent from umbrellas and food" },
              { v: "White base so garden photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show the garden, the dishes and how to book",
        text: "The layout is built in three steps: a banner with the real garden, a section for camping and events, and a featured dishes menu.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the real garden",
            text: "A large photo of the outdoor seating under red umbrellas, with the logo and a booking button, tells customers what the place feels like before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real garden photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/DgLX0N7w-Other-fields-garden-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Camping and event sections with clear photos",
            text: "Nature, camping and event spaces each get their own block with a photo and a short title, so groups can pick the kind of visit they want.",
            chips: [
              { k: "Before", v: "All services in one long text" },
              { k: "After", v: "One photo block per service" },
              { k: "Result", v: "Faster to find the right service" }
            ],
            img: "assets/img/website/YBYS38vR-Other-fields-garden-inner.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A featured dishes menu",
            text: "Each featured dish has a large photo and a short name, so a customer who likes what they see can book a table right away.",
            chips: [
              { k: "Before", v: "A text-only menu list" },
              { k: "After", v: "Large photo card per dish" },
              { k: "Result", v: "More bookings, less searching" }
            ],
            img: "assets/img/website/yTZhjM0-Other-fields-garden-outer.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a restaurant and event website",
        text: "The process moves from brand feeling to the customer's action, and can be reused for future restaurant, resort and event websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Green, warm accent and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Pick a service, then book a visit" }
            ]
          },
          { type: "image", src: "assets/img/website/tMzQsB70-Other-fields-garden-main1.webp", alt: "Final result" }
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