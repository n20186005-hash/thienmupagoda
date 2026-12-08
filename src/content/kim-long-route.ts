import { pagePath, type Locale } from '../i18n';
import type { PageDoc } from './pages';

export const kimLongSlug = 'kim-long-heritage-half-day';
export const kimLongPath = `itineraries/${kimLongSlug}`;
export const kimLongLink = {
  vi: 'Nửa ngày ở Kim Long: Thiên Mụ, An Hiên và Văn Miếu',
  en: 'Kim Long half-day route: Thiên Mụ, An Hiên and Văn Miếu'
};

const directions = 'https://www.google.com/maps/dir/?' + new URLSearchParams({
  api: '1',
  origin: 'Nhà vườn An Hiên, 58 Nguyễn Phúc Nguyên, Huế',
  waypoints: 'Chùa Thiên Mụ, Huế',
  destination: 'Văn Miếu Huế, Huế',
  travelmode: 'walking'
});
const returnMap = 'https://www.google.com/maps/dir/?' + new URLSearchParams({
  api: '1', origin: 'Văn Miếu Huế, Huế', destination: 'Cầu Trường Tiền, Huế', travelmode: 'driving'
});

export function kimLongDoc(locale: Locale): PageDoc {
  const vi = locale === 'vi';
  const link = (path: string | undefined, label: string) =>
    `<a class="underline" href="${pagePath(locale, path)}">${label}</a>`;
  const intro = vi
    ? 'Dành khoảng 3 giờ cho nhà vườn An Hiên, chùa Thiên Mụ và Văn Miếu trên bờ bắc sông Hương, kể cả thời gian di chuyển từ trung tâm Huế và quay về.'
    : 'Allow about three hours for An Hiên Garden House, Thiên Mụ Pagoda and Văn Miếu on the north bank of the Perfume River, including travel from central Huế and back.';
  const start = vi
    ? 'Từ trung tâm Huế, gọi taxi đến 58 Nguyễn Phúc Nguyên khoảng 08:30. Đi từ An Hiên về phía thượng nguồn qua Thiên Mụ rồi Văn Miếu để đi một chiều. Nếu xe thả bạn ở Thiên Mụ trước, ghé An Hiên phía hạ nguồn rồi quay lại theo đường ven sông tới Văn Miếu. Chừa thêm thời gian cho đoạn quay lại.'
    : 'From central Huế, take a taxi to 58 Nguyễn Phúc Nguyên for an 08:30 start. Walk upstream from An Hiên through Thiên Mụ to Văn Miếu for a one-way route. If your ride drops you at Thiên Mụ first, visit An Hiên downstream and then double back along the river road to Văn Miếu. Allow extra time for the return leg.';
  const back = vi
    ? 'Hẹn taxi đón ở cổng Văn Miếu trên đường ven sông Nguyễn Phúc Nguyên. Nhắn “Văn Miếu Huế (Văn Thánh)” và gửi ghim, rồi chọn cầu Trường Tiền hoặc khách sạn làm điểm trả. Nếu khó gọi xe tại chỗ, hẹn giờ với tài xế từ đầu chuyến.'
    : 'Arrange a taxi pickup at the Văn Miếu gate on the Nguyễn Phúc Nguyên river road. Send the driver “Văn Miếu Huế (Văn Thánh)” and the map pin, then choose Trường Tiền Bridge or your hotel as the drop-off. Book a pickup time at the start if you prefer to have the ride arranged.';
  const shorter = vi
    ? 'Nếu chỉ có 90 phút tại các điểm tham quan, dành 35–45 phút ở An Hiên và 40–45 phút ở Thiên Mụ. Để Văn Miếu cho buổi khác và hẹn xe đón dưới chân bậc chùa.'
    : 'If you have only 90 minutes at the sights, spend 35–45 minutes at An Hiên and 40–45 minutes at Thiên Mụ. Save Văn Miếu for another outing and arrange pickup at the foot of the pagoda steps.';
  const title = kimLongLink[locale];

  return {
    path: kimLongPath,
    metaTitle: title,
    metaDescription: intro,
    ogTitle: title,
    ogDescription: intro,
    breadcrumb: `Thiên Mụ → ${title}`,
    hero: { kicker: vi ? 'Lịch trình ở Huế' : 'Huế itinerary', title, sub: intro },
    sections: [
      { type: 'callout', title: vi ? 'Điểm xuất phát' : 'Where to start', body: start },
      { type: 'info', title: vi ? 'Thời gian tại mỗi điểm' : 'Time at each stop', rows: [
        { label: vi ? 'Nhà vườn An Hiên' : 'An Hiên Garden House', value: vi ? '35–45 phút' : '35–45 minutes' },
        { label: vi ? 'Chùa Thiên Mụ' : 'Thiên Mụ Pagoda', value: vi ? '45–60 phút' : '45–60 minutes' },
        { label: vi ? 'Văn Miếu Huế' : 'Huế Temple of Literature', value: vi ? '25–35 phút' : '25–35 minutes' }
      ]},
      { type: 'steps', title: vi ? 'Đi theo bờ bắc sông Hương' : 'Follow the north bank', items: vi ? [
        {title:'Nhà vườn An Hiên',body:'Vào từ cổng số 58 Nguyễn Phúc Nguyên. Đi qua bình phong và hồ, rồi dành thời gian xem kết cấu nhà rường và gian thờ. Khi ra cổng, đi về phía thượng nguồn.'},
        {title:'Chùa Thiên Mụ',body:'Lên từ bậc đá phía đường ven sông. Dừng ở tháp Phước Duyên, rồi theo trục sân vào chính điện. Xuống lại lối cũ và tiếp tục về phía Văn Miếu.'},
        {title:'Văn Miếu Huế',body:'Tìm cổng Văn Miếu (Văn Thánh) trên tuyến ven sông. Quan sát cổng và các dãy bia tiến sĩ ở khu vực mở cho khách. Hẹn đón xe ngay tại cổng.'}
      ] : [
        {title:'An Hiên Garden House',body:'Enter at 58 Nguyễn Phúc Nguyên. Pass the screen and pond, then take time to look at the timber house and worship bay. Leave through the gate and head upstream.'},
        {title:'Thiên Mụ Pagoda',body:'Climb the stone steps from the river road. Start at Phước Duyên Tower and follow the courtyards to the main hall. Return down the same steps and continue toward Văn Miếu.'},
        {title:'Huế Temple of Literature',body:'Look for the Văn Miếu (Văn Thánh) gate along the river road. See the gate and rows of doctoral stelae in the areas open to visitors. Meet your ride at the gate.'}
      ]},
      { type: 'prose', title: vi ? 'Hướng dẫn từng điểm' : 'Individual stop guides', html: [
        link('nearby/an-hien-garden-house', vi ? 'Nhà vườn An Hiên' : 'An Hiên Garden House'),
        link(undefined, vi ? 'Chùa Thiên Mụ' : 'Thiên Mụ Pagoda'),
        link('nearby/temple-of-literature', vi ? 'Văn Miếu Huế' : 'Huế Temple of Literature')
      ].join(' · ') },
      { type: 'callout', title: vi ? 'Nếu ít thời gian' : 'If you are short on time', body: shorter },
      { type: 'map', note: vi ? 'Chỉ đường đi bộ từ An Hiên qua Thiên Mụ đến Văn Miếu.' : 'Walking directions from An Hiên via Thiên Mụ to Văn Miếu.', url: directions },
      { type: 'prose', title: vi ? 'Quay về trung tâm Huế' : 'Return to central Huế', html: `${back} <a class="underline" href="${returnMap.replaceAll('&','&amp;')}">${vi ? 'Mở tuyến xe về cầu Trường Tiền' : 'Open the driving route back to Trường Tiền Bridge'}</a>.` }
    ],
    faqs: vi ? [
      ['Nên bắt đầu lúc nào?', 'Khoảng 08:30. Xem giờ đón khách của An Hiên và lối mở của Văn Miếu trước khi rời trung tâm.'],
      ['Có thể bắt đầu ở Thiên Mụ không?', 'Có. Ghé An Hiên về phía hạ nguồn rồi quay lại qua Thiên Mụ để đến Văn Miếu.'],
      ['Có cần đi bộ toàn tuyến không?', 'Có thể đi xe giữa các điểm nếu trời nóng, mưa hoặc muốn giảm quãng đi bộ. Hẹn điểm đón ngay tại từng cổng.'],
      ['Nếu chỉ có 90 phút ở các điểm thì sao?', shorter],
      ['Gọi xe về ở đâu?', back]
    ] : [
      ['What time should I start?', 'Around 08:30. Check An Hiên’s visitor hours and Văn Miếu access before leaving central Huế.'],
      ['Can I start at Thiên Mụ?', 'Yes. Visit An Hiên downstream, then double back past Thiên Mụ to reach Văn Miếu.'],
      ['Do I have to walk between every stop?', 'Take a car between sites in heat or rain, or to cut down on walking. Arrange pickup at each gate.'],
      ['What if I only have 90 minutes at the sights?', shorter],
      ['Where do I meet my ride back?', back]
    ],
    sources: [
      `<a class="underline" href="https://silkpathhotel.com/${vi ? 'vi/nha-vuon-an-hien-chon-an-yen-giua-long-co-do-hue/' : 'an-hien-garden-house/'}">Silk Path — ${vi ? 'Nhà vườn An Hiên' : 'An Hiên Garden House'}</a>`,
      `<a class="underline" href="https://whc.unesco.org/en/list/678/">UNESCO — ${vi ? 'Quần thể di tích Cố đô Huế' : 'Complex of Hué Monuments'}</a>`
    ]
  };
}
