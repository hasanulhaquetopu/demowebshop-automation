/** Generates unique, dynamic test data so every run uses a fresh customer. */
export interface Customer {
  gender: 'male' | 'female';
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface Address {
  country: string;
  city: string;
  address1: string;
  zip: string;
  phone: string;
}

const firstNames = ['Arif', 'Nadia', 'Rafi', 'Sadia', 'Tanvir', 'Mitu', 'Imran', 'Farzana'];
const lastNames = ['Rahman', 'Hossain', 'Ahmed', 'Islam', 'Karim', 'Chowdhury'];
const pick = <T>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

export function uniqueId(): string {
  return `${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

export function newCustomer(): Customer {
  const firstName = pick(firstNames);
  const lastName = pick(lastNames);
  return {
    gender: Math.random() > 0.5 ? 'male' : 'female',
    firstName,
    lastName,
    email: `${firstName}.${lastName}.${uniqueId()}@mailinator.com`.toLowerCase(),
    password: `Qa@${uniqueId().slice(-6)}`,
  };
}

export function newAddress(): Address {
  return {
    country: 'Bangladesh',
    city: 'Dhaka',
    address1: `House ${Math.floor(Math.random() * 90) + 10}, Road ${Math.floor(Math.random() * 20) + 1}, Banani`,
    zip: '1213',
    phone: `+8801${Math.floor(100000000 + Math.random() * 899999999)}`,
  };
}
