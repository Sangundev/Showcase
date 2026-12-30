// app 1 - Zalo Mini App Tmark (Miniai)

// Danh sách ảnh của case này: đổi link ở đây là mọi chỗ bên dưới đổi theo
const TMARK_IMG = {
  cover: "assets/img/Miniapp/img.webp",
  home: "assets/img/Miniapp/Home.webp",
  function1: "assets/img/Miniapp/function.webp",
  function2: "assets/img/Miniapp/function-1.webp",
  ai1: "assets/img/Miniapp/Ai.webp",
  ai2: "assets/img/Miniapp/Ai-1.webp",
  share: "assets/img/Miniapp/Sharre.webp",
  details: "assets/img/Miniapp/Details_pd.webp",
  order: "assets/img/Miniapp/Order.webp",
  buyOrder: "assets/img/Miniapp/Buy-order.webp",
  color1: "assets/img/Miniapp/Color.webp",
  color2: "assets/img/Miniapp/Color-1.webp",
  adapt: "assets/img/Miniapp/Kha-nang-thich-ung.webp",
};

window.PRODUCTS = window.PRODUCTS || [];
window.PRODUCTS.push({
  id: "app-zalo-tmark",
  pin: 3, // số nhỏ đứng trước
  file: "zalo-tmark",
  name: "Tmark (Miniai) - Zalo Mini App",
  imgs: [TMARK_IMG.ai2],
  price: 0,
  color: "#1c3df0",
  dots: ["#1c3df0", "#dfe8ff"],
  isNew: 1,
  kind: "case",
  brand: "Tmark (Miniai)",
  fit: "Zalo Mini App",
  label: "App design",
  field: "Affiliate / Thương mại",

  detail: {
    eyebrow: "CASE 02 · APP DESIGN · ZALO MINI APP",
    title: "Tmark (Miniai): hơn cả mua sắm, là hành trình khách muốn quay lại",
    lead: "Từ trang chủ, đặt hàng, đặt lịch đến điểm thành viên, vòng quay may mắn, hoa hồng affiliate và trợ lý AI trả lời khách, toàn bộ hành trình nằm trong một mini app trên Zalo.",
    desc: "Thiết kế Zalo Mini App cho Tmark (Miniai) gồm 17 nhóm màn hình: trang chủ, ưu đãi, danh mục, trang affiliate, chi tiết sản phẩm, đặt lịch, giỏ hàng, thanh toán, đơn hàng, hủy đơn, địa chỉ, chia sẻ, danh sách giới thiệu, minigame, khảo sát, tin tức và khu vực thành viên. Tất cả được dựng từ một thư viện component chung và một hệ màu đổi được theo lĩnh vực.",
    meta: [
      { k: "Vai trò", v: "UI/UX Designer" },
      { k: "Thời gian", v: "2024" },
      { k: "Phạm vi", v: "Zalo Mini App / UI Design / Component / Prototype" },
      { k: "Phối hợp", v: "Tmark (Miniai) / Đội phát triển" },
    ],
    hero: TMARK_IMG.color1,

    sections: [
      /* ---------- 01 · BỐI CẢNH ---------- */
      {
        label: "Bối cảnh & Thách thức",
        title: "Nhiều chức năng như một app bán hàng, nhưng phải gọn và quen tay trong Zalo",
        text: "Tmark (Miniai) không chỉ để bán hàng: khách còn tích điểm, nhận voucher, giới thiệu bạn bè và liên hệ shop mà không cần tải thêm ứng dụng. Chỉ cần mở Zalo, gõ tên mini app vào ô tìm kiếm là vào được.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "01", t: "Khung của Zalo: góc phải thanh tiêu đề luôn có nút ba chấm và nút đóng, nên tiêu đề, giỏ hàng và ô tìm kiếm phải được bố trí quanh vùng này" },
              { n: "02", t: "Trang chủ gom banner, lối tắt, ô quan tâm Official Account, sản phẩm nổi bật và danh mục mà vẫn phải dễ đọc trên màn hình nhỏ" },
              { n: "03", t: "Là template cho nhiều doanh nghiệp: tên công ty, tông màu, danh mục, sản phẩm và phần quà đều là nội dung thay được" },
              { n: "04", t: "Bán cả sản phẩm lẫn dịch vụ: có món mua ngay, có món cần đặt lịch hoặc đăng ký tư vấn, nên nút hành động phải đổi theo loại sản phẩm" },
            ],
          },
          {
            type: "callout",
            text: "Hướng thiết kế: tổ chức nội dung, danh mục và tin tức rõ ràng như một website, thao tác bằng thanh 5 tab, nút nổi và bảng trượt từ dưới lên như một ứng dụng di động.",
          },
        ],
      },

      /* ---------- 02 · SƠ ĐỒ HÀNH ĐỘNG ---------- */
      {
        label: "Phân tích & xác định vấn đề",
        title: "Từ ba lối vào đến các hành động chính trên trang chủ",
        text: "Khách vào mini app bằng cách tìm tên trong Zalo, mở link được chia sẻ hoặc quét mã QR. Từ trang chủ, khách cần đến được ngay việc mình muốn: mua hàng, chơi minigame, giới thiệu bạn bè hoặc hỏi shop.",
        blocks: [
          {
            type: "graph",
            dark: true,
            cols: 5,
            nodes: [
              { id: "a1", t: "Tìm tên trong Zalo", d: "Gõ tên vào ô tìm kiếm", c: 1, r: 1 },
              { id: "a2", t: "Link được chia sẻ", d: "Gửi qua Zalo", c: 3, r: 1 },
              { id: "a3", t: "Quét mã QR", d: "Mã từ bảng chia sẻ", c: 5, r: 1 },
              { id: "b", t: "Trang chủ", d: "Banner · lối tắt · sản phẩm", c: 3, r: 2 },
              { id: "c", t: "Khách muốn làm gì?", d: "Nút hỗ trợ nổi · chat AI", c: 3, r: 3 },
              { id: "d", t: "Xem sản phẩm", d: "Danh mục · chi tiết · yêu thích", c: 1, r: 4 },
              { id: "e", t: "Chơi minigame", d: "Lối tắt Mini game", c: 3, r: 4 },
              { id: "f", t: "Giới thiệu bạn bè", d: "Nút chia sẻ nổi", c: 5, r: 4 },
              { id: "h", t: "Mua, đặt lịch, tư vấn", d: "Tùy loại sản phẩm", c: 1, r: 5 },
              { id: "i", t: "Vòng quay may mắn", d: "5 điểm mỗi lượt", c: 3, r: 5 },
              { id: "j", t: "Chọn cách chia sẻ", d: "Copy link · Zalo · mã QR", c: 5, r: 5 },
              { id: "g", t: "Thanh toán & theo dõi đơn", d: "Địa chỉ · voucher · điểm", c: 3, r: 6, hl: true },
            ],
            edges: [
              ["a1", "b", "vh"], ["a2", "b"], ["a3", "b", "vh"], ["b", "c"],
              ["c", "d", "side"], ["c", "e"], ["c", "f", "side"],
              ["d", "h"], ["e", "i"], ["f", "j"], ["h", "g", "vh"],
            ],
          },
        ],
      },

      /* ---------- 03 · KIẾN TRÚC THÔNG TIN ---------- */
      {
        label: "Kiến trúc thông tin",
        title: "Năm tab điều hướng làm khung cho 17 nhóm màn hình",
        text: "Thanh dưới cùng gồm Trang chủ, Ưu đãi, Danh mục, Giỏ hàng và Thành viên. Ở trang chủ, một hàng lối tắt vuốt ngang dẫn tới Mini game, Yêu thích, Tin tức, Ưu đãi, Góp ý, Về chúng tôi, Khảo sát, Cộng tác và Đại lý. Hai nút nổi hỗ trợ và chia sẻ nằm ở mép phải.",
        blocks: [
          {
            type: "graph",
            dark: true,
            cols: 5,
            nodes: [
              { id: "root", t: "Tmark (Miniai)", d: "Mở trong Zalo", c: 3, r: 1, hl: true },
              { id: "t1", t: "Trang chủ", d: "Tab 1", c: 1, r: 2 },
              { id: "t2", t: "Ưu đãi", d: "Tab 2", c: 2, r: 2 },
              { id: "t3", t: "Danh mục", d: "Tab 3", c: 3, r: 2 },
              { id: "t4", t: "Giỏ hàng", d: "Tab 4", c: 4, r: 2 },
              { id: "t5", t: "Thành viên", d: "Tab 5", c: 5, r: 2 },
              { id: "t1a", t: "Khám phá", d: "Banner · lối tắt · sản phẩm nổi bật", c: 1, r: 3 },
              { id: "t2a", t: "Điểm & voucher", d: "Thẻ thành viên · điểm danh · quyền lợi", c: 2, r: 3 },
              { id: "t3a", t: "Danh mục", d: "Chip danh mục · lưới hai cột", c: 3, r: 3 },
              { id: "t4a", t: "Giỏ & thanh toán", d: "Chọn món · địa chỉ · xác nhận", c: 4, r: 3 },
              { id: "t5a", t: "Tài khoản", d: "Đơn hàng · đối tác · 8 mục cá nhân", c: 5, r: 3 },
            ],
            edges: [
              ["root", "t1", "side"], ["root", "t2"], ["root", "t3"], ["root", "t4"], ["root", "t5", "side"],
              ["t1", "t1a"], ["t2", "t2a"], ["t3", "t3a"], ["t4", "t4a"], ["t5", "t5a"],
            ],
          },
        ],
      },

      /* ---------- 04 · LUỒNG MUA HÀNG ---------- */
      {
        label: "Luồng người dùng",
        title: "Từ lúc mở app đến khi đánh giá đơn hàng",
        text: "Luồng mua hàng được thiết kế đủ cả trạng thái trống, đang chọn, xác nhận và thành công.",
        blocks: [
          {
            type: "flow",
            items: [
              "Trang chủ & danh mục",
              "Chi tiết sản phẩm",
              "Giỏ hàng, chọn món",
              "Địa chỉ, voucher, điểm",
              "Xác nhận thanh toán",
              "Theo dõi & đánh giá đơn",
            ],
          },
          {
            type: "cards",
            items: [
              { n: "Giỏ hàng", t: "Chọn từng món hoặc tất cả, chỉnh số lượng, thấy ngay tổng tiền và số tiền tiết kiệm; giỏ trống thì nút Mua hàng bị khóa" },
              { n: "Thanh toán", t: "Chọn MoMo, ngân hàng hoặc tiền mặt; thêm địa chỉ, lời nhắn và voucher bằng bảng trượt mà không rời màn hình" },
              { n: "Đơn hàng", t: "Tab trạng thái: Chờ xác nhận, Đã xác nhận, Sẵn sàng giao, Đang giao, Đánh giá đơn hàng; giao xong có nút Viết đánh giá" },
              { n: "Hủy đơn", t: "Chỉ hủy được khi đơn còn chờ xác nhận; sau đó nút chuyển xám. Khi hủy, khách chọn 1 trong 5 lý do hoặc ghi lý do khác" },
            ],
          },
        ],
      },

      /* ---------- 05 · MÀN HÌNH CHÍNH ---------- */
      {
        label: "Thiết kế & tối ưu giao diện",
        title: "Bốn chặng chính: khám phá, hỏi shop, chốt đơn và theo dõi đơn",
        text: "Bốn nhóm màn hình quyết định trải nghiệm: trang chủ kèm chi tiết sản phẩm, hỗ trợ qua trợ lý AI, đặt lịch kèm thanh toán, và theo dõi đơn sau khi mua.",
        blocks: [
          {
            type: "module",
            tag: "Bước 1",
            title: "Trang chủ và chi tiết sản phẩm",
            text: "Trang chủ gồm lời chào kèm ảnh đại diện, ô tìm kiếm, banner, lối tắt, ô Quan tâm Official Account và Sản phẩm nổi bật. Cuộn xuống là thanh danh mục và lưới hai cột. Thẻ sản phẩm hiện nhãn Nổi bật, mức giảm, giá gốc gạch ngang, giá bán, lượt bán và nút thêm nhanh. Trang chi tiết có nút yêu thích, mô tả Xem thêm / Thu gọn, đánh giá, gợi ý Bạn có thể quan tâm và thanh đáy Chat Zalo, Thêm giỏ hàng, Mua ngay.",
            chips: [
              { k: "Màn hình", v: "Home, Category, Details" },
              { k: "Thẻ sản phẩm", v: "Nhãn · giá giảm · lượt bán · thêm nhanh" },
              { k: "Điều hướng", v: "5 tab + 2 nút nổi" },
            ],
            imgs: [TMARK_IMG.home],
          },
          {
            type: "module",
            tag: "Bước 2",
            title: "Nút hỗ trợ nổi, trợ lý AI Tâm và chia sẻ sản phẩm",
            text: "Nút hỗ trợ nổi ở mép phải mở menu Tổng đài, Chat cùng shop, Liên hệ lại, Phản hồi và Về chúng tôi. Chọn Chat cùng shop là vào thẳng cuộc trò chuyện Zalo với Tâm, trợ lý AI của Official Account, trả lời khách 24/7 bằng tin nhắn, hình ảnh và nút liên hệ. Ngay dưới là nút chia sẻ nổi, mở bảng trượt với Copy link, Chia sẻ qua Zalo và Quét mã QR; bảng mã QR cho phép chia sẻ hoặc tải về máy, còn Chia sẻ qua Zalo mở thẳng khung chat để gửi cho bạn bè.",
            chips: [
              { k: "Màn hình", v: "Home, Support menu, Chat OA, Share, QR" },
              { k: "Hỗ trợ", v: "Tổng đài · Chat AI · Liên hệ lại · Phản hồi" },
              { k: "Chia sẻ", v: "Copy link · Zalo · mã QR" },
            ],
            imgs: [TMARK_IMG.ai1, TMARK_IMG.share],
          },
          {
            type: "module",
            tag: "Bước 3",
            title: "Đặt lịch, đăng ký tư vấn và thanh toán",
            text: "Từ trang chi tiết, nút hành động đổi theo loại sản phẩm. Sản phẩm cần hẹn có nút Đặt lịch ngay: khách chọn dịch vụ, cửa hàng, ngày và giờ trên mặt đồng hồ. Sản phẩm cần tư vấn có nút Đăng ký, mở biểu mẫu gồm họ tên, số điện thoại, email, nội dung và ngày tư vấn. Sản phẩm mua trực tiếp đi qua trang thanh toán: lời nhắn, voucher, bật tắt điểm tích lũy, chọn phương thức thanh toán, rồi xác nhận số tiền trong bảng trượt Xác nhận thanh toán với hai nút Quay lại và Xác nhận.",
            chips: [
              { k: "Màn hình", v: "Details, Booking, Consult form, Checkout, Payment confirm" },
              { k: "Hành động", v: "Mua ngay · Đặt lịch · Đăng ký tư vấn" },
              { k: "Thanh toán", v: "Voucher · điểm tích lũy · MoMo · ngân hàng · tiền mặt" },
            ],
            imgs: [TMARK_IMG.details, TMARK_IMG.buyOrder],
          },
          {
            type: "module",
            tag: "Bước 4",
            title: "Theo dõi đơn, hủy đơn và viết đánh giá",
            text: "Danh sách đơn chia theo tab trạng thái. Trang chi tiết đơn hiện sản phẩm, thông tin nhận hàng, voucher, điểm và tổng tiền. Đơn còn chờ xác nhận có nút Hủy đơn hàng màu đỏ, sau đó nút chuyển xám; đơn đã giao có nút Viết đánh giá màu vàng ở đáy màn hình.",
            chips: [
              { k: "Màn hình", v: "Order list, Order detail, Cancel" },
              { k: "Trạng thái", v: "Chờ xác nhận → Đang giao → Đánh giá" },
              { k: "Hủy đơn", v: "5 lý do có sẵn · lý do khác" },
            ],
            imgs: [TMARK_IMG.order],
          },
        ],
      },

      /* ---------- 06 · GIỮ CHÂN & AFFILIATE ---------- */
      {
        label: "Thành viên & Affiliate",
        title: "Cho khách lý do quay lại và giới thiệu thêm người mới",
        text: "Điểm thưởng nối các hoạt động với nhau: điểm danh, khảo sát và giới thiệu để nhận điểm, rồi dùng điểm khi quay thưởng hoặc thanh toán.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "Thẻ thành viên", t: "Mã vạch, điểm, hạng và thanh tiến độ cho biết còn bao nhiêu điểm để lên hạng Vàng; kèm nút Điểm danh ngay và danh sách voucher" },
              { n: "Khảo sát", t: "Danh sách form có trạng thái Điền ngay hoặc Hoàn thành, mỗi form được 5 điểm" },
              { n: "Mini game", t: "Mời quan tâm OA, quay vòng 6 ô quà với 5 điểm mỗi lượt, hiện popup chúc mừng và lưu lịch sử quay kèm cách nhận quà" },
              { n: "Trang Affiliate", t: "Xếp hạng Top sản phẩm theo lượt bán và danh sách Sản phẩm bán chạy để người giới thiệu chọn hàng chia sẻ" },
              { n: "Hoa hồng", t: "Giải thích cách tính 3 bước, ví dụ minh họa và vòng đời số dư: Dự kiến, Đã nhận, Đã rút, Hoàn trả" },
              { n: "Người giới thiệu", t: "Lọc theo khoảng ngày, xem tên, tổng chi, nhắn tin từng khách và tổng số khách; có trạng thái danh sách trống" },
            ],
          },
          {
            type: "image",
            src: TMARK_IMG.function1,
            alt: "Vòng quay may mắn, tin tức, sản phẩm yêu thích và thẻ thành viên",
          },
          {
            type: "cards",
            items: [
              { n: "Tài khoản", t: "Sửa thông tin cá nhân, xem sản phẩm yêu thích, quản lý nhiều địa chỉ và đăng ký trở thành đối tác" },
              { n: "Nội dung & hỗ trợ", t: "Tin tức dạng lưới và trang bài viết, gửi phản hồi kèm hình ảnh, chat với Official Account" },
            ],
          },
          {
            type: "image",
            src: TMARK_IMG.function2,
            alt: "Khảo sát tích điểm, trang Affiliate và gửi phản hồi kèm hình ảnh",
          },
        ],
      },

      /* ---------- 07 · THƯ VIỆN COMPONENT ---------- */
      {
        label: "Thư viện component",
        title: "Mọi màn hình được ghép từ một bộ component chung",
        text: "Bộ style gồm Color (Black & White và dải Primary từ 700 đến 300), Typography (Poppins) và Effects (đổ bóng nhiều mức, backdrop blur). Xanh dương dành cho thanh tiêu đề, nút chính và tab đang chọn; đỏ cho nhãn nổi bật và hủy đơn; vàng cho nút viết đánh giá; xanh lá cho thông báo thành công. Từ bộ style này, các component được dựng một lần rồi dùng lại ở cả 17 nhóm màn hình.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "Điều hướng", t: "Thanh tiêu đề chừa vùng nút Zalo, thanh 5 tab, hàng lối tắt vuốt ngang, nút hỗ trợ và chia sẻ nổi" },
              { n: "Nội dung", t: "Thẻ sản phẩm, thẻ tin tức, thẻ voucher, thẻ thành viên, dòng đơn hàng và chip danh mục" },
              { n: "Nhập & chọn", t: "Ô nhập, biểu mẫu đăng ký tư vấn, bộ chọn ngày, mặt đồng hồ chọn giờ, công tắc điểm tích lũy, danh sách chọn một" },
              { n: "Bảng trượt & phản hồi", t: "Bảng chia sẻ, lý do hủy, xác nhận thanh toán, popup chúc mừng, thông báo thành công và trạng thái trống" },
            ],
          },
          {
            type: "image",
            src: TMARK_IMG.cover,
            alt: "Thư viện component của Zalo Mini App Tmark (Miniai)",
          },
        ],
      },

      /* ---------- 08 · KHẢ NĂNG THÍCH ỨNG ---------- */
      {
        label: "Khả năng thích ứng",
        title: "Một bộ khung, đổi được theo từng lĩnh vực",
        text: "Hệ màu Core & Semantic gồm dải Neutral, dải Primary và 7 dải thay thế: Orchid, Sunset, Honey, Ruby, Emerald, Lagoon, Moss. Mỗi ô màu ghi kèm mức tương phản AA/AAA, nên khi doanh nghiệp khác dùng template, chỉ cần thay dải Primary là toàn bộ nút, tab và thanh tiêu đề đổi theo mà vẫn đảm bảo dễ đọc.",
        blocks: [
          {
            type: "cards",
            items: [
              { n: "Tông màu", t: "Đổi dải Primary sang một trong 7 dải thay thế; component dùng biến màu nên không phải vẽ lại màn hình" },
              { n: "Nội dung", t: "Logo, tên công ty, banner, danh mục, sản phẩm và phần quà vòng quay đều là nội dung thay được" },
              { n: "Tính năng", t: "Nút hành động đổi theo loại sản phẩm (Mua ngay, Đặt lịch, Đăng ký); minigame, khảo sát và affiliate là các khối có thể bật hoặc bỏ" },
              { n: "Thanh toán & hỗ trợ", t: "Các phương thức thanh toán nằm chung một danh sách nên thêm bớt không ảnh hưởng bố cục; trợ lý AI gắn với Official Account của từng doanh nghiệp" },
            ],
          },
          {
            type: "image",
            src: TMARK_IMG.adapt,
            alt: "Hệ màu Core & Semantic với các dải màu thay thế",
          },
        ],
      },

      /* ---------- 09 · KẾT QUẢ ---------- */
      {
        label: "Phạm vi thực hiện",
        title: "Một template mini app thương mại dùng lại được cho nhiều doanh nghiệp",
        text: "Dự án tạo ra bộ khung đi từ hành trình của khách đến từng màn hình, component và trạng thái cụ thể, áp dụng được cho các mini app bán hàng tiếp theo.",
        blocks: [
          {
            type: "metrics",
            items: [
              { k: "Nhóm màn hình đã thiết kế", v: "17", d: "Từ trang chủ, minigame, affiliate đến thanh toán và hủy đơn" },
              { k: "Tab điều hướng", v: "5", d: "Trang chủ, Ưu đãi, Danh mục, Giỏ hàng, Thành viên" },
              { k: "Phương thức thanh toán", v: "3", d: "MoMo, ngân hàng, tiền mặt" },
              { k: "Dải màu thay thế", v: "7", d: "Orchid, Sunset, Honey, Ruby, Emerald, Lagoon, Moss" },
            ],
          },
          {
            type: "callout",
            text: "Giá trị cốt lõi: mua hàng, tích điểm, giới thiệu bạn bè và hỏi trợ lý AI đều nằm chung trong Zalo, khách không phải cài thêm ứng dụng.",
          },
          {
            type: "image",
            src: TMARK_IMG.color2,
            alt: "Tổng quan Zalo Mini App Miniai",
          },
        ],
      },
    ],

    contact: {
      email: "nguyenngocsang1682@gmail.com",
      chatLabel: "Zalo",
      chat: "0374 059 466",
      cv: "assets/cv.pdf",
    },
  },
});