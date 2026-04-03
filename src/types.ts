export interface Gift {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export interface QuizData {
  recipient: string;
  occasion: string;
  emotion: string;
  budget: string;
  timeline: string;
}

export interface ShippingInfo {
  fullName: string;
  address: string;
  city: string;
  zipCode: string;
  country: string;
  phone: string;
}
