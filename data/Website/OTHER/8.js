// website other 8
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-8",
  file: "website-other-8",
  name: "Điện Cơ Nguyễn Huy - Electrical & Machinery Website",
  imgs: [
    "https://i.ibb.co/21K29GfQ/Other-fields-EMG-main.png",
    "https://i.ibb.co/HT5B5kxQ/Other-fields-EMG-main1.png"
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
    lead: "A bold red website that shows industrial machines and repair services with trust and a clear way to ask for advice.",
    desc: "Website design for Điện Cơ Nguyễn Huy in Bình Dương: a red brand identity taken from the gear logo, large photos of welding machines and power tools, clear product cards, a short company introduction, and a simple way to contact the shop for advice, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/jk3jjBb9/Other-fields-EMG-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/twSssX8N/Other-fields-EMG-outer.png",
      inner: "https://i.ibb.co/Z6ygdYtx/Other-fields-EMG-inner.png",
      portrait: "https://i.ibb.co/Z6ygdYtx/Other-fields-EMG-inner.png",
      seated: "https://i.ibb.co/Z6ygdYtx/Other-fields-EMG-inner.png",
      standing: "https://i.ibb.co/1Jdz7D8g/Other-fields-EMG-system.png",
      durability: "https://i.ibb.co/21K29GfQ/Other-fields-EMG-main.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Điện Cơ Nguyễn Huy thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner máy công nghiệp, lưới sản phẩm chính và phần giới thiệu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, các nhóm sản phẩm cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ sản phẩm lớn và nút liên hệ tư vấn ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh máy móc ở góc nhìn thoải mái, như đang lật một cuốn catalogue thiết bị.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu đỏ, kiểu chữ và logo bánh răng nhìn rõ từ xa.",
        durability: "Màu đỏ từ logo Điện Cơ Nguyễn Huy được dùng nhất quán trên mọi màn hình, từ banner đến thẻ sản phẩm và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "An electrical and machinery shop, and a website that must feel reliable and professional",
        text: "Điện Cơ Nguyễn Huy repairs, maintains and installs electrical and mechanical equipment, and sells industrial machines and power tools. The website had to show the products clearly, build trust in the service and make asking for advice easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Many machines and tools look alike, so each product needs a clear photo and name" },
              { n: "02", t: "Customers want proof that the shop is experienced and reliable" },
              { n: "03", t: "Repair, maintenance and sales are different needs and must be easy to tell apart" },
              { n: "04", t: "Visitors should be guided to one action: pick what they need and contact the shop" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to asking for advice, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see the real products and a way to contact the shop on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",        d: "Search · social media · referral",       c: 2, r: 1 },
              { id: "b", t: "First screen",        d: "Logo · machine photo · contact button",  c: 2, r: 2 },
              { id: "c", t: "Browse the products", d: "Power tools · welding machines",         c: 1, r: 3 },
              { id: "d", t: "Read about the shop", d: "Experience · services · area",           c: 3, r: 3 },
              { id: "e", t: "Contact for advice",  d: "Call button · message",                  c: 2, r: 4, hl: true }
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
        title: "Strong red with a green accent, used the same way on every screen",
        text: "The identity grows from the gear logo: a confident red for energy and power, a green accent for secondary highlights, and a white base so photos of machines stay in focus. One clear type system keeps product names and headings easy to read.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/1Jdz7D8g/Other-fields-EMG-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Red for energy and power" },
              { v: "Green for secondary highlights" },
              { v: "White base so product photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the machines, the services and how to get advice",
        text: "The layout is built in three steps: a banner with real machines, a product grid with clear photos, and a short introduction that builds trust.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with real machines",
            text: "A large photo of welding machines and power tools on a red background, with the logo and a contact button, tells customers what the shop sells before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real machine photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "https://i.ibb.co/jk3jjBb9/Other-fields-EMG-brand.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A product grid with clear photos",
            text: "Each power tool gets a card with a clear photo and a short name, with a contact-for-advice block next to the grid, so customers find the product they need.",
            chips: [
              { k: "Before", v: "A text-only product list" },
              { k: "After", v: "One photo card per product" },
              { k: "Result", v: "Faster to find the right product" }
            ],
            img: "https://i.ibb.co/Z6ygdYtx/Other-fields-EMG-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A short introduction that builds trust",
            text: "A welcome section with the shop name, its main services and its working area explains who the shop is and why customers can rely on it.",
            chips: [
              { k: "Before", v: "A long, dense company text" },
              { k: "After", v: "A short introduction with key services" },
              { k: "Result", v: "Clear message, more contact" }
            ],
            img: "https://i.ibb.co/twSssX8N/Other-fields-EMG-outer.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for an industrial equipment website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next machinery and repair service websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Red, green and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Pick a product or service, then contact for advice" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/HT5B5kxQ/Other-fields-EMG-main1.png", alt: "Final result" }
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