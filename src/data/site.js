export const SITE_ADDRESS = {
  line1: '42, 12th Main Rd, Indiranagar',
  line2: 'Bengaluru, KA 560038',
  phone: '+91 80 4123 9045',
  phoneHref: '+918041239045',
  email: 'hello@emberandoat.in',
  lat: 12.9719,
  lng: 77.6412,
  googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=12.9719,77.6412',
  appleMapsUrl: 'https://maps.apple.com/?daddr=12.9719,77.6412',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=77.6345%2C12.9675%2C77.6480%2C12.9765&layer=mapnik&marker=12.9719%2C77.6412',
};

export const SOCIAL_LINKS = {
  // Paste your real profile URLs here once your cafe accounts are created
  instagram: '',
  facebook: '',
};

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80';

export const HERO_VIDEO =
  'https://videos.pexels.com/video-files/6769796/6769796-sd_960_540_24fps.mp4';

export const ABOUT_STORY_IMAGE =
  'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80';

export const CONTACT_CAFE_IMAGE =
  'https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1000&q=80';

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/reserve', label: 'Reserve' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const SPECIALS = [
  {
    icon: 'clock',
    badge: 'Before 11 AM',
    title: 'Morning Combo',
    text: 'Any hot coffee and a warm butter croissant for ₹320.',
  },
  {
    icon: 'book',
    badge: 'Weekdays',
    title: 'Study Pair',
    text: '18-hour cold brew and a walnut brownie for ₹380, after 14:00.',
  },
  {
    icon: 'tag',
    badge: 'First Order',
    title: 'Save 10% online',
    text: 'Apply this welcome code at checkout for your first pickup or delivery.',
    promoCode: 'CAFE10',
  },
];

export const AMENITIES = [
  { icon: 'wifi', label: 'Free Wi-Fi' },
  { icon: 'sun', label: 'Outdoor seating' },
  { icon: 'paw', label: 'Pet-friendly' },
  { icon: 'plug', label: 'Power outlets' },
  { icon: 'go', label: 'Takeaway' },
];

export const REVIEWS = [
  {
    stars: '★★★★★',
    label: '5 stars',
    text: 'The flat white is the best in the city, and the croissants are gone by ten for a reason.',
    author: 'Aarav M.',
  },
  {
    stars: '★★★★★',
    label: '5 stars',
    text: 'Quiet enough to work, warm enough to stay. I bring my laptop every Thursday.',
    author: 'Simran K.',
  },
  {
    stars: '★★★★☆',
    label: '4 stars',
    text: 'Great cold brew and friendly staff. Weekend tables go fast, so book ahead.',
    author: 'Rohan D.',
  },
  {
    stars: '★★★★★',
    label: '5 stars',
    text: 'The masala chai tastes like it was made by someone who cares. It was.',
    author: 'Meera S.',
  },
];

export const STRIP_PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80',
    title: 'Sunlit main room',
    subtitle: 'Interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1000&q=80',
    title: 'Pour-over brew bar',
    subtitle: 'Coffee Craft',
  },
  {
    src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
    title: 'Morning pastry counter',
    subtitle: 'Bakery',
  },
  {
    src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=80',
    title: 'Cozy corner seating',
    subtitle: 'Atmosphere',
  },
];

export const RESERVE_TIMES = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
];

export const SEATING_OPTIONS = ['Indoor', 'Window', 'Outdoor', 'Bar counter'];

export const GALLERY_TABS = ['All', 'Drinks', 'Food', 'Interior', 'Events'];

export const GALLERY_ITEMS = [
  {
    id: 0,
    category: 'Drinks',
    title: 'Pour-over bar',
    img: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 1,
    category: 'Food',
    title: 'Fresh butter croissants',
    img: 'https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 2,
    category: 'Interior',
    title: 'Cozy window seats',
    img: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 3,
    category: 'Events',
    title: 'Latte art evening',
    img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 4,
    category: 'Drinks',
    title: '18-hour cold brew',
    img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 5,
    category: 'Food',
    title: 'Morning pastry counter',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 6,
    category: 'Interior',
    title: 'Warm cafe interior',
    img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 7,
    category: 'Events',
    title: 'Monday bean cupping',
    img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 8,
    category: 'Drinks',
    title: 'Single-origin espresso',
    img: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 9,
    category: 'Food',
    title: 'Sourdough brunch plate',
    img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 10,
    category: 'Interior',
    title: 'Evening espresso counter',
    img: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 11,
    category: 'Events',
    title: 'Sunday acoustic sessions',
    img: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=80',
  },
];

export const TIMELINE = [
  { year: '2019', text: 'Weekend coffee stall at the farmers market.' },
  { year: '2021', text: 'First shop opens on 12th Main, Indiranagar.' },
  { year: '2023', text: 'In-house roastery and bakery added.' },
  { year: '2026', text: 'Online ordering and table booking launch.' },
];

export const TEAM = [
  {
    name: 'Ishaan',
    role: 'Head roaster',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Tara',
    role: 'Pastry lead',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Kabir',
    role: 'Barista trainer',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Neha',
    role: 'Cafe manager',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=1000&q=80',
  },
];

export const FAQS = [
  {
    q: 'Do you take walk-ins?',
    a: 'Yes. Tables are first come, first served, but booking guarantees yours.',
  },
  {
    q: 'Can I order ahead?',
    a: 'Order from the menu and choose a pickup time at checkout.',
  },
  {
    q: 'Do you cater events?',
    a: 'We do, for groups of 10 or more. Use the form above with the topic set to catering.',
  },
  {
    q: 'Are there vegan options?',
    a: 'Yes. Use the dietary filters on the menu page.',
  },
];
