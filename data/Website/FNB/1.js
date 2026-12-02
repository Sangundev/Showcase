// website fnb 1
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-fnb-1",
  file: "website-fnb-1",
  name: "666 - Bottled Water Website",
  imgs: [
    "https://i.ibb.co/hRXc0xcx/Fn-B-Bottled-Beverages-main.png",
    "https://i.ibb.co/gbc9L10c/Fn-B-Bottled-Beverages-main1.png"
  ],
  price: 0,
  color: "#d9262c",
  dots: ["#d9262c"],
  isNew: 1,
  kind: "case",
  brand: "666",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Food & Beverage",

  detail: {
    popup: true,
    eyebrow: "CASE 06 · WEB DESIGN · FOOD & BEVERAGE",
    title: "666",
    lead: "A clean, fresh website that makes bottled water feel pure, trustworthy and easy to order for families and offices.",
    desc: "Website design for 666 Bottled Water: blue and red brand identity, product list by bottle size and a simple ordering flow, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/jk96LpXb/Fn-B-Bottled-Beverages-innner.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/XZgSC6Rc/Fn-B-Bottled-Beverages-outer.png",
      inner: "https://i.ibb.co/jk96LpXb/Fn-B-Bottled-Beverages-innner.png",
      portrait: "https://i.ibb.co/jk96LpXb/Fn-B-Bottled-Beverages-innner.png",
      seated: "https://i.ibb.co/jk96LpXb/Fn-B-Bottled-Beverages-innner.png",
      standing: "https://i.ibb.co/KxMYBJ3F/Fn-B-Bottled-Beverages-system.png",
      durability: "https://i.ibb.co/J0Vwv4s/Fn-B-Bottled-Beverages-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website 666 thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner nước tinh khiết, danh sách sản phẩm theo dung tích và giới thiệu công ty trong một màn hình.",
        portrait: "Cầm dọc như một cuốn catalogue: bố cục thu gọn như trên tablet, các loại bình và chai cuộn dọc dễ xem.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, banner lớn, nút đặt hàng ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để xem danh sách sản phẩm và giá ở góc nhìn thoải mái, chọn loại nước nhanh hơn.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh, đỏ và kiểu chữ nhìn rõ từ xa.",
        durability: "Xanh dương tươi mát và đỏ nổi bật từ logo 666 được dùng nhất quán trên mọi màn hình, từ banner đến nút đặt hàng."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A brand of pure water, and a website that must feel as fresh as the product",
        text: "666 sells bottled water in many sizes, from small bottles to 20-liter bottles. The website had to show the range clearly, build trust in water quality and make ordering simple.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Water looks alike across brands, so the page must show freshness and quality" },
              { n: "02", t: "Many bottle sizes and prices can make the product list long and confusing" },
              { n: "03", t: "Families and offices need to find the right size and order fast" },
              { n: "04", t: "A company introduction must build trust without slowing the visitor down" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the buyer's journey, find where people may leave",
        text: "Looking at the path from landing on the page to placing an order, there are a few points where buyers tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: buyers must see the brand, the water quality message and the main bottle sizes on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",     d: "Search · social media · referral", c: 2, r: 1 },
              { id: "b", t: "First screen",     d: "Banner · brand · quality message", c: 2, r: 2 },
              { id: "c", t: "Choose a product", d: "Bottle sizes · prices",            c: 1, r: 3 },
              { id: "d", t: "Learn about us",   d: "Company · water source",           c: 3, r: 3 },
              { id: "e", t: "Order or call",    d: "Order button · hotline",           c: 2, r: 4, hl: true }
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
        title: "Fresh blue with a bold red, used the same way on every screen",
        text: "The identity builds on the red 666 logo with its yellow flower. Blue shades bring the feeling of clean water, and red is kept for the logo and the order buttons. One simple type system keeps product names and prices readable.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/KxMYBJ3F/Fn-B-Bottled-Beverages-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Blue shades for purity and freshness" },
              { v: "Red for the logo and order buttons" },
              { v: "Clean white space so products stay in focus" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the brand, the quality and the main products",
        text: "The layout is built in three steps: a fresh banner with the quality message, a product list grouped by bottle size, and real photos that make the brand feel close to families.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the quality message",
            text: "A bright blue banner with the 666 logo, a clear water message and product bottles tells visitors what the brand offers before they scroll.",
            chips: [
              { k: "Before", v: "Quality message hidden below the products" },
              { k: "After", v: "Banner with message on the first screen" },
              { k: "Result", v: "Trust built from the first look" }
            ],
            img: "https://i.ibb.co/gbc9L10c/Fn-B-Bottled-Beverages-main1.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Product list grouped by bottle size",
            text: "Small bottles and 20-liter bottles sit in clean cards on white, each with a short name, a price and a red order button, so buyers can compare sizes quickly.",
            chips: [
              { k: "Before", v: "One long, mixed list" },
              { k: "After", v: "Groups by size with price and button" },
              { k: "Result", v: "Easier to compare and order" }
            ],
            img: "https://i.ibb.co/jk96LpXb/Fn-B-Bottled-Beverages-innner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Real photos that bring the brand close to people",
            text: "Photos of a family sharing water and a woman drinking from a bottle show how the product fits daily life, which makes the brand feel warm and trustworthy.",
            chips: [
              { k: "Before", v: "Product photos only" },
              { k: "After", v: "Product plus real-life photos" },
              { k: "Result", v: "A friendlier, more trusted brand" }
            ],
            img: "https://i.ibb.co/hRXc0xcx/Fn-B-Bottled-Beverages-main.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a bottled beverage website",
        text: "From this project, the process goes from brand feeling to the buyer's action, and can be reused for the next food and beverage websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "2", d: "Blue and red, used on every screen" },
              { k: "Key actions", v: "2", d: "Choose a bottle size, or order and call the hotline" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/gbc9L10c/Fn-B-Bottled-Beverages-main1.png", alt: "Final result" }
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