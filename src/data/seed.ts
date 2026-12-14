import type {
  Organization,
  StoredUser,
  Material,
  RFQ,
  Quotation,
  PurchaseOrder,
  Negotiation,
  ProductCategory,
  Payment,
  Shipment,
  Review,
  BiogasGuide,
  BiogasRequest,
  Lead,
  AppNotification,
  AuditEvent,
  ActivityEvent,
  AttentionItem,
  PlatformContent,
} from '@/types';
import { categoryImages, imagesForMaterial, supplierImages, images } from './images';

const daysFromNow = (days: number) => new Date(Date.now() + days * 86400000).toISOString();

export const OTP_CONFIG = {
  expiryMs: 10 * 60 * 1000,
  resendLimit: 3,
  resendWindowMs: 15 * 60 * 1000,
  length: 6,
};

export const seedCategories: ProductCategory[] = [
  { id: 'cat-1', name: 'Biomass Briquettes', slug: 'biomass-briquettes', description: 'Compressed crop-residue briquettes for industrial boilers.', image: categoryImages['Biomass Briquettes'], active: true },
  { id: 'cat-2', name: 'Biomass Pellets', slug: 'biomass-pellets', description: 'Uniform wood and agro pellets for co-firing and heat.', image: categoryImages['Biomass Pellets'], active: true },
  { id: 'cat-3', name: 'Agricultural Residue', slug: 'agricultural-residue', description: 'Paddy straw, bagasse, cotton stalks and farm residues.', image: categoryImages['Agricultural Residue'], active: true },
  { id: 'cat-4', name: 'Wood Chips', slug: 'wood-chips', description: 'Plantation and forestry chips for thermal applications.', image: categoryImages['Wood Chips'], active: true },
  { id: 'cat-5', name: 'Biomass Raw Materials', slug: 'biomass-raw-materials', description: 'Husks, husk chips and unprocessed biomass feedstock.', image: categoryImages['Biomass Raw Materials'], active: true },
  { id: 'cat-6', name: 'Organic Waste', slug: 'organic-waste', description: 'Compost, biochar and processed organic inputs.', image: categoryImages['Organic Waste'], active: true },
  { id: 'cat-7', name: 'Biogas-Related Materials', slug: 'biogas-related', description: 'Bio-CNG, biodiesel and digestion-linked feedstocks.', image: categoryImages['Biogas-Related Materials'], active: true },
];

export const seedOrganizations: Organization[] = [
  {
    id: 'org-1', name: 'Punjab Biomass Energy Pvt Ltd', type: 'supplier', location: 'Ludhiana, Punjab', country: 'India',
    industry: 'Biomass Briquettes & Pellets', verification: 'verified', materialsCount: 3, status: 'active', createdAt: '2023-04-12',
    yearsActive: 12, rating: 4.7, image: supplierImages['org-1'], address: 'Plot 18, Focal Point, Ludhiana, Punjab 141010',
    contactEmail: 'gurpreet@punjabbmass.in', contactPhone: '+91 98765 41021',
    description: 'Leading producer of crop-residue briquettes and wood pellets in North India, supplying industrial boilers and thermal plants across Punjab, Haryana and Delhi NCR.',
    certifications: [
      { id: 'c1', name: 'BIS Certified', issuer: 'Bureau of Indian Standards', status: 'valid', expiresAt: '2027-06-01' },
      { id: 'c2', name: 'ISO 14001', issuer: 'ISO', status: 'valid', expiresAt: '2026-09-15' },
      { id: 'c3', name: 'MNRE Approved', issuer: 'Ministry of New and Renewable Energy', status: 'valid', expiresAt: '2026-12-01' },
    ],
    facilities: [
      { id: 'f1', name: 'Ludhiana Briquette Plant', location: 'Ludhiana, Punjab', capacity: '60,000 MT/year' },
      { id: 'f2', name: 'Bathinda Storage Depot', location: 'Bathinda, Punjab', capacity: '25,000 MT' },
    ],
    documents: [
      { id: 'd1', name: 'GST Certificate', type: 'GST', status: 'approved', uploadedAt: '2023-04-12' },
      { id: 'd2', name: 'Udyam Registration', type: 'MSME', status: 'approved', uploadedAt: '2023-04-12' },
    ],
  },
  {
    id: 'org-2', name: 'Maharashtra AgroFiber Industries', type: 'supplier', location: 'Nashik, Maharashtra', country: 'India',
    industry: 'Agricultural Residues & Organic Materials', verification: 'verified', materialsCount: 3, status: 'active', createdAt: '2023-08-22',
    yearsActive: 8, rating: 4.5, image: supplierImages['org-2'], address: 'MIDC Ambad, Nashik, Maharashtra 422010',
    contactEmail: 'sales@agrofiber.in', contactPhone: '+91 98220 11876',
    description: 'Processor of sugarcane bagasse, cotton stalks and organic residues supplying certified renewable feedstock to boiler operators and pellet mills across Western India.',
    certifications: [
      { id: 'c4', name: 'FSSAI Compost Grade', issuer: 'FSSAI', status: 'valid', expiresAt: '2026-11-01' },
      { id: 'c5', name: 'ISO 9001', issuer: 'ISO', status: 'valid', expiresAt: '2027-03-01' },
    ],
    facilities: [{ id: 'f3', name: 'Nashik Processing Unit', location: 'Nashik, Maharashtra', capacity: '45,000 MT/year' }],
    documents: [{ id: 'd3', name: 'GST Certificate', type: 'GST', status: 'approved', uploadedAt: '2023-08-22' }],
  },
  {
    id: 'org-3', name: 'Kaveri Agri Co-operative', type: 'supplier', location: 'Trichy, Tamil Nadu', country: 'India',
    industry: 'Paddy Straw & Bagasse', verification: 'pending', materialsCount: 2, status: 'pending', createdAt: '2024-09-01',
    yearsActive: 4, rating: 4.1, image: supplierImages['org-3'], address: 'Cauvery Delta Collection Yard, Trichy, Tamil Nadu 620001',
    contactEmail: 'lakshmi@kaveriagri.in', contactPhone: '+91 94432 77120',
    description: 'Farmer co-operative in the Cauvery delta supplying paddy straw, bagasse and coconut husk residues for biofuel and packaging applications.',
    certifications: [{ id: 'c6', name: 'ISO 9001', issuer: 'ISO', status: 'pending' }],
    facilities: [{ id: 'f4', name: 'Trichy Collection Hub', location: 'Trichy, Tamil Nadu', capacity: '28,000 MT/year' }],
    documents: [
      { id: 'd4', name: 'Co-operative Registration', type: 'Registration', status: 'submitted', uploadedAt: '2024-09-01' },
      { id: 'd5', name: 'GST Certificate', type: 'GST', status: 'submitted', uploadedAt: '2024-09-01' },
    ],
  },
  {
    id: 'org-4', name: 'Gujarat Green Fuels Ltd', type: 'supplier', location: 'Ahmedabad, Gujarat', country: 'India',
    industry: 'Bio-CNG & Biodiesel', verification: 'verified', materialsCount: 2, status: 'active', createdAt: '2023-01-30',
    yearsActive: 15, rating: 4.6, image: supplierImages['org-4'], address: 'Sanand Industrial Estate, Ahmedabad, Gujarat 382110',
    contactEmail: 'anita@gujaratgreenfuels.in', contactPhone: '+91 98980 33412',
    description: 'Producer of biodiesel, bio-CNG and ethanol blends serving industrial heat and fleet operators across Gujarat, Rajasthan and Madhya Pradesh with SATAT-aligned supply.',
    certifications: [
      { id: 'c7', name: 'BIS Fuel Standard', issuer: 'Bureau of Indian Standards', status: 'valid', expiresAt: '2026-08-01' },
      { id: 'c8', name: 'ISO 14001', issuer: 'ISO', status: 'valid', expiresAt: '2027-01-15' },
      { id: 'c9', name: 'SATAT Empanelled', issuer: 'Ministry of Petroleum & Natural Gas', status: 'valid', expiresAt: '2026-10-01' },
    ],
    facilities: [
      { id: 'f5', name: 'Ahmedabad Biofuel Refinery', location: 'Ahmedabad, Gujarat', capacity: '90,000 KL/year' },
      { id: 'f6', name: 'Kandla Port Storage', location: 'Kandla, Gujarat', capacity: '40,000 KL' },
    ],
  },
  {
    id: 'org-5', name: 'Karnataka Wood Chips & Timber Co', type: 'supplier', location: 'Hubballi, Karnataka', country: 'India',
    industry: 'Wood Chips & Forestry Residues', verification: 'verified', materialsCount: 1, status: 'active', createdAt: '2023-06-18',
    yearsActive: 22, rating: 4.8, image: supplierImages['org-5'], address: 'Gokul Road Industrial Area, Hubballi, Karnataka 580030',
    contactEmail: 'ops@kwchips.in', contactPhone: '+91 98450 22918',
    description: 'Sustainable wood chip and forestry residue supplier serving thermal power plants, brick kilns and boilers in South India with certified eucalyptus and casuarina chips.',
    certifications: [
      { id: 'c10', name: 'FSC Certified', issuer: 'Forest Stewardship Council', status: 'valid', expiresAt: '2027-05-01' },
      { id: 'c11', name: 'State Forest Dept Approved', issuer: 'Karnataka Forest Department', status: 'valid', expiresAt: '2026-12-01' },
    ],
    facilities: [{ id: 'f7', name: 'Hubballi Chipping Mill', location: 'Hubballi, Karnataka', capacity: '75,000 MT/year' }],
  },
  {
    id: 'org-6', name: 'Verdent Organic Inputs LLP', type: 'supplier', location: 'Indore, Madhya Pradesh', country: 'India',
    industry: 'Biochar, Compost & Organic Waste', verification: 'verified', materialsCount: 2, status: 'active', createdAt: '2023-11-05',
    yearsActive: 6, rating: 4.4, image: supplierImages['org-6'], address: 'Pithampur Sector 3, Indore, Madhya Pradesh 454775',
    contactEmail: 'hello@verdentorganic.in', contactPhone: '+91 97550 66231',
    description: 'Certified organic inputs producer supplying biochar, vermicompost and city organic-waste-derived compost to agri-businesses and landscaping projects across Central India.',
    certifications: [
      { id: 'c12', name: 'Jaivik India Certified', issuer: 'Jaivik Bharat', status: 'valid', expiresAt: '2026-07-01' },
      { id: 'c13', name: 'ISO 9001', issuer: 'ISO', status: 'valid', expiresAt: '2027-02-01' },
    ],
    facilities: [{ id: 'f8', name: 'Indore Composting Facility', location: 'Indore, Madhya Pradesh', capacity: '35,000 MT/year' }],
  },
  {
    id: 'org-7', name: 'Surya Textiles Mills Ltd', type: 'buyer', location: 'Surat, Gujarat', country: 'India',
    industry: 'Textile Manufacturing', verification: 'verified', materialsCount: 0, status: 'active', createdAt: '2023-02-14',
    yearsActive: 18, address: 'Sachin GIDC, Surat, Gujarat 394230', contactEmail: 'rahul@suryatextiles.in', contactPhone: '+91 98250 44109',
    description: 'Mid-size textile mill sourcing biomass briquettes and agri-residues to replace coal in its dyeing and steam generation operations.',
  },
  {
    id: 'org-8', name: 'Bharat Packaging Corp', type: 'buyer', location: 'Kanpur, Uttar Pradesh', country: 'India',
    industry: 'Packaging', verification: 'verified', materialsCount: 0, status: 'active', createdAt: '2023-05-20',
    yearsActive: 30, address: 'Panki Industrial Area, Kanpur, Uttar Pradesh 208022', contactEmail: 'priya@bharatpackaging.co.in', contactPhone: '+91 94150 22817',
    description: 'National packaging manufacturer transitioning its corrugating plants to recycled fiber and biofuel-based process heat across its UP and Uttarakhand units.',
  },
  {
    id: 'org-9', name: 'Bharat Green Logistics', type: 'logistics', location: 'Pune, Maharashtra', country: 'India',
    industry: 'Bulk biomass transport', verification: 'verified', materialsCount: 0, status: 'active', createdAt: '2023-07-11',
    yearsActive: 9, image: supplierImages['org-9'], address: 'Chakan MIDC, Pune, Maharashtra 410501',
    contactEmail: 'vikram@bharatlogistics.in', contactPhone: '+91 98230 55190',
    description: 'Pan-India bulk carrier specialising in biomass, agri-residue and pellet movement with covered tippers and 20–32 MT trailers.',
  },
  {
    id: 'org-10', name: 'Deccan Freight Partners', type: 'logistics', location: 'Hyderabad, Telangana', country: 'India',
    industry: 'Industrial freight', verification: 'pending', materialsCount: 0, status: 'pending', createdAt: '2025-01-18',
    yearsActive: 5, image: supplierImages['org-10'], address: 'Jeedimetla, Hyderabad, Telangana 500055',
    contactEmail: 'ops@deccanfreight.in', contactPhone: '+91 90000 44128',
    description: 'South India freight partner for mill-to-plant biomass deliveries.',
  },
  {
    id: 'org-11', name: 'GreenForge Energy Solutions', type: 'buyer', location: 'Jaipur, Rajasthan', country: 'India',
    industry: 'Renewable procurement', verification: 'verified', materialsCount: 1, status: 'active', createdAt: '2024-03-02',
    yearsActive: 7, address: 'Sitapura Industrial Area, Jaipur, Rajasthan 302022',
    contactEmail: 'meera@greenforge.in', contactPhone: '+91 98290 11045',
    description: 'Jaipur-based energy solutions firm that both procures biomass for client boilers and supplies mustard-husk briquettes from its own aggregation network.',
  },
];

function mat(partial: Material): Material {
  return {
    images: imagesForMaterial(partial.id, partial.category),
    listingStatus: 'active',
    deliveryAvailable: true,
    createdAt: partial.createdAt ?? daysFromNow(-20),
    ...partial,
  };
}

export const seedMaterials: Material[] = [
  mat({
    id: 'mat-1', name: 'Premium Biomass Briquettes (Groundnut Shell)', category: 'Biomass Briquettes',
    supplierId: 'org-1', supplierName: 'Punjab Biomass Energy Pvt Ltd', supplierVerified: true, location: 'Ludhiana, Punjab',
    price: 9200, uom: 'MT', moq: 20, availableStock: 3500, grade: 'A Grade', certifications: ['BIS', 'MNRE Approved'],
    renewableSource: 'Groundnut shells and crop residue', sustainabilityScore: 94, pricingType: 'contract', availability: 'in-stock',
    leadTime: '10 days', composition: '100% groundnut shell briquettes', moisture: '< 8%', density: '720 kg/m³',
    packaging: 'Loose or 50 kg bags', calorificValue: '4,200 kcal/kg', ashContent: '< 4%', rating: 4.7, reviewCount: 18,
    featured: true, trending: true, createdAt: daysFromNow(-4),
    description: 'BIS-certified groundnut shell briquettes with high calorific value and low ash. Ideal for industrial boilers, textile mills and brick kilns replacing coal across North India.',
  }),
  mat({
    id: 'mat-2', name: 'Sugarcane Bagasse Bales', category: 'Agricultural Residue',
    supplierId: 'org-3', supplierName: 'Kaveri Agri Co-operative', supplierVerified: false, location: 'Trichy, Tamil Nadu',
    price: 4800, uom: 'MT', moq: 50, availableStock: 9000, grade: 'Industrial', certifications: [],
    renewableSource: 'Sugarcane residue', sustainabilityScore: 81, pricingType: 'contract', availability: 'in-stock',
    leadTime: '18 days', composition: 'Sugarcane bagasse fiber', moisture: '< 12%', density: '280 kg/m³',
    packaging: 'Baled, 500 kg', calorificValue: '2,300 kcal/kg', ashContent: '< 6%', rating: 4.1, reviewCount: 6,
    featured: false, trending: true, createdAt: daysFromNow(-2),
    description: 'Industrial-grade bagasse bales sourced from Tamil Nadu sugar mills. Suitable for biofuel pellet production, biodegradable packaging, and pulp substitutes.',
  }),
  mat({
    id: 'mat-3', name: 'Paddy Straw Bales (Parali)', category: 'Agricultural Residue',
    supplierId: 'org-2', supplierName: 'Maharashtra AgroFiber Industries', supplierVerified: true, location: 'Nashik, Maharashtra',
    price: 3800, uom: 'MT', moq: 40, availableStock: 12000, grade: 'Grade A', certifications: ['ISO 9001'],
    renewableSource: 'Paddy straw (stubble)', sustainabilityScore: 89, pricingType: 'contract', availability: 'in-stock',
    leadTime: '12 days', composition: 'Compressed paddy straw', moisture: '< 14%', density: '200 kg/m³',
    packaging: 'Bales (30-50 kg)', calorificValue: '3,000 kcal/kg', ashContent: '< 12%', rating: 4.4, reviewCount: 11,
    featured: true, trending: false, createdAt: daysFromNow(-9),
    description: 'Compressed paddy straw (parali) bales collected as part of stubble-burning reduction programs. For biomass boilers, biogas plants and pellet feedstock.',
  }),
  mat({
    id: 'mat-4', name: 'Bio-CNG Compressed Cascades', category: 'Biogas-Related Materials',
    supplierId: 'org-4', supplierName: 'Gujarat Green Fuels Ltd', supplierVerified: true, location: 'Ahmedabad, Gujarat',
    price: 62000, uom: 'MT', moq: 5, availableStock: 800, grade: 'IS 16087 Compliant', certifications: ['SATAT Empanelled', 'BIS Fuel Standard'],
    renewableSource: 'Cattle dung and agri-waste digestion', sustainabilityScore: 92, pricingType: 'contract', availability: 'limited',
    leadTime: '7 days', composition: 'Compressed bio-CNG gas', packaging: 'Cascades or tanker delivery',
    rating: 4.6, reviewCount: 9, featured: true, trending: true, createdAt: daysFromNow(-6),
    description: 'SATAT-aligned compressed bio-CNG for industrial heat and fleet applications. Produced from cattle dung and agricultural waste at our Ahmedabad plant.',
  }),
  mat({
    id: 'mat-5', name: 'Eucalyptus Wood Chips (G30)', category: 'Wood Chips',
    supplierId: 'org-5', supplierName: 'Karnataka Wood Chips & Timber Co', supplierVerified: true, location: 'Hubballi, Karnataka',
    price: 5600, uom: 'MT', moq: 30, availableStock: 6400, grade: 'Industrial G30', certifications: ['FSC', 'State Forest Dept Approved'],
    renewableSource: 'Plantation eucalyptus and casuarina', sustainabilityScore: 90, pricingType: 'contract', availability: 'in-stock',
    leadTime: '9 days', composition: 'Eucalyptus and casuarina chips, G30 spec', moisture: '< 30%', density: '300 kg/m³',
    packaging: 'Loose bulk or tipper trucks', calorificValue: '3,400 kcal/kg', ashContent: '< 3%', rating: 4.8, reviewCount: 22,
    featured: true, trending: true, createdAt: daysFromNow(-11),
    description: 'G30 industrial wood chips from FSC-certified Karnataka plantations. Consistent particle size for boilers, thermal power stations and co-firing systems.',
  }),
  mat({
    id: 'mat-6', name: 'Organic Biochar Premium', category: 'Organic Waste',
    supplierId: 'org-6', supplierName: 'Verdent Organic Inputs LLP', supplierVerified: true, location: 'Indore, Madhya Pradesh',
    price: 18000, uom: 'MT', moq: 10, availableStock: 900, grade: 'Premium', certifications: ['Jaivik India Certified'],
    renewableSource: 'Sustainable biomass pyrolysis', sustainabilityScore: 96, pricingType: 'contract', availability: 'in-stock',
    leadTime: '15 days', composition: 'Pyrolyzed woody biomass', moisture: '< 5%', density: '230 kg/m³',
    packaging: 'Bulk bags (500 kg)', ashContent: '< 8%', rating: 4.5, reviewCount: 7, featured: false, trending: false,
    createdAt: daysFromNow(-14),
    description: 'Jaivik India certified biochar from sustainable biomass pyrolysis. High fixed carbon, low ash. Used for soil amendment, filtration, and carbon sequestration programs.',
  }),
  mat({
    id: 'mat-7', name: 'Cotton Stalk Residue Bales', category: 'Agricultural Residue',
    supplierId: 'org-2', supplierName: 'Maharashtra AgroFiber Industries', supplierVerified: true, location: 'Nashik, Maharashtra',
    price: 4200, uom: 'MT', moq: 60, availableStock: 15000, grade: 'Industrial', certifications: [],
    renewableSource: 'Cotton stalks', sustainabilityScore: 78, pricingType: 'spot', availability: 'in-stock',
    leadTime: '20 days', composition: 'Chopped cotton stalks', moisture: '< 14%', density: '160 kg/m³',
    packaging: 'Baled, 400 kg', calorificValue: '3,200 kcal/kg', rating: 4.2, reviewCount: 5, featured: false, trending: false,
    createdAt: daysFromNow(-18),
    description: 'Baled cotton stalk residue sourced from Vidarbha and Marathwada farms. Suitable for briquetting, pellet production and gasifiers.',
  }),
  mat({
    id: 'mat-8', name: 'Wood Pellets 8mm (Din Grade)', category: 'Biomass Pellets',
    supplierId: 'org-1', supplierName: 'Punjab Biomass Energy Pvt Ltd', supplierVerified: true, location: 'Ludhiana, Punjab',
    price: 11500, uom: 'MT', moq: 20, availableStock: 2400, grade: 'Industrial 8mm', certifications: ['BIS', 'ISO 14001'],
    renewableSource: 'Sawdust and forest residues', sustainabilityScore: 90, pricingType: 'contract', availability: 'in-stock',
    leadTime: '9 days', composition: 'Sawdust pellets, 8mm diameter', moisture: '< 10%', density: '650 kg/m³',
    packaging: '50 kg bags or bulk tanker', calorificValue: '4,400 kcal/kg', ashContent: '< 2%', rating: 4.6, reviewCount: 14,
    featured: true, trending: true, createdAt: daysFromNow(-1),
    description: 'Industrial-grade 8mm wood pellets from sustainably sourced sawdust. Consistent quality for co-firing in thermal power plants and industrial boilers.',
  }),
  mat({
    id: 'mat-9', name: 'Biodiesel B100 (Used Oil Based)', category: 'Biogas-Related Materials',
    supplierId: 'org-4', supplierName: 'Gujarat Green Fuels Ltd', supplierVerified: true, location: 'Ahmedabad, Gujarat',
    price: 78000, uom: 'KL', moq: 10, availableStock: 500, grade: 'B100 Blend Stock', certifications: ['BIS Fuel Standard', 'SATAT Empanelled'],
    renewableSource: 'Used cooking oil and rapeseed', sustainabilityScore: 88, pricingType: 'spot', availability: 'in-stock',
    leadTime: '5 days', composition: '100% FAME biodiesel', density: '880 kg/m³', packaging: 'Tanker delivery',
    rating: 4.3, reviewCount: 4, featured: false, trending: true, createdAt: daysFromNow(-3),
    description: 'B100 biodiesel produced from collected used cooking oil under the RSO program. Suitable for industrial heat, generators and fleet blending.',
  }),
  mat({
    id: 'mat-10', name: 'Vermicompost Bulk', category: 'Organic Waste',
    supplierId: 'org-6', supplierName: 'Verdent Organic Inputs LLP', supplierVerified: true, location: 'Indore, Madhya Pradesh',
    price: 8500, uom: 'MT', moq: 15, availableStock: 6000, grade: 'Organic Standard', certifications: ['Jaivik India Certified'],
    renewableSource: 'Earthworm-processed organic waste', sustainabilityScore: 84, pricingType: 'contract', availability: 'in-stock',
    leadTime: '12 days', composition: 'Vermicomposted agri waste', moisture: '30-40%', density: '600 kg/m³',
    packaging: '50 kg bags or bulk tipper', rating: 4.4, reviewCount: 8, featured: false, trending: false, createdAt: daysFromNow(-16),
    description: 'Certified vermicompost produced from agricultural and city organic waste. Mature, stable, and pathogen-free for estate and horticulture use.',
  }),
  mat({
    id: 'mat-11', name: 'Coconut Husk Chips', category: 'Biomass Raw Materials',
    supplierId: 'org-3', supplierName: 'Kaveri Agri Co-operative', supplierVerified: false, location: 'Trichy, Tamil Nadu',
    price: 13500, uom: 'MT', moq: 25, availableStock: 2200, grade: 'Grade B', certifications: [],
    renewableSource: 'Coconut husk processing residue', sustainabilityScore: 82, pricingType: 'spot', availability: 'backorder',
    leadTime: '18 days', composition: 'Chipped coconut husk', moisture: '< 12%', density: '280 kg/m³',
    packaging: 'Bales (250 kg)', rating: 4.0, reviewCount: 3, featured: false, trending: false, createdAt: daysFromNow(-7),
    description: 'Coconut husk chips for coir products, growing media and biomass fuel blending. Sourced from Tamil Nadu co-operative mills.',
  }),
  mat({
    id: 'mat-12', name: 'Rice Husk Feedstock', category: 'Biomass Raw Materials',
    supplierId: 'org-2', supplierName: 'Maharashtra AgroFiber Industries', supplierVerified: true, location: 'Nashik, Maharashtra',
    price: 3200, uom: 'MT', moq: 30, availableStock: 8000, grade: 'Industrial', certifications: ['ISO 9001'],
    renewableSource: 'Rice milling byproduct', sustainabilityScore: 76, pricingType: 'contract', availability: 'in-stock',
    leadTime: '14 days', composition: 'Rice husk from parboiled mills', moisture: '< 10%', density: '320 kg/m³',
    packaging: 'Bulk bags (1 MT)', calorificValue: '3,100 kcal/kg', ashContent: '< 18%', rating: 4.2, reviewCount: 6,
    featured: false, trending: false, createdAt: daysFromNow(-5),
    description: 'Rice husk feedstock for biomass boilers, silica extraction and cement blending. Consistent supply from Maharashtra rice mills.',
  }),
  mat({
    id: 'mat-13', name: 'Mustard Husk Briquettes', category: 'Biomass Briquettes',
    supplierId: 'org-11', supplierName: 'GreenForge Energy Solutions', supplierVerified: true, location: 'Jaipur, Rajasthan',
    price: 8700, uom: 'MT', moq: 15, availableStock: 1800, grade: 'A Grade', certifications: ['ISO 9001'],
    renewableSource: 'Mustard husk from Rajasthan mandis', sustainabilityScore: 87, pricingType: 'spot', availability: 'in-stock',
    leadTime: '8 days', composition: 'Mustard husk briquettes, 90 mm', moisture: '< 9%', density: '700 kg/m³',
    packaging: '50 kg bags', calorificValue: '3,900 kcal/kg', ashContent: '< 6%', rating: 4.3, reviewCount: 5,
    featured: true, trending: false, createdAt: daysFromNow(-8),
    description: 'Mustard husk briquettes aggregated from Rajasthan oil mills. Suitable for hotel boilers, brick kilns and small industrial furnaces.',
  }),
];

export const seedUsers: StoredUser[] = [
  { id: 'u-1', name: 'Rahul Mehta', email: 'rahul@suryatextiles.in', password: 'demo', role: 'buyer', roles: ['buyer'], organizationId: 'org-7', organizationName: 'Surya Textiles Mills Ltd', status: 'active', createdAt: '2023-02-20', initials: 'RM', phone: '9825044109', countryCode: '+91', emailVerified: true, mobileVerified: true, businessType: 'Private Limited', address: 'Sachin GIDC, Surat, Gujarat', onboardingComplete: true },
  { id: 'u-2', name: 'Priya Sharma', email: 'priya@bharatpackaging.co.in', password: 'demo', role: 'buyer', roles: ['buyer'], organizationId: 'org-8', organizationName: 'Bharat Packaging Corp', status: 'active', createdAt: '2023-05-25', initials: 'PS', phone: '9415022817', countryCode: '+91', emailVerified: true, mobileVerified: true, businessType: 'Private Limited', address: 'Panki, Kanpur, Uttar Pradesh', onboardingComplete: true },
  { id: 'u-3', name: 'Gurpreet Singh', email: 'gurpreet@punjabbmass.in', password: 'demo', role: 'supplier', roles: ['supplier'], organizationId: 'org-1', organizationName: 'Punjab Biomass Energy Pvt Ltd', status: 'active', createdAt: '2023-04-15', initials: 'GS', phone: '9876541021', countryCode: '+91', emailVerified: true, mobileVerified: true, businessType: 'Private Limited', address: 'Focal Point, Ludhiana, Punjab', onboardingComplete: true },
  { id: 'u-4', name: 'Anita Deshmukh', email: 'anita@gujaratgreenfuels.in', password: 'demo', role: 'supplier', roles: ['supplier'], organizationId: 'org-4', organizationName: 'Gujarat Green Fuels Ltd', status: 'active', createdAt: '2023-02-01', initials: 'AD', phone: '9898033412', countryCode: '+91', emailVerified: true, mobileVerified: true, onboardingComplete: true },
  { id: 'u-5', name: 'Lakshmi Narayanan', email: 'lakshmi@kaveriagri.in', password: 'demo', role: 'supplier', roles: ['supplier'], organizationId: 'org-3', organizationName: 'Kaveri Agri Co-operative', status: 'active', createdAt: '2024-09-05', initials: 'LN', phone: '9443277120', countryCode: '+91', emailVerified: true, mobileVerified: true, onboardingComplete: true },
  { id: 'u-6', name: 'Admin User', email: 'admin@ecosource.in', password: 'demo', role: 'admin', roles: ['admin'], status: 'active', createdAt: '2022-12-01', initials: 'AU', phone: '9810012345', countryCode: '+91', emailVerified: true, mobileVerified: true, onboardingComplete: true },
  { id: 'u-7', name: 'Vikram Patil', email: 'vikram@bharatlogistics.in', password: 'demo', role: 'logistics', roles: ['logistics'], organizationId: 'org-9', organizationName: 'Bharat Green Logistics', status: 'active', createdAt: '2023-07-14', initials: 'VP', phone: '9823055190', countryCode: '+91', emailVerified: true, mobileVerified: true, businessType: 'Private Limited', address: 'Chakan MIDC, Pune', onboardingComplete: true },
  { id: 'u-8', name: 'Meera Joshi', email: 'meera@greenforge.in', password: 'demo', role: 'buyer', roles: ['buyer', 'supplier'], organizationId: 'org-11', organizationName: 'GreenForge Energy Solutions', status: 'active', createdAt: '2024-03-04', initials: 'MJ', phone: '9829011045', countryCode: '+91', emailVerified: true, mobileVerified: true, businessType: 'LLP', address: 'Sitapura, Jaipur, Rajasthan', onboardingComplete: true },
];

export const seedRFQs: RFQ[] = [
  {
    id: 'RFQ-2041', title: 'Annual biomass briquette supply for Surat plant',
    description: 'Seeking annual contract for A-grade groundnut shell briquettes to fuel our Surat textile mill boiler. Consistent quality and delivery required.',
    status: 'open',
    materials: [{ id: 'li-1', materialId: 'mat-1', materialName: 'Premium Biomass Briquettes (Groundnut Shell)', quantity: 1000, uom: 'MT', targetUnitPrice: 8800 }],
    invitedSuppliers: ['org-1', 'org-2', 'org-4'], invitedSupplierNames: ['Punjab Biomass Energy Pvt Ltd', 'Maharashtra AgroFiber Industries', 'Gujarat Green Fuels Ltd'],
    deadline: daysFromNow(6), targetDeliveryDate: daysFromNow(45), deliveryLocation: 'Surat, Gujarat', paymentTerms: 'Net 30',
    packagingRequirements: '50 kg bags or loose bulk', qualityRequirements: 'BIS certified, moisture < 8%, ash < 4%',
    responseCount: 2, createdAt: daysFromNow(-3), createdBy: 'Rahul Mehta', buyerId: 'u-1', buyerOrgId: 'org-7', buyerName: 'Surya Textiles Mills Ltd',
  },
  {
    id: 'RFQ-2038', title: 'Paddy straw & wood chips for Kanpur boiler',
    description: 'Sourcing paddy straw bales and eucalyptus wood chips for our Kanpur packaging plant co-firing boiler, to cut coal dependence.',
    status: 'responses-received',
    materials: [
      { id: 'li-2', materialId: 'mat-3', materialName: 'Paddy Straw Bales (Parali)', quantity: 800, uom: 'MT', targetUnitPrice: 3600 },
      { id: 'li-3', materialId: 'mat-5', materialName: 'Eucalyptus Wood Chips (G30)', quantity: 400, uom: 'MT', targetUnitPrice: 5400 },
    ],
    invitedSuppliers: ['org-2', 'org-5'], invitedSupplierNames: ['Maharashtra AgroFiber Industries', 'Karnataka Wood Chips & Timber Co'],
    deadline: daysFromNow(2), targetDeliveryDate: daysFromNow(30), deliveryLocation: 'Kanpur, Uttar Pradesh', paymentTerms: 'Net 45',
    packagingRequirements: 'Baled / loose bulk tipper', qualityRequirements: 'Low moisture, consistent G30 spec for chips',
    responseCount: 2, createdAt: daysFromNow(-8), createdBy: 'Priya Sharma', buyerId: 'u-2', buyerOrgId: 'org-8', buyerName: 'Bharat Packaging Corp',
  },
  {
    id: 'RFQ-2035', title: 'Biochar for soil regeneration pilot',
    description: 'Pilot procurement of organic biochar for our corporate soil regeneration program on estate farmland.',
    status: 'awarded',
    materials: [{ id: 'li-4', materialId: 'mat-6', materialName: 'Organic Biochar Premium', quantity: 60, uom: 'MT', targetUnitPrice: 17500 }],
    invitedSuppliers: ['org-6'], invitedSupplierNames: ['Verdent Organic Inputs LLP'],
    deadline: daysFromNow(-5), targetDeliveryDate: daysFromNow(20), deliveryLocation: 'Surat, Gujarat', paymentTerms: 'Net 30',
    packagingRequirements: 'Bulk bags', qualityRequirements: 'Jaivik India Certified',
    responseCount: 1, createdAt: daysFromNow(-15), createdBy: 'Rahul Mehta', buyerId: 'u-1', buyerOrgId: 'org-7', buyerName: 'Surya Textiles Mills Ltd',
  },
  {
    id: 'RFQ-2042', title: 'Bagasse feedstock for packaging line',
    description: 'Sourcing industrial bagasse bales as feedstock for our new biodegradable packaging production line.',
    status: 'draft',
    materials: [{ id: 'li-5', materialId: 'mat-2', materialName: 'Sugarcane Bagasse Bales', quantity: 500, uom: 'MT', targetUnitPrice: 4600 }],
    invitedSuppliers: ['org-3'], invitedSupplierNames: ['Kaveri Agri Co-operative'],
    deadline: daysFromNow(10), targetDeliveryDate: daysFromNow(50), deliveryLocation: 'Kanpur, Uttar Pradesh', paymentTerms: 'Net 30',
    packagingRequirements: 'Baled', qualityRequirements: 'Industrial grade, moisture < 12%',
    responseCount: 0, createdAt: daysFromNow(-1), createdBy: 'Priya Sharma', buyerId: 'u-2', buyerOrgId: 'org-8', buyerName: 'Bharat Packaging Corp',
  },
  {
    id: 'RFQ-2044', title: 'Mustard husk briquettes for Jaipur client boilers',
    description: 'Need mustard husk briquettes for a cluster of hotel and hospital boilers in Jaipur.',
    status: 'open',
    materials: [{ id: 'li-6', materialId: 'mat-13', materialName: 'Mustard Husk Briquettes', quantity: 180, uom: 'MT', targetUnitPrice: 8500 }],
    invitedSuppliers: ['org-1', 'org-11'], invitedSupplierNames: ['Punjab Biomass Energy Pvt Ltd', 'GreenForge Energy Solutions'],
    deadline: daysFromNow(8), targetDeliveryDate: daysFromNow(25), deliveryLocation: 'Jaipur, Rajasthan', paymentTerms: 'Net 30',
    packagingRequirements: '50 kg bags', qualityRequirements: 'Moisture < 9%',
    responseCount: 0, createdAt: daysFromNow(-2), createdBy: 'Meera Joshi', buyerId: 'u-8', buyerOrgId: 'org-11', buyerName: 'GreenForge Energy Solutions',
  },
];

export const seedQuotations: Quotation[] = [
  {
    id: 'QUO-9001', rfqId: 'RFQ-2041', rfqTitle: 'Annual biomass briquette supply for Surat plant',
    supplierId: 'org-1', supplierName: 'Punjab Biomass Energy Pvt Ltd', supplierVerified: true,
    lines: [{ materialName: 'Premium Biomass Briquettes (Groundnut Shell)', quantity: 1000, uom: 'MT', unitPrice: 8900, leadTime: '10 days', notes: 'BIS certified, bag or bulk delivery' }],
    subtotal: 8900000, tax: 1602000, shipping: 180000, total: 10682000, leadTime: '10 days', paymentTerms: 'Net 30', deliveryTerms: 'DAP Surat',
    validUntil: daysFromNow(21), sustainabilityScore: 94, status: 'negotiating', receivedAt: daysFromNow(-2),
    notes: 'Pricing valid for annual contract with quarterly call-offs.',
  },
  {
    id: 'QUO-9002', rfqId: 'RFQ-2041', rfqTitle: 'Annual biomass briquette supply for Surat plant',
    supplierId: 'org-4', supplierName: 'Gujarat Green Fuels Ltd', supplierVerified: true,
    lines: [{ materialName: 'Premium Biomass Briquettes (Groundnut Shell)', quantity: 1000, uom: 'MT', unitPrice: 9400, leadTime: '8 days', notes: 'Alternative: wood pellet blend available' }],
    subtotal: 9400000, tax: 1692000, shipping: 150000, total: 11242000, leadTime: '8 days', paymentTerms: 'Net 45', deliveryTerms: 'DAP Surat',
    validUntil: daysFromNow(18), sustainabilityScore: 92, status: 'submitted', receivedAt: daysFromNow(-1),
  },
  {
    id: 'QUO-9003', rfqId: 'RFQ-2038', rfqTitle: 'Paddy straw & wood chips for Kanpur boiler',
    supplierId: 'org-2', supplierName: 'Maharashtra AgroFiber Industries', supplierVerified: true,
    lines: [
      { materialName: 'Paddy Straw Bales (Parali)', quantity: 800, uom: 'MT', unitPrice: 3750, leadTime: '12 days' },
      { materialName: 'Eucalyptus Wood Chips (G30)', quantity: 400, uom: 'MT', unitPrice: 5700, leadTime: '14 days' },
    ],
    subtotal: 5280000, tax: 950400, shipping: 320000, total: 6550400, leadTime: '12-14 days', paymentTerms: 'Net 45', deliveryTerms: 'DAP Kanpur',
    validUntil: daysFromNow(14), sustainabilityScore: 89, status: 'under-review', receivedAt: daysFromNow(-4),
  },
  {
    id: 'QUO-9004', rfqId: 'RFQ-2038', rfqTitle: 'Paddy straw & wood chips for Kanpur boiler',
    supplierId: 'org-5', supplierName: 'Karnataka Wood Chips & Timber Co', supplierVerified: true,
    lines: [
      { materialName: 'Paddy Straw Bales (Parali)', quantity: 800, uom: 'MT', unitPrice: 3900, leadTime: '14 days' },
      { materialName: 'Eucalyptus Wood Chips (G30)', quantity: 400, uom: 'MT', unitPrice: 5500, leadTime: '12 days' },
    ],
    subtotal: 5320000, tax: 957600, shipping: 410000, total: 6687600, leadTime: '14 days', paymentTerms: 'Net 30', deliveryTerms: 'FOB Hubballi',
    validUntil: daysFromNow(10), sustainabilityScore: 90, status: 'under-review', receivedAt: daysFromNow(-3),
  },
  {
    id: 'QUO-9005', rfqId: 'RFQ-2035', rfqTitle: 'Biochar for soil regeneration pilot',
    supplierId: 'org-6', supplierName: 'Verdent Organic Inputs LLP', supplierVerified: true,
    lines: [{ materialName: 'Organic Biochar Premium', quantity: 60, uom: 'MT', unitPrice: 18200, leadTime: '15 days' }],
    subtotal: 1092000, tax: 196560, shipping: 84000, total: 1372560, leadTime: '15 days', paymentTerms: 'Net 30', deliveryTerms: 'DAP Surat',
    validUntil: daysFromNow(-1), sustainabilityScore: 96, status: 'accepted', receivedAt: daysFromNow(-10),
  },
];

export const seedPurchaseOrders: PurchaseOrder[] = [
  {
    id: 'po-1', poNumber: 'PO-3021', rfqId: 'RFQ-2035', supplierId: 'org-6', supplierName: 'Verdent Organic Inputs LLP',
    buyerName: 'Surya Textiles Mills Ltd', buyerId: 'u-1', buyerOrgId: 'org-7',
    lines: [{ materialName: 'Organic Biochar Premium', quantity: 60, uom: 'MT', unitPrice: 18200, total: 1092000 }],
    value: 1372560, issueDate: daysFromNow(-7), deliveryDate: daysFromNow(11), status: 'supplier-accepted', fulfillmentPercent: 20,
    batches: [], paymentTerms: 'Net 30', deliveryLocation: 'Surat, Gujarat', quotationId: 'QUO-9005',
    timeline: [
      { label: 'Quotation accepted', at: daysFromNow(-7) },
      { label: 'Purchase order issued', at: daysFromNow(-7) },
      { label: 'Supplier accepted', at: daysFromNow(-6) },
    ],
  },
  {
    id: 'po-2', poNumber: 'PO-3018', rfqId: 'RFQ-2029', supplierId: 'org-1', supplierName: 'Punjab Biomass Energy Pvt Ltd',
    buyerName: 'Surya Textiles Mills Ltd', buyerId: 'u-1', buyerOrgId: 'org-7',
    lines: [{ materialName: 'Wood Pellets 8mm (Din Grade)', quantity: 400, uom: 'MT', unitPrice: 11600, total: 4640000 }],
    value: 4810000, issueDate: daysFromNow(-21), deliveryDate: daysFromNow(-3), status: 'fulfilled', fulfillmentPercent: 100,
    batches: [
      { id: 'b-1', batchNumber: 'B-001', quantity: 200, trackingNumber: 'TRK-PB-5582', status: 'delivered', dispatchedAt: daysFromNow(-18), deliveredAt: daysFromNow(-12) },
      { id: 'b-2', batchNumber: 'B-002', quantity: 200, trackingNumber: 'TRK-PB-5583', status: 'delivered', dispatchedAt: daysFromNow(-10), deliveredAt: daysFromNow(-3) },
    ],
    paymentTerms: 'Net 30', deliveryLocation: 'Surat, Gujarat',
    timeline: [
      { label: 'Purchase order issued', at: daysFromNow(-21) },
      { label: 'Supplier accepted', at: daysFromNow(-20) },
      { label: 'Delivered', at: daysFromNow(-3) },
    ],
  },
  {
    id: 'po-3', poNumber: 'PO-3025', rfqId: 'RFQ-2032', supplierId: 'org-5', supplierName: 'Karnataka Wood Chips & Timber Co',
    buyerName: 'Bharat Packaging Corp', buyerId: 'u-2', buyerOrgId: 'org-8',
    lines: [{ materialName: 'Eucalyptus Wood Chips (G30)', quantity: 300, uom: 'MT', unitPrice: 5650, total: 1695000 }],
    value: 1820000, issueDate: daysFromNow(-5), deliveryDate: daysFromNow(14), status: 'issued', fulfillmentPercent: 0,
    batches: [], paymentTerms: 'Net 30', deliveryLocation: 'Kanpur, Uttar Pradesh',
    timeline: [{ label: 'Purchase order issued', at: daysFromNow(-5) }],
  },
];

export const seedNegotiations: Negotiation[] = [
  {
    id: 'neg-1', quotationId: 'QUO-9001', rfqTitle: 'Annual biomass briquette supply for Surat plant',
    supplierName: 'Punjab Biomass Energy Pvt Ltd', status: 'active',
    messages: [
      { id: 'm-1', author: 'buyer', authorName: 'Rahul Mehta', type: 'message', content: 'Hello Gurpreet, we reviewed your quotation. Pricing is slightly above our target. Can you review for a 12-month commitment?', timestamp: daysFromNow(-2) },
      { id: 'm-2', author: 'supplier', authorName: 'Gurpreet Singh', type: 'message', content: 'Hi Rahul, thanks for the quick review. For a 12-month commitment with quarterly call-offs we can offer better terms.', timestamp: daysFromNow(-2) },
      { id: 'm-3', author: 'buyer', authorName: 'Rahul Mehta', type: 'counter-offer', content: 'We can commit to 12 months with quarterly call-offs. Proposing ₹8,600/MT with Net 30 terms.', offer: { unitPrice: 8600, quantity: 1000, leadTime: '10 days', paymentTerms: 'Net 30', deliveryTerms: 'DAP Surat' }, timestamp: daysFromNow(-1) },
    ],
    currentTerms: { unitPrice: 8600, quantity: 1000, leadTime: '10 days', paymentTerms: 'Net 30', deliveryTerms: 'DAP Surat' },
    updatedAt: daysFromNow(-1),
  },
];

export const seedPayments: Payment[] = [
  { id: 'pay-1', orderId: 'po-2', poNumber: 'PO-3018', buyerId: 'u-1', buyerName: 'Surya Textiles Mills Ltd', supplierName: 'Punjab Biomass Energy Pvt Ltd', amount: 4810000, gst: 865800, status: 'successful', method: 'NEFT', invoiceNumber: 'INV-GJ-3018', createdAt: daysFromNow(-20), paidAt: daysFromNow(-18), refundStatus: 'none' },
  { id: 'pay-2', orderId: 'po-1', poNumber: 'PO-3021', buyerId: 'u-1', buyerName: 'Surya Textiles Mills Ltd', supplierName: 'Verdent Organic Inputs LLP', amount: 1372560, gst: 247061, status: 'pending', method: 'RTGS', invoiceNumber: 'INV-MP-3021', createdAt: daysFromNow(-6), refundStatus: 'none' },
  { id: 'pay-3', orderId: 'po-3', poNumber: 'PO-3025', buyerId: 'u-2', buyerName: 'Bharat Packaging Corp', supplierName: 'Karnataka Wood Chips & Timber Co', amount: 1820000, gst: 327600, status: 'pending', method: 'NEFT', invoiceNumber: 'INV-KA-3025', createdAt: daysFromNow(-4), refundStatus: 'none' },
  { id: 'pay-4', orderId: 'po-2', poNumber: 'PO-3018', buyerId: 'u-1', buyerName: 'Surya Textiles Mills Ltd', supplierName: 'Punjab Biomass Energy Pvt Ltd', amount: 120000, gst: 21600, status: 'failed', method: 'UPI', invoiceNumber: 'INV-GJ-3018-F', createdAt: daysFromNow(-19), refundStatus: 'none' },
  { id: 'pay-5', orderId: 'po-2', poNumber: 'PO-3018', buyerId: 'u-1', buyerName: 'Surya Textiles Mills Ltd', supplierName: 'Punjab Biomass Energy Pvt Ltd', amount: 45000, gst: 8100, status: 'refunded', method: 'NEFT', invoiceNumber: 'INV-GJ-3018-R', createdAt: daysFromNow(-8), paidAt: daysFromNow(-8), refundStatus: 'processed' },
];

export const seedShipments: Shipment[] = [
  {
    id: 'shp-1', trackingNumber: 'ES-TRK-11021', orderId: 'po-2', poNumber: 'PO-3018', buyerId: 'u-1', buyerName: 'Surya Textiles Mills Ltd',
    sellerId: 'org-1', sellerName: 'Punjab Biomass Energy Pvt Ltd', logisticsPartnerId: 'org-9', logisticsPartnerName: 'Bharat Green Logistics',
    pickupLocation: 'Ludhiana, Punjab', destination: 'Surat, Gujarat', materialType: 'Wood Pellets 8mm', quantity: 200, uom: 'MT',
    estimatedWeight: '200 MT', deadline: daysFromNow(-3), requirements: 'Covered trailer, moisture protection',
    status: 'delivered', vehicleNumber: 'MH-12-GT-4412', driverName: 'Suresh Yadav', driverPhone: '+91 98711 22019',
    notes: ['Loaded at Ludhiana plant', 'Reached Surat GIDC'],
    events: [
      { status: 'requested', at: daysFromNow(-19) },
      { status: 'assigned', at: daysFromNow(-18), note: 'Assigned to Bharat Green Logistics' },
      { status: 'picked-up', at: daysFromNow(-17) },
      { status: 'in-transit', at: daysFromNow(-16) },
      { status: 'delivered', at: daysFromNow(-3) },
    ],
    proofOfDelivery: { photos: [images.warehouse], documents: ['POD-3018.pdf'], receiverName: 'Rahul Mehta', receiverConfirmation: true, deliveredAt: daysFromNow(-3), notes: 'Bags intact, moisture check passed.' },
    transportFee: 185000, paymentStatus: 'paid', createdAt: daysFromNow(-19),
  },
  {
    id: 'shp-2', trackingNumber: 'ES-TRK-11044', orderId: 'po-1', poNumber: 'PO-3021', buyerId: 'u-1', buyerName: 'Surya Textiles Mills Ltd',
    sellerId: 'org-6', sellerName: 'Verdent Organic Inputs LLP', logisticsPartnerId: 'org-9', logisticsPartnerName: 'Bharat Green Logistics',
    pickupLocation: 'Indore, Madhya Pradesh', destination: 'Surat, Gujarat', materialType: 'Organic Biochar Premium', quantity: 60, uom: 'MT',
    estimatedWeight: '60 MT', deadline: daysFromNow(11), requirements: 'Bulk bags, dry storage',
    status: 'in-transit', vehicleNumber: 'MP-09-BC-2291', driverName: 'Imran Khan', driverPhone: '+91 98260 11840',
    notes: ['Dispatched from Pithampur'],
    events: [
      { status: 'requested', at: daysFromNow(-5) },
      { status: 'assigned', at: daysFromNow(-4) },
      { status: 'picked-up', at: daysFromNow(-3) },
      { status: 'in-transit', at: daysFromNow(-2), note: 'En route via NH-52' },
    ],
    transportFee: 92000, paymentStatus: 'pending', createdAt: daysFromNow(-5),
  },
  {
    id: 'shp-3', trackingNumber: 'ES-TRK-11051', orderId: 'po-3', poNumber: 'PO-3025', buyerId: 'u-2', buyerName: 'Bharat Packaging Corp',
    sellerId: 'org-5', sellerName: 'Karnataka Wood Chips & Timber Co',
    pickupLocation: 'Hubballi, Karnataka', destination: 'Kanpur, Uttar Pradesh', materialType: 'Eucalyptus Wood Chips (G30)', quantity: 300, uom: 'MT',
    estimatedWeight: '300 MT', deadline: daysFromNow(14), requirements: 'Open tipper acceptable, tarpaulin cover',
    status: 'requested', notes: [],
    events: [{ status: 'requested', at: daysFromNow(-1) }],
    transportFee: 240000, paymentStatus: 'pending', createdAt: daysFromNow(-1),
  },
  {
    id: 'shp-4', trackingNumber: 'ES-TRK-11012', orderId: 'po-2', poNumber: 'PO-3018', buyerId: 'u-1', buyerName: 'Surya Textiles Mills Ltd',
    sellerId: 'org-1', sellerName: 'Punjab Biomass Energy Pvt Ltd', logisticsPartnerId: 'org-9', logisticsPartnerName: 'Bharat Green Logistics',
    pickupLocation: 'Ludhiana, Punjab', destination: 'Surat, Gujarat', materialType: 'Wood Pellets 8mm', quantity: 200, uom: 'MT',
    estimatedWeight: '200 MT', deadline: daysFromNow(-12), requirements: 'Covered trailer',
    status: 'delivered', vehicleNumber: 'PB-10-PL-7781', driverName: 'Harjit Singh', driverPhone: '+91 98150 33421',
    notes: ['First batch delivered'],
    events: [
      { status: 'requested', at: daysFromNow(-18) },
      { status: 'assigned', at: daysFromNow(-18) },
      { status: 'picked-up', at: daysFromNow(-17) },
      { status: 'in-transit', at: daysFromNow(-16) },
      { status: 'delivered', at: daysFromNow(-12) },
    ],
    proofOfDelivery: { photos: [images.factory], documents: ['POD-3018-B1.pdf'], receiverName: 'Plant Stores, Surat', receiverConfirmation: true, deliveredAt: daysFromNow(-12) },
    transportFee: 178000, paymentStatus: 'paid', createdAt: daysFromNow(-18),
  },
];

export const seedReviews: Review[] = [
  { id: 'rev-1', materialId: 'mat-1', materialName: 'Premium Biomass Briquettes (Groundnut Shell)', buyerId: 'u-1', buyerName: 'Rahul Mehta', supplierId: 'org-1', rating: 5, comment: 'Consistent calorific value across two lots. Delivery to Surat was on schedule.', createdAt: daysFromNow(-30), status: 'published' },
  { id: 'rev-2', materialId: 'mat-8', materialName: 'Wood Pellets 8mm (Din Grade)', buyerId: 'u-1', buyerName: 'Rahul Mehta', supplierId: 'org-1', rating: 4, comment: 'Good pellet durability. One bag lot had slightly higher fines than expected.', createdAt: daysFromNow(-10), status: 'published' },
  { id: 'rev-3', materialId: 'mat-5', materialName: 'Eucalyptus Wood Chips (G30)', buyerId: 'u-2', buyerName: 'Priya Sharma', supplierId: 'org-5', rating: 5, comment: 'Chip size matched G30 spec. Moisture was within the quoted range.', createdAt: daysFromNow(-22), status: 'published' },
  { id: 'rev-4', materialId: 'mat-3', materialName: 'Paddy Straw Bales (Parali)', buyerId: 'u-2', buyerName: 'Priya Sharma', supplierId: 'org-2', rating: 4, comment: 'Bales were tightly packed. Useful for our co-firing trial in Kanpur.', createdAt: daysFromNow(-12), status: 'published' },
  { id: 'rev-5', materialId: 'mat-6', materialName: 'Organic Biochar Premium', buyerId: 'u-1', buyerName: 'Rahul Mehta', supplierId: 'org-6', rating: 5, comment: 'Lab report matched the listed ash and moisture values.', createdAt: daysFromNow(-6), status: 'published' },
  { id: 'rev-6', materialId: 'mat-4', materialName: 'Bio-CNG Compressed Cascades', buyerId: 'u-8', buyerName: 'Meera Joshi', supplierId: 'org-4', rating: 4, comment: 'Cascade pressure was stable. Documentation for SATAT supply was complete.', createdAt: daysFromNow(-9), status: 'flagged' },
];

export const seedBiogasGuides: BiogasGuide[] = [
  { id: 'bg-1', title: 'Introduction to biogas for Indian industry and farms', category: 'Introduction', summary: 'How anaerobic digestion converts cattle dung, press mud and food waste into usable gas.', body: 'Biogas plants digest organic feedstock in the absence of oxygen. In India, common feedstocks include cattle dung, poultry litter, press mud, food waste and crop residues. The resulting gas can replace LPG, furnace oil or grid power for cooking, heating and captive generation. EcoSource lists digestion feedstocks and connects buyers with installation partners.', image: images.biogas, published: true },
  { id: 'bg-2', title: 'Types of biogas plants', category: 'Plant types', summary: 'Fixed dome, floating drum, prefabricated and industrial CSTR plants.', body: 'Household and farm plants commonly use fixed-dome or floating-drum designs from 1–10 m³. Commercial kitchens and dairies use 25–200 m³ plants. Industrial compressed biogas (CBG) plants use continuous stirred tank reactors and purification to bio-CNG standards such as IS 16087.', image: images.plant, published: true },
  { id: 'bg-3', title: 'Benefits of biogas', category: 'Benefits', summary: 'Fuel savings, slurry fertiliser, methane capture and rural employment.', body: 'A well-run plant reduces purchased fuel, captures methane that would otherwise escape from open dung pits, and produces digestate that can replace part of chemical fertiliser. For factories, biogas and bio-CNG support ESG reporting and coal or furnace-oil substitution.', image: images.energy, published: true },
  { id: 'bg-4', title: 'Plant capacity guidance', category: 'Capacity', summary: 'Match daily feedstock availability to digester volume.', body: 'A 1 m³ domestic plant typically needs about 25 kg of fresh cattle dung per day. A 100 m³ dairy plant may process 2–3 tonnes of dung or mixed organic waste daily. Industrial CBG projects are sized in tonnes per day of feedstock and standard cubic metres of purified gas.', image: images.operations, published: true },
  { id: 'bg-5', title: 'Installation process', category: 'Installation', summary: 'Site survey, civil work, digester erection, piping and commissioning.', body: 'Installation starts with a site survey covering feedstock, water, slurry use and safety setbacks. Civil work follows, then digester and gas holder installation, piping, gas utilisation equipment and commissioning with the first feedstock charge. EcoSource tracks each request through approval and progress updates.', image: images.factory, published: true },
  { id: 'bg-6', title: 'Maintenance guidance', category: 'Maintenance', summary: 'Daily feeding, scum control, leak checks and seasonal care.', body: 'Feed the plant daily at a consistent rate, keep the inlet free of sand and plastic, check gas leaks with soapy water, and remove scum as advised by the installer. In winter, insulate exposed piping in North India. Schedule annual inspection of valves, pressure gauges and slurry outlets.', image: images.hands, published: true },
];

export const seedBiogasRequests: BiogasRequest[] = [
  {
    id: 'BIO-1008', buyerId: 'u-1', customerName: 'Rahul Mehta', email: 'rahul@suryatextiles.in', phone: '+91 98250 44109',
    companyName: 'Surya Textiles Mills Ltd', plantType: 'Industrial CBG', capacity: '8 TPD feedstock', location: 'Surat, Gujarat',
    landInfo: '0.8 acre available beside the effluent treatment area', requirements: 'Need purified gas for boiler blending and slurry handling.',
    status: 'in-progress', progress: 45, assignedTo: 'Kiran Desai, EcoSource Projects',
    updates: [
      { at: daysFromNow(-20), note: 'Request submitted', progress: 5 },
      { at: daysFromNow(-16), note: 'Approved after document review', progress: 15 },
      { at: daysFromNow(-8), note: 'Civil foundation completed', progress: 45 },
    ],
    createdAt: daysFromNow(-20),
  },
  {
    id: 'BIO-1011', buyerId: 'u-2', customerName: 'Priya Sharma', email: 'priya@bharatpackaging.co.in', phone: '+91 94150 22817',
    companyName: 'Bharat Packaging Corp', plantType: 'Commercial kitchen / canteen', capacity: '50 m³', location: 'Kanpur, Uttar Pradesh',
    landInfo: 'Open yard of 40 m × 20 m near the canteen block', requirements: 'Utilise canteen food waste.',
    status: 'under-review', progress: 10, updates: [{ at: daysFromNow(-3), note: 'Request submitted for admin review', progress: 10 }],
    createdAt: daysFromNow(-3),
  },
];

export const seedLeads: Lead[] = [
  { id: 'LEAD-B-1001', type: 'buyer', status: 'new', name: 'Amit Kulkarni', email: 'amit@deccanfoods.in', mobile: '+91 98220 44110', companyName: 'Deccan Foods Pvt Ltd', details: { material: 'Biomass Briquettes', quantity: '200 MT', location: 'Pune, Maharashtra', timeline: 'Within 30 days' }, conversationSummary: 'Buyer looking for briquettes for a Pune food-processing boiler.', consent: true, createdAt: daysFromNow(-2) },
  { id: 'LEAD-S-1002', type: 'supplier', status: 'contacted', name: 'Harpreet Kaur', email: 'harpreet@malwapellet.in', mobile: '+91 98765 22018', companyName: 'Malwa Pellet Works', details: { material: 'Biomass Pellets', capacity: '400 MT/month', location: 'Bathinda, Punjab' }, conversationSummary: 'Supplier interested in listing pellets and completing verification.', consent: true, assignedTo: 'Admin User', createdAt: daysFromNow(-5) },
  { id: 'LEAD-L-1003', type: 'logistics', status: 'qualified', name: 'Naveen Reddy', email: 'naveen@southhaul.in', mobile: '+91 90000 11882', companyName: 'SouthHaul Logistics', details: { locations: 'Hyderabad, Vijayawada, Chennai', capacity: '12 trailers, 25 MT', services: 'Bulk biomass transport' }, conversationSummary: 'Logistics partner covering South India bulk routes.', consent: true, assignedTo: 'Admin User', followUpAt: daysFromNow(2), createdAt: daysFromNow(-7) },
];

export const seedNotifications: AppNotification[] = [
  { id: 'n-1', userId: 'u-1', title: 'Quotation received', body: 'Gujarat Green Fuels Ltd submitted QUO-9002 for RFQ-2041.', link: '/app/quotations', read: false, createdAt: daysFromNow(-1) },
  { id: 'n-2', userId: 'u-1', title: 'Shipment in transit', body: 'Biochar shipment ES-TRK-11044 is in transit to Surat.', link: '/app/shipments/shp-2', read: false, createdAt: daysFromNow(-2) },
  { id: 'n-3', userId: 'u-3', title: 'Counter offer received', body: 'Surya Textiles proposed ₹8,600/MT on QUO-9001.', link: '/app/negotiations/QUO-9001', read: false, createdAt: daysFromNow(-1) },
  { id: 'n-4', userId: 'u-7', title: 'New transport job', body: 'Wood chips job ES-TRK-11051 is available from Hubballi to Kanpur.', link: '/app/logistics/jobs', read: false, createdAt: daysFromNow(-1) },
  { id: 'n-5', userId: 'u-6', title: 'Verification pending', body: 'Kaveri Agri Co-operative is awaiting supplier verification.', link: '/app/admin/verification', read: false, createdAt: daysFromNow(-2) },
  { id: 'n-6', userId: 'u-6', title: 'New buyer lead', body: 'LEAD-B-1001 from Deccan Foods is ready for follow-up.', link: '/app/admin/leads', read: true, createdAt: daysFromNow(-2) },
];

export const seedAudit: AuditEvent[] = [
  { id: 'aud-1', actor: 'Admin User', action: 'Verified supplier', target: 'Punjab Biomass Energy Pvt Ltd', timestamp: daysFromNow(-40), ip: '103.21.58.14' },
  { id: 'aud-2', actor: 'Rahul Mehta', action: 'Created RFQ', target: 'RFQ-2041', timestamp: daysFromNow(-3), ip: '117.192.44.21' },
  { id: 'aud-3', actor: 'Gurpreet Singh', action: 'Submitted quotation', target: 'QUO-9001', timestamp: daysFromNow(-2), ip: '122.161.90.8' },
  { id: 'aud-4', actor: 'Admin User', action: 'Reviewed documents', target: 'Kaveri Agri Co-operative', timestamp: daysFromNow(-2), ip: '103.21.58.14' },
  { id: 'aud-5', actor: 'Vikram Patil', action: 'Updated shipment status', target: 'ES-TRK-11044', timestamp: daysFromNow(-2), ip: '49.36.12.77' },
];

export const seedBuyerActivity: ActivityEvent[] = [
  { id: 'a-1', type: 'rfq-created', label: 'RFQ created', description: 'RFQ-2042 Bagasse feedstock for packaging line was created', timestamp: daysFromNow(-1), actor: 'Priya Sharma' },
  { id: 'a-2', type: 'quotation-received', label: 'Quotation received', description: 'Punjab Biomass Energy Pvt Ltd submitted a quotation for RFQ-2041', timestamp: daysFromNow(-2), actor: 'Punjab Biomass Energy Pvt Ltd' },
  { id: 'a-3', type: 'quotation-received', label: 'Quotation received', description: 'Gujarat Green Fuels Ltd submitted a quotation for RFQ-2041', timestamp: daysFromNow(-1), actor: 'Gujarat Green Fuels Ltd' },
  { id: 'a-4', type: 'negotiation-started', label: 'Negotiation started', description: 'Negotiation opened with Punjab Biomass Energy on QUO-9001', timestamp: daysFromNow(-1), actor: 'Rahul Mehta' },
  { id: 'a-5', type: 'quotation-accepted', label: 'Quotation accepted', description: 'Quotation QUO-9005 from Verdent Organic Inputs was accepted', timestamp: daysFromNow(-7), actor: 'Rahul Mehta' },
  { id: 'a-6', type: 'po-issued', label: 'Purchase order issued', description: 'PO-3021 issued to Verdent Organic Inputs LLP', timestamp: daysFromNow(-7), actor: 'Rahul Mehta' },
  { id: 'a-7', type: 'fulfillment-dispatched', label: 'Fulfillment dispatched', description: 'PO-3018 batch B-002 dispatched from Punjab Biomass Energy', timestamp: daysFromNow(-10), actor: 'Punjab Biomass Energy Pvt Ltd' },
];

export const seedBuyerAttention: AttentionItem[] = [
  { id: 'at-1', kind: 'rfq-deadline', title: 'RFQ-2038 deadline in 2 days', description: 'Paddy straw & wood chips for Kanpur closes soon. 2 responses received.', link: '/app/rfqs', priority: 'high' },
  { id: 'at-2', kind: 'negotiation-response', title: 'Negotiation awaiting supplier response', description: 'Counter offer sent to Punjab Biomass Energy on QUO-9001 1 day ago.', link: '/app/negotiations/QUO-9001', priority: 'high' },
  { id: 'at-3', kind: 'quotation-received', title: '2 new quotations on RFQ-2041', description: 'Punjab Biomass Energy and Gujarat Green Fuels submitted quotes.', link: '/app/quotations', priority: 'medium' },
  { id: 'at-4', kind: 'po-pending', title: 'PO-3025 awaiting supplier acceptance', description: 'Issued to Karnataka Wood Chips 5 days ago.', link: '/app/purchase-orders', priority: 'medium' },
];

export const seedSupplierActivity: ActivityEvent[] = [
  { id: 'sa-1', type: 'rfq-created', label: 'Incoming RFQ', description: 'RFQ-2041 Annual biomass briquette supply received from Surya Textiles Mills', timestamp: daysFromNow(-3), actor: 'Surya Textiles Mills Ltd' },
  { id: 'sa-2', type: 'quotation-received', label: 'Quotation submitted', description: 'QUO-9001 submitted for RFQ-2041', timestamp: daysFromNow(-2), actor: 'Gurpreet Singh' },
  { id: 'sa-3', type: 'negotiation-started', label: 'Counter offer received', description: 'Buyer proposed ₹8,600/MT for 12-month contract', timestamp: daysFromNow(-1), actor: 'Surya Textiles Mills Ltd' },
];

export const seedSupplierAttention: AttentionItem[] = [
  { id: 'sat-1', kind: 'negotiation-response', title: 'Counter offer requires response', description: 'Surya Textiles proposed new terms on QUO-9001. Reply within 48 hours.', link: '/app/negotiations/QUO-9001', priority: 'high' },
  { id: 'sat-2', kind: 'po-acceptance', title: 'PO-3025 requires acceptance', description: 'PO from Bharat Packaging Corp awaiting your acceptance.', link: '/app/supplier/orders', priority: 'high' },
];

export const seedContent: PlatformContent = {
  heroHeadline: 'Powering sustainable supply chains across India',
  heroSubhead: 'Source verified biomass, agri-residue and biogas inputs through one B2B procurement platform.',
  supportEmail: 'care@ecosource.in',
  supportPhone: '+91 22 4000 2180',
};

export function createSeed() {
  return {
    users: structuredClone(seedUsers),
    organizations: structuredClone(seedOrganizations),
    materials: structuredClone(seedMaterials),
    categories: structuredClone(seedCategories),
    rfqs: structuredClone(seedRFQs),
    quotations: structuredClone(seedQuotations),
    purchaseOrders: structuredClone(seedPurchaseOrders),
    negotiations: structuredClone(seedNegotiations),
    payments: structuredClone(seedPayments),
    shipments: structuredClone(seedShipments),
    reviews: structuredClone(seedReviews),
    biogasGuides: structuredClone(seedBiogasGuides),
    biogasRequests: structuredClone(seedBiogasRequests),
    leads: structuredClone(seedLeads),
    notifications: structuredClone(seedNotifications),
    audit: structuredClone(seedAudit),
    conversations: [] as import('@/types').ChatConversation[],
    otpSessions: [] as import('@/types').OtpSession[],
    compare: {} as Record<string, string[]>,
    content: structuredClone(seedContent),
    buyerActivity: structuredClone(seedBuyerActivity),
    buyerAttention: structuredClone(seedBuyerAttention),
    supplierActivity: structuredClone(seedSupplierActivity),
    supplierAttention: structuredClone(seedSupplierAttention),
  };
}

export type DemoDB = ReturnType<typeof createSeed>;
