import type { Locale } from '../i18n';
import { hueDestinations } from './hue-destinations';
import { hueMonuments, hueTickets } from './nearby-places';
import { monumentFees } from './visitor-sources';
import type { PageDoc } from './pages';

const tourism = 'https://vietnam.travel/place-to-go/north-central-coast/hue/';
const culture = 'https://vietnam.travel/things-to-do/hue-itinerary/';
const localSources: Record<string, string> = {
  'thanh-toan-bridge': 'https://2025.vietnam.travel/en/launch-of-thanh-toan-tiled-roof-bridge-low-plastic-tourism-site/',
  'bao-vinh-old-town': 'https://huetourism.gov.vn/hai-khu-pho-co-tao-diem-nhan-cho-du-lich-hue/?pid=MjI5MTZ8Y3NkbGRs0',
  'gia-hoi-quarter': 'https://huetourism.gov.vn/hai-khu-pho-co-tao-diem-nhan-cho-du-lich-hue/?pid=MjI5MTZ8Y3NkbGRs0',
  'phuoc-tich-village': 'https://huetourism.gov.vn/Buc-tranh-huong-xua-lang-co-o-Phuoc-Tich.html/?pid=MjAxNDV8Y3NkbGRs0',
  'ru-cha': 'https://vietnam.travel/node/1608',
  'hai-van-pass': 'https://vietnam.travel/vi/things-to-do/motorbiking-hoi-an-hue-over-hai-van-pass/',
  'hue-railway-station': 'https://ketnoidisan.dsvn.vn/'
};

const adultFees: Record<string, number> = {
  'gia-long-tomb': 150000,
  'dong-khanh-tomb': 100000,
  'thieu-tri-tomb': 50000,
  'duc-duc-tomb': 50000,
  'royal-antiquities-museum': 50000,
  'hon-chen-temple': 50000,
  'an-dinh-palace': 50000,
  'nam-giao-esplanade': 50000
};

const profiles = {
  heritage: {
    vi: ['Di tích triều Nguyễn', 'Dành 45–90 phút. Dùng xe riêng hoặc taxi cho các di tích ngoài trung tâm và hẹn điểm đón trước khi vào.', 'Kiểm tra giờ bán vé, vé lẻ và vé tuyến theo tên di tích trên cổng của Trung tâm.', 'Mang giày bám tốt khi đi trên sân gạch và bậc đá.'],
    en: ['Nguyễn dynasty heritage', 'Allow 45–90 minutes. Use a car or taxi for monuments outside the center and agree on a pickup point before going in.', 'Check counter hours, individual admission and combined tickets by monument on the heritage center portal.', 'Wear shoes with good grip for brick courtyards and stone steps.']
  },
  culture: {
    vi: ['Chùa đang sinh hoạt', 'Dành 30–45 phút. Đi taxi đến đúng cổng chùa hoặc ghép với điểm gần đó trên cùng bờ sông.', 'Thăm vào ban ngày và theo hướng dẫn tại cổng, nhất là khi đang có khóa lễ.', 'Che vai và đầu gối, nói nhỏ và hỏi trước khi chụp người hành lễ.'],
    en: ['Active Buddhist temple', 'Allow 30–45 minutes. Take a taxi to the temple gate or pair it with a nearby stop on the same riverbank.', 'Visit during daylight and follow directions at the gate, especially during services.', 'Cover shoulders and knees, speak softly and ask before photographing worshippers.']
  },
  city: {
    vi: ['Điểm dừng trong thành phố', 'Dành 20–45 phút và ghép với các điểm cùng bờ sông. Dùng taxi nếu cần tránh đi bộ giữa trưa.', 'Lên lịch ngắm mặt ngoài vào ban ngày. Tuân thủ quy định vào cửa của cơ sở đang hoạt động.', 'Chọn vỉa hè hoặc lối công cộng và chừa khoảng trống cho người qua lại.'],
    en: ['City stop', 'Allow 20–45 minutes and group it with stops on the same bank. Take a taxi if you want to avoid a midday walk.', 'Plan exterior viewing for daylight. Follow the entrance rules at working premises.', 'Keep to sidewalks and public paths and leave room for people passing through.']
  },
  village: {
    vi: ['Di sản làng và phố cũ', 'Dành 45–75 phút. Đi taxi hoặc xe riêng tới tên điểm trên bản đồ, sau đó đi bộ ở đoạn chính.', 'Đi ban ngày. Hẹn trực tiếp nếu muốn tham quan nhà ở hoặc tham gia trải nghiệm có người hướng dẫn.', 'Giữ yên tĩnh trước cửa nhà và hỏi chủ nhà trước khi bước vào sân.'],
    en: ['Village and old-town heritage', 'Allow 45–75 minutes. Take a taxi or car to the mapped destination, then explore the main stretch on foot.', 'Go in daylight. Contact hosts in advance for a house visit or guided activity.', 'Keep voices low near homes and ask residents before entering a courtyard.']
  },
  nature: {
    vi: ['Thiên nhiên quanh Huế', 'Dành 45–90 phút tại điểm dừng. Xe riêng hoặc taxi có hẹn giờ đón giúp chủ động khi rời trung tâm.', 'Đi ban ngày, theo biển tại lối vào và hỏi riêng giá dịch vụ thuyền nếu đặt chuyến.', 'Giữ khoảng cách với bờ trơn và mép nước, nhất là sau mưa hoặc khi gió mạnh.'],
    en: ['Nature around Huế', 'Allow 45–90 minutes at the stop. A car or a taxi with a scheduled pickup makes the return to town easier.', 'Go in daylight, follow entry signs and ask about boat charges separately if booking a ride.', 'Stay back from slippery banks and water edges, especially after rain or in strong winds.']
  },
  coast: {
    vi: ['Đi chơi xa từ Huế', 'Dành ít nhất nửa ngày kể cả đường đi. Hẹn xe khứ hồi từ Huế và thống nhất trước điểm dừng.', 'Đi ban ngày. Hỏi tại cổng hoặc đơn vị phục vụ về vé, tuyến đang mở và điều kiện đường đi.', 'Kiểm tra thời tiết trước khi khởi hành và chọn điểm dừng xe ngoài luồng giao thông.'],
    en: ['Day trip from Huế', 'Set aside at least half a day including travel. Book return transport from Huế and agree on stops in advance.', 'Travel in daylight. Ask gate staff or the provider about admission, open routes and road conditions.', 'Check the weather before leaving and pull over only where safely clear of traffic.']
  }
};

export function hueGuideDocs(locale: Locale) {
  const vi = locale === 'vi';
  return hueDestinations.map(([slug, group, area, viCopy, enCopy]): PageDoc => {
    const [name, intro, walk, localTip] = vi ? viCopy : enCopy;
    const [category, transport, access, etiquette] = profiles[group][locale];
    const adultFee = adultFees[slug];
    const ticket = adultFee && (vi
      ? `${adultFee.toLocaleString('vi-VN')} đồng/người lớn. Trẻ 7–12 tuổi miễn phí.`
      : `VND ${adultFee.toLocaleString('en-US')} per adult. Children aged 7–12 enter free.`);
    const mapQuery = nameForMaps(viCopy[0], slug);
    const title = vi ? `${name} – Cách đi và tham quan từ Huế` : `${name} Visitor Guide – How to Get There from Huế`;
    const links = group === 'heritage'
      ? [hueMonuments, hueTickets, ...(adultFee ? [monumentFees] : [])]
      : [localSources[slug] ?? (group === 'culture' || group === 'city' ? culture : tourism)];
    const manager = group === 'heritage'
      ? (vi ? 'Trung tâm Bảo tồn Di tích Cố đô Huế' : 'Huế Monuments Conservation Centre')
      : slug === 'hue-railway-station'
        ? (vi ? 'Tổng công ty Đường sắt Việt Nam' : 'Vietnam Railways')
        : undefined;
    const stay = group === 'coast'
      ? (vi ? 'Ở trung tâm Huế nếu đi về trong ngày. Chọn Lăng Cô nếu muốn ghép thêm một buổi sáng ven biển.' : 'Stay in central Huế for a day trip, or in Lăng Cô to add a morning on the coast.')
      : (vi ? 'Chọn chỗ ở trung tâm Huế để dễ ghép điểm này với hành trình hai bờ sông Hương.' : 'Base yourself in central Huế to combine this stop with visits on both banks of the Perfume River.');

    return {
      path: `nearby/${slug}`,
      metaTitle: title,
      metaDescription: intro,
      ogTitle: name,
      ogDescription: intro,
      breadcrumb: `Thiên Mụ → ${name}`,
      hero: { kicker: category, title: name, sub: intro },
      heroImage: null,
      subject: { type: 'TouristAttraction', name, mapQuery },
      sections: [
        ...(manager ? [{type: 'callout' as const, title: vi ? 'Đơn vị quản lý di tích' : 'Heritage management', body: manager}] : []),
        { type: 'lead', body: intro },
        { type: 'callout', title: vi ? 'Mẹo lên lịch' : 'Planning your stop', body: localTip },
        { type: 'info', title: vi ? 'Thông tin tham quan' : 'Visitor information', rows: [
          { label: vi ? 'Tìm trên bản đồ' : 'Map destination', value: mapQuery },
          { label: vi ? 'Loại điểm đến' : 'Type of stop', value: category },
          { label: vi ? 'Giờ tham quan' : 'Visiting hours', value: access },
          ...(ticket ? [{ label: vi ? 'Vé lẻ' : 'Single-site admission', value: ticket }] : [])
        ] },
        { type: 'callout', title: vi ? 'Cách đến' : 'Getting there', body: transport },
        { type: 'steps', title: vi ? 'Gợi ý tham quan' : 'Suggested visit', items: [
          { title: vi ? 'Đến đúng điểm' : 'Find the right stop', body: vi ? `Tìm ${mapQuery} và chọn lối vào đang mở cho khách.` : `Search for ${mapQuery} and use the entrance open to visitors.` },
          { title: vi ? 'Điểm quan sát và chụp ảnh' : 'What to look for and photograph', body: walk },
          { title: vi ? 'Lưu ý tại chỗ' : 'On-site etiquette', body: etiquette }
        ] },
        { type: 'callout', title: vi ? 'Chỗ ở cho chuyến đi' : 'Where to base yourself', body: stay },
        { type: 'map', note: vi ? `Khu vực: ${area}, Huế.` : `Local map reference: ${mapQuery}.` }
      ],
      faqs: vi ? [
        ['Điểm này có gì nổi bật?', intro],
        ['Nên bắt đầu tham quan ở đâu?', walk],
        ['Đi từ trung tâm Huế bằng cách nào?', transport],
        ['Xem giờ mở cửa và chi phí ở đâu?', ticket ? `${ticket} ${access}` : access],
        ['Cần lưu ý gì khi đến?', etiquette]
      ] : [
        ['What is this place known for?', intro],
        ['Where should I start my visit?', walk],
        ['How do I get there from central Huế?', transport],
        ['How do I check opening times and costs?', ticket ? `${ticket} ${access}` : access],
        ['What should I keep in mind on arrival?', etiquette]
      ],
      sources: links.map((link) => `<a class="underline" href="${link}">${vi ? 'Thông tin du lịch và di sản Huế' : 'Huế visitor and heritage information'}</a>`)
    };
  });
}

function nameForMaps(name: string, slug: string) {
  return slug === 'tam-giang-lagoon' ? 'Phá Tam Giang, Quảng Lợi, Huế' : `${name}, Huế, Việt Nam`;
}
