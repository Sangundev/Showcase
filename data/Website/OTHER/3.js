// website other 3
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-3",
  file: "website-other-3",
  name: "Xiao Center - Phone Store Website",
  imgs: [
    "https://i.ibb.co/F4pJRcVx/Other-fields-Phone-main.png",
    "https://i.ibb.co/s9TrM6NN/Other-fields-Phone-main1.png"
  ],
  price: 0,
  color: "#f26a1b",
  dots: ["#f26a1b", "#1c2b5a"],
  isNew: 1,
  kind: "case",
  brand: "Xiao Center",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Other fields",

  detail: {
    popup: true,
    eyebrow: "CASE 26 · WEB DESIGN · OTHER FIELDS",
    title: "Xiao Center",
    lead: "A bright, tidy website that makes choosing a new phone feel quick, clear and trustworthy.",
    desc: "Website design for the phone store Xiao Center: an orange brand identity taken from the logo and the shop front, product cards with clear prices, branch information and a simple way to contact the store, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/rfwMg78k/Other-fields-Phone-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/QvKKmLmJ/Other-fields-Phone-outer.png",
      inner: "https://i.ibb.co/ym7BrpXs/Other-fields-Phone-inner.png",
      portrait: "https://i.ibb.co/ym7BrpXs/Other-fields-Phone-inner.png",
      seated: "https://i.ibb.co/ym7BrpXs/Other-fields-Phone-inner.png",
      standing: "https://i.ibb.co/9mscFJn6/Other-fields-Phone-system.png",
      durability: "https://i.ibb.co/rfwMg78k/Other-fields-Phone-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Xiao Center thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner điện thoại mới, lưới sản phẩm có giá và thông tin chi nhánh trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue điện thoại: bố cục thu gọn như trên tablet, các mẫu máy cuộn dọc dễ so sánh.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ sản phẩm lớn và nút liên hệ ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh sản phẩm và cửa hàng ở góc nhìn thoải mái, như đang đứng chọn máy tại quầy.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu cam, kiểu chữ và logo Xiao Center nhìn rõ từ xa.",
        durability: "Cam từ logo Xiao Center được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A phone store with many models, and a website that must make choosing simple",
        text: "Xiao Center sells phones from several brands and has more than one branch. The website had to show many products clearly, build trust with real store photos and make contacting the shop easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Many phone models look alike, so buyers need clear names, photos and prices" },
              { n: "02", t: "Buyers want to know the store is real and where the branches are" },
              { n: "03", t: "A long product list can feel heavy and hard to scan on a phone" },
              { n: "04", t: "Visitors should be guided to one action: choose a phone and contact the store" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the buyer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to contacting the store, there are a few points where buyers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: buyers must see the brand, the newest phones with prices and the store location on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",       d: "Search · social media · ads",         c: 2, r: 1 },
              { id: "b", t: "First screen",       d: "Logo · new phone · promotion",        c: 2, r: 2 },
              { id: "c", t: "Browse the phones",  d: "Brands · photos · prices",            c: 1, r: 3 },
              { id: "d", t: "Find a branch",      d: "Shop photo · address · hours",        c: 3, r: 3 },
              { id: "e", t: "Contact the store",  d: "Phone · message · visit",             c: 2, r: 4, hl: true }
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
        title: "Energetic orange on a clean white base, used the same way on every screen",
        text: "The identity grows from the Xiao Center logo: bright orange for energy and action, deep navy for the phone hero banners, and a clean white base so product photos stay in focus. One clear type system keeps phone names and prices easy to read.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/9mscFJn6/Other-fields-Phone-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Orange for energy and buttons" },
              { v: "Deep navy for phone hero banners" },
              { v: "White base so product photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the new phones, the prices and the store",
        text: "The layout is built in three steps: a banner with the newest phone, a product grid with clear prices, and a branch section with a real photo of the shop.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the newest phone",
            text: "A big photo of the latest phone on a deep blue background tells buyers what is new before they read a word.",
            chips: [
              { k: "Before", v: "Small product photos in a list" },
              { k: "After", v: "Hero phone on the first screen" },
              { k: "Result", v: "Interest built right away" }
            ],
            img: "https://i.ibb.co/rfwMg78k/Other-fields-Phone-brand.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A product grid with clear prices",
            text: "Phones sit in clean cards with a photo, a short name, a price and an orange buy button, so buyers can compare and choose quickly.",
            chips: [
              { k: "Before", v: "Text-only price list" },
              { k: "After", v: "Photo cards with prices" },
              { k: "Result", v: "Easier to compare and decide" }
            ],
            img: "https://i.ibb.co/ym7BrpXs/Other-fields-Phone-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A branch section with a real shop photo",
            text: "A large photo of the shop front, with the branch name and address, shows buyers the store is real and easy to find.",
            chips: [
              { k: "Before", v: "Address as plain text" },
              { k: "After", v: "Real shop photo with the address" },
              { k: "Result", v: "More trustworthy, easier to visit" }
            ],
            img: "https://i.ibb.co/QvKKmLmJ/Other-fields-Phone-outer.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a phone store website",
        text: "From this project, the process goes from brand feeling to the buyer's action, and can be reused for the next retail and technology websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Orange, navy and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Choose a phone, then contact the store" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/s9TrM6NN/Other-fields-Phone-main1.png", alt: "Final result" }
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