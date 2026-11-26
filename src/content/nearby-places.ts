import type { PageSubject } from './pages';

export const hueMonuments = 'https://dsvh.gov.vn/di-tich-lich-su-va-kien-truc-nghe-thuat-quan-the-kien-truc-co-do-hue-2944';
export const hueTickets = 'https://eticket.hueworldheritage.org.vn/';
export const hueTouristMap = 'https://huetourism.gov.vn/Portals/0/Book/ThingsToDo.pdf';
export const dongBaSource = 'https://huetripo.hue.gov.vn/co-so-dich-vu/cho-/cho-dong-ba-hue-759007';

export const nearbyPlaces = {
  imperialCity: { type: 'TouristAttraction', name: 'Hoàng thành Huế (Đại Nội)', mapQuery: 'Ngọ Môn, Đại Nội Huế' },
  tuDuc: { type: 'TouristAttraction', name: 'Lăng Tự Đức (Khiêm Lăng)', mapQuery: 'Lăng Tự Đức, Huế' },
  khaiDinh: { type: 'TouristAttraction', name: 'Lăng Khải Định (Ứng Lăng)', mapQuery: 'Lăng Khải Định, Huế' },
  minhMang: { type: 'TouristAttraction', name: 'Lăng Minh Mạng (Hiếu Lăng)', mapQuery: 'Lăng Minh Mạng, Huế' },
  dongBa: { type: 'Place', name: 'Chợ Đông Ba', mapQuery: 'Chợ Đông Ba, 2 Trần Hưng Đạo, Huế' },
  perfumeRiver: { type: 'BodyOfWater', name: 'Sông Hương', mapQuery: 'Sông Hương, Huế' }
} satisfies Record<string, PageSubject>;
