export interface ConceptMeta {
  slug: string;
  titleEn: string;
  titleVi: string;
  shortNote: string;
  dateLabel: string;
  tone: 'forest' | 'walnut' | 'meadow' | 'twilight';
}

export interface FeaturedFrameConfig {
  id: string;
  titleEn: string;
  titleVi: string;
}

// 8 curated shoots ordered to move harmoniously from sunlit canopy & amber wood through meadow & dusk.
// Edit titles, order, or descriptions anytime without touching UI code.
export const CONCEPTS: ConceptMeta[] = [
  {
    slug: 'dappled-canopy',
    titleEn: 'Dappled Canopy',
    titleVi: 'Nắng Xuyên Tán Lá',
    shortNote: 'Nắng sớm lọt qua vòm cây, trang sách mở trên cỏ và ánh xanh dịu mắt.',
    dateLabel: '13 · 12 · 2026',
    tone: 'forest',
  },
  {
    slug: 'amber-room',
    titleEn: 'Amber Room',
    titleVi: 'Phòng Nắng Hổ Phách',
    shortNote: 'Ánh chiều ấm tràn qua rèm gỗ nâu, khung gương cũ và bàn cờ nhỏ yên tĩnh.',
    dateLabel: '12 · 12 · 2026',
    tone: 'walnut',
  },
  {
    slug: 'meadow-guitar',
    titleEn: 'Meadow & Guitar',
    titleVi: 'Đồng Cỏ & Guitar',
    shortNote: 'Cỏ cao quá đầu gối, tiếng đàn gỗ, tai nghe và hoàng hôn tràn qua cầu đi bộ.',
    dateLabel: '22 · 11 · 2026',
    tone: 'meadow',
  },
  {
    slug: 'dusk-nocturne',
    titleEn: 'Dusk Nocturne',
    titleVi: 'Chạng Vạng & Flash',
    shortNote: 'Tán cây sẫm màu lúc chập tối, ánh flash trực diện và những vệt chuyển động mơ hồ.',
    dateLabel: '06 · 12 · 2026',
    tone: 'twilight',
  },
  {
    slug: 'golden-horizon',
    titleEn: 'Golden Horizon',
    titleVi: 'Chiều Đồng Cỏ',
    shortNote: 'Mặt cỏ nghiêng nắng vàng, chiếc máy ảnh compact và chân trời xanh lúc cuối ngày.',
    dateLabel: '10 · 12 · 2026',
    tone: 'meadow',
  },
  {
    slug: 'quiet-field',
    titleEn: 'Quiet Field',
    titleVi: 'Áo Thủy Thủ & Khoảng Lặng',
    shortNote: 'Đồng phục thủy thủ, tai nghe bạc và một buổi chiều thả trôi trên bãi cỏ.',
    dateLabel: '02 · 12 · 2026',
    tone: 'forest',
  },
  {
    slug: 'riverside-drift',
    titleEn: 'Riverside Drift',
    titleVi: 'Cầu Ven Sông & Lá Rụng',
    shortNote: 'Lan can cầu cũ bên mặt nước lặng, sắc nâu ấm và chiếc lá khô trong nắng chiều.',
    dateLabel: '08 · 11 · 2026',
    tone: 'walnut',
  },
  {
    slug: 'silent-glade',
    titleEn: 'Silent Glade',
    titleVi: 'Khoảng Lặng Xanh',
    shortNote: 'Những khung hình lặng lẽ giữa khoảng rừng sáng, giữ lại nhịp thở chậm rãi.',
    dateLabel: '14 · 11 · 2026',
    tone: 'forest',
  },
];

// Primary 3 frames displayed immediately on arrival in the Hero Showcase.
export const HERO_FRAMES = {
  primary: {
    id: 'dsc00235-edited',
    titleEn: 'Overpass Sunset',
    titleVi: 'Hoàng hôn qua cầu đi bộ',
  },
  upperAccent: {
    id: 'dsc04946-edited',
    titleEn: 'Clover Reading',
    titleVi: 'Nắng trên trang sách',
  },
  lowerAccent: {
    id: 'dsc04758',
    titleEn: 'Warm Window Light',
    titleVi: 'Nắng chiều phòng gỗ',
  },
} as const;

// 12 standout frames for the scroll-driven horizontal featured filmstrip.
export const FEATURED_REEL: FeaturedFrameConfig[] = [
  { id: 'dsc05036-edited', titleEn: 'Canopy Light', titleVi: 'Vòm lá đón nắng' },
  { id: 'dsc04874-edited', titleEn: 'Moss Hollow', titleVi: 'Hốc cây rêu xanh' },
  { id: 'dsc04756', titleEn: 'Amber Afternoon', titleVi: 'Nắng hổ phách cuối chiều' },
  { id: 'dsc00011-edited', titleEn: 'Into Tall Grass', titleVi: 'Bước vào đồng cỏ cao' },
  { id: 'dsc04210-edited', titleEn: 'Midnight Flash', titleVi: 'Ánh flash giữa màn đêm' },
  { id: 'dsc01118-edited', titleEn: 'Resting in Quiet', titleVi: 'Giấc ngủ trên bãi cỏ' },
  { id: 'dsc04789-edited', titleEn: 'Walnut Mirror', titleVi: 'Khung gương gỗ ấm' },
  { id: 'dsc00341-edited', titleEn: 'Open Field', titleVi: 'Khoảng lặng xanh' },
  { id: 'dsc04797-edited', titleEn: 'Wooden Gambit', titleVi: 'Bàn cờ gỗ chiều' },
  { id: 'dsc04547-edited', titleEn: 'Sunlit Clover', titleVi: 'Nắng nghiêng thảm cỏ' },
  { id: 'dsc09673-edited', titleEn: 'Dry Leaf', titleVi: 'Chiếc lá khô ven sông' },
  { id: 'dsc04293-edited', titleEn: 'After Dusk', titleVi: 'Chuyển động chạng vạng' },
];

// 4 frames for the opposing-parallax story section ("Let it happen").
export const PHILOSOPHY_FRAMES = {
  leftTop: 'dsc00063-edited',
  leftBottom: 'dsc04907-edited',
  rightTop: 'dsc04752-edited',
  rightBottom: 'dsc08982-edited',
} as const;
