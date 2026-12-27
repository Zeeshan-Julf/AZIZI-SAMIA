export interface BrochureSlide {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  isChargesTarget?: boolean;
}

/**
 * Property configuration.
 * Update whatsappNumber (digits only with country code) and callNumber before deploying to Netlify.
 */
export const PROPERTY_CONFIG = {
  propertyType: 'Retail Shop',
  projectName: 'Samia',
  location: 'Al Furjan, Dubai',
  agencyName: 'Shelters Star Real Estate LLC',
  /** Digits only including country code, e.g. "971508385779" */
  whatsappNumber: '971508385779',
  /** E.164 phone number for tel: link, e.g. "+971508385779" */
  callNumber: '+971508385779',
  /** Unique sessionStorage key scoped to this specific property listing */
  rejectionStorageKey: 'shelters_star_samia_al_furjan_shop_rejected',
  /** Active visible reveal timings (in milliseconds from initial arrival) */
  timings: {
    viewChargesMs: 7500,
    whatsAppMs: 14500,
    callNowMs: 18500,
  },
} as const;

export const WHATSAPP_PREFILLED_MESSAGE = `Hi, I'm interested in the ${PROPERTY_CONFIG.propertyType} in ${PROPERTY_CONFIG.projectName}, ${PROPERTY_CONFIG.location}. May I know if it's still available?`;

export const getWhatsAppUrl = (): string => {
  const cleanNumber = PROPERTY_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(WHATSAPP_PREFILLED_MESSAGE)}`;
};

export const getCallUrl = (): string => {
  const cleanNumber = PROPERTY_CONFIG.callNumber.replace(/[^+\d]/g, '');
  return `tel:${cleanNumber}`;
};

/**
 * Ordered brochure slides (SAMIA_01 through SAMIA_21).
 * All assets are WebP 1536x1024 (3:2 aspect ratio) preserved without cropping or modification.
 */
export const BROCHURE_SLIDES: BrochureSlide[] = [
  {
    id: 'samia-01',
    src: '/assets/aistudio/SAMIA_01_6dad30ac.webp',
    alt: 'Shelters Star Presents',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-02',
    src: '/assets/aistudio/SAMIA_corrected_5b0de35d.webp',
    alt: 'Shop for Sale — Al Furjan, Dubai at Samia Residence',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-03',
    src: '/assets/aistudio/SAMIA_03_f7f546b8.webp',
    alt: 'Al Furjan Retail Shop Comparison — Selling price per sq. ft.',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-04',
    src: '/assets/aistudio/SAMIA_04_c1ff78b8.webp',
    alt: 'Al Furjan Location and Connectivity Map',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-05',
    src: '/assets/aistudio/SAMIA_05_1ed4fb9f.webp',
    alt: 'Al Furjan Retail Shop Comparison — Size vs AED per sq. ft.',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-06',
    src: '/assets/aistudio/SAMIA_06_8481a02e.webp',
    alt: 'Al Furjan Retail Shop — Rental and Price Advantage',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-07',
    src: '/assets/aistudio/SAMIA_07_4ab2f4e8.webp',
    alt: 'Al Furjan Retail Rental Overview and Income Potential',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-08',
    src: '/assets/aistudio/SAMIA_08_71045c62.webp',
    alt: 'Samia Rental Return Scenarios — AED 1,950,000 Purchase Price',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-09',
    src: '/assets/aistudio/SAMIA_09_updated_65cdd849.webp',
    alt: 'Samia Ground Floor Shop — Floor Plan and Dimensions (904 sq. ft.)',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-10',
    src: '/assets/aistudio/SAMIA_10_updated_a3ada534.webp',
    alt: 'Samia Retail Shop for Sale — Price AED 1,950,000 Summary',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-11',
    src: '/assets/aistudio/SAMIA_11_a3ce53c5.webp',
    alt: 'Suitable Business Opportunities — Groceries, Pharmacy, Nursery, Technical Services and More',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-12',
    src: '/assets/aistudio/SAMIA_12_updated_c2d7996e.webp',
    alt: 'Samia Retail Shop — Need More Investment Clarity? Feel Free to Contact Us',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-13',
    src: '/assets/aistudio/SAMIA_13_44805a37.webp',
    alt: 'Samia Ground Floor Retail Corridor Interior',
    width: 1536,
    height: 1024,
    isChargesTarget: true,
  },
  {
    id: 'samia-14',
    src: '/assets/aistudio/SAMIA_14_108d221c.webp',
    alt: 'Samia Building Reception Lobby',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-15',
    src: '/assets/aistudio/SAMIA_15_54ebbc18.webp',
    alt: 'Samia Building Exterior View Beside Metro Line',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-16',
    src: '/assets/aistudio/SAMIA_16_abd21e73.webp',
    alt: 'Street Approach and Metro Connectivity Outside Samia',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-17',
    src: '/assets/aistudio/SAMIA_17_0a8cdec4.webp',
    alt: 'Shell and Core Retail Shop Interior — Angle 1',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-18',
    src: '/assets/aistudio/SAMIA_18_5cfc0602.webp',
    alt: 'Shell and Core Retail Shop Interior — Angle 2',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-19',
    src: '/assets/aistudio/SAMIA_19_c928a0a7.webp',
    alt: 'Shell and Core Retail Shop Interior — Window Frontage',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-20',
    src: '/assets/aistudio/SAMIA_20_18fd0fa1.webp',
    alt: 'Shell and Core Retail Shop Interior — Side Wall View',
    width: 1536,
    height: 1024,
  },
  {
    id: 'samia-21',
    src: '/assets/aistudio/SAMIA_21_21c75bb8.webp',
    alt: 'Double Glass Entrance Doors to Samia Retail Shop',
    width: 1536,
    height: 1024,
  },
];
