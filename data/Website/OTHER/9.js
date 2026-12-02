// website other 9
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-9",
  file: "website-other-9",
  name: "AZ Elevator - Home Elevator Website",
  imgs: [
    "https://i.ibb.co/tMWR0jh8/Other-fields-elevator-main.png",
    "https://i.ibb.co/dwG8jqbk/Other-fields-elevator-main1.png"
  ],
  price: 0,
  color: "#d62828",
  dots: ["#d62828", "#8a8a8a"],
  isNew: 1,
  kind: "case",
  brand: "AZ Elevator",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Other fields",

  detail: {
    popup: true,
    eyebrow: "CASE 32 · WEB DESIGN · OTHER FIELDS",
    title: "AZ Elevator",
    lead: "A sharp red and gray website that makes elevator installation feel modern, safe and easy to ask about.",
    desc: "Website design for Công ty TNHH AZ Elevator: a red and gray identity taken from the AZ logo, large photos of elevators inside real homes, a clear \"why choose us\" section, imported equipment and service blocks, and a simple way to contact the company, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/qMS8p1F8/Other-fields-elevator-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/7t4hkpxP/Other-fields-elevator-outer.png",
      inner: "https://i.ibb.co/RptjhG1m/Other-fields-elevator-inner.png",
      portrait: "https://i.ibb.co/RptjhG1m/Other-fields-elevator-inner.png",
      seated: "https://i.ibb.co/RptjhG1m/Other-fields-elevator-inner.png",
      standing: "https://i.ibb.co/x87T67D6/Other-fields-elevator-system.png",
      durability: "https://i.ibb.co/tMWR0jh8/Other-fields-elevator-main.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website AZ Elevator thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner thang máy, lý do chọn chúng tôi và thiết bị nhập khẩu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, các hạng mục cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ dịch vụ lớn và nút liên hệ ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem hình ảnh thang máy trong không gian nhà ở ở góc nhìn thoải mái, như đang xem một bộ mẫu thiết kế.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu đỏ và xám, kiểu chữ và logo AZ nhìn rõ từ xa.",
        durability: "Màu đỏ từ logo AZ Elevator được dùng nhất quán trên mọi màn hình, từ banner đến thẻ dịch vụ và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "An elevator company, and a website that must feel safe, modern and reliable",
        text: "AZ Elevator supplies and installs elevators. Choosing one is a big decision about safety and money, so the website had to show real installations, explain the strengths of the company and make contact easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "An elevator is a safety product, so the site must build trust before anything else" },
              { n: "02", t: "Customers want to see how an elevator looks inside a real home or building" },
              { n: "03", t: "Technical terms are hard to read, so benefits must be explained simply" },
              { n: "04", t: "Visitors should be guided to one action: learn the strengths and contact the company" }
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
          { type: "callout", text: "Biggest bottleneck: customers must see a real elevator and the reasons to trust the company on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",        d: "Search · social media · referral",         c: 2, r: 1 },
              { id: "b", t: "First screen",        d: "Logo · elevator photo · contact button",   c: 2, r: 2 },
              { id: "c", t: "Why choose us",       d: "Strengths · imported equipment",           c: 1, r: 3 },
              { id: "d", t: "About the company",   d: "Introduction · experience · services",     c: 3, r: 3 },
              { id: "e", t: "Contact for advice",  d: "Call button · message",                    c: 2, r: 4, hl: true }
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
        title: "Confident red with calm grays, used the same way on every screen",
        text: "The identity grows from the AZ logo: a confident red for energy and precision, calm grays for a modern, technical feeling, and a white base so photos of elevators and interiors stay in focus. One clear type system keeps headings and technical points easy to read.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/x87T67D6/Other-fields-elevator-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Red for energy and precision" },
              { v: "Gray for a modern, technical feeling" },
              { v: "White base so elevator photos stand out" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the elevator, the strengths and how to get in touch",
        text: "The layout is built in three steps: a banner with a real elevator, a section that explains why to choose the company, and a short company introduction.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with a real elevator",
            text: "A large photo of an elevator inside a modern living space, with the logo and a contact button, tells customers what the company builds before they read a word.",
            chips: [
              { k: "Before", v: "Small photos in a list" },
              { k: "After", v: "Real elevator photo on the first screen" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "https://i.ibb.co/qMS8p1F8/Other-fields-elevator-brand.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Why choose us, with imported equipment and services",
            text: "Short blocks with icons explain the strengths of the company, followed by photos of imported equipment and the services provided, so customers understand the value quickly.",
            chips: [
              { k: "Before", v: "A long technical text" },
              { k: "After", v: "Short blocks with icons and photos" },
              { k: "Result", v: "Easier to understand and trust" }
            ],
            img: "https://i.ibb.co/RptjhG1m/Other-fields-elevator-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A short company introduction",
            text: "An \"About the company\" section with a large red title and a short paragraph explains who the company is in a clear, confident way.",
            chips: [
              { k: "Before", v: "A dense company profile" },
              { k: "After", v: "A short introduction with a strong title" },
              { k: "Result", v: "Clear message, more contact" }
            ],
            img: "https://i.ibb.co/7t4hkpxP/Other-fields-elevator-outer.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for an elevator company website",
        text: "From this project, the process goes from brand feeling to the customer's action, and can be reused for the next technical and construction equipment websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Red, gray and white, used on every screen" },
              { k: "Key actions", v: "2", d: "Learn the strengths, then contact for advice" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/dwG8jqbk/Other-fields-elevator-main1.png", alt: "Final result" }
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