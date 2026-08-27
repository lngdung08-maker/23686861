import {
  PRICE_MULTIPLIER,
} from '@constants/student';

export type CategoryId =
  | 'all'
  | 'food'
  | 'drink'
  | 'study';

export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: CategoryId;
};

const API_URL =
  'https://fakestoreapi.com/products?limit=8';

function getCategory(
  category: string,
): CategoryId {
  if (category === 'clothing') {
    return 'study';
  }

  if (category === 'jewel') {
    return 'drink';
  }

  return 'food';
}

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(
      'Không thể tải dữ liệu món',
    );
  }

  const data = await response.json();

  return data.map((item: any) => ({
    id: item.id,
    title: item.title,
    price: Math.round(
      item.price * PRICE_MULTIPLIER,
    ),
    image: item.image,
    category: getCategory(item.category),
  }));
}