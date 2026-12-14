const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  hero: u('photo-1500382017468-9049fed747ef', 1800),
  fields: u('photo-1464226184884-fa280b87c399', 1400),
  harvest: u('photo-1625246333195-78d9c38ad449', 1400),
  straw: u('photo-1500595046743-cd271d694d30', 1200),
  wood: u('photo-1441974231531-c6227db76b6e', 1200),
  logs: u('photo-1542601906990-b4d3fb778b09', 1200),
  warehouse: u('photo-1586528116311-ad8dd3c8310d', 1400),
  factory: u('photo-1565793298595-6a879b1d9492', 1400),
  industrial: u('photo-1581091226825-a6a2a5aee158', 1400),
  truck: u('photo-1601584115197-04ecc0da31d7', 1400),
  logistics: u('photo-1586528116493-a029325540fa', 1400),
  energy: u('photo-1473341304170-971dccb5ac1e', 1400),
  solar: u('photo-1509391366360-2e959784a276', 1200),
  compost: u('photo-1416879595882-3373a0480b5b', 1200),
  soil: u('photo-1416879595882-3373a0480b5b', 1200),
  rice: u('photo-1536304993881-ff6e9eefa2a6', 1200),
  farm: u('photo-1625246333195-78d9c38ad449', 1200),
  forest: u('photo-1448375240586-882707db888b', 1400),
  pellets: u('photo-1611273426858-450d8e3c9fce', 1200),
  plant: u('photo-1466611653911-95081537e5b7', 1400),
  mill: u('photo-1513828583688-c52646db42da', 1200),
  packaging: u('photo-1607344645866-009c320b63e0', 1200),
  textile: u('photo-1558171813-4c088753af8f', 1200),
  sugarcane: u('photo-1595855759920-86582396756a', 1200),
  coconut: u('photo-1580984969071-a8da5656c2fb', 1200),
  hands: u('photo-1466692476866-aef1dfb1e735', 1200),
  biogas: u('photo-1497435334941-8c899ee9e8e9', 1400),
  operations: u('photo-1581094794329-c8112a89af12', 1400),
};

export const categoryImages: Record<string, string> = {
  'Biomass Briquettes': images.logs,
  'Biomass Pellets': images.pellets,
  'Agricultural Residue': images.straw,
  'Wood Chips': images.wood,
  'Biomass Raw Materials': images.rice,
  'Organic Waste': images.compost,
  'Biogas-Related Materials': images.biogas,
  Biomass: images.logs,
  Bagasse: images.sugarcane,
  'Wood Pellets': images.pellets,
  'Agricultural Residues': images.harvest,
  Biofuels: images.energy,
  'Organic Materials': images.compost,
};

export const materialImages: Record<string, string[]> = {
  'mat-1': [images.logs, images.factory, images.warehouse],
  'mat-2': [images.sugarcane, images.harvest, images.warehouse],
  'mat-3': [images.straw, images.rice, images.fields],
  'mat-4': [images.biogas, images.energy, images.plant],
  'mat-5': [images.wood, images.forest, images.logs],
  'mat-6': [images.compost, images.soil, images.hands],
  'mat-7': [images.harvest, images.fields, images.straw],
  'mat-8': [images.pellets, images.warehouse, images.factory],
  'mat-9': [images.energy, images.industrial, images.plant],
  'mat-10': [images.compost, images.hands, images.soil],
  'mat-11': [images.coconut, images.harvest, images.warehouse],
  'mat-12': [images.rice, images.mill, images.warehouse],
};

export function imagesForMaterial(id: string, category?: string): string[] {
  if (materialImages[id]) return materialImages[id];
  const fallback = (category && categoryImages[category]) || images.warehouse;
  return [fallback, images.factory, images.warehouse];
}

export const supplierImages: Record<string, string> = {
  'org-1': images.factory,
  'org-2': images.harvest,
  'org-3': images.rice,
  'org-4': images.energy,
  'org-5': images.forest,
  'org-6': images.compost,
  'org-9': images.truck,
  'org-10': images.logistics,
};
