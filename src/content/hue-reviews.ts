const hueNam = 'https://www.google.com/travel/hotels/entity/ChoIqY2I0qb88Z6hARoNL2cvMTFrcWRycWRkZhAB';
const byHome = 'https://www.google.com.vn/travel/hotels/entity/CgsIjrqDjbGuwPyUARAB?hl=en&gl=vn';

export const hueReviews: Record<string, { score: number; count: number; source: string }> = {
  'nearby/hue-imperial-city': { score: 4.6, count: 24394, source: hueNam },
  'nearby/tomb-of-tu-duc': { score: 4.5, count: 10612, source: hueNam },
  'nearby/tomb-of-khai-dinh': { score: 4.5, count: 17115, source: hueNam },
  'nearby/dong-ba-market': { score: 4.2, count: 3620, source: byHome }
};

export const hueReviewAccessDate = '2026-12-08';
