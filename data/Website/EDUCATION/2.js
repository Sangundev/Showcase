// website education 2
window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "website-education-2",
  file: "website-education-2",
  name: "Anish TOEIC - Skills Training Website",
  imgs: [
    "https://i.ibb.co/WWmM8jZX/EDUCATION-Preschool-main.png",
    "https://i.ibb.co/Ps1DKMQJ/EDUCATION-Skills-training-main1.png"
  ],
  price: 0,
  color: "#1f4e9c",
  dots: ["#1f4e9c"],
  isNew: 1,
  kind: "case",
  brand: "Anish TOEIC",
  fit: "iPhone Duo",
  label: "Web design",
  field: "Education",

  detail: {
    popup: true,
    eyebrow: "CASE 08 · WEB DESIGN · EDUCATION",
    title: "Anish TOEIC",
    lead: "A clear, energetic website that helps learners trust the course, find study materials and sign up for TOEIC training.",
    desc: "Website design for Anish TOEIC: blue and orange brand identity, course and document showcase, and a simple sign-up flow, designed mobile-first.",
    meta: [
      { k: "Role", v: "UI/UX Designer" },
      { k: "Year", v: "2025" },
    ],
    hero: "https://i.ibb.co/BVCSt9KN/EDUCATION-Preschool-brand.png",
    duo: {
      src: "assets/duo/index.html",
      outer: "https://i.ibb.co/tPN83TSf/EDUCATION-Skills-training-outer.png",
      inner: "https://i.ibb.co/jZ4CG1f4/EDUCATION-Skills-training-inner.png",
      portrait: "https://i.ibb.co/jZ4CG1f4/EDUCATION-Skills-training-inner.png",
      seated: "https://i.ibb.co/jZ4CG1f4/EDUCATION-Skills-training-inner.png",
      standing: "https://i.ibb.co/FLv7FQ1C/EDUCATION-Skills-training-system.png",
      durability: "https://i.ibb.co/BVCSt9KN/EDUCATION-Preschool-brand.png",
      texts: {
        foldable: "Một thiết kế, nhiều màn hình. Kéo thanh bên dưới để mở máy và xem website Anish TOEIC thích ứng từ màn hình ngoài sang màn hình trong.",
        landscape: "Màn hình mở rộng cho thấy trọn bố cục desktop: banner khóa học, các bước luyện tập và thư viện tài liệu trong một màn hình.",
        portrait: "Cầm dọc như một cuốn sách luyện thi: bố cục thu gọn như trên tablet, khóa học và tài liệu cuộn dọc dễ đọc.",
        closed: "Khi gập lại, màn hình ngoài hiển thị bản mobile: một cột, tiêu đề lớn, nút đăng ký ở vị trí dễ chạm.",
        seated: "Đặt máy xuống bàn để học viên xem lộ trình và tài liệu ở góc nhìn thoải mái, như đang ngồi ôn bài.",
        standing: "Dựng máy hình chữ A để trưng bày hệ thống nhận diện: bảng màu xanh, cam và kiểu chữ nhìn rõ từ xa.",
        durability: "Xanh dương và điểm nhấn cam từ logo Anish TOEIC được dùng nhất quán trên mọi màn hình, từ banner đến nút đăng ký."
      },
      figma:
        "https://www.figma.com/proto/TODO",
    },
    sections: [
      /* ---------- 01 ---------- */
      {
        label: "Context & Challenge",
        title: "A TOEIC center that wants to look reliable, and a website that must prove it",
        text: "Anish TOEIC helps learners prepare for the TOEIC exam. The website had to show real classes, explain the learning steps and make signing up feel easy.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Learners compare many centers, so trust must be built in seconds" },
              { n: "02", t: "Courses, practice steps and documents can make the page crowded" },
              { n: "03", t: "A new center needs real photos to show real classes and real students" },
              { n: "04", t: "Visitors should be guided to one action: sign up for a course" }
            ]
          }
        ]
      },

      /* ---------- 02 ---------- */
      {
        label: "Analysis",
        title: "From the learner's journey, find where people may leave",
        text: "Looking at the path from landing on the page to signing up, there are a few points where learners tend to stop.",
        blocks: [
          { type: "callout", text: "Biggest bottleneck: learners must see the course promise, real classes and how to sign up on the first screen." },
          {
            type: "graph",
            dark: true,
            cols: 3,
            nodes: [
              { id: "a", t: "Land on page",      d: "Search · social media · referral", c: 2, r: 1 },
              { id: "b", t: "First screen",      d: "Banner · course · logo",           c: 2, r: 2 },
              { id: "c", t: "Check the course",  d: "Steps · schedule · results",       c: 1, r: 3 },
              { id: "d", t: "See study documents", d: "Books · practice tests",         c: 3, r: 3 },
              { id: "e", t: "Sign up or contact", d: "Sign-up form · hotline",          c: 2, r: 4, hl: true }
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
        title: "Trusted blue with energetic orange, used the same way on every screen",
        text: "The identity grows from the Anish TOEIC logo: a strong blue for trust and study, and orange for energy and action. One clear type system keeps headings and course information easy to read.",
        blocks: [
          { type: "image", src: "https://i.ibb.co/FLv7FQ1C/EDUCATION-Skills-training-system.png", alt: "Color and typography system" },
          {
            type: "chips",
            items: [
              { v: "Blue for trust and learning" },
              { v: "Orange for energy and sign-up buttons" },
              { v: "Clean, simple text that is easy to read" }
            ]
          }
        ]
      },

      /* ---------- 04 ---------- */
      {
        label: "Interface Design",
        title: "Make the first screen show the course, the people and the next step",
        text: "The layout is built in three steps: a bold banner that states the course, a block that shows how learners practice, and a document library that gives extra value.",
        blocks: [
          {
            type: "module",
            tag: "Step 1",
            title: "A banner with the course promise and real students",
            text: "A bright blue and orange banner with a photo of real students tells learners what the course offers before they read a word.",
            chips: [
              { k: "Before", v: "Course info mixed with other content" },
              { k: "After", v: "Course banner on the first screen" },
              { k: "Result", v: "The offer is clear right away" }
            ],
            img: "https://i.ibb.co/Ps1DKMQJ/EDUCATION-Skills-training-main1.png"
          },
          {
            type: "module",
            tag: "Step 2",
            title: "Practice steps shown as simple cards",
            text: "The learning path is split into short cards with icons and a few words, so learners can understand how they will practice without long text.",
            chips: [
              { k: "Before", v: "One long text block" },
              { k: "After", v: "Short cards with icons" },
              { k: "Result", v: "Easier to scan and understand" }
            ],
            img: "https://i.ibb.co/jZ4CG1f4/EDUCATION-Skills-training-inner.png"
          },
          {
            type: "module",
            tag: "Step 3",
            title: "Real photos that build trust",
            text: "Photos of a full classroom and of teachers with students make the center feel real, which helps new learners feel safe before signing up.",
            chips: [
              { k: "Before", v: "Generic stock images" },
              { k: "After", v: "Real photos of classes" },
              { k: "Result", v: "More trust for new learners" }
            ],
            img: "https://i.ibb.co/tPN83TSf/EDUCATION-Skills-training-outer.png"
          }
        ]
      },

      /* ---------- 05 ---------- */
      {
        label: "Method & Result",
        title: "A clear design process for a training website",
        text: "From this project, the process goes from brand feeling to the learner's action, and can be reused for the next education websites.",
        blocks: [
          {
            type: "flow",
            items: ["Understand the brand", "User flow & wireframe", "Visual design", "Check on all devices", "Keep improving"]
          },
          {
            type: "metrics",
            items: [
              { k: "Main colors", v: "2", d: "Blue and orange, used on every screen" },
              { k: "Key actions", v: "2", d: "Sign up for a course, or browse study documents" }
            ]
          },
          { type: "image", src: "https://i.ibb.co/Ps1DKMQJ/EDUCATION-Skills-training-main1.png", alt: "Final result" }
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