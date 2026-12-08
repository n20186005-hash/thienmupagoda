import type { Locale } from '../i18n';
import { hueArrivals } from './hue-arrivals';
import { hueDetails } from './hue-details';
import { hueDestinations } from './hue-destinations';
import { hueMonuments, hueTickets } from './nearby-places';
import { heritageHours, monumentFees, monumentHours } from './visitor-sources';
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

const englishAreas: Record<string, string> = {
  'an-dinh-palace': 'An Cựu River',
  'hon-chen-temple': 'Mount Ngọc Trản',
  'bao-quoc-pagoda': 'Hàm Long Hill',
  'trang-tien-bridge': 'Perfume River, central Huế',
  'gia-hoi-quarter': 'Bạch Đằng Street, east bank of the Đông Ba River',
  'phuoc-tich-village': 'Ô Lâu River, Phong Điền',
  'tinh-tam-lake': 'North of the Imperial City',
  'tam-giang-lagoon': 'Quảng Lợi shore',
  'lang-co-beach': 'Seaward side of Lăng Cô',
  'hai-van-pass': 'Huế–Đà Nẵng boundary'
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
    vi: ['Di tích triều Nguyễn', 'Dùng xe riêng hoặc taxi cho các di tích ngoài trung tâm và hẹn điểm đón trước khi vào.', 'Kiểm tra giờ bán vé, vé lẻ và vé tuyến theo tên di tích trên cổng của Trung tâm.', 'Mang giày bám tốt khi đi trên sân gạch và bậc đá.'],
    en: ['Nguyễn dynasty heritage', 'Use a car or taxi for monuments outside the center and agree on a pickup point before going in.', 'Check counter hours, individual admission and combined tickets by monument on the heritage center portal.', 'Wear shoes with good grip for brick courtyards and stone steps.']
  },
  culture: {
    vi: ['Chùa đang sinh hoạt', 'Đi taxi đến đúng cổng chùa hoặc ghép với điểm gần đó trên cùng bờ sông.', 'Thăm vào ban ngày và theo hướng dẫn tại cổng, nhất là khi đang có khóa lễ.', 'Che vai và đầu gối, nói nhỏ và hỏi trước khi chụp người hành lễ.'],
    en: ['Active Buddhist temple', 'Take a taxi to the temple gate or pair it with a nearby stop on the same riverbank.', 'Visit during daylight and follow directions at the gate, especially during services.', 'Cover shoulders and knees, speak softly and ask before photographing worshippers.']
  },
  city: {
    vi: ['Điểm dừng trong thành phố', 'Dùng taxi nếu cần tránh đi bộ giữa trưa.', 'Lên lịch ngắm mặt ngoài vào ban ngày. Tuân thủ quy định vào cửa của cơ sở đang hoạt động.', 'Chọn vỉa hè hoặc lối công cộng và chừa khoảng trống cho người qua lại.'],
    en: ['City stop', 'Take a taxi if you want to avoid a midday walk.', 'Plan exterior viewing for daylight. Follow the entrance rules at working premises.', 'Keep to sidewalks and public paths and leave room for people passing through.']
  },
  village: {
    vi: ['Di sản làng và phố cũ', 'Đi taxi hoặc xe riêng tới tên điểm trên bản đồ, sau đó đi bộ ở đoạn chính.', 'Đi ban ngày. Hẹn trực tiếp nếu muốn tham quan nhà ở hoặc tham gia trải nghiệm có người hướng dẫn.', 'Giữ yên tĩnh trước cửa nhà và hỏi chủ nhà trước khi bước vào sân.'],
    en: ['Village and old-town heritage', 'Take a taxi or car to the mapped destination, then explore the main stretch on foot.', 'Go in daylight. Contact hosts in advance for a house visit or guided activity.', 'Keep voices low near homes and ask residents before entering a courtyard.']
  },
  nature: {
    vi: ['Thiên nhiên quanh Huế', 'Xe riêng hoặc taxi có hẹn giờ đón giúp chủ động khi rời trung tâm.', 'Đi ban ngày, theo biển tại lối vào và hỏi riêng giá dịch vụ thuyền nếu đặt chuyến.', 'Giữ khoảng cách với bờ trơn và mép nước, nhất là sau mưa hoặc khi gió mạnh.'],
    en: ['Nature around Huế', 'A car or a taxi with a scheduled pickup makes the return to town easier.', 'Go in daylight, follow entry signs and ask about boat charges separately if booking a ride.', 'Stay back from slippery banks and water edges, especially after rain or in strong winds.']
  },
  coast: {
    vi: ['Đi chơi xa từ Huế', 'Hẹn xe khứ hồi từ Huế và thống nhất trước điểm dừng.', 'Đi ban ngày. Hỏi tại cổng hoặc đơn vị phục vụ về vé, tuyến đang mở và điều kiện đường đi.', 'Kiểm tra thời tiết trước khi khởi hành và chọn điểm dừng xe ngoài luồng giao thông.'],
    en: ['Day trip from Huế', 'Book return transport from Huế and agree on stops in advance.', 'Travel in daylight. Ask gate staff or the provider about admission, open routes and road conditions.', 'Check the weather before leaving and pull over only where safely clear of traffic.']
  }
};

export function hueGuideDocs(locale: Locale) {
  const vi = locale === 'vi';
  return hueDestinations.map(([slug, group, area, viCopy, enCopy]): PageDoc => {
    const [name, intro, walk, localTip] = vi ? viCopy : enCopy;
    const [history, photoSpot] = hueDetails[slug][locale];
    const [category, transport, access, etiquette] = profiles[group][locale];
    const adultFee = adultFees[slug];
    const [summer, winter] = [heritageHours[locale].summer, heritageHours[locale].winter];
    const arrival = hueArrivals[slug][locale];
    const minutes = hueArrivals[slug].minutes;
    const ticket = adultFee && (vi
      ? `${adultFee.toLocaleString('vi-VN')} đồng/người lớn. Trẻ 7–12 tuổi miễn phí.`
      : `VND ${adultFee.toLocaleString('en-US')} per adult. Children aged 7–12 enter free.`);
    const hours = adultFee ? `${summer} ${winter}` : access;
    const admission = ticket || visitorCosts(group, slug, locale);
    const locality = vi ? area : englishAreas[slug] ?? area;
    const mapQuery = nameForMaps(viCopy[0], area, slug);
    const title = vi ? `${name} – Cách đi và tham quan từ Huế` : `${name} Visitor Guide – How to Get There from Huế`;
    const links = group === 'heritage'
      ? [hueMonuments, hueTickets, ...(adultFee ? [monumentHours, monumentFees] : [])]
      : [localSources[slug] ?? (group === 'culture' || group === 'city' ? culture : tourism)];
    const management = visitorManagement(group, slug, locale);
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
      heroHours: adultFee ? (vi ? 'Quầy vé 06:30–17:30 mùa hè · 07:00–17:00 mùa đông' : 'Ticket counter 06:30–17:30 in summer · 07:00–17:00 in winter') : undefined,
      about: { title: vi ? `Về ${name}` : `About ${name}`, management: management.text, history, source: management.source },
      subject: { type: 'TouristAttraction', name, mapQuery },
      sections: [
        { type: 'lead', body: intro },
        { type: 'callout', title: vi ? 'Gợi ý trước chuyến đi' : 'Plan your visit', body: localTip },
        { type: 'info', title: vi ? 'Thông tin cơ bản' : 'At a glance', rows: [
          { label: vi ? 'Tên điểm tham quan' : 'Attraction name', value: name },
          { label: vi ? 'Khu vực tại Huế' : 'Locality in Huế', value: locality },
          { label: vi ? 'Loại điểm đến' : 'Type of stop', value: category },
          { label: vi ? 'Thời gian nên dành' : 'Suggested time', value: vi ? `${minutes} phút` : `${minutes} minutes` }
        ] },
        { type: 'callout', title: vi ? 'Giờ tham quan' : 'Opening and access', body: hours },
        { type: 'callout', title: vi ? 'Vé và chi phí' : 'Admission and costs', body: admission },
        { type: 'callout', title: vi ? 'Cách đến từ trung tâm Huế' : 'Getting there from central Huế', body: `${arrival} ${transport}` },
        { type: 'callout', title: vi ? 'Lịch sử và điểm nổi bật' : 'History and highlights', body: history },
        { type: 'steps', title: vi ? 'Gợi ý tham quan' : 'Suggested visit', items: [
          { title: vi ? 'Bắt đầu tại lối vào' : 'Start at the entrance', body: arrival },
          { title: vi ? 'Điểm nên quan sát' : 'What to look for', body: walk },
          { title: vi ? 'Ra về và ghép điểm' : 'Finish your visit', body: localTip }
        ] },
        { type: 'callout', title: vi ? 'Lưu ý khi tham quan' : 'On-site advice', body: etiquette },
        { type: 'callout', title: vi ? 'Góc chụp ảnh' : 'Photography viewpoint', body: photoSpot },
        { type: 'callout', title: vi ? 'Chỗ ở cho chuyến đi' : 'Where to base yourself', body: stay },
        { type: 'map', note: vi ? `Khu vực: ${locality}, Huế.` : `Locality: ${locality}.` }
      ],
      faqs: vi ? [
        ['Điểm này có gì nổi bật?', intro],
        ['Nên bắt đầu tham quan ở đâu?', walk],
        ['Nên xuống xe ở đâu và dành bao lâu?', `${arrival} Dành ${minutes} phút tại điểm tham quan.`],
        ['Xem giờ mở cửa và chi phí ở đâu?', `${hours} ${admission}`],
        ['Cần lưu ý gì khi đến?', etiquette],
        ['Đứng ở đâu để chụp ảnh?', photoSpot],
        ['Nên kết hợp với điểm nào hoặc sắp xếp thời gian ra sao?', localTip]
      ] : [
        ['What is this place known for?', intro],
        ['Where should I start my visit?', walk],
        ['Where should I get out and how long should I allow?', `${arrival} Allow ${minutes} minutes at the site.`],
        ['How do I check opening times and costs?', `${hours} ${admission}`],
        ['What should I keep in mind on arrival?', etiquette],
        ['Where should I stand for a photo?', photoSpot],
        ['How should I fit this stop into my trip?', localTip]
      ],
      sources: links.map((link) => `<a class="underline" href="${link}">${vi ? 'Thông tin du lịch và di sản Huế' : 'Huế visitor and heritage information'}</a>`)
    };
  });
}

function visitorCosts(group: keyof typeof profiles, slug: string, locale: Locale) {
  const vi = locale === 'vi';
  if (slug === 'hue-railway-station') return vi ? 'Mua vé theo chuyến, hạng ghế và ngày đi trên hệ thống Đường sắt Việt Nam.' : 'Book rail tickets by departure, seat class and travel date through Vietnam Railways.';
  if (slug === 'bach-ma-national-park') return vi ? 'Hỏi quầy cổng về vé vào vườn và chi phí xe lên núi; chốt chuyến xuống trước khi khởi hành.' : 'Ask at the gate about park admission and uphill transport charges, and arrange your descent before setting out.';
  if (group === 'heritage') return vi ? 'Tìm tên di tích trên cổng vé Huế hoặc hỏi tại cổng tham quan về lối vào và phí áp dụng.' : 'Look up this monument on Huế’s ticket portal or ask at the entrance about access and admission.';
  if (group === 'culture') return vi ? 'Hỏi nhà chùa về lối dành cho khách và làm theo hướng dẫn nếu có khu vực dành cho việc cúng dường.' : 'Use the visitor entrance and follow temple guidance if there is a designated place for offerings.';
  if (group === 'village' || slug === 'gia-hoi-quarter') return vi ? 'Dạo theo đường công cộng. Hỏi chủ nhà hoặc người hướng dẫn về chi phí trước khi đặt tham quan nhà, làm gốm hoặc đi cùng hướng dẫn viên.' : 'Walk the public lanes. Ask the host or guide about charges before booking a house visit, pottery activity or guided walk.';
  if (group === 'city' || slug === 'hai-van-pass') return vi ? 'Xem từ lối công cộng. Tính riêng chi phí gửi xe hoặc xe đưa đón nếu sử dụng.' : 'View the site from public space. Budget separately for parking or transport if you use it.';
  return vi ? 'Chốt riêng giá giữ xe, thuê thuyền hoặc dịch vụ bãi biển với nơi cung cấp trước khi sử dụng.' : 'Agree on parking, boat hire or beach-service prices with the provider before using them.';
}

function nameForMaps(name: string, area: string, slug: string) {
  const targets: Record<string, string> = {
    'tam-giang-lagoon': 'Bến đò Quảng Lợi, Phá Tam Giang, Huế',
    'hai-van-pass': 'Đỉnh đèo Hải Vân, Quốc lộ 1, Huế – Đà Nẵng',
    'quoc-hoc-hue': 'Trường THPT Chuyên Quốc Học, 12 Lê Lợi, Huế',
    'thanh-toan-bridge': 'Cầu ngói Thanh Toàn, làng Thanh Thủy Chánh, Huế',
    'royal-antiquities-museum': 'Bảo tàng Cổ vật Cung đình Huế, 3 Lê Trực',
    'temple-of-literature': 'Văn Miếu Huế (Văn Thánh), Nguyễn Phúc Nguyên, Huế',
    'bach-ma-national-park': 'Cổng Vườn quốc gia Bạch Mã, Phú Lộc, Huế'
  };
  return targets[slug] ?? `${name}, ${area}, Huế, Việt Nam`;
}

function visitorManagement(group: keyof typeof profiles, slug: string, locale: Locale): {text: string; source?: string} {
  const vi = locale === 'vi';
  if (group === 'heritage' || slug === 'tinh-tam-lake') return {
    text: vi ? 'Trung tâm Bảo tồn Di tích Cố đô Huế phụ trách bảo tồn và quản lý tham quan trong quần thể di tích.' : 'The Huế Monuments Conservation Centre oversees conservation and visitor management within the monument complex.',
    source: 'https://whc.unesco.org/en/list/678/'
  };
  if (slug === 'hue-railway-station') return {
    text: vi ? 'Ga phục vụ các chuyến của Đường sắt Việt Nam. Hỏi nhân viên ga về khu vực mở cho hành khách.' : 'Vietnam Railways serves the station. Ask station staff which areas are open to passengers.',
    source: 'https://ketnoidisan.dsvn.vn/'
  };
  if (slug === 'bach-ma-national-park') return {
    text: vi ? 'Vườn quốc gia Bạch Mã trực thuộc Cục Lâm nghiệp và Kiểm lâm. Hỏi nhân viên tại cổng về điều kiện vào rừng và lối đang mở.' : 'Bạch Mã National Park is administered under the Department of Forestry and Forest Protection. Ask park staff at the gate about entry and open trails.',
    source: 'https://vnforest.gov.vn/wp-content/uploads/2025/06/CNNV-VQG-Bach-Ma.pdf'
  };
  if (slug === 'thuan-an-beach') return {
    text: vi ? 'Ban quản lý bãi tắm Thuận An phụ trách khu tắm công cộng. Theo biển hướng dẫn và chỉ dẫn của nhân viên tại bãi.' : 'The Thuận An Beach Management Board oversees the public bathing area. Follow the beach signs and staff instructions.',
    source: 'https://tuongtac.hue.gov.vn/phan-anh/kien-nghi-cam-dem-thuc-an-do-uong-xuong-bai-bien-thuan-an-a189293.html'
  };
  if (slug === 'phuoc-tich-village') return {
    text: vi ? 'Ban Quản lý Làng cổ Phước Tích phụ trách di tích đền thờ Bà ở xóm Hạ Hòa. Xin phép chủ nhà trước khi vào sân vườn hoặc nhà rường đang sử dụng.' : 'The Phước Tích Ancient Village Management Board is listed for the Lady’s temple in Hạ Hòa hamlet. Ask residents before entering occupied houses or gardens.',
    source: 'https://phongphu.hue.gov.vn/Portals/43/Uploads/H57.104/Nam2026/Thang5/DU_THAO_QUY_CHE_QUAN_LY_KIEN_TRUC_THANH_PHO_HUE.pdf#page=167'
  };
  if (slug === 'quoc-hoc-hue') return {
    text: vi ? 'Đây là khuôn viên đang hoạt động của Trường THPT chuyên Quốc Học – Huế. Nhà trường quyết định việc vào trong khuôn viên.' : 'This is the working campus of Quốc Học–Huế High School for the Gifted. The school controls access to its grounds.'
  };
  if (group === 'culture') return {
    text: vi ? 'Đây là chùa đang sinh hoạt. Theo hướng dẫn của nhà chùa về giờ lễ, lối tham quan và việc chụp ảnh.' : 'This is an active temple. Follow the resident temple community’s guidance on services, visitor areas and photography.'
  };
  if (group === 'village' || slug === 'gia-hoi-quarter') return {
    text: vi ? 'Lối đi công cộng và các nhà dân có quy định tiếp cận riêng. Chủ nhà quyết định việc vào nhà hoặc vườn đang sử dụng.' : 'Public lanes and occupied properties have separate access arrangements. Residents decide whether visitors may enter their homes or gardens.',
    source: localSources[slug]
  };
  if (slug === 'hai-van-pass') return {
    text: vi ? 'Đèo là một đoạn Quốc lộ 1 nối Huế và Đà Nẵng. Việc tham quan Hải Vân Quan phối hợp giữa hai địa phương và có lối tiếp cận riêng.' : 'The pass is part of National Highway 1 between Huế and Đà Nẵng. The two localities coordinate access at Hải Vân Gate, which has its own visitor approach.',
    source: 'https://vnexpress.net/hai-van-quan-van-dong-cua-sau-trung-tu-4767727.html'
  };
  if (slug === 'trang-tien-bridge') return {
    text: vi ? 'Trường Tiền là cầu giao thông công cộng. Khi đi bộ, theo phần đường dành cho người đi bộ và biển điều tiết tại hai đầu cầu.' : 'Trường Tiền is a public road bridge. Use the pedestrian walkway and follow traffic notices posted at either end.'
  };
  return {
    text: vi ? 'Làm theo biển tại lối vào công cộng. Nếu thuê thuyền, xe hoặc dịch vụ tại chỗ, thống nhất điểm đón và phạm vi phục vụ với từng đơn vị.' : 'Follow signs at the public access point. For boats, transport or other services, agree on the pickup and service area with the individual operator.',
    source: localSources[slug]
  };
}
