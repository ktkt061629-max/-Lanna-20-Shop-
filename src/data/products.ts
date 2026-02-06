import { Product, Category } from '@/types/product';

import ladle from '@/assets/products/ladle.jpg';
import spatula from '@/assets/products/spatula.jpg';
import stainless from '@/assets/products/stainless.jpg';
import plasticcup from '@/assets/products/plasticcup.jpg';
import dishsponge from '@/assets/products/dishsponge.jpg';

import habger2 from '@/assets/products/habger2.jpg';
import smallbin from '@/assets/products/smallbin.jpg';
import bagroll from '@/assets/products/bagroll.jpg';
import tissue from '@/assets/products/tissue.jpg';
import basket from '@/assets/products/basket.jpg';

import ball from '@/assets/products/ball.jpg';
import toy from '@/assets/products/toy.jpg';
import plasticine from '@/assets/products/plasticine.jpg';
import blocks from '@/assets/products/blocks.jpg';
import clay from '@/assets/products/clay.jpg';

import A4 from '@/assets/products/A4.jpg';
import eraser from '@/assets/products/eraser.jpg';
import sharpener from '@/assets/products/sharpener.jpg';
import glue from '@/assets/products/glue.jpg';
import tape2 from '@/assets/products/tape2.jpg';

import toothbrush from '@/assets/products/toothbrush.jpg';
import barsoap from '@/assets/products/barsoap.jpg';
import bathroombasket from '@/assets/products/bathroombasket.jpg';
import cleaner from '@/assets/products/cleaner.jpg';
import cap from '@/assets/products/cap.jpg';

import c from '@/assets/products/c.jpg';
import ear from '@/assets/products/ear.jpg';
import stand from '@/assets/products/stand.jpg';
import led from '@/assets/products/led.jpg';
import aaa from '@/assets/products/aaa.jpg';


export const categories: Category[] = [
  { id: 'home', name: 'ของใช้ภายในบ้าน', icon: '🏠', image: ladle, productCount: 5 },
  { id: 'bathroom', name: 'อุปกรณ์ห้องน้ำ', icon: '🚿', image: ladle, productCount: 5 },
  { id: 'kids', name: 'ของใช้เด็ก / ของเล่น', icon: '🧸', image: ladle, productCount: 5 },
  { id: 'kitchen', name: 'อุปกรณ์ครัว', icon: '🍳', image: ladle, productCount: 5 },
  { id: 'stationery', name: 'เครื่องเขียน', icon: '✏️', image: ladle, productCount: 5 },
  { id: 'electronics', name: 'เครื่องใช้ไฟฟ้าขนาดเล็ก', icon: '🔌', image: '/placeholder.svg', productCount: 5 },
];

export const products: Product[] = [
  // ===== อุปกรณ์ครัว (kitchen) - 15 ชิ้น =====
  {
    id: '1',
    name: 'ฟองน้ำล้างจาน',
    price: 25,
    image: dishsponge ,
    category: 'kitchen',
    description: 'ฟองน้ำล้างจานคุณภาพสูง ทนทาน ใช้งานได้นาน',
    stock: 50,
    badge: 'bestseller',
    rating: 4.8,
    reviews: 124,
  },
  {
    id: '2',
    name: 'แก้วพลาสติกใส',
    price: 25,
    image: plasticcup,
    category: 'kitchen',
    description: 'แก้วพลาสติกใสขนาด แข็งแรง ทนทาน',
    stock: 100,
    badge: 'new',
    rating: 4.5,
    reviews: 89,
  },
  {
    id: '3',
    name: 'ช้อนส้อมสแตนเลส',
    price: 25,
    image: stainless,
    category: 'kitchen',
    description: 'ช้อนส้อมสแตนเลสเกรดอาหาร ปลอดภัย ไม่เป็นสนิม',
    stock: 80,
    badge: 'bestseller',
    rating: 4.9,
    reviews: 156,
  },
  
  {
    id: '4',
    name: 'ตะหลิว',
    price: 20,
    image: spatula,
    category: 'kitchen',
    description: 'ตะหลิว ด้ามจับกระชับมือ',
    stock: 60,
    rating: 4.4,
    reviews: 67,
  },
  {
    id: '5',
    name: 'ทัพพี',
    price: 25,
    image: ladle,
    category: 'kitchen',
    description: 'ทัพพี ใช้งานสะดวก',
    stock: 55,
    rating: 4.5,
    reviews: 72,
  },
 
  // ===== ของใช้ภายในบ้าน (home) - 15 ชิ้น =====
  {
    id: '6',
    name: 'ไม้แขวนเสื้อ',
    price: 25,
    image: habger2,
    category: 'home',
    description: 'ไม้แขวนเสื้อพลาสติกคุณภาพดี แข็งแรง',
    stock: 60,
    badge: 'bestseller',
    rating: 4.6,
    reviews: 78,
  },
  {
    id: '7',
    name: 'ถังขยะเล็ก',
    price: 30,
    image: smallbin,
    category: 'home',
    description: 'ถังขยะเล็ก กะทัดรัด',
    stock: 70,
    badge: 'bestseller',
    rating: 4.8,
    reviews: 201,
  },
  {
    id: '8',
    name: 'ถุงขยะม้วน',
    price: 22,
    image: bagroll,
    category: 'home',
    description: 'ถุงขยะม้วนหนา ไม่ขาดง่าย',
    stock: 150,
    rating: 4.5,
    reviews: 112,
  },
  {
    id: '9',
    name: 'ทิชชู่ม้วน',
    price: 25,
    image: tissue,
    category: 'home',
    description: 'ทิชชู่ม้วน 6 ม้วน',
    stock: 80,
    rating: 4.4,
    reviews: 67,
  },
  {
    id: '10',
    name: 'ตะกร้าใส่ของ',
    price: 25,
    image: basket,
    category: 'home',
    description: 'ตะกร้าใส่ของ แข็งแรง ทนทาน',
    stock: 45,
    badge: 'new',
    rating: 4.6,
    reviews: 89,
  },
  

  // ===== อุปกรณ์ห้องน้ำ (bathroom) - 12 ชิ้น =====
  {
    id: '11',
    name: 'แปรงสีฟันขนนุ่ม',
    price: 20,
    image: toothbrush,
    category: 'bathroom',
    description: 'แปรงสีฟันขนนุ่มพิเศษ ดีต่อเหงือก',
    stock: 150,
    badge: 'bestseller',
    rating: 4.4,
    reviews: 92,
  },
  {
    id: '12',
    name: 'สบู่',
    price: 25,
    image: barsoap,
    category: 'bathroom',
    description: 'สบู่ ผิวสวยกระจ่างใส',
    stock: 85,
    rating: 4.4,
    reviews: 56,
  },
  {
    id: '13',
    name: 'ตะกร้าแขวน',
    price: 25,
    image: bathroombasket,
    category: 'bathroom',
    description: 'ตะกร้าแขวน พร้อมกระจก',
    stock: 60,
    rating: 4.5,
    reviews: 78,
  },
  {
    id: '14',
    name: 'น้ำยาล้างห้องน้ำ',
    price: 20,
    image: cleaner,
    category: 'bathroom',
    description: 'น้ำยาล้างห้องน้ำ ขจัดคราบและสิ่งสกปรก',
    stock: 70,
    rating: 4.6,
    reviews: 88,
  },
  {
    id: '15',
    name: 'หมวกคลุมอาบน้ำ',
    price: 20,
    image: cap,
    category: 'bathroom',
    description: 'หมวกคลุมอาบน้ำ',
    stock: 75,
    badge: 'new',
    rating: 4.3,
    reviews: 45,
  },
  

  // ===== ของใช้เด็ก / ของเล่น (kids) - 12 ชิ้น =====
  
  {
    id: '16',
    name: 'ลูกบอลพลาสติก',
    price: 20,
    image: ball,
    category: 'kids',
    description: 'ลูกบอลพลาสติกสีสันสดใส เบา ปลอดภัย',
    stock: 80,
    rating: 4.5,
    reviews: 67,
  },
  
  {
    id: '17',
    name: 'รถของเล่น',
    price: 20,
    image: toy,
    category: 'kids',
    description: 'รถของเล่นพลาสติกหลายแบบ',
    stock: 70,
    rating: 4.4,
    reviews: 78,
  },
  
  {
    id: '18',
    name: 'ดินน้ำมัน',
    price: 5,
    image: plasticine,
    category: 'kids',
    description: 'ดินน้ำมันสำหรับเด็ก นุ่มปั้นง่าย',
    stock: 75,
    rating: 4.5,
    reviews: 86,
  },
  
  {
    id: '19',
    name: 'ของเล่นต่อบล็อก',
    price: 20,
    image: blocks,
    category: 'kids',
    description: 'ของเล่นต่อบล็อก เสริมจินตนาการ',
    stock: 45,
    rating: 4.8,
    reviews: 134,
  },
  
  {
    id: '20',
    name: 'ดินเบา',
    price: 20,
    image: clay,
    category: 'kids',
    description: 'เนื้อดินนุ่ม เบา ปั้นง่าย ไม่ติดมือ',
    stock: 70,
    rating: 4.3,
    reviews: 42,
  },

  // ===== เครื่องเขียน (stationery) - 12 ชิ้น =====
  {
    id: '21',
    name: 'A4',
    price: 25,
    image: A4,
    category: 'stationery',
    description: 'ใช้สำหรับงานพิมพ์ งานเขียน เอกสารทั่วไป',
    stock: 90,
    badge: 'bestseller',
    rating: 4.5,
    reviews: 67,
  },
  
  {
    id: '22',
    name: 'ยางลบ 4 ก้อน',
    price: 20,
    image: eraser,
    category: 'stationery',
    description: 'ยางลบคุณภาพดี ลบสะอาด ไม่ทิ้งคราบ',
    stock: 150,
    rating: 4.5,
    reviews: 84,
  },
  {
    id: '23',
    name: 'กบเหลาดินสอ',
    price: 15,
    image: sharpener,
    category: 'stationery',
    description: 'กบเหลาดินสอคม เหลาง่าย',
    stock: 110,
    badge: 'bestseller',
    rating: 4.6,
    reviews: 98,
  },
  {
    id: '24',
    name: 'กาวแท่ง',
    price: 20,
    image: glue,
    category: 'stationery',
    description: 'กาวแท่งติดแน่น แห้งเร็ว',
    stock: 85,
    rating: 4.4,
    reviews: 64,
  },
  {
    id: '25',
    name: 'เทปกาวใส',
    price: 25,
    image: tape2,
    category: 'stationery',
    description: 'เทปกาวใสคุณภาพดี ติดแน่น',
    stock: 95,
    rating: 4.5,
    reviews: 78,
  },


  // ===== เครื่องใช้ไฟฟ้าขนาดเล็ก (electronics) - 10 ชิ้น =====
  {
    id: '26',
    name: 'สายชาร์จ USB Type-C',
    price: 25,
    image: c,
    category: 'electronics',
    description: 'สายชาร์จ Type-C to Type-C ',
    stock: 55,
    badge: 'bestseller',
    rating: 4.6,
    reviews: 134,
  },
  {
    id: '27',
    name: 'หูฟังแบบมีสาย',
    price: 25,
    image: ear,
    category: 'electronics',
    description: 'หูฟังแบบมีสาย เสียงดี',
    stock: 45,
    badge: 'new',
    rating: 4.4,
    reviews: 78,
  },
  {
    id: '28',
    name: 'ที่วางมือถือ',
    price: 20,
    image: stand,
    category: 'electronics',
    description: 'ที่วางมือถือ ปรับมุมได้',
    stock: 60,
    rating: 4.6,
    reviews: 94,
  },
  {
    id: '29',
    name: 'ไฟ LED',
    price: 25,
    image: led,
    category: 'electronics',
    description: 'ไฟ LED  พกพาสะดวก',
    stock: 50,
    badge: 'new',
    rating: 4.6,
    reviews: 72,
  },
  {
    id: '30',
    name: 'ถ่าน AAA',
    price: 25,
    image: aaa,
    category: 'electronics',
    description: 'เหมาะกับรีโมต นาฬิกา และอุปกรณ์อิเล็กทรอนิกส์ทั่วไป',
    stock: 50,
    badge: 'new',
    rating: 4.6,
    reviews: 72,
  },
  
];

export const getBestSellers = () => products.filter(p => p.badge === 'bestseller');
export const getNewArrivals = () => products.filter(p => p.badge === 'new');
export const getPromoProducts = () => products.filter(p => p.badge === 'promo');
export const getProductsByCategory = (categoryId: string) => products.filter(p => p.category === categoryId);
export const getProductById = (id: string) => products.find(p => p.id === id);
