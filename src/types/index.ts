// ========================================
// TypeScript Type Definitions
// 2025 E-Commerce Store
// ========================================

// 상품 타입
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number; // 할인 전 가격
  images: string[];
  category: string;
  tags: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  badge?: 'NEW' | 'HOT' | 'SALE' | 'LIMITED';
  createdAt: string;
}

// 장바구니 아이템
export interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions?: ProductOption[];
}

// 상품 옵션
export interface ProductOption {
  type: 'color' | 'size' | 'custom';
  name: string;
  value: string;
  priceModifier?: number;
}

// 찜하기 아이템
export interface WishlistItem {
  productId: string;
  addedAt: string;
}

// 사용자 정보
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// 리뷰
export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  content: string;
  images?: string[];
  createdAt: string;
  helpful: number;
}

// 카테고리
export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  productCount: number;
}

// 주문
export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  createdAt: string;
}

// 주소
export interface Address {
  name: string;
  phone: string;
  zipCode: string;
  address1: string;
  address2?: string;
}

// API 응답
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 페이지네이션
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// 상품 목록 응답
export interface ProductListResponse {
  products: Product[];
  pagination: Pagination;
}
