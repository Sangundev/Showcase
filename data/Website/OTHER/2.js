// website other 2
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-other-2",
  file: "website-other-2",
  name: "HP HOME - Rental Room Website",
  imgs: [
    "https://i.ibb.co/S7d4nWW0/Other-fields-Rental-room-main.png",
    "https://i.ibb.co/XZhYvtdD/i-Phone-Duo-Mockup.png"
  ],
  price: 0,
  color: "#2b2b2b",
  dots: ["#2b2b2b", "#f2b01e"],
  isNew: 1,
  kind: "case",
  brand: "HP HOME",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Other fields",

  detail: {
    popup: true,
    eyebrow: "CASE 25 · WEB DESIGN · OTHER FIELDS",
    title: "HP HOME",
    lead: "A clean, modern website that makes finding an affordable room in Ho Chi Minh City feel simple and safe.",
    desc: "Website design for HP HOME: a charcoal and warm yellow brand identity, clear cards for student apartments and fully furnished rooms, trust numbers and customer feedback, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/S7d4nWW0/Other-fields-Rental-room-main.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/tpHKvh3h/Other-fields-Rental-room-outer.png",
      inner: "https://i.ibb.co/xKfn5HXJ/Other-fields-Rental-room-inner.png",
      portrait: "https://i.ibb.co/xKfn5HXJ/Other-fields-Rental-room-inner.png",
      seated: "https://i.ibb.co/xKfn5HXJ/Other-fields-Rental-room-inner.png",
      standing: "https://i.ibb.co/ymTLpnR6/Other-fields-Rental-room-system.png",
      durability: "https://i.ibb.co/S7d4nWW0/Other-fields-Rental-room-main.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website HP HOME thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: giới thiệu HP HOME, các loại phòng và những con số ấn tượng trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sổ tìm phòng: bố cục thu gọn như trên tablet, các loại phòng cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, thẻ loại phòng rõ ràng và nút liên hệ ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem thông tin phòng và đánh giá khách hàng ở góc nhìn thoải mái, như đang cùng bạn bè chọn chỗ ở.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xám than, điểm nhấn vàng và logo HP HOME nhìn rõ từ xa.",
        durability: "Xám than từ logo HP HOME được dùng nhất quán trên mọi màn hình, từ banner đến thẻ phòng và nút liên hệ."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A room rental brand for students and workers, and a website that must feel clear and trustworthy",
        text: "HP HOME offers student apartments and fully furnished rooms at fair prices in Ho Chi Minh City. The website had to explain the room types simply, build trust and make contacting the team easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Renters worry about prices, hidden fees and whether the room is real" },
              { n: "02", t: "Different room types can look confusing when they are all in one list" },
              { n: "03", t: "Young renters decide fast and expect a quick, clear answer" },
              { n: "04", t: "Visitors should be guided to one action: choose a room type and contact the team" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the renter's journey, find where people may leave",
        text: "Looking at the path from landing on the page to contacting the team, there are a few points where renters tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: renters must see who HP HOME is, what room types it offers and why it can be trusted on the first screens." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",       d: "Search · social media · referral",    c: 2, r: 1 },
              { id: "b", t: "First screen",       d: "Logo · promise · team photo",         c: 2, r: 2 },
              { id: "c", t: "Pick a room type",   d: "Student apartment · furnished room",  c: 1, r: 3 },
              { id: "d", t: "Check the proof",    d: "Numbers · customer feedback",         c: 3, r: 3 },
              { id: "e", t: "Contact the team",   d: "Phone · message · visit",             c: 2, r: 4, hl: true }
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
        title: "Charcoal and soft gray with a warm yellow accent, used the same way on every screen",
        text: "The identity grows from the HP HOME logo: charcoal for stability and trust, soft grays for a calm, modern feel, and a warm yellow accent borrowed from the team's space for highlights. One clean type system keeps room names and numbers easy to read.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/ymTLpnR6/Other-fields-Rental-room-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Charcoal for stability and trust" },
              { v: "Soft grays for a calm, modern feel" },
              { v: "Warm yellow for small highlights" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screens show the brand, the room types and the proof",
        text: "The layout is built in three steps: an about section that explains why to choose HP HOME, clear cards for each room type, and trust numbers with customer feedback.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "An about section that answers \"why HP HOME?\"",
            text: "A short, friendly introduction with a real team photo shows renters who they will be dealing with before they read a long text.",
            chips: [
              { k: "Before", v: "A long company introduction" },
              { k: "After", v: "Short text with a real team photo" },
              { k: "Result", v: "Trust built right away" }
            ],
            img: "https://i.ibb.co/tpHKvh3h/Other-fields-Rental-room-outer.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Clear cards for each room type",
            text: "Student apartments and fully furnished rooms get their own cards with a simple icon and a short description, so renters can pick what fits them.",
            chips: [
              { k: "Before", v: "All rooms in one long list" },
              { k: "After", v: "One card per room type" },
              { k: "Result", v: "Faster to choose a room" }
            ],
            img: "https://i.ibb.co/xKfn5HXJ/Other-fields-Rental-room-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Trust numbers and customer feedback",
            text: "Bold numbers and short customer comments give renters the proof they look for before they call.",
            chips: [
              { k: "Before", v: "Promises with no proof" },
              { k: "After", v: "Numbers and real feedback" },
              { k: "Result", v: "More credible, easier to decide" }
            ],
            img: "https://i.ibb.co/XZhYvtdD/i-Phone-Duo-Mockup.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a room rental website",
        text: "From this project, the process goes from brand feeling to the renter's action, and can be reused for the next housing and service websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Charcoal, soft gray and warm yellow, used on every screen" },
              { k: "Key actions", v: "2", d: "Pick a room type, then contact the team" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/XZhYvtdD/i-Phone-Duo-Mockup.png", alt: "Final result" }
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