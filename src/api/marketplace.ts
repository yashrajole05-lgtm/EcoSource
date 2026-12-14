import type { Material, Organization, MaterialQuery } from '@/types';
import { listMaterials, getMaterial, listSuppliers, getSupplier, listSupplierMaterials } from '@/data/store';

export type { MaterialQuery };

export async function fetchMaterials(query?: MaterialQuery): Promise<Material[]> {
  return listMaterials(query);
}

export async function fetchMaterial(id: string): Promise<Material | undefined> {
  return getMaterial(id);
}

export async function fetchSuppliers(): Promise<Organization[]> {
  return listSuppliers();
}

export async function fetchSupplier(id: string): Promise<Organization | undefined> {
  return getSupplier(id);
}

export async function fetchSupplierMaterials(supplierId: string): Promise<Material[]> {
  return listSupplierMaterials(supplierId);
}
