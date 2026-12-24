
export interface Address {
  id?: number;

  userId: number;

  fullName: string;
  phone: string;

  addressLine: string;
  city: string;
  district: string;
  postalCode?: string;
  country: string;

  addressType?: 'HOME' | 'OFFICE' | 'OTHER';

  isDefault: boolean;

  createdAt?: string;
  updatedAt?: string;
}
