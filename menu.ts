export type MenuItem = {
  name: string;
  description: string;
  price: number;
  tag?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: 'coffee',
    label: 'Кофе',
    items: [
      { name: 'Эспрессо', description: 'Плотный, насыщенный, из зёрен свежей обжарки', price: 120 },
      { name: 'Американо', description: 'Эспрессо с горячей водой — мягко и по-честному', price: 150 },
      { name: 'Капучино', description: 'Бархатная молочная пенка, классика жанра', price: 220, tag: 'хит' },
      { name: 'Латте', description: 'Нежный, молочный, с ароматным рисунком', price: 240 },
      { name: 'Флэт уайт', description: 'Двойной эспрессо и минимум молока — для знатоков', price: 260 },
      { name: 'Раф', description: 'Сливки, ваниль и эспрессо — десерт в чашке', price: 280, tag: 'хит' },
      { name: 'Какао с маршмеллоу', description: 'Густое какао и облачко зефира', price: 250 },
    ],
  },
  {
    id: 'food',
    label: 'Еда',
    items: [
      { name: 'Круассан классический', description: 'Хрустящий, слоёный, из пекарни при кофейне', price: 150 },
      { name: 'Круассан с миндалём', description: 'С миндальным кремом и лепестками миндаля', price: 190 },
      { name: 'Синнабон', description: 'Тёплая булочка с корицей и глазурью', price: 210, tag: 'хит' },
      { name: 'Чизкейк Нью-Йорк', description: 'Плотный, сливочный, на песочной основе', price: 260 },
      { name: 'Тост с авокадо', description: 'Хлеб на закваске, авокадо, яйцо пашот, микрозелень', price: 340 },
      { name: 'Сэндвич с индейкой', description: 'Цельнозерновой хлеб, индейка, сыр, томаты', price: 320 },
      { name: 'Сырники со сметаной', description: 'Домашние, нежные, с ягодным соусом', price: 310 },
    ],
  },
  {
    id: 'specials',
    label: 'Сезонное',
    items: [
      { name: 'Имбирный латте', description: 'Имбирь, мёд, корица и эспрессо — согревает', price: 290, tag: 'новинка' },
      { name: 'Флэт уайт с карамелью', description: 'Солёная карамель и двойной шот', price: 300 },
      { name: 'Матча латте', description: 'Церемониальная матча на молоке', price: 310 },
      { name: 'Глинтвейн безалкогольный', description: 'Вишня, апельсин, специи — зима в кружке', price: 270 },
      { name: 'Какао на кокосовом молоке', description: 'Без лактозы, но с бархатной пенкой', price: 280 },
      { name: 'Осенний раф с тыквой', description: 'Тыквенное пюре, специи, эспрессо', price: 300 },
      { name: 'Тарталетка с заварным кремом', description: 'Сезонные ягоды и ванильный крем', price: 240 },
    ],
  },
];

export type GalleryPhoto = { url: string; alt: string };

export const heroImage =
  'https://images.pexels.com/photos/5812847/pexels-photo-5812847.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const aboutImage =
  'https://images.pexels.com/photos/2159153/pexels-photo-2159153.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const contactImage =
  'https://images.pexels.com/photos/11406429/pexels-photo-11406429.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const gallery: GalleryPhoto[] = [
  {
    url: 'https://images.pexels.com/photos/2128026/pexels-photo-2128026.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Латте с рисунком в уютной обстановке',
  },
  {
    url: 'https://images.pexels.com/photos/35095957/pexels-photo-35095957.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Золотистые круассаны в пекарне',
  },
  {
    url: 'https://images.pexels.com/photos/31139336/pexels-photo-31139336.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Капучино с сердечком на деревянном столе',
  },
  {
    url: 'https://images.pexels.com/photos/8059268/pexels-photo-8059268.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Бариста вливает молоко в свежий кофе',
  },
  {
    url: 'https://images.pexels.com/photos/37039167/pexels-photo-37039167.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Круассан со свежей клубникой и сливками',
  },
  {
    url: 'https://images.pexels.com/photos/6747870/pexels-photo-6747870.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Капучино на чёрном блюдце крупным планом',
  },
];
