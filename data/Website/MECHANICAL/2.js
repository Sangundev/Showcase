// website machines 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-machines-1",
  file: "website-machines-1",
  name: "Nguyên Nghĩa Phát - Industrial Machines Website",
  imgs: [
    "assets/img/website/fYrfR8gv-MECHANICAL-Machines-main.webp",
    "assets/img/website/NdWZMBQ4-MECHANICAL-Machines-main1.webp"
  ],
  price: 0,
  color: "#2a3f9e",
  dots: ["#2a3f9e", "#d62828"],
  isNew: 1,
  kind: "case",
  brand: "Nguyên Nghĩa Phát",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Machines",

  detail: {
    popup: true,
    eyebrow: "CASE 40 · WEB DESIGN · MACHINES",
    title: "Nguyên Nghĩa Phát",
    lead: "A bold blue and red website that presents stainless steel industrial machines as precise, durable and made to order.",
    desc: "Website design for Nguyên Nghĩa Phát, a company that designs and manufactures stainless steel machines for the food, pharmaceutical and cosmetic industries. The blue and red identity comes from the gear logo and is paired with large photos of real machines, a clear company introduction, product cards and a simple way to request a quote. Designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
      { k: "Tool", v: "Figma" },
      { k: "Platform", v: "Website · Mobile-first" }
    ],
    hero: "assets/img/website/S4CW9R9C-MECHANICAL-Machines-brand.webp",
    duo: {
      src: "assets/duo/index.html",
      outer: "assets/img/website/1Gqs9p8g-MECHANICAL-Machines-outer.webp",
      inner: "assets/img/website/5X67d2GM-MECHANICAL-Machines-inner.webp",
      portrait: "assets/img/website/5X67d2GM-MECHANICAL-Machines-inner.webp",
      seated: "assets/img/website/5X67d2GM-MECHANICAL-Machines-inner.webp",
      standing: "assets/img/website/jZBQwZdp-MECHANICAL-Machines-system.webp",
      durability: "assets/img/website/S4CW9R9C-MECHANICAL-Machines-brand.webp",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Nguyên Nghĩa Phát thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner máy inox, giới thiệu công ty, sản phẩm và lý do chọn chúng tôi trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue máy móc: bố cục thu gọn như trên tablet, các dòng máy cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ máy lớn và nút báo giá ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh máy inox ở góc nhìn thoải mái, như đang lật một cuốn catalogue thiết bị.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh dương và đỏ, kiểu chữ và logo NNP nhìn rõ từ xa.",
        durability: "Xanh dương và đỏ từ logo Nguyên Nghĩa Phát được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và nút báo giá."
      },
      figma:
        "https://www.figma.com/proto/WfVc4T9w5tGoOp2WLOL3X3/cokhi_buivannghia_1944724_t12?node-id=22-2165&t=cguM4ck1uKhil6wd-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=22%3A2165",
      figmaImg: "assets/img/website/Pz4fLHHS-Open-in-Figma.webp",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A machine manufacturer whose website must show precise, hygienic work",
        text: "Nguyên Nghĩa Phát designs, machines and builds stainless steel equipment for the food, pharmaceutical, cosmetic and agricultural industries. Buyers compare suppliers carefully, so the website had to show real machines, explain what the company makes and make requesting a quote easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Stainless steel machines look alike in photos, so each one needs a clear name and use" },
              { n: "02", t: "Business customers look for proof of quality, hygiene and made-to-order skill" },
              { n: "03", t: "Machines are made to order, so the site must lead visitors to request a quote" },
              { n: "04", t: "Visitors should be guided to one action: see the machines, then contact the company" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "Mapping the customer journey to find where people drop off",
        text: "Looking at the path from landing on the page to requesting a quote, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see real machines and a clear list of what the company makes on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",          d: "Search · social media · referral",         c: 2, r: 1 },
              { id: "b", t: "First screen",          d: "Logo · machine photo · contact button",    c: 2, r: 2 },
              { id: "c", t: "Read the introduction", d: "Who we are · industries · products",       c: 1, r: 3 },
              { id: "d", t: "Browse the machines",   d: "Vacuum, autoclave, mixer, grinder",        c: 3, r: 3 },
              { id: "e", t: "Request a quote",       d: "Call button · message",                    c: 2, r: 4, hl: true }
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
        title: "Industrial blue with a red accent, applied consistently on every screen",
        text: "The identity grows from the gear logo: a strong blue for trust and precision, a red accent for key words and actions, and a white base that keeps photos of stainless steel in focus. A single type system keeps machine names and headings easy to read.",
        blocks: [
          { type: "image", src: "assets/img/website/jZBQwZdp-MECHANICAL-Machines-system.webp", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Blue for trust and precision" },
              { v: "Red for key words and actions" },
              { v: "White base so machine photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "The first screens show the machines, the products and how to get a quote",
        text: "The layout is built in three steps: a banner with a real machine, a short company introduction, and a product grid with reasons to choose the company.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real machine",
            text: "A large photo of a stainless steel autoclave, together with the logo and a contact button, tells customers what the company builds before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real machine photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "assets/img/website/S4CW9R9C-MECHANICAL-Machines-brand.webp"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A short company introduction",
            text: "A large two-color title, a short paragraph and a list of main products explain who the company is, which industries it serves and what it makes.",
            chips: [
              { k: "Before", v: "A long, dense company text" },
              { k: "After", v: "A clear title, short text and product list" },
              { k: "Result", v: "Clearer message, easier to trust" }
            ],
            img: "assets/img/website/1Gqs9p8g-MECHANICAL-Machines-outer.webp"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A product grid with reasons to choose us",
            text: "Each machine gets a card with a clear photo and a short name, followed by icon blocks that explain why customers choose the company.",
            chips: [
              { k: "Before", v: "A text-only product list" },
              { k: "After", v: "Photo cards and short icon blocks" },
              { k: "Result", v: "Faster to find the right machine" }
            ],
            img: "assets/img/website/5X67d2GM-MECHANICAL-Machines-inner.webp"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a machine manufacturer website",
        text: "The process moves from brand feeling to customer action, and can be reused for future manufacturing and industrial equipment websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Test on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Blue, red and white, used on every screen" },
              { k: "Key actions", v: "2", d: "See the machines, then request a quote" }
            ]
          },
          { type: "image", src: "assets/img/website/NdWZMBQ4-MECHANICAL-Machines-main1.webp", alt: "Final result" }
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