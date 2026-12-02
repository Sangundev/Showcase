// website beauty 3
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-beauty-3",
  file: "website-beauty-3",
  name: "Cao Nail Studio - Nail Salon Website",
  imgs: [
    "https://i.ibb.co/F4Kp36R9/BEAUTY-WELLNESS-Nail-main.png",
    "https://i.ibb.co/35fMqvQ0/BEAUTY-WELLNESS-Nail-main1.png"
  ],
  price: 0,
  color: "#8c8c8c",
  dots: ["#8c8c8c"],
  isNew: 1,
  kind: "case",
  brand: "Cao Nail Studio",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Beauty & Wellness",

  detail: {
    popup: true,
    eyebrow: "CASE 13 · WEB DESIGN · BEAUTY & WELLNESS",
    title: "Cao Nail Studio",
    lead: "A clean, minimal website that shows nail work as small pieces of art and makes booking a set feel simple.",
    desc: "Website design for Cao Nail Studio: black, white and grey brand identity, nail gallery and a simple booking flow, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/QjYmryJC/BEAUTY-WELLNESS-Nail-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/F4HzFsQX/BEAUTY-WELLNESS-Nail-outer.png",
      inner: "https://i.ibb.co/4ZH0wrvC/BEAUTY-WELLNESS-Nail-inner.png",
      portrait: "https://i.ibb.co/4ZH0wrvC/BEAUTY-WELLNESS-Nail-inner.png",
      seated: "https://i.ibb.co/4ZH0wrvC/BEAUTY-WELLNESS-Nail-inner.png",
      standing: "https://i.ibb.co/67z1KjLr/BEAUTY-WELLNESS-Nail-system.png",
      durability: "https://i.ibb.co/QjYmryJC/BEAUTY-WELLNESS-Nail-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Cao Nail Studio thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: lời chào thương hiệu, bộ sưu tập mẫu nail và bảng dịch vụ trong một màn hình.",
        portrait: "Cầm dọc như một cuốn lookbook: bố cục thu gọn như trên tablet, các mẫu nail cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đặt lịch ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem mẫu nail và bảng giá ở góc nhìn thoải mái, như đang lật lookbook ngay tại tiệm.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xám và kiểu chữ nhìn rõ từ xa.",
        durability: "Đen, trắng và xám được dùng nhất quán trên mọi màn hình, từ logo CAO đến lời chào và bộ sưu tập mẫu nail."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A nail studio with a refined style, and a website that must show the work clearly",
        text: "Cao Nail Studio offers nail care and nail art. The website had to show real nail designs, explain the services simply and make booking quick.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Nail designs are small details, so photos must be large and clear" },
              { n: "02", t: "Many services and prices can make the page crowded" },
              { n: "03", t: "A new studio needs to look professional and trustworthy fast" },
              { n: "04", t: "Visitors should be guided to one action: book a set" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the customer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to booking, there are a few points where customers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: customers must see the studio style, real nail designs and how to book on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",     d: "Search · social media · map",     c: 2, r: 1 },
              { id: "b", t: "First screen",     d: "Welcome · logo · booking",        c: 2, r: 2 },
              { id: "c", t: "Look at designs",  d: "Nail gallery · photos",           c: 1, r: 3 },
              { id: "d", t: "Check services",   d: "Service list · prices",           c: 3, r: 3 },
              { id: "e", t: "Book or message",  d: "Booking button · contact",        c: 2, r: 4, hl: true }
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
        title: "Black, white and soft grey, used the same way on every screen",
        text: "The identity grows from the bold CAO logo: strong black type, a neutral grey palette for a clean look and plenty of white space so the nail photos stay the hero. One simple type system keeps headings and service text readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/67z1KjLr/BEAUTY-WELLNESS-Nail-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Black and white for a clean, modern mood" },
              { v: "Soft grey so photos stay in focus" },
              { v: "Bold logo, light elegant headings" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the studio's style, the designs and the next step",
        text: "The layout is built in three steps: a calm welcome block with the brand voice, a gallery of nail designs, and a clear service list with a booking button.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A welcome block with the brand voice",
            text: "A large serif greeting beside the vertical studio name tells visitors what the place feels like before they scroll.",
            chips: [
              { k: "Before", v: "Generic intro text" },
              { k: "After", v: "Welcome block on the first screen" },
              { k: "Result", v: "The style is clear right away" }
            ],
            img: "https://i.ibb.co/F4HzFsQX/BEAUTY-WELLNESS-Nail-outer.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "A gallery of nail designs",
            text: "Real photos of finished nails sit in a clean grid with short names, so customers can pick a style without reading long text.",
            chips: [
              { k: "Before", v: "Text-only service list" },
              { k: "After", v: "Photo grid with short names" },
              { k: "Result", v: "Easier to choose a design" }
            ],
            img: "https://i.ibb.co/4ZH0wrvC/BEAUTY-WELLNESS-Nail-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A real work photo that builds trust",
            text: "A close photo of a technician working on a client's nails shows real skill and care, which helps new customers feel safe before booking.",
            chips: [
              { k: "Before", v: "Generic stock images" },
              { k: "After", v: "Real photos of the work" },
              { k: "Result", v: "More trust for new customers" }
            ],
            img: "https://i.ibb.co/QjYmryJC/BEAUTY-WELLNESS-Nail-brand.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a nail salon website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next beauty and wellness websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Black, white and grey, used on every screen" },
              { k: "Key actions", v: "2", d: "Look at designs, or book a set" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/35fMqvQ0/BEAUTY-WELLNESS-Nail-main1.png", alt: "Final result" }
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