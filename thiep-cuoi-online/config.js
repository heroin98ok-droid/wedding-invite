/**
 * ============================================================
 * CẤU HÌNH THIỆP CƯỚI ONLINE — VĂN NGỌC & LÊ MAI
 * ============================================================
 * Bạn chỉ cần chỉnh sửa thông tin trong file này trước khi deploy!
 * - Thay ảnh bìa & chân dung: chép đè vào assets/images/ (hero-cover.jpg, chure.jpg, codau.jpg)
 * - Thay 10 ảnh dọc trong mục "Album of Love":
 *   Chép 10 ảnh dọc (tỷ lệ 9:16 hoặc 3:4) vào thư mục assets/images/album/
 *   từ anh-01.jpg đến anh-10.jpg!
 *   (Gợi ý: anh-01, anh-03, anh-05, anh-07 hợp khung dọc cao 9:16;
 *    anh-02, anh-04, anh-06, anh-08, anh-09, anh-10 hợp khung dọc 3:4)
 */
window.WEDDING_CONFIG = {
  couple: {
    groomName: "Văn Ngọc",
    brideName: "Lê Mai",
    groomRole: "Chú Rể • Nhà Trai",
    brideRole: "Cô Dâu • Nhà Gái",
    groomParents: {
      father: "Hà Văn Hải",
      mother: "Hướng Thị Anh"
    },
    brideParents: {
      father: "Lê Trọng Bé",
      mother: "Đậu Thị Linh"
    }
  },

  // Thời điểm đếm ngược (15h ngày 28/12/2026 — giờ Việt Nam +07:00)
  countdownTargetISO: "2026-12-28T15:00:00+07:00",
  dateDisplayShort: "27 – 28 . 12 . 2026",

  // Thông tin 2 buổi tiệc (đã gắn link Google Maps Nhà Gái & Nhà Trai)
  events: {
    brideSide: {
      title: "Tại Nhà Gái",
      timeText: "Lúc 15h, Ngày 27.12.2026",
      lunarText: "Chủ Nhật • 19/11 Âm lịch",
      mapUrl: "https://maps.app.goo.gl/HjEKonhTMRRXxRaz7?g_st=az",
      icsStart: "20261227T150000",
      icsEnd: "20261227T200000"
    },
    groomSide: {
      title: "Tại Nhà Trai",
      timeText: "Lúc 15h, Ngày 28.12.2026",
      lunarText: "Thứ Hai • 20/11 Âm lịch",
      mapUrl: "https://maps.app.goo.gl/8BD3j8Ff5WuhW2x3A?g_st=az",
      icsStart: "20261228T150000",
      icsEnd: "20261228T200000"
    }
  },

  // Đường dẫn ảnh — 10 ảnh dọc cho mục "Album of Love" (không chữ)
  images: {
    hero: "assets/images/hero-cover.jpg",
    groom: "assets/images/chure.jpg",
    bride: "assets/images/codau.jpg",
    gallery: [
      "assets/images/album/anh-01.jpg", // 01: Dọc 9:16
      "assets/images/album/anh-02.jpg", // 02: Dọc 3:4
      "assets/images/album/anh-03.jpg", // 03: Dọc 9:16
      "assets/images/album/anh-04.jpg", // 04: Dọc 3:4
      "assets/images/album/anh-05.jpg", // 05: Dọc 9:16
      "assets/images/album/anh-06.jpg", // 06: Dọc 3:4
      "assets/images/album/anh-07.jpg", // 07: Dọc 9:16
      "assets/images/album/anh-08.jpg", // 08: Dọc 3:4
      "assets/images/album/anh-09.jpg", // 09: Dọc 3:4
      "assets/images/album/anh-10.jpg"  // 10: Dọc 3:4
    ]
  },

  // Nhạc nền (đặt file mp3 cùng thư mục hoặc trong assets/audio/)
  music: {
    title: "Love Story",
    artist: "Indila",
    sources: [
      "assets/audio/love-story-indila.mp3",
      "love-story-indila.mp3",
      "music.mp3"
    ],
    youtubeFallbackId: "WikAeXGsmHY" // Dự phòng phát khi deploy online chưa có file mp3
  }
};
