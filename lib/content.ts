/**
 * Single source of truth for all landing page copy.
 *
 * Source: client script "LandingPage_03_NguoiDanChuongTrinhTruyenHinh.docx" (S01–S13),
 * cross-checked with "PRO FILE MC.pdf" and the course poster.
 * Items still awaiting the client are tagged `// ⚑`.
 */

export const site = {
  name: "Khóa đào tạo Người dẫn chương trình Truyền hình",
  location: "Số 7 Nguyễn Thị Minh Khai, phường Sài Gòn, TP. Hồ Chí Minh",
} as const;

export const organizer = {
  name: "VTV Nam Bộ",
  fullName: "Trung tâm Truyền hình Việt Nam khu vực Nam Bộ (VTV Nam Bộ)",
  certifier: "Trường Cao đẳng Truyền hình",
  /** Header logo lockup (script S01). */
  logos: [
    { name: "VTV Nam Bộ", logo: "/images/brand/vtvnambo-light.png", width: 442, height: 110, h: "h-6 sm:h-7" },
    { name: "VTV College — Trường Cao đẳng Truyền hình", logo: "/images/brand/vtvcollege-light.png", width: 258, height: 183, h: "h-8 sm:h-9" },
  ],
} as const;

export const contact = {
  phones: [
    { label: "0972.22.00.77", href: "tel:+84972220077" },
    { label: "0916.005.095", href: "tel:+84916005095" },
  ],
  email: { label: "hocvienvtv9@gmail.com", href: "mailto:hocvienvtv9@gmail.com" },
  facebook: { label: "Hoccungvtv9", href: "https://www.facebook.com/hoccungvtv9" },
  website: { label: "vscn.edu.vn", href: "https://vscn.edu.vn" },
} as const;

/**
 * Google Form for S11.
 * Paste only the long ID from ".../forms/d/e/<ID>/viewform". While it is empty,
 * the registration card asks visitors to call the hotline instead.
 */
const FORM_ID: string = "1FAIpQLSerTMeWlYR6OJ_B4gWR4n05K6Adn22jDD81_D4Oze24NjOAwg"; // supplied by client (https://forms.gle/py1atReM5QAKievK8)
export const REGISTRATION_FORM_URL = FORM_ID ? `https://docs.google.com/forms/d/e/${FORM_ID}/viewform` : "";
export const REGISTER_ANCHOR = "#dang-ky";
export const CTA_LABEL = "Đăng ký tư vấn";

export const navLinks = [
  { href: "#tong-quan", label: "Tổng quan" },
  { href: "#giang-vien", label: "Giảng viên" },
  { href: "#chuong-trinh", label: "Chương trình" },
  { href: "#the-loai", label: "Thể loại dẫn" },
  { href: "#ket-qua", label: "Kết quả" },
  { href: "#hoi-dap", label: "Hỏi đáp" },
] as const;

/* S01 · Hero ----------------------------------------------------------- */

export const hero = {
  eyebrow: "Khóa đào tạo Người dẫn chương trình Truyền hình",
  headline: "Vững giọng nói, sắc bén tư duy biên tập, tự tin làm chủ ống kính",
  sub: "Rèn luyện kỹ năng của người dẫn chương trình cùng đội ngũ BTV, MC giàu kinh nghiệm. Học từ luyện giọng, xây dựng lời dẫn đến thực hành tại trường quay VTV Nam Bộ và dẫn chương trình sự kiện.",
  highlights: ["70% thực hành", "30% lý thuyết", "4 thể loại dẫn"],
  secondaryCta: "Xem chương trình học",
  image: {
    src: "/images/course/poster-mc.jpg",
    alt: "Poster Khóa đào tạo Người dẫn chương trình Truyền hình, giảng viên chính Biên tập viên Thúy Hằng",
  },
} as const;

/* S02 · Overview ------------------------------------------------------- */

export const overview = {
  title: "Người dẫn chương trình không chỉ cần một giọng nói hay",
  body: "Trong kỷ nguyên truyền thông số, người dẫn chương trình cần biết xử lý thông tin, xây dựng lời dẫn, tương tác với khách mời và thích ứng với các tình huống phát sinh. Chương trình kết hợp kiến thức chuyên môn với thực hành để rèn luyện những kỹ năng này.",
  wantsTitle: "Bạn đang muốn…",
  wants: [
    "Nói rõ ràng, truyền cảm và tự tin hơn trước ống kính.",
    "Biết biên tập nội dung, viết lời dẫn và dẫn dắt chương trình.",
    "Rèn luyện kỹ năng dẫn tin tức, hiện trường, talkshow hoặc sự kiện.",
  ],
} as const;

/* S03 · Why this course ------------------------------------------------ */

export const reasons = {
  title: "Học nghề từ người làm nghề, thực hành trong môi trường truyền hình",
  items: [
    { title: "Đội ngũ BTV/MC giàu kinh nghiệm", body: "Học hỏi từ các gương mặt quen thuộc trên sóng VTV1, VTV9 và các MC sân khấu, sự kiện." },
    { title: "Trải nghiệm trường quay", body: "Học tập và thực hành tại VTV Nam Bộ với hệ thống trường quay và trang thiết bị truyền hình hiện đại." },
    { title: "70% thực hành", body: "Luyện tập với kịch bản, máy nhắc chữ, các tình huống giả định và được giảng viên hướng dẫn sửa lỗi." },
    { title: "Chứng chỉ", body: "Chứng chỉ do Trường Cao đẳng Truyền hình cấp, có giá trị hành nghề toàn quốc." },
  ],
  cta: "Tìm hiểu chương trình học",
  /** Class photos supplied by the client (Drive, 12/2026). */
  photos: [
    { src: "/images/khoa-hoc/giang-vien-theo-doi.jpg", alt: "Giảng viên theo dõi sát sao học viên thực hành tại trường quay", caption: "Giảng viên theo dõi sát sao" },
    { src: "/images/khoa-hoc/giang-vien-thi-pham.jpg", alt: "Giảng viên thị phạm trực tiếp cho học viên tại VTV Nam Bộ", caption: "Giảng viên thị phạm trực tiếp" },
  ],
} as const;

/* S04 · Instructors ---------------------------------------------------- */

export const instructors = {
  title: "Học hỏi cùng những gương mặt quen thuộc trên sóng truyền hình và sân khấu",
  lead: { label: "Giảng viên chính", name: "BTV Thúy Hằng", photo: "/images/giang-vien/thuy-hang.jpg" },
  groups: [
    // Wording from the profile PDF (requested by the client in place of the script text).
    { title: "Giảng viên Truyền hình", body: "Gồm các gương mặt quen thuộc sóng VTV1, VTV9 như Thúy Hằng, Hồng Phúc, Vĩnh Trọng, Minh Phương, Thùy Linh…" },
    { title: "Giảng viên Sân khấu & Sự kiện (Khách mời)", body: "Những tên tuổi gạo cội và giàu kinh nghiệm như MC Quỳnh Hoa, Quốc Quân, Vũ Mạnh Cường… giúp học viên xây dựng phong thái, thần thái tự tin trên mọi sân khấu." },
  ],
  /** Photo row from the profile — shown without names, as requested by the client. */
  gallery: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/images/giang-vien/tren-song-${n}.jpg`),
  /** Per-photo crop position, same order as `gallery`. */
  positions: ["50% 50%", "50% 30%", "92% 50%", "62% 50%", "55% 50%", "60% 50%", "50% 50%", "30% 50%"],
} as const;

/* S05 · Curriculum ----------------------------------------------------- */

export const curriculum = {
  title: "Từ nền tảng giọng nói đến thực chiến trường quay",
  method: "Phương pháp học: 30% lý thuyết chuyên sâu · 70% thực hành thực chiến",
  modules: [
    {
      title: "Nền tảng giọng nói & kỹ năng biểu cảm",
      points: [
        "Luyện hơi, phát âm; ngắt nghỉ, nhấn nhá và sử dụng trọng âm hợp lý.",
        "Điều tiết âm lượng, ngữ điệu, tốc độ, cảm xúc và sắc thái giọng nói.",
        "Ứng dụng giọng nói linh hoạt theo từng thể loại thông tin.",
      ],
    },
    {
      title: "Tư duy biên tập & xây dựng lời dẫn",
      points: [
        "Xử lý thông tin thành lời dẫn gãy gọn, súc tích; chuyển ý, kết nối thông tin và tạo câu chốt.",
        "Làm quen với khung kịch bản tin tức và các ký hiệu chuyên ngành.",
        "Biên tập lời dẫn theo tình huống phát sinh, đảm bảo nguyên tắc “lời dẫn đi đôi với hình”.",
        "Luyện kỹ năng tương tác với bạn dẫn, khách mời và đạo cụ trường quay.",
      ],
    },
    {
      title: "Thực chiến trường quay",
      points: [
        "Xử lý văn bản thành Cue; làm quen với hệ thống Prompter (Autocue) và luyện đọc Cue tự nhiên.",
        "Kết hợp kỹ thuật giọng nói, biểu cảm với tương tác camera, đồ họa, bạn dẫn và khán giả trường quay.",
        "Giảng viên thị phạm trực tiếp; học viên thực hành, sửa lỗi và thích ứng với hiệu lệnh lên hình của đạo diễn.",
      ],
    },
  ],
  cta: "Xem các thể loại dẫn",
} as const;

/* S06 · Four hosting genres -------------------------------------------- */

export const genres = {
  title: "Một nền tảng kỹ năng, nhiều không gian ứng dụng",
  items: [
    {
      title: "Dẫn Tin tức",
      body: "Thực hành đọc và diễn đạt tin tức qua file mẫu; nhận phản hồi từ giảng viên, luyện lại để điều chỉnh phát âm và ngữ điệu. Xử lý sự cố qua các tình huống giả định và thảo luận nhóm.",
      image: "/images/thuc-hanh/ban-tin.jpg",
      alt: "Biên tập viên dẫn bản tin tại trường quay",
    },
    {
      title: "Dẫn Hiện trường (Live Report)",
      body: "Chọn đề tài, bối cảnh và luyện kỹ thuật xuất hiện trước ống kính; tự viết lời dẫn hiện trường, xử lý tình huống bất ngờ. Phân biệt phong cách dẫn trải nghiệm (giải trí) và dẫn hiện trường (tin tức thời sự).",
      image: "/images/thuc-hanh/truong-quay-vtv9.jpg",
      alt: "Hai người dẫn tại trường quay VTV9, nhìn qua máy quay và máy nhắc chữ",
    },
    {
      title: "Dẫn Talkshow",
      body: "Phân tích đề tài, nắm vững nội dung chương trình; luyện cách đặt câu hỏi khơi gợi, phản biện và dẫn dắt. Xây dựng đường dây kịch bản talkshow cuốn hút.",
      image: "/images/thuc-hanh/talkshow.jpg",
      alt: "Trường quay talkshow với người dẫn và khách mời",
    },
    {
      title: "Dẫn Sự kiện (Event MC)",
      body: "Tìm hiểu quy trình chuẩn bị kịch bản sự kiện và các quy tắc dẫn sân khấu. Rèn luyện phong thái cá nhân, bản lĩnh làm chủ sân khấu và kiểm soát không gian.",
      image: "/images/thuc-hanh/su-kien.jpg",
      alt: "MC dẫn chương trình trên sân khấu sự kiện",
    },
  ],
} as const;

/* S07 · Practice environment ------------------------------------------- */

export const practice = {
  title: "Trải nghiệm công việc của người dẫn chương trình tại trường quay",
  body: "Học tập và trải nghiệm thực tế tại VTV Nam Bộ. Học viên luyện dẫn với hệ thống máy nhắc chữ, tương tác với camera, hình ảnh đồ họa, bạn dẫn và khán giả trường quay; làm quen với hiệu lệnh của đạo diễn.",
  photos: [
    { src: "/images/khoa-hoc/mc-khoa-6-truong-quay.jpg", w: 1600, h: 1200, alt: "Học viên MC Khóa 6 tại trường quay VTV Nam Bộ", caption: "MC Khóa 6 – Được đào tạo trong môi trường chuẩn truyền hình" },
    { src: "/images/khoa-hoc/giang-vien-huong-dan.jpg", w: 1600, h: 1067, alt: "Giảng viên hướng dẫn học viên trong trường quay" },
    { src: "/images/thuc-hanh/truong-quay.jpg", w: 1400, h: 788, alt: "Toàn cảnh trường quay thời sự với bàn dẫn và màn hình LED" },
    { src: "/images/thuc-hanh/ban-dan.jpg", w: 896, h: 504, alt: "Hai người dẫn tại bàn dẫn chương trình Toàn cảnh 24h" },
    { src: "/images/thuc-hanh/hau-truong.jpg", w: 1024, h: 683, alt: "MC chuẩn bị kịch bản ở hậu trường sự kiện" },
  ],
} as const;

/* S08 · Outcomes ------------------------------------------------------- */

export const outcomes = {
  title: "Phát triển kỹ năng và bản lĩnh của người dẫn chương trình",
  items: [
    { title: "Giọng nói và kỹ năng dẫn", body: "Rèn luyện giọng nói chuẩn mực, giàu cảm xúc; vận dụng kỹ năng vào các dạng kịch bản tin tức, hiện trường, talkshow và sự kiện." },
    { title: "Bản lĩnh xử lý tình huống", body: "Rèn phản xạ, khả năng ứng biến và sự tự tin trước ống kính, khán giả và trong các tình huống dẫn trực tiếp." },
    { title: "Định hướng nghề nghiệp", body: "Củng cố kỹ năng để tự tin ứng tuyển vào các đài phát thanh – truyền hình, công ty truyền thông hoặc theo đuổi công việc MC sự kiện." },
  ],
  photo: {
    src: "/images/khoa-hoc/loi-moi-hop-tac.jpg",
    w: 1067,
    h: 1600,
    alt: "Hai học viên dẫn chương trình lễ bế giảng và khai giảng tại VTV Nam Bộ",
    caption: "Lời mời hợp tác các chương trình tại Đài sau khóa học",
  },
} as const;

/* S09 · Certificate ---------------------------------------------------- */

export const certificate = {
  title: "Chứng chỉ do Trường Cao đẳng Truyền hình cấp",
  body: "Học viên được cấp chứng chỉ của Trường Cao đẳng Truyền hình theo quy định của chương trình đào tạo. Chứng chỉ có giá trị hành nghề toàn quốc, khẳng định uy tín và năng lực chuyên môn, tích hợp được trên VNeID.",
  photos: [
    { src: "/images/khoa-hoc/khoa-4-nhan-chung-chi.jpg", alt: "Học viên Khóa 4 nhận chứng chỉ tại VTV Nam Bộ", caption: "Khóa 4 nhận bằng, chứng chỉ tích hợp được trên VNeID" },
    { src: "/images/khoa-hoc/trao-chung-chi.jpg", alt: "Lãnh đạo trao chứng chỉ cho học viên", caption: "Chứng chỉ tích hợp được trên VNeID" },
    { src: "/images/khoa-hoc/trao-chung-chi-2.jpg", alt: "Giảng viên trao chứng chỉ cho học viên", caption: "Học viên nhận chứng chỉ Trường Cao đẳng Truyền hình" },
  ],
} as const;

/* S10 · FAQ ------------------------------------------------------------ */

export const faqs = [
  { q: "Khóa học tập trung vào những kỹ năng gì?", a: "Luyện giọng và biểu cảm, tư duy biên tập, xây dựng lời dẫn, thực chiến trường quay và bốn thể loại dẫn." },
  { q: "Khóa học có thực hành tại trường quay không?", a: "Có. Học viên được học tập và trải nghiệm thực tế tại VTV Nam Bộ; chương trình gồm 70% thực hành và 30% lý thuyết." },
  { q: "Tôi có được thực hành với máy nhắc chữ không?", a: "Có. Chương trình có nội dung thực hành Prompter (Autocue), xử lý văn bản thành Cue và luyện đọc Cue tự nhiên." },
  { q: "Ai cấp chứng chỉ?", a: "Trường Cao đẳng Truyền hình." },
  { q: "Học phí, lịch khai giảng, thời lượng và điều kiện tham gia như thế nào?", a: "Đăng ký tư vấn hoặc liên hệ hotline để được cung cấp thông tin tuyển sinh cụ thể." },
] as const;

/* S11 · Registration --------------------------------------------------- */

export const register = {
  title: "Bắt đầu hành trình trở thành người dẫn chương trình",
  sub: "Để lại thông tin để được tư vấn về nội dung đào tạo, học phí, lịch khai giảng và điều kiện tham gia khóa học.",
  /** What the Google Form asks (script S11). */
  fields: [
    "Họ và tên *, số điện thoại / Zalo *, email",
    "Thể loại dẫn quan tâm: Tin tức · Hiện trường · Talkshow · Sự kiện · Chưa xác định",
    "Kinh nghiệm dẫn chương trình: Chưa có · Đã từng học hoặc thực hành · Đang làm công việc dẫn chương trình",
    "Thời gian thuận tiện để tư vấn: Sáng · Chiều · Tối",
    "Đồng ý để thông tin đăng ký được sử dụng cho mục đích tư vấn khóa học *",
  ],
  button: "Đăng ký tư vấn",
  privacy: "Thông tin đăng ký phục vụ việc tư vấn khóa học.",
} as const;

/* S12 · Thank-you message — paste into the Google Form's confirmation message. */
export const thankYou = {
  title: "Cảm ơn bạn đã đăng ký tư vấn!",
  body: "Thông tin đăng ký của bạn đã được ghi nhận. Bạn có thể liên hệ trực tiếp để tìm hiểu thêm về khóa đào tạo Người dẫn chương trình Truyền hình.",
} as const;
