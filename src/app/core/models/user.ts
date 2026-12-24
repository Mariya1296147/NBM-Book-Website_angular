
export interface User {
  id?: number;

  fullName: string;
  email: string;
  phone?: string;

  password?: string;

  profileImage?: string;

  role: 'CUSTOMER' | 'ADMIN';

  isActive: boolean;
  isEmailVerified?: boolean;

  createdAt?: string;
  updatedAt?: string;
}
