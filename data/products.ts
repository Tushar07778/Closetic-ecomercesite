
import { Product } from '../types';

export const PRODUCTS: Product[] = [
  // BRIDE COLLECTIONS
  {
    id: '1',
    name: 'Maharani Bridal Lehenga',
    price: 285000,
    description: 'Exquisite red and gold bridal lehenga with intricate zardozi work. Hand-embroidered by master artisans over 250+ hours. Features heavy blouse and dupatta.',
    category: 'Bridal Lehenga',
    weddingRole: 'Bride',
    image: '/images/bridal_couture_collection_1770097761412.png',
    isNew: true,
    composition: '100% Pure Silk with Zardozi Embroidery',
    details: ['Hand-embroidered', 'Custom fitted blouse', 'Net dupatta with border', 'Can-can petti included']
  },
  {
    id: '2',
    name: 'Royal Heritage Kanjivaram Saree',
    price: 145000,
    description: 'Traditional South Indian bridal silk saree in deep maroon with gold temple border. Pure Kanjivaram silk woven in Kanchipuram.',
    category: 'Bridal Saree',
    weddingRole: 'Bride',
    image: '/images/insta_saree_drape_1770098199795.png',
    composition: '100% Pure Kanjivaram Silk',
    details: ['Temple border design', 'Gold zari work', 'Contrast blouse piece', 'Heritage weave pattern']
  },
  {
    id: '3',
    name: 'Contemporary Blush Bridal Lehenga',
    price: 195000,
    description: 'Modern bride\'s dream in soft blush pink with rose gold sequins and thread work. Perfect fusion of traditional and contemporary.',
    category: 'Bridal Lehenga',
    weddingRole: 'Bride',
    image: '/images/insta_bridal_detail_1770098154627.png',
    isNew: true,
    composition: 'Raw Silk with Sequin and Thread Embroidery',
    details: ['Rose gold embroidery', 'Featherweight lehenga', 'Designer blouse', 'Soft tulle dupatta']
  },
  {
    id: '4',
    name: 'Trousseau Emerald Lehenga',
    price: 165000,
    description: 'Stunning emerald green lehenga perfect for reception or pre-wedding ceremonies. Rich velvet fabric with golden embellishments.',
    category: 'Trousseau',
    weddingRole: 'Bride',
    image: '/images/insta_lehenga_detail_1770098268045.png',
    composition: 'Velvet with Sequin Work',
    details: ['Rich velvet fabric', 'Heavy dupatta', 'Detailed border work', 'Pre-stitched']
  },

  // GROOM COLLECTIONS
  {
    id: '5',
    name: 'Raja Sherwani - Ivory Gold',
    price: 95000,
    description: 'Classic ivory sherwani with gold embroidery and collar detailing. Comes with churidar and dupatta. Perfect for the groom.',
    category: 'Sherwani',
    weddingRole: 'Groom',
    image: '/images/contemporary_ethnic_wear_1770097779868.png',
    isNew: true,
    composition: 'Jacquard Silk with Zari Embroidery',
    details: ['Mandarin collar', 'Gold buttons', 'Churidar included', 'Dupatta with embroidered border']
  },
  {
    id: '6',
    name: 'Contemporary Indo-Western Suit',
    price: 75000,
    description: 'Modern groom\'s indo-western in charcoal grey with subtle embroidery. Perfect blend of eastern and western aesthetics.',
    category: 'Indo-Western',
    weddingRole: 'Groom',
    image: '/images/insta_kurta_display_1770098184778.png',
    composition: 'Premium Wool Blend',
    details: ['Fitted silhouette', 'Nehru collar', 'Chikan embroidery', 'Trouser included']
  },
  {
    id: '7',
    name: 'Classic Bandh Gala - Navy',
    price: 85000,
    description: 'Sophisticated navy blue bandh gala with gold buttons. Timeless elegance for the distinguished groom.',
    category: 'Bandh Gala',
    weddingRole: 'Groom',
    image: '/images/insta_boutique_corner_1770098254313.png',
    composition: 'Pure Cotton Silk',
    details: ['Closed neck design', 'Gold plated buttons', 'Pocket square', 'Custom tailoring available']
  },
  {
    id: '8',
    name: 'Regal Maroon Achkan',
    price: 105000,
    description: 'Majestic maroon achkan with intricate zari work. Floor-length grandeur for wedding ceremonies.',
    category: 'Achkan',
    weddingRole: 'Groom',
    image: '/images/insta_fabric_texture_1770098170351.png',
    composition: 'Silk Brocade',
    details: ['Floor-length cut', 'Heavy zari embroidery', 'Churidar pyjama', 'Embroidered dupatta']
  },

  // MOTHER COLLECTIONS
  {
    id: '9',
    name: 'Elegance Designer Saree',
    price: 65000,
    description: 'Sophisticated designer saree in deep wine color with delicate embroidery. Perfect for mother of bride/groom.',
    category: 'Designer Saree',
    weddingRole: 'Mother',
    image: '/images/silk_fabric_draping_1770097871799.png',
    composition: 'Georgette with Sequin Work',
    details: ['Pre-stitched pallu', 'Designer blouse', 'Lightweight fabric', 'Easy to drape']
  },
  {
    id: '10',
    name: 'Mother\'s Grace Emerald Lehenga',
    price: 85000,
    description: 'Elegant emerald green lehenga with subtle gold embroidery. Comfortable yet regal for wedding festivities.',
    category: 'Lehenga',
    weddingRole: 'Mother',
    image: '/images/heritage_craft_detail_1770097799503.png',
    composition: 'Silk with Thread Embroidery',
    details: ['Comfortable fit', 'Moderate weight', 'Designer blouse', 'Dupatta with border']
  },
  {
    id: '11',
    name: 'Regal Purple Gown',
    price: 75000,
    description: 'Modern indo-western gown in royal purple with embellished neckline. Contemporary choice for modern mothers.',
    category: 'Gown',
    weddingRole: 'Mother',
    image: '/images/luxury_indian_textiles_1770097727859.png',
    composition: 'Georgette with Stone Work',
    details: ['Floor-length', 'Embellished yoke', 'Side zipper', 'Flowy silhouette']
  },

  // FATHER COLLECTIONS
  {
    id: '12',
    name: 'Distinguished Charcoal Bandh Gala',
    price: 55000,
    description: 'Classic charcoal grey bandh gala for father of bride/groom. Sophisticated and timeless.',
    category: 'Bandh Gala',
    weddingRole: 'Father',
    image: '/images/luxury_boutique_interior_1770097853399.png',
    composition: 'Premium Wool Blend',
    details: ['Classic fit', 'Satin finish buttons', 'Comfort lining', 'Trouser included']
  },
  {
    id: '13',
    name: 'Heritage Beige Sherwani',
    price: 65000,
    description: 'Traditional beige sherwani with minimal embroidery. Elegant choice for wedding ceremonies.',
    category: 'Sherwani',
    weddingRole: 'Father',
    image: '/images/artisan_weaving_loom_1770097744960.png',
    composition: 'Jacquard Silk',
    details: ['Mandarin collar', 'Subtle embroidery', 'Churidar included', 'Gold accents']
  },
  {
    id: '14',
    name: 'Modern Navy Indo-Western',
    price: 58000,
    description: 'Contemporary navy blue indo-western bandhgala. Modern elegance for progressive fathers.',
    category: 'Indo-Western',
    weddingRole: 'Father',
    image: '/images/contemporary_ethnic_wear_1770097779868.png',
    composition: 'Cotton Silk Blend',
    details: ['Nehru collar', 'Slim fit', 'Minimal design', 'Trouser included']
  },

  // SISTER/BRIDESMAID COLLECTIONS
  {
    id: '15',
    name: 'Bridesmaid Peach Lehenga',
    price: 45000,
    description: 'Soft peach lehenga with floral embroidery. Perfect for sister of bride/groom or bridesmaids.',
    category: 'Lehenga',
    weddingRole: 'Sister',
    image: '/images/bridal_couture_collection_1770097761412.png',
    composition: 'Net with Thread Embroidery',
    isNew: true,
    details: ['Floral motifs', 'Light-weight', 'Designer blouse', 'Net dupatta']
  },
  {
    id: '16',
    name: 'Festive Anarkali - Blue',
    price: 38000,
    description: 'Elegant blue anarkali with gold prints. Comfortable and stylish for wedding functions.',
    category: 'Anarkali',
    weddingRole: 'Sister',
    image: '/images/insta_saree_drape_1770098199795.png',
    composition: 'Georgette with Print',
    details: ['Flair silhouette', 'Gold foil print', 'Dupatta included', 'Churidar pant']
  },
  {
    id: '17',
    name: 'Beautiful Mint Saree',
    price: 35000,
    description: 'Fresh mint green designer saree with delicate embroidery. Youthful and elegant.',
    category: 'Designer Saree',
    weddingRole: 'Sister',
    image: '/images/silk_fabric_draping_1770097871799.png',
    composition: 'Chiffon with Sequin Border',
    details: ['Lightweight', 'Ready-to-wear blouse', 'Sequin border', 'Easy draping']
  },

  // BROTHER/GROOMSMEN COLLECTIONS
  {
    id: '18',
    name: 'Groomsmen Teal Sherwani',
    price: 35000,
    description: 'Vibrant teal sherwani for brother of bride/groom or groomsmen. Matching sets available.',
    category: 'Sherwani',
    weddingRole: 'Brother',
    image: '/images/insta_workspace_artisan_1770098220946.png',
    composition: 'Art Silk',
    isNew: true,
    details: ['Contemporary cut', 'Minimal embroidery', 'Churidar included', 'Matching stole']
  },
  {
    id: '19',
    name: 'Festive Kurta Set - Cream',
    price: 25000,
    description: 'Classic cream kurta pajama set with subtle embroidery. Perfect for pre-wedding ceremonies.',
    category: 'Kurta Set',
    weddingRole: 'Brother',
    image: '/images/insta_jewelry_closeup_1770098237394.png',
    composition: 'Cotton Silk',
    details: ['Comfortable fit', 'Chikan embroidery', 'Pajama included', 'Nehru collar']
  },
  {
    id: '20',
    name: 'Modern Burgundy Indo-Western',
    price: 42000,
    description: 'Stylish burgundy indo-western with modern silhouette. Stand out at wedding festivities.',
    category: 'Indo-Western',
    weddingRole: 'Brother',
    image: '/images/insta_kurta_display_1770098184778.png',
    composition: 'Velvet Blend',
    details: ['Slim fit', 'Velvet texture', 'Gold buttons', 'Trouser included']
  }
];
