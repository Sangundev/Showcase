// website machines 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-machines-1",
  file: "website-machines-1",
  name: "Nguyên Nghĩa Phát - Industrial Machines Website",
  imgs: [
    "https://i.ibb.co/fYrfR8gv/MECHANICAL-Machines-main.png",
    "https://i.ibb.co/NdWZMBQ4/MECHANICAL-Machines-main1.png"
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
    lead: "A strong blue and red website that presents stainless steel industrial machines as precise, durable and made to order.",
    desc: "Website design for Nguyên Nghĩa Phát, a company that designs and manufactures stainless steel machines for food, pharmaceutical and cosmetic industries: a blue and red identity taken from the gear logo, large photos of real machines, a clear company introduction, product cards, and a simple way to ask for a quote, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/S4CW9R9C/MECHANICAL-Machines-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/1Gqs9p8g/MECHANICAL-Machines-outer.png",
      inner: "https://i.ibb.co/5X67d2GM/MECHANICAL-Machines-inner.png",
      portrait: "https://i.ibb.co/5X67d2GM/MECHANICAL-Machines-inner.png",
      seated: "https://i.ibb.co/5X67d2GM/MECHANICAL-Machines-inner.png",
      standing: "https://i.ibb.co/jZBQwZdp/MECHANICAL-Machines-system.png",
      durability: "https://i.ibb.co/fYrfR8gv/MECHANICAL-Machines-main.png",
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
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A machine manufacturer, and a website that must show precise, hygienic work",
        text: "Nguyên Nghĩa Phát designs, machines and builds stainless steel equipment for food, pharmaceutical, cosmetic and agricultural industries. Buyers compare suppliers carefully, so the website had to show real machines, explain what the company makes and make asking for a quote easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Stainless steel machines look alike in photos, so each one needs a clear name and use" },
              { n: "02", t: "Business customers want proof of quality, hygiene and made-to-order skill" },
              { n: "03", t: "Machines are made to order, so the site must lead people to ask for a quote" },
              { n: "04", t: "Visitors should be guided to one action: see the machines and contact the company" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to asking for a quote, there are a few points where customers tend to stop.",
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
              { id: "e", t: "Ask for a quote",       d: "Call button · message",                    c: 2, r: 4, hl: true }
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
        title: "Industrial blue with a red accent, used the same way on every screen",
        text: "The identity grows from the gear logo: a strong blue for trust and precision, a red accent for key words and actions, and a white base so photos of stainless steel stay in focus. One clear type system keeps machine names and headings easy to read.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/jZBQwZdp/MECHANICAL-Machines-system.png", alt: "Color and typography system" },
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
        title: "Make the first screens show the machines, the products and how to get a quote",
        text: "The layout is built in three steps: a banner with a real machine, a short company introduction, and a product grid with reasons to choose the company.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real machine",
            text: "A large photo of a stainless steel autoclave, with the logo and a contact button, tells customers what the company builds before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real machine photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "https://i.ibb.co/S4CW9R9C/MECHANICAL-Machines-brand.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A short company introduction",
            text: "A large two-color title, a short paragraph and a list of main products explain who the company is, which industries it serves and what it makes.",
            chips: [
              { k: "Before", v: "A long, dense company text" },
              { k: "After", v: "A clear title, short text and product list" },
              { k: "Result", v: "Clear message, easier to trust" }
            ],
            img: "https://i.ibb.co/1Gqs9p8g/MECHANICAL-Machines-outer.png"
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
            img: "https://i.ibb.co/5X67d2GM/MECHANICAL-Machines-inner.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a machine manufacturer website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next manufacturing and industrial equipment websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Blue, red and white, used on every screen" },
              { k: "Key actions", v: "2", d: "See the machines, then ask for a quote" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/NdWZMBQ4/MECHANICAL-Machines-main1.png", alt: "Final result" }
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