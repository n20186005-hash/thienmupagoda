import { hueDestinations } from './hue-destinations';
import { kimLongDoc, kimLongPath, kimLongSlug } from './kim-long-route';
import { hueGuideDocs } from './hue-guides';
import type { Locale } from '../i18n';
import { anHienDocs, anHienSlug } from './an-hien';
import { hueMonuments, hueTickets, hueTouristMap, nearbyPlaces } from './nearby-places';
import { heritageHours, monumentFees, monumentHours, pagodaListing, riverService, standardAdmission } from './visitor-sources';
import { extraPageDocs } from './pages-extra';

export type PageSection =
  | { type: 'lead'; body: string }
  | { type: 'prose'; title?: string; html: string }
  | { type: 'cards'; kicker?: string; title?: string; items: { title: string; body: string }[] }
  | { type: 'info'; title?: string; rows: { label: string; value: string }[] }
  | { type: 'steps'; kicker?: string; title?: string; items: { title: string; body: string }[] }
  | { type: 'callout'; tone?: 'info' | 'warn'; title?: string; body: string }
  | { type: 'map'; note?: string; url?: string; query?: string };

export interface PageSubject {
  type: 'TouristAttraction' | 'Place' | 'BodyOfWater';
  name: string;
  mapQuery?: string;
}

export interface PageDoc {
  path: string;
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  breadcrumb: string;
  hero: { kicker: string; title: string; sub: string };
  heroImage?: string | null;
  heroHours?: string;
  about?: { title: string; management: string; history: string; source?: string };
  subject?: PageSubject | null;
  sections: PageSection[];
  faqs?: [string, string][];
  sources?: string[];
  updated?: string;
}

export const pageGroups = {
  top: ['entrance-fee', 'opening-hours', 'how-to-get-there', 'visitor-guide', 'phuoc-duyen-tower', 'history', 'parking', 'best-time-to-visit-hue', 'dress-code', 'photography-tips', 'facilities-restrooms', 'accessibility', 'maps-navigation', 'founder-nguyen-hoang', 'nguyen-dynasty', 'pagoda-architecture', 'the-old-car', 'the-bell', 'legend-of-thien-mu', 'religious-significance'],
  nearby: ['hue-imperial-city', 'tomb-of-tu-duc', 'tomb-of-khai-dinh', 'tomb-of-minh-mang', 'dong-ba-market', 'perfume-river', anHienSlug, ...hueDestinations.map(([slug]) => slug)],
  itineraries: ['perfume-river-boat-trip', 'half-day-hue', 'hue-2-day-itinerary', 'sunset-itinerary', 'hue-day-trip-from-da-nang', kimLongSlug],
  food: ['vegetarian-food-at-pagoda', 'hue-cuisine', 'coffee-by-perfume-river'],
  stay: ['where-to-stay-in-hue', 'best-hotels-near-pagoda', 'is-thien-mu-worth-visiting', 'hue-travel-guide']
} as const;

export const pageDocs: Record<Locale, Record<string, PageDoc>> = {
  vi: {
    'entrance-fee': {
      path: 'entrance-fee',
      metaTitle: 'Vé tham quan Chùa Thiên Mụ – Có mất vé không? | Huế',
      metaDescription: "Danh mục HueTrip yêu cầu liên hệ về giá vé Chùa Thiên Mụ. Hỏi riêng giá thuyền, hướng dẫn và gửi xe.",
      ogTitle: 'Vé tham quan Chùa Thiên Mụ – Có mất vé không?',
      ogDescription: "Danh mục HueTrip yêu cầu liên hệ về giá vé Chùa Thiên Mụ. Hỏi riêng giá thuyền, hướng dẫn và gửi xe.",
      breadcrumb: 'Chùa Thiên Mụ → Vé tham quan',
      hero: { kicker: 'Cẩm nang tham quan · Huế', title: 'Vé tham quan Chùa Thiên Mụ', sub: "Danh mục HueTrip yêu cầu liên hệ về giá vé Chùa Thiên Mụ. Hỏi riêng giá thuyền, hướng dẫn và gửi xe." },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: "lead", body: "Danh mục du lịch HueTrip ghi “Liên hệ” ở mục giá vé Chùa Thiên Mụ. Mục này chưa xác nhận mức phí vào khuôn viên hoặc chính sách đặt trước của nhà chùa." },
        { type: "info", title: "Các khoản cần hỏi riêng", rows: [
          { label: "Vào khuôn viên", value: "Hỏi nhà chùa về điều kiện và phí vào cửa nếu có." },
          { label: "Thuyền và hướng dẫn", value: "Hỏi nhà cung cấp giá, nội dung dịch vụ và cách đặt." },
          { label: "Gửi xe", value: "Xem biển tại bãi và hỏi mức thu trước khi gửi." }
        ] },
        { type: "callout", tone: "info", title: "Khi đặt dịch vụ", body: "Hỏi nhà cung cấp những gì đã nằm trong giá tour, kể cả lượt về nếu đi thuyền." },
        { type: "map", note: "Tìm theo tên Chùa Thiên Mụ và xác nhận lối vào với người đưa đón." }
      ],
      faqs: [
        ["Chùa có thu vé không?", "Danh mục HueTrip ghi “Liên hệ” về giá vé. Hãy hỏi nhà chùa để xác nhận mức phí nếu có."],
        ["Có cần đặt trước không?", "Chưa xác minh yêu cầu đặt trước của nhà chùa. Nếu đặt thuyền hoặc hướng dẫn, hỏi riêng nhà cung cấp."],
        ["Giá gửi xe có bao gồm trong vé không?", "Kiểm tra riêng khoản gửi xe và hỏi giá trước khi gửi."]
      ],
      sources: [
        `<a class="underline" href="${pagodaListing}">HueTrip — thông tin Chùa Thiên Mụ</a>`,
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — vị trí, tháp và bối cảnh lịch sử</a>',
        '<a class="underline" href="https://vietnam.travel/de/plan-your-trip/recommended-trip/heritage-sites-vietnam/">Vietnam Tourism — sông Hương và năm khởi dựng</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — tư liệu du lịch số của khuôn viên</a>'
      ],
      updated: '2026-11-26'
    },
    'opening-hours': {
      path: 'opening-hours',
      metaTitle: 'Giờ mở cửa Chùa Thiên Mụ – Mấy giờ mở và đóng? | Huế',
      metaDescription: "Danh mục HueTrip ghi Chùa Thiên Mụ 07:30–17:30. Xác nhận giờ ngày đi với nhà chùa, nhất là khi có nghi lễ.",
      ogTitle: 'Giờ mở cửa Chùa Thiên Mụ – Mấy giờ mở và đóng?',
      ogDescription: "Danh mục HueTrip ghi Chùa Thiên Mụ 07:30–17:30. Xác nhận giờ ngày đi với nhà chùa, nhất là khi có nghi lễ.",
      breadcrumb: 'Chùa Thiên Mụ → Giờ mở cửa',
      hero: { kicker: 'Cẩm nang tham quan · Huế', title: 'Giờ mở cửa Chùa Thiên Mụ', sub: "Danh mục HueTrip ghi Chùa Thiên Mụ 07:30–17:30. Xác nhận giờ ngày đi với nhà chùa, nhất là khi có nghi lễ." },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: "lead", body: "Đối chiếu ngày 26/11/2026, danh mục du lịch thành phố HueTrip ghi 07:30–17:30 cho Chùa Thiên Mụ. Đây là khung giờ của danh mục. Nhà chùa chưa xác nhận lịch theo từng ngày trong tuần cho cẩm nang này." },
        { type: "info", title: "Giờ tham khảo", rows: [
          { label: "Danh mục HueTrip", value: "07:30–17:30" },
          { label: "Trước khi đến", value: "Xác nhận giờ vào cổng và các khu vực đang đón khách." }
        ] },
        { type: "callout", tone: "info", title: "Lên lịch tham quan", body: "Nếu dự định đến sát giờ đóng cửa, hỏi giờ nhận khách cuối. Khi có nghi lễ, làm theo biển báo và hướng dẫn tại chùa." },
        { type: "map", note: "Tra tên Chùa Thiên Mụ để xác nhận điểm đến." }
      ],
      faqs: [
        ["Chùa mở và đóng cửa lúc nào?", "HueTrip niêm yết 07:30–17:30. Hỏi nhà chùa về ngày định đi và giờ nhận khách cuối."],
        ["Cuối tuần hoặc ngày lễ có mở không?", "Danh mục chưa xác nhận lịch riêng theo ngày. Hãy hỏi lại khi có ngày lễ hoặc khóa lễ."]
      ],
      sources: [
        `<a class="underline" href="${pagodaListing}">HueTrip — thông tin Chùa Thiên Mụ</a>`,
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — vị trí, tháp và bối cảnh lịch sử</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — tư liệu du lịch số của khuôn viên</a>'
      ],
      updated: '2026-11-26'
    },
    'how-to-get-there': {
      path: 'how-to-get-there',
      metaTitle: 'Đường đến Chùa Thiên Mụ – Từ trung tâm Huế | Huế',
      metaDescription: 'Chỉ đường đến Chùa Thiên Mụ từ Kinh thành Huế, ga Huế và trung tâm thành phố: taxi, Grab, xe máy, xe đạp và thuyền sông Hương, kèm điều hướng Google Maps.',
      ogTitle: 'Đường đến Chùa Thiên Mụ – Từ trung tâm Huế',
      ogDescription: 'Các cách di chuyển đến Chùa Thiên Mụ từ Kinh thành Huế, ga Huế và trung tâm thành phố: đường bộ, xe máy, xe đạp và thuyền trên sông Hương.',
      breadcrumb: 'Chùa Thiên Mụ → Đường đi',
      hero: { kicker: 'Cẩm nang tham quan · Huế', title: 'Đường đến Chùa Thiên Mụ', sub: 'Chùa nằm trên đồi Hà Khê bên sông Hương, phía tây trung tâm Huế. Dùng tên chùa trên bản đồ và xác nhận lối vào, không dựa vào một tọa độ duy nhất.' },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: 'lead', body: 'Chùa cách trung tâm Huế một đoạn ngắn về phía tây, ven sông Hương. Không hứa thời gian hay khoảng cách cố định từ mọi điểm; hãy xác nhận lối vào và điểm trả khách với nhà cung cấp.' },
        { type: 'steps', kicker: 'Từ các điểm xuất phát', title: 'Ba lộ trình thường gặp', items: [
          { title: 'Từ Kinh thành Huế', body: 'Di chuyển về phía tây men theo bờ bắc sông Hương đến đồi Hà Khê. Hỏi tài xế điểm trả khách gần cổng chùa.' },
          { title: 'Từ ga Huế', body: 'Ga nằm gần trung tâm; đi taxi hoặc xe máy về phía tây nam dọc sông Hương đến chùa. Xác nhận giá trước khi lên xe.' },
          { title: 'Từ trung tâm thành phố', body: 'Các khách sạn khu vực trung tâm thường cách chùa một quãng ngắn; taxi, Grab, xe máy hoặc xe đạp đều tiếp cận được.' }
        ] },
        { type: 'cards', kicker: 'Lựa chọn phương tiện', title: 'Cách di chuyển', items: [
          { title: 'Taxi / Grab', body: 'Thuận tiện nhất; thỏa thuận hoặc xem giá trên ứng dụng, xác nhận điểm trả khách gần cổng chùa.' },
          { title: 'Xe máy / xe đạp', body: 'Có thể đi dọc bờ bắc sông Hương từ Đại Nội. Chú ý gửi xe và an toàn.' },
          { title: 'Thuyền sông Hương', body: 'Bến sông của chùa xuất hiện trong tư liệu du lịch số; hỏi nhà cung cấp về chuyến, giá và điều kiện, không mặc định có chuyến hằng ngày.' }
        ] },
        { type: 'callout', tone: 'info', title: 'Xác nhận lối vào', body: 'Maps ghi Kim Long, Huế là tham chiếu khu vực, không phải địa chỉ bưu chính hay cổng vào chính xác. Tìm theo tên chùa và xác nhận điểm đến với đơn vị vận chuyển.' },
        { type: 'map', note: 'Mở Google Maps theo tên chùa để xem lối vào và tuyến đường thực tế.' }
      ],
      faqs: [
        ['Từ Kinh thành Huế đi sao?', 'Di chuyển về phía tây men theo bờ bắc sông Hương đến đồi Hà Khê. Xác nhận điểm trả khách gần cổng chùa với tài xế.'],
        ['Từ ga Huế đi sao?', 'Ga gần trung tâm; đi taxi hoặc xe máy về phía tây nam dọc sông Hương. Xác nhận giá trước khi lên xe.'],
        ['Có đi thuyền được không?', 'Bến sông chùa có trong tư liệu du lịch số. Hỏi nhà cung cấp về chuyến, giá và điều kiện; không mặc định có chuyến hằng ngày.'],
        ['Có nên tự lái xe máy?', 'Có thể đi theo đường ven sông; chọn lộ trình phù hợp điểm xuất phát. Chú ý gửi xe và an toàn giao thông.']
      ],
      sources: [
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — vị trí, tháp và bối cảnh lịch sử</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — tư liệu du lịch số của khuôn viên</a>'
      ],
      updated: '2026-11-10'
    },
    'visitor-guide': {
      path: 'visitor-guide',
      metaTitle: 'Cẩm nang tham quan Chùa Thiên Mụ – Xem gì & Mất bao lâu',
      metaDescription: 'Cẩm nang thực tế cho Chùa Thiên Mụ: thời gian tham quan, thứ tự đi, cổng vào, tiện ích, trang phục và tôn trọng không gian Phật giáo.',
      ogTitle: 'Cẩm nang tham quan Chùa Thiên Mụ – Xem gì & Mất bao lâu',
      ogDescription: 'Hướng dẫn tham quan Chùa Thiên Mụ: thời gian, thứ tự đường đi, cổng vào, tiện ích và ứng xử tại nơi thờ tự.',
      breadcrumb: 'Chùa Thiên Mụ → Cẩm nang',
      hero: { kicker: 'Cẩm nang tham quan · Huế', title: 'Cẩm nang tham quan Chùa Thiên Mụ', sub: 'Chùa là nơi sinh hoạt Phật giáo đang hoạt động. Dành khoảng 1–1,5 giờ, ưu tiên không gian thờ tự và tôn trọng nghi lễ khi tham quan.' },
      heroImage: '/images/thien-mu-main-hall-real.jpg',
      sections: [
        { type: 'lead', body: 'Chùa Thiên Mụ không chỉ là điểm tham quan mà là chùa đang tu tập. Cẩm nang này giúp bạn sắp xếp thứ tự, thời gian và ứng xử mà không làm gián đoạn sinh hoạt tôn giáo.' },
        { type: 'info', title: 'Thông tin tham quan', rows: [
          { label: 'Thời gian nên dành', value: 'Khoảng 1–1,5 giờ (tham khảo)' },
          { label: 'Cổng vào', value: 'Xác nhận theo tên chùa trên bản đồ' },
          { label: 'Tiện ích', value: 'Chưa xác minh đầy đủ; hỏi tại chỗ' },
          { label: 'Trang phục', value: 'Kín đáo, tôn nghiêm' }
        ] },
        { type: 'steps', kicker: 'Gợi ý đường đi', title: 'Thứ tự tham quan', items: [
          { title: 'Cổng và sân', body: 'Từ lối vào, dạo quanh sân và quan sát tổng thể kiến trúc hướng ra sông Hương.' },
          { title: 'Tháp Phước Duyên', body: 'Tháp bảy tầng, cao 21 m — biểu tượng của chùa và điểm chụp ảnh chính.' },
          { title: 'Chính điện', body: 'Không gian thờ tự; ăn mặc kín đáo, nói nhỏ và không gián đoạn nghi lễ.' },
          { title: 'Bến sông và bậc lên', body: 'Góc nhìn xuống sông Hương; chú ý bậc thang và an toàn.' }
        ] },
        { type: 'cards', kicker: 'Nên xem', title: 'Điểm dừng đáng giá', items: [
          { title: 'Tháp Phước Duyên', body: 'Công trình sau này, không phải từ 1601; biểu tượng nhận diện chùa.' },
          { title: 'Chính điện', body: 'Trung tâm sinh hoạt Phật giáo; tôn trọng không gian thờ tự.' },
          { title: 'Sân thượng nhìn sông', body: 'Góc chụp ảnh kiến trúc và sông Hương.' }
        ] },
        { type: 'callout', tone: 'info', title: 'Ưu tiên không gian thờ tự', body: 'Nếu gặp khóa lễ hoặc nghi thức, hãy nhường không gian và giữ trật tự. Làm theo biển báo, không chạm đồ thờ hoặc lễ vật.' },
        { type: 'prose', title: 'Trang phục và ứng xử', html: 'Ăn mặc kín đáo, nói nhỏ và tránh làm ồn. Xin phép trước khi chụp ảnh người hoặc không gian hạn chế. Không chạm vào đồ thờ, chuông, trống hay lễ vật.' },
        { type: 'map', note: 'Xác nhận điểm đến theo tên chùa; hỏi nhà cung cấp về lối vào phù hợp.' }
      ],
      faqs: [
        ['Tham quan mất bao lâu?', 'Khoảng 1–1,5 giờ là đủ để xem tháp, chính điện và sân chùa. Chưa xác minh lịch cố định; xem mục giờ mở cửa.'],
        ['Có cần hướng dẫn viên không?', 'Không bắt buộc. Bạn có thể tự tham quan; hướng dẫn viên là dịch vụ riêng nếu muốn.'],
        ['Mặc gì khi đi chùa?', 'Trang phục kín đáo, tôn nghiêm. Tránh váy ngắn hoặc áo hở vai khi vào không gian thờ tự.'],
        ['Có toilet không?', 'Chưa xác minh đầy đủ tại chùa; hỏi nhà cung cấp vận chuyển hoặc tìm tiện ích công cộng gần đó.']
      ],
      sources: [
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — vị trí, tháp và bối cảnh lịch sử</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — tư liệu du lịch số của khuôn viên</a>'
      ],
      updated: '2026-11-10'
    },
    'phuoc-duyen-tower': {
      path: 'phuoc-duyen-tower',
      metaTitle: 'Tháp Phước Duyên – Biểu tượng Chùa Thiên Mụ | Huế',
      metaDescription: 'Tháp Phước Duyên bảy tầng, cao 21 m tại Chùa Thiên Mụ: lịch sử, kiến trúc, ý nghĩa và nơi chụp ảnh bên sông Hương.',
      ogTitle: 'Tháp Phước Duyên – Biểu tượng Chùa Thiên Mụ',
      ogDescription: 'Tháp bảy tầng, cao 21 m, là công trình xây sau thời khởi dựng chùa. Tìm hiểu lịch sử, kiến trúc và góc chụp ảnh của tháp Phước Duyên.',
      breadcrumb: 'Chùa Thiên Mụ → Tháp Phước Duyên',
      hero: { kicker: 'Kiến trúc & lịch sử · Huế', title: 'Tháp Phước Duyên', sub: 'Tháp bảy tầng, cao 21 m, là biểu tượng nhận diện của Chùa Thiên Mụ. Đây là công trình xây sau thời khởi dựng chùa năm 1601, không nên hiểu tháp hiện nay có từ 1601.' },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: 'lead', body: 'Phước Duyên là tháp hình bát giác, bảy tầng, cao 21 m, nằm trước chính điện. Nguồn du lịch Huế phân biệt rõ tháp với thời điểm khởi dựng chùa.' },
        { type: 'info', title: 'Thông số chính', rows: [
          { label: 'Số tầng', value: '7 tầng' },
          { label: 'Chiều cao', value: '21 m (theo tư liệu du lịch)' },
          { label: 'Hình dáng', value: 'Bát giác' },
          { label: 'Thời điểm', value: 'Xây sau năm 1601 (không từ 1601)' }
        ] },
        { type: 'prose', title: 'Lịch sử và kiến trúc', html: 'Chùa được khởi dựng năm 1601 gắn với chúa Nguyễn Hoàng, trong khi tháp Phước Duyên là công trình được xây dựng về sau. Tháp bát giác bảy tầng cao 21 m trở thành hình ảnh đại diện của chùa và thường xuất hiện trong tư liệu du lịch Huế.' },
        { type: 'cards', kicker: 'Điều nên chú ý', title: 'Quan sát tháp', items: [
          { title: 'Bảy tầng', body: 'Mỗi tầng thể hiện lớp ý nghĩa Phật giáo; quan sát tỷ lệ và trang trí.' },
          { title: 'Vị trí', body: 'Đứng trước chính điện, hướng ra sông Hương — góc nhìn kinh điển.' },
          { title: 'Tương phản', body: 'Màu tháp với nền trời và sông tạo khung ảnh đặc trưng Huế.' }
        ] },
        { type: 'callout', tone: 'warn', title: 'Không nhầm năm 1601', body: 'Nguồn du lịch chính thức ghi chùa khởi dựng 1601; tháp Phước Duyên là công trình sau đó. Đừng gán niên đại 1601 cho tháp hiện nay.' },
        { type: 'prose', title: 'Chụp ảnh tháp', html: 'Góc kinh điển là từ sân chùa hướng lên tháp với nền sông Hương. Sáng sớm và chiều thường cho ánh sáng đẹp. Tránh chạm hoặc trèo lên kết cấu tháp.' },
        { type: 'map', note: 'Tháp nằm trong khuôn viên chùa; xác nhận lối vào theo tên chùa.' }
      ],
      faqs: [
        ['Tháp Phước Duyên cao bao nhiêu?', 'Khoảng 21 m, bảy tầng, theo tư liệu du lịch Huế.'],
        ['Tháp có từ năm 1601 không?', 'Không. Chùa khởi dựng 1601, tháp là công trình xây sau đó.'],
        ['Chụp ảnh ở đâu đẹp?', 'Từ sân chùa hướng lên tháp với nền sông Hương; sáng sớm và chiều cho ánh sáng tốt.'],
        ['Có vào trong tháp không?', 'Chưa xác minh điều kiện tham quan bên trong; tôn trọng biển báo tại chỗ.']
      ],
      sources: [
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — vị trí, tháp và bối cảnh lịch sử</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — tư liệu du lịch số của khuôn viên</a>'
      ],
      updated: '2026-11-10'
    },
    'history': {
      path: 'history',
      metaTitle: 'Lịch sử Chùa Thiên Mụ – Từ 1601 đến nay',
      metaDescription: 'Chùa Thiên Mụ khởi dựng năm 1601 dưới thời chúa Nguyễn Hoàng. Cùng xem dòng thời gian từ thời Nguyễn sớm đến trung tâm Phật giáo bên sông Hương.',
      ogTitle: 'Lịch sử Chùa Thiên Mụ – Từ 1601 đến nay',
      ogDescription: 'Từ khởi dựng 1601 dưới Nguyễn Hoàng đến một trung tâm Phật giáo còn hoạt động tại Huế bên sông Hương.',
      breadcrumb: 'Chùa Thiên Mụ → Lịch sử',
      hero: { kicker: 'Lịch sử & văn hóa · Huế', title: 'Lịch sử Chùa Thiên Mụ', sub: 'Chùa được khởi dựng năm 1601, gắn với chúa Nguyễn Hoàng, và nay là trung tâm Phật giáo còn hoạt động bên sông Hương ở Huế.' },
      heroImage: '/images/thien-mu-main-hall-real.jpg',
      sections: [
        { type: 'lead', body: 'Chùa Thiên Mụ là một trong những ngôi chùa cổ và nổi tiếng nhất Huế. Nguồn du lịch chính thức ghi nhận năm khởi dựng 1601 và gắn với chúa Nguyễn Hoàng.' },
        { type: 'info', title: 'Thông tin gốc', rows: [
          { label: 'Khởi dựng', value: '1601' },
          { label: 'Người liên quan', value: 'Chúa Nguyễn Hoàng' },
          { label: 'Vị trí', value: 'Đồi Hà Khê, sông Hương' },
          { label: 'Tên khác', value: 'Linh Mụ' }
        ] },
        { type: 'steps', kicker: 'Dòng thời gian', title: 'Từ 1601 đến nay', items: [
          { title: '1601 – Khởi dựng', body: 'Theo nguồn du lịch chính thức, chùa được khởi dựng năm 1601 dưới thời chúa Nguyễn Hoàng.' },
          { title: 'Sau đó – Tháp Phước Duyên', body: 'Tháp bảy tầng được xây dựng về sau, trở thành biểu tượng của chùa (không từ 1601).' },
          { title: 'Hiện đại – Trung tâm Phật giáo', body: 'Chùa tiếp tục là nơi sinh hoạt Phật giáo và điểm tham quan văn hóa của Huế.' }
        ] },
        { type: 'prose', title: 'Vai trò văn hóa', html: 'Bên cạnh giá trị tôn giáo, chùa gắn với lịch sử và văn hóa Huế, thường xuất hiện trong tư liệu du lịch về sông Hương và các di tích cố đô.' },
        { type: 'callout', tone: 'warn', title: 'Phân biệt chùa và tháp', body: 'Chùa khởi dựng 1601; tháp Phước Duyên là công trình sau đó. Không gán niên đại 1601 cho tháp hiện nay.' },
        { type: 'map', note: 'Chùa nằm trên đồi Hà Khê; xác nhận lối vào theo tên chùa.' }
      ],
      faqs: [
        ['Chùa Thiên Mụ xây năm nào?', 'Nguồn du lịch chính thức ghi 1601, gắn với chúa Nguyễn Hoàng.'],
        ['Ai xây chùa?', 'Gắn với chúa Nguyễn Hoàng theo tư liệu du lịch.'],
        ['Tháp Phước Duyên có từ 1601 không?', 'Không. Tháp là công trình xây sau thời khởi dựng chùa.'],
        ['Chùa còn hoạt động không?', 'Có, chùa vẫn là nơi sinh hoạt Phật giáo bên sông Hương.']
      ],
      sources: [
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — vị trí, tháp và bối cảnh lịch sử</a>',
        '<a class="underline" href="https://vietnam.travel/de/plan-your-trip/recommended-trip/heritage-sites-vietnam/">Vietnam Tourism — sông Hương và năm khởi dựng</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — tư liệu du lịch số của khuôn viên</a>'
      ],
      updated: '2026-11-10'
    },
    'nearby/hue-imperial-city': {
      path: 'nearby/hue-imperial-city',
      subject: nearbyPlaces.imperialCity,
      metaTitle: 'Đại Nội Huế – Gần Chùa Thiên Mụ | Cẩm nang',
      metaDescription: 'Ghé Đại Nội Huế qua Ngọ Môn: xem điểm nhấn của Hoàng thành, nơi tra vé và cách đi từ Chùa Thiên Mụ.',
      ogTitle: 'Đại Nội Huế – Gần Chùa Thiên Mụ',
      ogDescription: 'Đại Nội là một phần của Quần thể di tích Cố đô Huế. Tìm Ngọ Môn và đối chiếu vé trước chuyến đi.',
      breadcrumb: 'Chùa Thiên Mụ → Lân cận → Hoàng thành Huế',
      hero: { kicker: 'Lân cận · Huế', title: 'Hoàng thành Huế (Đại Nội)', sub: 'Từ Ngọ Môn đến điện Thái Hòa, Đại Nội là một điểm tham quan riêng ở bờ bắc sông Hương.' },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: 'lead', body: 'Hoàng thành Huế nằm bên trong Kinh thành và thuộc Quần thể di tích Cố đô Huế được UNESCO ghi danh. Đây là di tích riêng, không thuộc khuôn viên chùa; hãy kiểm tra vé, giờ và lộ trình riêng.' },
        { type: 'info', title: 'Thông tin cơ bản', rows: [
          { label: 'Di sản', value: 'UNESCO (Quần thể di tích Cố đô Huế)' },
          { label: "Vé lẻ theo Nghị quyết 55/2025/NQ-HĐND", value: standardAdmission.imperialCity.vi },
          { label: "Mùa hè", value: heritageHours.vi.summer },
          { label: "Mùa đông", value: heritageHours.vi.winter },
          { label: 'Vị trí', value: 'Phía đông chùa, qua trung tâm Huế' }
        ] },
        { type: 'cards', kicker: 'Điểm nhấn', title: 'Xem gì', items: [
          { title: 'Kinh thành', body: 'Thành cổ có cửa và sân chầu.' },
          { title: 'Điện Thái Hòa', body: 'Sảnh thiết triều chính của hoàng cung.' },
          { title: 'Tường và cửa', body: 'Tường bao quanh và cửa Ngọ Môn biểu tượng.' }
        ] },
        { type: 'prose', title: 'Lịch sử', html: 'Kinh thành là kinh đô của triều Nguyễn, gắn với lịch sử cố đô và các di tích dọc sông Hương. Nhiều nguồn du lịch Huế giới thiệu chùa và Kinh thành như những điểm bổ trợ cho nhau.' },
        { type: 'steps', kicker: 'Kết hợp', title: 'Gộp chùa và kinh thành', items: [
          { title: 'Sáng', body: 'Thăm Kinh thành trước khi đông và nóng.' },
          { title: 'Trưa', body: 'Đi về phía tây dọc sông Hương.' },
          { title: 'Chiều', body: 'Thăm Chùa Thiên Mụ và bờ sông.' }
        ] },
        { type: 'callout', tone: 'info', title: "Lịch tham quan công bố", body: "Khung giờ theo mùa của di tích áp dụng từ 04/01/2026. Hỏi Trung tâm Bảo tồn về thông báo riêng cho điểm và ngày bạn định đến." },
        { type: 'map', note: 'Tìm Ngọ Môn ở phía nam Hoàng thành (Đại Nội). Xác nhận cổng đón khách và vé với Trung tâm Bảo tồn.' }
      ],
      faqs: [
        ['Kinh thành có gần chùa không?', 'Một khoảng ngắn về phía đông qua trung tâm Huế; thường gộp chung một hành trình.'],
        ["Vé lẻ bao nhiêu?", standardAdmission.imperialCity.vi],
        ['Đi từ chùa sao?', 'Đi về phía đông dọc bờ bắc sông Hương, tìm Ngọ Môn ở phía nam Hoàng thành. Xác nhận cổng đang đón khách trước khi đi.'],
        ['Mất bao lâu?', 'Đại Nội rộng, có thể dành nửa ngày tùy tuyến tham quan.']
      ],
      sources: [
        `<a class="underline" href="${monumentFees}">Cơ sở dữ liệu quốc gia — Nghị quyết 55/2025/NQ-HĐND</a>`,
        `<a class="underline" href="${monumentHours}">Huế — lịch bán vé và đóng cổng di tích theo mùa</a>`,
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — vị trí, tháp và bối cảnh lịch sử</a>',
        '<a class="underline" href="https://whc.unesco.org/en/list/678/">UNESCO — Quần thể di tích Cố đô Huế</a>',
        `<a class="underline" href="${hueMonuments}">Cục Di sản văn hóa — Hoàng thành và Ngọ Môn</a>`,
        `<a class="underline" href="${hueTickets}">Trung tâm Bảo tồn — vé tham quan Đại Nội</a>`,
        `<a class="underline" href="${hueTouristMap}">Du lịch Huế — bản đồ bờ bắc sông Hương</a>`
      ],
      updated: '2026-11-26'
    },
    'itineraries/perfume-river-boat-trip': {
      path: 'itineraries/perfume-river-boat-trip',
      metaTitle: 'Sông Hương & Chùa Thiên Mụ bằng thuyền – Hành trình Huế',
      metaDescription: 'Hành trình thuyền trên sông Hương từ Huế đến Chùa Thiên Mụ: bến sông, tham quan chùa và quay lại. Lên kế hoạch thời gian, lối vào và xác nhận với nhà cung cấp thuyền.',
      ogTitle: 'Sông Hương & Chùa Thiên Mụ bằng thuyền – Hành trình Huế',
      ogDescription: 'Tuyến đường sông từ Huế đến bến chùa, tham quan và quay lại. Lên kế hoạch thời gian và hỏi nhà cung cấp.',
      breadcrumb: 'Chùa Thiên Mụ → Hành trình → Thuyền sông Hương',
      hero: { kicker: 'Hành trình · Huế', title: 'Sông Hương & Chùa Thiên Mụ bằng thuyền', sub: 'Tuyến kết hợp sông và chùa: đi thuyền trên sông Hương đến bến trước chùa nếu tuyến có điểm dừng này. Xác nhận lịch thuyền và điều kiện với nhà cung cấp.' },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: 'lead', body: 'Chùa Thiên Mụ nằm bên sông Hương, nên thuyền là cách đến mang tính biểu tượng. Bến sông chùa có trong tư liệu du lịch số, nhưng dịch vụ thuyền cần xác nhận với nhà cung cấp.' },
        { type: 'steps', kicker: 'Tuyến gợi ý', title: 'Huế đến chùa bằng thuyền', items: [
          { title: 'Khởi hành', body: 'Công an TP Huế ghi nhận Bến Tòa Khâm là điểm xuất phát chính của các tuyến thuyền rồng. Hỏi nhà cung cấp bến thực tế, giờ và giá.' },
          { title: 'Trên sông Hương', body: 'Ngắm sông Hương và hai bờ trước khi đến chùa.' },
          { title: 'Bến chùa', body: 'Bến Thiên Mụ nằm trước chùa, bên sông Hương. Từ bến có các bậc thang lên chùa.' },
          { title: 'Thăm & quay lại', body: 'Hỏi trước chuyến về có nằm trong hành trình hay cần phương tiện đường bộ.' }
        ] },
        { type: 'info', title: 'Bối cảnh sông Hương', rows: [
          { label: 'Vị trí chùa', value: 'Đồi Hà Khê, bờ sông' },
          { label: 'Bến chùa', value: 'Có trong tư liệu du lịch số' },
          { label: 'Thuyền', value: 'Dịch vụ riêng — xác nhận trước' }
        ] },
        { type: 'callout', tone: 'warn', title: 'Thuyền không mặc định hằng ngày', body: 'Bến chùa có trong tư liệu du lịch số, nhưng chuyến thuyền hằng ngày chưa được xác nhận. Hỏi nhà cung cấp về lịch, giá, thời tiết và tiếp cận.' },
        { type: 'cards', kicker: 'Chuẩn bị', title: 'Mang theo gì', items: [
          { title: 'Nước & mũ', body: 'Huế có thể nắng; mang nước và mũ.' },
          { title: 'Trang phục kín đáo', body: 'Cho không gian thờ tự chùa.' },
          { title: 'Máy ảnh', body: 'Sông và tháp Phước Duyên rất đẹp.' }
        ] },
        { type: 'prose', title: 'Chụp ảnh trên sông', html: 'Từ thuyền bạn có tháp Phước Duyên và chùa hướng ra sông. Sáng sớm và cuối chiều thường cho ánh sáng đẹp nhất.' },
        { type: 'map', note: 'Xác nhận bến thuyền và cổng chùa theo tên chùa trên bản đồ.' }
      ],
      faqs: [
        ['Có thuyền từ Huế đến chùa không?', 'Bến chùa có trong tư liệu du lịch số. Hỏi nhà cung cấp về lịch, giá và điều kiện; không mặc định hằng ngày.'],
        ['Mất bao lâu?', 'Tùy tuyến thuyền và thời gian tham quan chùa; lịch cố định chưa xác minh.'],
        ['Giá thuyền gồm vé chùa?', 'Chi phí thuyền do nhà cung cấp báo. Danh mục HueTrip yêu cầu liên hệ về giá vé chùa.'],
        ['An toàn cho trẻ em?', 'Hỏi nhà cung cấp về áo phao và an toàn; chú ý bậc thang lên chùa.']
      ],
      sources: [
        `<a class="underline" href="${riverService}">Công an TP Huế — hoạt động thuyền rồng ở Bến Tòa Khâm</a>`,
        `<a class="underline" href="${pagodaListing}">HueTrip — thông tin Chùa Thiên Mụ</a>`,
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — vị trí, tháp và bối cảnh lịch sử</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — tư liệu du lịch số của khuôn viên</a>'
      ],
      updated: '2026-11-26'
    }
  },
  en: {
    'entrance-fee': {
      path: 'entrance-fee',
      metaTitle: 'Thien Mu Pagoda Entrance Fee – Is It Free? | Hue',
      metaDescription: "HueTrip asks visitors to enquire about Thien Mu Pagoda admission. Confirm boat, guide and parking costs separately.",
      ogTitle: 'Thien Mu Pagoda Entrance Fee – Is It Free?',
      ogDescription: "HueTrip asks visitors to enquire about Thien Mu Pagoda admission. Confirm boat, guide and parking costs separately.",
      breadcrumb: 'Thien Mu Pagoda → Entrance Fee',
      hero: { kicker: 'Visitor guide · Hue', title: 'Thien Mu Pagoda Entrance Fee', sub: "HueTrip asks visitors to enquire about Thien Mu Pagoda admission. Confirm boat, guide and parking costs separately." },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: "lead", body: "The HueTrip listing asks visitors to enquire about admission to Thien Mu Pagoda. It gives neither a confirmed price for entering the grounds nor a booking policy from the pagoda." },
        { type: "info", title: "Costs to check separately", rows: [
          { label: "Pagoda grounds", value: "Ask the pagoda about entry and any admission charge." },
          { label: "Boats and guides", value: "Ask the provider about price, what is included and how to book." },
          { label: "Parking", value: "Follow on-site signs and ask about the charge before leaving your vehicle." }
        ] },
        { type: "callout", tone: "info", title: "When booking a service", body: "Ask the provider what the quoted price includes, including the return leg of any boat trip." },
        { type: "map", note: "Find Thien Mu Pagoda by name and confirm the entrance with your driver." }
      ],
      faqs: [
        ["Does the pagoda charge admission?", "HueTrip asks visitors to enquire. Check with the pagoda about any admission charge."],
        ["Do I need to book?", "No pagoda booking requirement was verified. Arrange any boat or guide separately with the provider."],
        ["Does admission include parking?", "Check parking separately and ask about any charge before leaving your vehicle."]
      ],
      sources: [
        `<a class="underline" href="${pagodaListing}">HueTrip — Thien Mu Pagoda listing (Vietnamese)</a>`,
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — location, tower and historical setting</a>',
        '<a class="underline" href="https://vietnam.travel/de/plan-your-trip/recommended-trip/heritage-sites-vietnam/">Vietnam Tourism — riverside setting and founding date</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — digital tourism record of the compound</a>'
      ],
      updated: '2026-11-26'
    },
    'opening-hours': {
      path: 'opening-hours',
      metaTitle: 'Thien Mu Pagoda Opening Hours – When to Visit | Hue',
      metaDescription: "HueTrip lists Thien Mu Pagoda at 07:30–17:30. Confirm your visit date and last entry with the pagoda, especially around ceremonies.",
      ogTitle: 'Thien Mu Pagoda Opening Hours – When to Visit',
      ogDescription: "HueTrip lists Thien Mu Pagoda at 07:30–17:30. Confirm your visit date and last entry with the pagoda, especially around ceremonies.",
      breadcrumb: 'Thien Mu Pagoda → Opening Hours',
      hero: { kicker: 'Visitor guide · Hue', title: 'Thien Mu Pagoda Opening Hours', sub: "HueTrip lists Thien Mu Pagoda at 07:30–17:30. Confirm your visit date and last entry with the pagoda, especially around ceremonies." },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: "lead", body: "Checked on 26 November 2026, the city’s HueTrip directory lists Thien Mu Pagoda at 07:30–17:30. The pagoda has not confirmed a day-by-day schedule for this guide." },
        { type: "info", title: "Listed hours", rows: [
          { label: "HueTrip directory", value: "07:30–17:30" },
          { label: "Before visiting", value: "Check entrance hours and which areas are receiving visitors." }
        ] },
        { type: "callout", tone: "info", title: "Planning your visit", body: "If arriving late in the day, ask about last entry. Follow signs and staff guidance during ceremonies." },
        { type: "map", note: "Find Thien Mu Pagoda by name and confirm your destination." }
      ],
      faqs: [
        ["What time does the pagoda open and close?", "HueTrip lists 07:30–17:30. Ask the pagoda about your date and last entry."],
        ["Does it open on weekends or holidays?", "The listing gives no separate day-by-day timetable. Reconfirm around holidays or ceremonies."]
      ],
      sources: [
        `<a class="underline" href="${pagodaListing}">HueTrip — Thien Mu Pagoda listing (Vietnamese)</a>`,
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — location, tower and historical setting</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — digital tourism record of the compound</a>'
      ],
      updated: '2026-11-26'
    },
    'how-to-get-there': {
      path: 'how-to-get-there',
      metaTitle: 'How to Get to Thien Mu Pagoda – From Hue City',
      metaDescription: 'Directions to Thien Mu Pagoda from Hue Imperial City, the train station and the city centre: taxi, Grab, motorbike, bicycle and Perfume River boat, with Google Maps navigation.',
      ogTitle: 'How to Get to Thien Mu Pagoda – From Hue City',
      ogDescription: 'Ways to reach Thien Mu Pagoda from Hue Imperial City, the train station and the city centre: by road, motorbike, bicycle and Perfume River boat.',
      breadcrumb: 'Thien Mu Pagoda → Getting there',
      hero: { kicker: 'Visitor guide · Hue', title: 'How to Get to Thien Mu Pagoda', sub: 'The pagoda sits on Hà Khê Hill beside the Perfume River, west of central Huế. Use the pagoda\'s name on the map and confirm the entrance; do not rely on a single assumed coordinate.' },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: 'lead', body: 'The pagoda is a short distance west of central Huế, along the Perfume River. No fixed journey time or distance is promised from every point; confirm the entrance and drop-off with your provider.' },
        { type: 'steps', kicker: 'From common start points', title: 'Three typical routes', items: [
          { title: 'From Hue Imperial City', body: 'Head west along the north bank of the Perfume River to Hà Khê Hill. Ask the driver for the drop-off near the pagoda gate.' },
          { title: 'From Hue train station', body: 'The station is near the centre; take a taxi or motorbike southwest along the river to the pagoda. Agree on price before boarding.' },
          { title: 'From the city centre', body: 'Hotels in the centre are a short distance away; taxi, Grab, motorbike or bicycle all reach the pagoda.' }
        ] },
        { type: 'cards', kicker: 'Transport options', title: 'How to travel', items: [
          { title: 'Taxi / Grab', body: 'Most convenient; agree or check the app price and confirm the drop-off near the gate.' },
          { title: 'Motorbike / bicycle', body: 'From the Imperial City, follow the north-bank riverside roads. Mind parking and safety.' },
          { title: 'Perfume River boat', body: 'The pagoda\'s river landing appears in the digital tourism record; ask a provider about departures, price and conditions — do not assume daily operation.' }
        ] },
        { type: 'callout', tone: 'info', title: 'Confirm the entrance', body: 'Maps lists Kim Long, Huế as a place reference, not a verified postal address or exact entrance. Search by the pagoda\'s name and confirm the destination with your transport provider.' },
        { type: 'map', note: 'Open Google Maps by the pagoda\'s name to see the entrance and actual route.' }
      ],
      faqs: [
        ['How do I get there from the Imperial City?', 'Head west along the north bank of the Perfume River to Hà Khê Hill. Confirm the drop-off near the gate with your driver.'],
        ['From the train station?', 'The station is near the centre; take a taxi or motorbike southwest along the river. Agree on price before boarding.'],
        ['Can I take a boat?', 'The pagoda\'s river landing is in the digital tourism record. Ask a provider about departures, price and conditions; do not assume daily operation.'],
        ['Should I ride a motorbike myself?', 'Choose a route from your starting point. From the Imperial City, the north-bank riverside roads link the two sites.']
      ],
      sources: [
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — location, tower and historical setting</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — digital tourism record of the compound</a>'
      ],
      updated: '2026-11-10'
    },
    'visitor-guide': {
      path: 'visitor-guide',
      metaTitle: 'Thien Mu Pagoda Visitor Guide – What to See & How Long',
      metaDescription: 'A practical visitor guide to Thien Mu Pagoda: suggested visit length, route order, entrance, facilities, dress code and respect for the Buddhist setting.',
      ogTitle: 'Thien Mu Pagoda Visitor Guide – What to See & How Long',
      ogDescription: 'A visitor guide to Thien Mu Pagoda: duration, route order, entrance, facilities and conduct at a place of worship.',
      breadcrumb: 'Thien Mu Pagoda → Visitor Guide',
      hero: { kicker: 'Visitor guide · Hue', title: 'Thien Mu Pagoda Visitor Guide', sub: 'Thien Mu Pagoda is an active Buddhist site. Plan about 1–1.5 hours, give worship space priority and respect ceremonies during your visit.' },
      heroImage: '/images/thien-mu-main-hall-real.jpg',
      sections: [
        { type: 'lead', body: 'Thien Mu Pagoda is not only a sightseeing stop but a functioning temple. This guide helps you plan the order, timing and conduct without disrupting religious life.' },
        { type: 'info', title: 'Visit basics', rows: [
          { label: 'Time to spend', value: 'About 1–1.5 hours (reference)' },
          { label: 'Entrance', value: 'Confirm by pagoda name on the map' },
          { label: 'Facilities', value: 'Not fully verified; ask on site' },
          { label: 'Dress', value: 'Modest, respectful' }
        ] },
        { type: 'steps', kicker: 'Suggested route', title: 'Visit order', items: [
          { title: 'Gate and courtyard', body: 'From the entrance, walk the courtyard and take in the layout facing the river.' },
          { title: 'Phước Duyên Tower', body: 'The seven-tier, 21 m tower — the pagoda\'s symbol and main photo spot.' },
          { title: 'Main hall', body: 'The worship space; dress modestly, speak quietly and avoid interrupting rituals.' },
          { title: 'River landing and steps', body: 'A viewpoint down to the Perfume River; mind the steps and safety.' }
        ] },
        { type: 'cards', kicker: 'Worth stopping', title: 'Highlights', items: [
          { title: 'Phước Duyên Tower', body: 'A later structure, not from 1601; the pagoda\'s identifying symbol.' },
          { title: 'Main hall', body: 'The centre of Buddhist life; respect the worship space.' },
          { title: 'Riverside terrace', body: 'A frame for architecture and the Perfume River.' }
        ] },
        { type: 'callout', tone: 'info', title: 'Give worship space priority', body: 'If you meet a ceremony or ritual, step back and keep order. Follow signs and do not touch offerings, bells, drums or ritual objects.' },
        { type: 'prose', title: 'Dress and conduct', html: 'Dress modestly, speak quietly and avoid noise. Ask before photographing people or restricted spaces. Do not touch altars, bells, drums or offerings.' },
        { type: 'map', note: 'Confirm the destination by the pagoda\'s name; ask your provider about the suitable entrance.' }
      ],
      faqs: [
        ['How long does a visit take?', 'About 1–1.5 hours covers the tower, main hall and courtyard. Fixed hours were not verified; see the opening-hours page.'],
        ['Do I need a guide?', 'Not required. You can self-guide; a guide is a separate service if you want one.'],
        ['What should I wear?', 'Modest, respectful clothing. Avoid short skirts or sleeveless tops in worship areas.'],
        ['Are there toilets?', 'Not fully verified at the pagoda; ask your transport provider or look for nearby public facilities.']
      ],
      sources: [
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — location, tower and historical setting</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — digital tourism record of the compound</a>'
      ],
      updated: '2026-11-10'
    },
    'phuoc-duyen-tower': {
      path: 'phuoc-duyen-tower',
      metaTitle: 'Phuoc Duyen Tower – The Symbol of Thien Mu Pagoda',
      metaDescription: 'The seven-tier, 21 m Phuoc Duyen Tower at Thien Mu Pagoda in Hue: history, architecture, symbolism, and where to photograph it by the Perfume River.',
      ogTitle: 'Phuoc Duyen Tower – The Symbol of Thien Mu Pagoda',
      ogDescription: 'The seven-tier, 21 m tower is a later structure, not from the 1601 founding. Learn its history, architecture and photo spots.',
      breadcrumb: 'Thien Mu Pagoda → Phuoc Duyen Tower',
      hero: { kicker: 'Architecture & history · Hue', title: 'Phuoc Duyen Tower', sub: 'The seven-tier, 21 m tower is the identifying symbol of Thien Mu Pagoda. It is a later structure, not from the 1601 founding — the visible tower should not be dated to 1601.' },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: 'lead', body: 'Phước Duyên is an octagonal, seven-tier tower, 21 m tall, standing before the main hall. Hue tourism sources clearly distinguish the tower from the pagoda\'s founding date.' },
        { type: 'info', title: 'Key facts', rows: [
          { label: 'Tiers', value: '7 tiers' },
          { label: 'Height', value: '21 m (per tourism record)' },
          { label: 'Shape', value: 'Octagonal' },
          { label: 'Period', value: 'Built after 1601 (not from 1601)' }
        ] },
        { type: 'prose', title: 'History and architecture', html: 'The pagoda was founded in 1601 under Nguyễn Hoàng, while the Phước Duyên Tower is a later structure. The octagonal seven-tier, 21 m tower became the pagoda\'s representative image and frequently appears in Hue tourism material.' },
        { type: 'cards', kicker: 'What to notice', title: 'Observing the tower', items: [
          { title: 'Seven tiers', body: 'Each tier carries Buddhist symbolism; observe the proportions and decoration.' },
          { title: 'Position', body: 'In front of the main hall, facing the Perfume River — the classic view.' },
          { title: 'Contrast', body: 'The tower against sky and river makes a signature Huế frame.' }
        ] },
        { type: 'callout', tone: 'warn', title: 'Do not date it to 1601', body: 'Official tourism dates the pagoda\'s founding to 1601; the Phước Duyên Tower is a later building. Do not assign the 1601 date to the visible tower.' },
        { type: 'prose', title: 'Photographing the tower', html: 'The classic angle is from the courtyard looking up at the tower with the river behind. Early morning and afternoon usually give good light. Avoid touching or climbing the structure.' },
        { type: 'map', note: 'The tower is within the pagoda compound; confirm the entrance by the pagoda\'s name.' }
      ],
      faqs: [
        ['How tall is Phuoc Duyen Tower?', 'About 21 m, seven tiers, per Hue tourism records.'],
        ['Does it date to 1601?', 'No. The pagoda was founded in 1601; the tower is a later structure.'],
        ['Where is the best photo spot?', 'From the courtyard looking up at the tower with the river behind; morning and afternoon light are good.'],
        ['Can you go inside?', 'Interior access was not verified; respect on-site signs.']
      ],
      sources: [
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — location, tower and historical setting</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — digital tourism record of the compound</a>'
      ],
      updated: '2026-11-10'
    },
    'history': {
      path: 'history',
      metaTitle: 'History of Thien Mu Pagoda – From 1601 to Today',
      metaDescription: 'Thien Mu Pagoda was founded in 1601 under Nguyen Hoang. Trace its history from the early Nguyen period to a living Buddhist centre on the Perfume River in Hue.',
      ogTitle: 'History of Thien Mu Pagoda – From 1601 to Today',
      ogDescription: 'From its 1601 founding under Nguyễn Hoàng to a still-active Buddhist centre on the Perfume River in Huế.',
      breadcrumb: 'Thien Mu Pagoda → History',
      hero: { kicker: 'History & culture · Hue', title: 'History of Thien Mu Pagoda', sub: 'The pagoda was founded in 1601, associated with Nguyễn Hoàng, and today remains an active Buddhist centre beside the Perfume River in Huế.' },
      heroImage: '/images/thien-mu-main-hall-real.jpg',
      sections: [
        { type: 'lead', body: 'Thien Mu Pagoda is among the oldest and most renowned temples in Huế. Official tourism sources date its founding to 1601 and associate it with Nguyễn Hoàng.' },
        { type: 'info', title: 'Origins', rows: [
          { label: 'Founded', value: '1601' },
          { label: 'Associated with', value: 'Lord Nguyễn Hoàng' },
          { label: 'Location', value: 'Hà Khê Hill, Perfume River' },
          { label: 'Also called', value: 'Linh Mụ' }
        ] },
        { type: 'steps', kicker: 'Timeline', title: 'From 1601 to today', items: [
          { title: '1601 – Founding', body: 'Per official tourism sources, the pagoda was founded in 1601 under Lord Nguyễn Hoàng.' },
          { title: 'Later – Phước Duyên Tower', body: 'The seven-tier tower was built afterwards and became the pagoda\'s symbol (not from 1601).' },
          { title: 'Modern – Buddhist centre', body: 'The pagoda continues as a place of Buddhist life and a cultural visit in Huế.' }
        ] },
        { type: 'prose', title: 'Cultural role', html: 'Beyond its religious value, the pagoda is tied to the history and culture of Huế and often appears in tourism material about the Perfume River and the former imperial capital.' },
        { type: 'callout', tone: 'warn', title: 'Distinguish pagoda from tower', body: 'The pagoda was founded in 1601; the Phước Duyên Tower is a later structure. Do not assign the 1601 date to the visible tower.' },
        { type: 'map', note: 'The pagoda sits on Hà Khê Hill; confirm the entrance by its name.' }
      ],
      faqs: [
        ['When was the pagoda built?', 'Official tourism sources give 1601, associated with Lord Nguyễn Hoàng.'],
        ['Who founded it?', 'Associated with Lord Nguyễn Hoàng per tourism records.'],
        ['Does the tower date to 1601?', 'No. The tower is a later structure built after the pagoda\'s founding.'],
        ['Is it still active?', 'Yes, it remains a Buddhist site beside the Perfume River.']
      ],
      sources: [
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — location, tower and historical setting</a>',
        '<a class="underline" href="https://vietnam.travel/de/plan-your-trip/recommended-trip/heritage-sites-vietnam/">Vietnam Tourism — riverside setting and founding date</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — digital tourism record of the compound</a>'
      ],
      updated: '2026-11-10'
    },
    'nearby/hue-imperial-city': {
      path: 'nearby/hue-imperial-city',
      subject: nearbyPlaces.imperialCity,
      metaTitle: 'Hue Imperial City – Near Thien Mu Pagoda | Visitor Guide',
      metaDescription: 'Visit Hue Imperial City via Ngọ Môn. See the highlights, find official admission information and plan the route from Thien Mu Pagoda.',
      ogTitle: 'Hue Imperial City – Near Thien Mu Pagoda',
      ogDescription: 'Hue Imperial City is part of the UNESCO-listed Complex of Hué Monuments. Locate Ngọ Môn and check admission before visiting.',
      breadcrumb: 'Thien Mu Pagoda → Nearby → Hue Imperial City',
      hero: { kicker: 'Nearby · Hue', title: 'Hue Imperial City', sub: 'From Ngọ Môn to Thái Hòa Palace, the Imperial City is a separate stop on the north bank of the Perfume River.' },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: 'lead', body: 'The Hue Imperial City is the heart of the former capital, part of the UNESCO World Heritage complex. It is a separate site, not part of the pagoda compound; check its own tickets, hours and route.' },
        { type: 'info', title: 'Basic facts', rows: [
          { label: 'Heritage', value: 'UNESCO (Complex of Hué Monuments)' },
          { label: "Standard single-site ticket under Resolution 55/2025/NQ-HĐND", value: standardAdmission.imperialCity.en },
          { label: "Summer", value: heritageHours.en.summer },
          { label: "Winter", value: heritageHours.en.winter },
          { label: 'Position', value: 'East of the pagoda, via central Huế' }
        ] },
        { type: 'cards', kicker: 'Highlights', title: 'What to see', items: [
          { title: 'The Citadel', body: 'The imperial walled city with gates and courtyards.' },
          { title: 'Thai Hoa Palace', body: 'The main ceremonial hall of the royal court.' },
          { title: 'Walls and gates', body: 'The enclosing walls and the iconic Ngọ Môn gate.' }
        ] },
        { type: 'prose', title: 'History', html: 'The Imperial City was the seat of the Nguyễn dynasty, tied to the history of the former capital and the monuments along the Perfume River. Many Hue tourism sources present the pagoda and the Imperial City as complementary stops.' },
        { type: 'steps', kicker: 'Combine', title: 'Pair the pagoda and citadel', items: [
          { title: 'Morning', body: 'Visit the Imperial City before it gets crowded and hot.' },
          { title: 'Midday', body: 'Travel west along the Perfume River.' },
          { title: 'Afternoon', body: 'Visit Thien Mu Pagoda and the riverside.' }
        ] },
        { type: 'callout', tone: 'info', title: "Published visitor hours", body: "The published seasonal schedule applies from 4 January 2026. Check with the conservation centre for any changes at the site on your date." },
        { type: 'map', note: 'Locate Ngọ Môn on the south side of the Imperial City. Confirm visitor entrances and admission with the conservation centre.' }
      ],
      faqs: [
        ['Is the Imperial City near the pagoda?', 'A short distance east via central Huế; often combined in one itinerary.'],
        ["How much is a single-site ticket?", standardAdmission.imperialCity.en],
        ['How do I get from the pagoda?', 'Follow the north bank of the Perfume River east to Ngọ Môn, the south gate of the Imperial City. Check which gate is accepting visitors before setting out.'],
        ['How long to visit?', 'The Imperial City is extensive. Allow around half a day, depending on what you want to see.']
      ],
      sources: [
        `<a class="underline" href="${monumentFees}">National legislation database — Resolution 55/2025/NQ-HĐND (Vietnamese)</a>`,
        `<a class="underline" href="${monumentHours}">Hue authorities — seasonal ticket counter and gate hours (Vietnamese)</a>`,
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — location, tower and historical setting</a>',
        '<a class="underline" href="https://whc.unesco.org/en/list/678/">UNESCO — Complex of Hué Monuments</a>',
        `<a class="underline" href="${hueMonuments}">Department of Cultural Heritage — Imperial City and Ngọ Môn (Vietnamese)</a>`,
        `<a class="underline" href="${hueTickets}">Hue Monuments Conservation Centre — Imperial City admission</a>`,
        `<a class="underline" href="${hueTouristMap}">Hue Tourism — map of the north bank</a>`
      ],
      updated: '2026-11-26'
    },
    'itineraries/perfume-river-boat-trip': {
      path: 'itineraries/perfume-river-boat-trip',
      metaTitle: 'Perfume River & Thien Mu Pagoda Boat Trip – Hue Itinerary',
      metaDescription: 'A Perfume River boat trip from Hue to Thien Mu Pagoda: river landing, temple visit and return. Plan timing, access and what to confirm with boat providers.',
      ogTitle: 'Perfume River & Thien Mu Pagoda Boat Trip – Hue Itinerary',
      ogDescription: 'A river route from Huế to the pagoda\'s landing, a visit and the return. Plan timing and what to ask providers.',
      breadcrumb: 'Thien Mu Pagoda → Itineraries → Perfume River Boat',
      hero: { kicker: 'Itineraries · Hue', title: 'Perfume River & Thien Mu Pagoda Boat Trip', sub: 'A route that combines river and temple: ask whether the boat itinerary stops at the pagoda landing. Confirm boat schedule and conditions with a provider.' },
      heroImage: '/images/thien-mu-pagoda-real.jpg',
      sections: [
        { type: 'lead', body: 'Thien Mu Pagoda stands on the Perfume River, so a boat is a symbolic way to arrive. The pagoda\'s river landing appears in the digital tourism record, but boat service should be confirmed with a provider.' },
        { type: 'steps', kicker: 'Suggested route', title: 'Huế to the pagoda by boat', items: [
          { title: 'Depart', body: 'Hue City Police identifies Tòa Khâm as the main dragon-boat departure pier. Confirm your actual pier, departure and price with the provider.' },
          { title: 'Along the river', body: 'Enjoy the Perfume River and both banks before reaching the pagoda.' },
          { title: 'Pagoda landing', body: 'Thiên Mụ landing is on the river in front of the pagoda. Steps lead uphill from the landing.' },
          { title: 'Visit & return', body: 'Check whether the booking includes a return trip or whether you need transport by road.' }
        ] },
        { type: 'info', title: 'Perfume River context', rows: [
          { label: 'Pagoda setting', value: 'Hà Khê Hill, riverbank' },
          { label: 'Pagoda landing', value: 'In the digital tourism record' },
          { label: 'Boat', value: 'Separate service — confirm first' }
        ] },
        { type: 'callout', tone: 'warn', title: 'Boats are not assumed daily', body: 'The pagoda\'s landing appears in the digital tourism record, but daily boat operation is not confirmed. Ask a provider about departures, price, weather and accessibility.' },
        { type: 'cards', kicker: 'Prepare', title: 'What to bring', items: [
          { title: 'Water & hat', body: 'Huế can be sunny; bring water and a hat.' },
          { title: 'Modest clothing', body: 'For the pagoda\'s worship spaces.' },
          { title: 'Camera', body: 'The river and Phước Duyên Tower are very photogenic.' }
        ] },
        { type: 'prose', title: 'Photography on the river', html: 'From the boat you get the Phước Duyên Tower and the pagoda facing the river. Early morning and late afternoon usually give the best light.' },
        { type: 'map', note: 'Confirm the boat pier and pagoda entrance by the pagoda\'s name on the map.' }
      ],
      faqs: [
        ['Is there a boat from Huế to the pagoda?', 'The pagoda\'s landing is in the digital tourism record. Ask a provider about departures, price and conditions; do not assume daily operation.'],
        ['How long does it take?', 'Depends on the boat route and pagoda visit; a fixed timetable was not verified.'],
        ['Is the boat price included in admission?', 'Confirm the boat cost with your operator. HueTrip asks visitors to enquire about pagoda admission.'],
        ['Is it safe for children?', 'Ask the provider about life jackets and safety; mind the steps up to the pagoda.']
      ],
      sources: [
        `<a class="underline" href="${riverService}">Hue City Police — dragon-boat services at Tòa Khâm (Vietnamese)</a>`,
        `<a class="underline" href="${pagodaListing}">HueTrip — Thien Mu Pagoda listing (Vietnamese)</a>`,
        '<a class="underline" href="https://visithue.vn/ghe-tham-nhung-ngoi-chua-co-kinh-noi-tieng-o-hue/?pid=MjI5NDF8Y3NkbGRs0">Visit Hue — location, tower and historical setting</a>',
        '<a class="underline" href="https://csdlsdl.hue.gov.vn/dulichso/chuathienmu.htm">Huế — digital tourism record of the compound</a>'
      ],
      updated: '2026-11-26'
    }
  }
};

for (const l of ['vi', 'en'] as Locale[]) {
  Object.assign(pageDocs[l], extraPageDocs[l], { [anHienDocs[l].path]: anHienDocs[l] });
  pageDocs[l][kimLongPath] = kimLongDoc(l);
  for (const doc of hueGuideDocs(l)) pageDocs[l][doc.path] = doc;
}

export function getPageDoc(locale: Locale, path: string): PageDoc | undefined {
  return pageDocs[locale]?.[path];
}

export function pageStaticPaths(group: keyof typeof pageGroups) {
  return pageGroups[group].map((slug) => ({
    params: { slug },
    props: { path: group === 'top' ? slug : `${group}/${slug}` }
  }));
}

