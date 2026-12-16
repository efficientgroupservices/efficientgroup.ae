// One place for business details. Everything here appears in the header, footer and structured data,
// so keep it identical to the Google Business Profile (same name, phone and address = better local SEO).
export const site = {
  name: 'Efficient Group of Companies',
  shortName: 'Efficient Group',
  url: 'https://efficientgroup.ae',
  tagline: 'Manpower Recruitment, Business Setup, Global Visas & Work Permits',
  description:
    'Efficient Group of Companies is a Dubai-based company offering Europe work permits, visas for European and non-European countries, and manpower and labour supply for construction and maintenance projects in the UAE. We also handle business setup, PRO services and UAE visas.',
  phone: '+971529086662',
  phoneDisplay: '+971 52 908 6662',
  phone2: '+971551588869',
  phone2Display: '+971 55 158 8869',
  whatsapp: '971529086662',
  email: 'info@efficientgroup.ae',
  address: {
    street: 'Sharjah Islamic Building, Office No. 209, Al Qusais 2, Near Al Tawar Center',
    locality: 'Dubai',
    region: 'Dubai',
    country: 'AE',
    display: 'Dubai, United Arab Emirates',
  },
  hours: { display: '09:00 AM to 06:00 PM', opens: '09:00', closes: '18:00' },
  // Add the real profile URLs; empty ones are not shown.
  social: {
    facebook: '',
    instagram: '',
    youtube: '',
    x: '',
    tiktok: '',
    linkedin: '',
  } as Record<'facebook' | 'linkedin' | 'youtube' | 'x' | 'instagram' | 'tiktok', string>,
  // Real team members (photo in /public/images/team/). Empty = role cards without names.
  team: [] as { name: string; role: string; photo: string }[],
  // Real client reviews only. Empty = the reviews block is hidden.
  reviews: [] as { name: string; role: string; text: string; rating: number }[],
};

// Optional form service URL (Formspree, Web3Forms…). Empty = enquiries open in WhatsApp, pre-filled.
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

export const whatsappLink = (text = 'Hello Efficient Group, I would like a free consultation.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// Where WordPress uploads are served from. Until the files are copied into /public/wp-content/uploads,
// they load from the live WordPress site. Set NEXT_PUBLIC_WP_IMAGE_BASE to an empty string once copied.
export const imageBase = process.env.NEXT_PUBLIC_WP_IMAGE_BASE ?? 'https://efficientgroup.ae';
