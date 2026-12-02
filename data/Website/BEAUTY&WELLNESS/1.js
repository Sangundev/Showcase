// website beauty 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-beauty-1",
  file: "website-beauty-1",
  name: "Hương Nhã Spa - Beauty Spa Website",
  imgs: [
    "https://i.ibb.co/BHChNxmZ/BEAUTY-WELLNESS-spa-main.png",
    "https://i.ibb.co/j9D7zn0d/BEAUTY-WELLNESS-spa-main1.png"
  ],
  price: 0,
  color: "#b98a62",
  dots: ["#b98a62"],
  isNew: 1,
  kind: "case",
  brand: "Hương Nhã Spa",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Beauty & Wellness",

  detail: {
    popup: true,
    eyebrow: "CASE 11 · WEB DESIGN · BEAUTY & WELLNESS",
    title: "Hương Nhã Spa",
    lead: "A calm, elegant website that lets guests feel the relaxation of the spa before they book.",
    desc: "Website design for Hương Nhã Spa: warm gold and cream brand identity, service showcase and a simple booking flow, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/jvcxYNwV/BEAUTY-WELLNESS-spa-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/5W02rqsx/BEAUTY-WELLNESS-spa-outer.png",
      inner: "https://i.ibb.co/Kz3xsHck/BEAUTY-WELLNESS-spa-inner.png",
      portrait: "https://i.ibb.co/Kz3xsHck/BEAUTY-WELLNESS-spa-inner.png",
      seated: "https://i.ibb.co/Kz3xsHck/BEAUTY-WELLNESS-spa-inner.png",
      standing: "https://i.ibb.co/PGpZf9D5/BEAUTY-WELLNESS-spa-system.png",
      durability: "https://i.ibb.co/jvcxYNwV/BEAUTY-WELLNESS-spa-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Hương Nhã Spa thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner ưu đãi, dịch vụ nổi bật và hình ảnh không gian spa trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sổ liệu trình: bố cục thu gọn như trên tablet, dịch vụ và hình ảnh cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đặt lịch ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem dịch vụ và hình ảnh liệu trình ở góc nhìn thoải mái, giúp khách mới yên tâm trước khi đặt lịch.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu nâu be và kiểu chữ nhìn rõ từ xa.",
        durability: "Nâu be, vàng đồng và kem được dùng nhất quán trên mọi màn hình, từ logo HN đến banner và khối dịch vụ nổi bật."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A spa built on relaxation, and a website that must feel as calm as the treatment",
        text: "Hương Nhã Spa offers beauty and wellness treatments. The website had to show the space, the signature services and make new guests feel safe enough to book.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "The calm, caring feeling of a treatment is hard to show on a screen" },
              { n: "02", t: "Many services can make the page crowded and hard to choose from" },
              { n: "03", t: "New guests need trust: real photos, real staff, real results" },
              { n: "04", t: "Visitors should be guided to one action: book a treatment" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the guest's journey, find where people may leave",
        text: "Looking at the path from landing on the page to booking, there are a few points where guests tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: guests must see the spa mood, the signature services and how to book on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",     d: "Search · social media · referral", c: 2, r: 1 },
              { id: "b", t: "First screen",     d: "Banner · offer · logo",            c: 2, r: 2 },
              { id: "c", t: "Look at services", d: "Treatments · photos",              c: 1, r: 3 },
              { id: "d", t: "Check trust",      d: "Staff · space · feedback",         c: 3, r: 3 },
              { id: "e", t: "Book or call",     d: "Booking button · hotline",         c: 2, r: 4, hl: true }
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
        title: "Warm beige and bronze gold, used the same way on every screen",
        text: "The identity grows from the gold HN logo: soft beige and cream for calm, bronze gold for elegance. One refined type system keeps service names and descriptions readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/PGpZf9D5/BEAUTY-WELLNESS-spa-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Warm beige and cream for a calm mood" },
              { v: "Bronze gold for elegance and quality" },
              { v: "Refined text for service names" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the mood, the services and the next step",
        text: "The layout is built in three steps: a warm banner with the offer, a block of signature services with real photos, and a gallery that shows the space and the staff.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the offer and the spa mood",
            text: "A warm banner with a treatment photo, gold decoration and a clear offer tells guests what the spa is like before they read a word.",
            chips: [
              { k: "Before", v: "Offers hidden below the services" },
              { k: "After", v: "Offer banner on the first screen" },
              { k: "Result", v: "The mood and the offer are clear" }
            ],
            img: "https://i.ibb.co/j9D7zn0d/BEAUTY-WELLNESS-spa-main1.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Signature services in arch frames",
            text: "Each service sits in a soft arch frame with a real photo and a short name, so guests can see the treatments without reading long text.",
            chips: [
              { k: "Before", v: "Text-only service list" },
              { k: "After", v: "Arch frames with photos and names" },
              { k: "Result", v: "Easier to scan and choose" }
            ],
            img: "https://i.ibb.co/5W02rqsx/BEAUTY-WELLNESS-spa-outer.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "A gallery that builds trust",
            text: "Real photos of the space, the staff and the treatments make the spa feel genuine, which helps new guests feel safe before booking.",
            chips: [
              { k: "Before", v: "Generic stock images" },
              { k: "After", v: "Real photos of the spa" },
              { k: "Result", v: "More trust for new guests" }
            ],
            img: "https://i.ibb.co/Kz3xsHck/BEAUTY-WELLNESS-spa-inner.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a spa website",
        text: "From this project, the process goes from brand feeling to the guest's action, and can be reused for the next beauty and wellness websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "3", d: "Beige, bronze gold and cream, used on every screen" },
              { k: "Key actions", v: "2", d: "Browse services, or book a treatment" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/j9D7zn0d/BEAUTY-WELLNESS-spa-main1.png", alt: "Final result" }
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