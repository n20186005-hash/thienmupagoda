import type { Locale } from '../i18n';
import type { PageDoc } from './pages';

export const anHienSlug = 'an-hien-garden-house';

const path = `nearby/${anHienSlug}`;
const name = 'Nhà vườn An Hiên';
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Nh%C3%A0+v%C6%B0%E1%BB%9Dn+An+Hi%C3%AAn%2C+58+Nguy%E1%BB%85n+Ph%C3%BAc+Nguy%C3%AAn%2C+Hu%E1%BA%BF';
const hueTrip = 'https://huetripo.hue.gov.vn/diem-tham-quan/di-tich/nha-vuon-an-hien-128645';
const shared = { path, heroImage: null, subject: { type: 'TouristAttraction' as const, name }, updated: '2026-11-26' };

export const anHienDocs: Record<Locale, PageDoc> = {
  vi: {
    ...shared,
    metaTitle: 'Nhà vườn An Hiên, Huế – Nhà rường, giờ và đường đi',
    metaDescription: 'Ghé Nhà vườn An Hiên gần Chùa Thiên Mụ: địa chỉ 58 Nguyễn Phúc Nguyên, lối qua bình phong tới nhà rường và cách đối chiếu giờ, vé.',
    ogTitle: 'Nhà vườn An Hiên ở Huế',
    ogDescription: 'Từ bình phong đến ngôi nhà rường ba gian hai chái tại số 58 Nguyễn Phúc Nguyên.',
    breadcrumb: 'Chùa Thiên Mụ → Nhà vườn An Hiên',
    hero: { kicker: 'Nhà vườn Huế · Bờ bắc sông Hương', title: name, sub: 'Từ cổng vòm qua bình phong và hồ nước đến ngôi nhà rường, An Hiên cho thấy cách người Huế xưa bố trí nơi ở và không gian tiếp khách trong vườn.' },
    sections: [
      { type: 'lead', body: 'Nhà vườn An Hiên ở số 58 Nguyễn Phúc Nguyên, trên bờ bắc sông Hương. Đây là một điểm dừng riêng trên đường từ trung tâm Huế đến Chùa Thiên Mụ, phù hợp khi muốn tìm hiểu kiến trúc dân cư truyền thống sau khi xem các công trình tôn giáo hoặc cung đình.' },
      { type: 'steps', title: 'Từ cổng vườn tới nhà rường', items: [
        { title: 'Cổng vòm và bình phong', body: 'Quan sát tên An Hiên trên cổng, rồi để ý cách bình phong che tầm nhìn từ lối vào. Ngôi nhà chính chỉ hiện ra sau khi rẽ qua bình phong.' },
        { title: 'Hồ nước và sân', body: 'Từ khoảng sân, nhìn lại hồ trước nhà để thấy cách lối đi, mặt nước và cây xanh tạo khoảng chuyển tiếp giữa đường phố và chỗ ở.' },
        { title: 'Ba gian, hai chái', body: 'Khi nội thất mở cho khách, hãy nhìn hàng cột, các mối nối và hoa văn chạm trên khung gỗ. Gian giữa dành cho thờ tự. Hỏi nhân viên trước khi chụp ảnh bên trong.' }
      ] },
      { type: 'prose', title: 'Từ tư gia đến điểm tham quan', html: 'Nguyễn Đình Chi mua lại nhà vườn năm 1936. Sau khi ông mất, bà Đào Thị Xuân Yến gìn giữ ngôi nhà và đón nhiều khách văn hóa. Câu chuyện của gia đình giúp giải thích vì sao bàn ghế, hoành phi và gian thờ ở đây gắn với nếp ở của một gia đình Huế.' },
      { type: 'info', title: 'Địa chỉ, giờ và vé', rows: [
        { label: 'Địa chỉ', value: '58 Nguyễn Phúc Nguyên, Huế' },
        { label: 'Giờ được công bố', value: 'Silk Path ghi 08:00–17:00; HueTrip ghi 07:30–17:30' },
        { label: 'Vé tham khảo', value: 'Bài giới thiệu của Silk Path ghi 50.000 đồng/người' }
      ] },
      { type: 'callout', title: 'Kiểm tra trước khi xếp lịch', body: 'Hai nguồn công bố khung giờ khác nhau; bài đăng của đơn vị quản lý ghi giá tham khảo. Xác nhận với Silk Path giờ nhận khách cuối, giá hiện hành và lối vào nội thất. Nếu cần đường không bậc, hãy hỏi riêng về lối từ cổng tới sân và ngưỡng cửa nhà rường.' },
      { type: 'prose', title: 'Kết hợp với Chùa Thiên Mụ', html: 'Nếu đi từ trung tâm Huế trên bờ bắc, có thể ghé An Hiên trên đường tới chùa. Dùng hai điểm đến riêng khi gọi xe. Sau khi xem cách tổ chức lối vào và không gian thờ trong nhà ở, tiếp tục tới <a class="underline" href="/">Chùa Thiên Mụ</a> để xem tháp, sân và chính điện trong khuôn viên chùa.' },
      { type: 'map', note: 'Chọn Nhà vườn An Hiên, số 58 Nguyễn Phúc Nguyên, Huế.', url: mapsUrl }
    ],
    sources: [
      `<a class="underline" href="${hueTrip}">HueTrip — vị trí và kiến trúc nhà vườn</a>`,
      '<a class="underline" href="https://silkpathhotel.com/vi/nha-vuon-an-hien-chon-an-yen-giua-long-co-do-hue">Silk Path — đơn vị quản lý, lịch sử và bố cục</a>',
      '<a class="underline" href="https://silkpathhotel.com/an-hien-garden-house/">Silk Path — giờ và giá đăng trong bài giới thiệu</a>'
    ]
  },
  en: {
    ...shared,
    metaTitle: 'An Hien Garden House, Hue – What to See, Hours and Map',
    metaDescription: 'Visit An Hien Garden House near Thien Mu Pagoda. Find the entrance at 58 Nguyen Phuc Nguyen Street, the timber house and how to check hours and tickets.',
    ogTitle: 'An Hien Garden House in Hue',
    ogDescription: 'Walk from the screen wall and pond to the traditional timber house at 58 Nguyen Phuc Nguyen Street.',
    breadcrumb: 'Thien Mu Pagoda → An Hien Garden House',
    hero: { kicker: 'Hue garden houses · North bank of the Perfume River', title: 'An Hien Garden House', sub: 'Follow the path from the arched gate past a screen wall and pond to a timber house that shows how a Huế household lived and received guests.' },
    sections: [
      { type: 'lead', body: 'An Hien Garden House stands at 58 Nguyễn Phúc Nguyên Street on the north bank of the Perfume River. It is a separate stop on the way from central Huế to Thien Mu Pagoda and gives a view of domestic architecture alongside the city’s temples and royal monuments.' },
      { type: 'steps', title: 'From the garden gate to the timber house', items: [
        { title: 'Arched gate and screen wall', body: 'Look for the An Hiên name above the gate, then notice how the screen wall interrupts the view from the path. The main house comes into view after you turn past the screen.' },
        { title: 'Pond and courtyard', body: 'From the courtyard, look back across the pond to see how the approach, water and planting create a transition from the street to the house.' },
        { title: 'Three central bays and two side bays', body: 'When the interior is open, look up at the columns, timber joints and carved details. The central bay is set aside for worship. Ask staff before taking pictures inside.' }
      ] },
      { type: 'prose', title: 'A former family home', html: 'Nguyễn Đình Chi bought An Hien in 1936. After his death, Đào Thị Xuân Yến looked after the house and received cultural visitors there. The family history gives context to the furniture, inscribed panels and worship space still associated with the house.' },
      { type: 'info', title: 'Address, hours and tickets', rows: [
        { label: 'Address', value: '58 Nguyễn Phúc Nguyên Street, Huế' },
        { label: 'Published hours', value: 'Silk Path: 08:00–17:00; HueTrip: 07:30–17:30' },
        { label: 'Published ticket price', value: 'Silk Path’s visitor article lists VND 50,000 per person' }
      ] },
      { type: 'callout', title: 'Before setting out', body: 'The published hours differ, and the ticket price comes from the operator’s visitor article. Ask Silk Path about last entry, the current price and interior access. For a step-free visit, ask specifically about the route from the gate to the courtyard and the threshold into the timber house.' },
      { type: 'prose', title: 'Pair it with Thien Mu Pagoda', html: 'From central Huế on the north bank, visit An Hien first if its opening time suits your plans. Use separate destinations when arranging a ride. After seeing the garden and worship bay in the house, continue to <a class="underline" href="/en/">Thien Mu Pagoda</a> for its tower, courtyards and main hall.' },
      { type: 'map', note: 'Choose An Hien Garden House at 58 Nguyễn Phúc Nguyên Street, Huế.', url: mapsUrl }
    ],
    sources: [
      `<a class="underline" href="${hueTrip}">HueTrip — location and garden house layout (Vietnamese)</a>`,
      '<a class="underline" href="https://silkpathhotel.com/an-hien-garden-house/">Silk Path — operator’s account of history, architecture, hours and tickets</a>'
    ]
  }
};
