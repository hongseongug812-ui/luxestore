'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, Sparkles, Zap, Gift, ChevronDown,
  Play, Crown,
  Truck, Shield, RotateCcw
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/commerce/ProductCard';
import { Section } from '@/components/layout/BentoGrid';
import { PersonalizedRecommendations, RecentlyViewedSection } from '@/components/commerce/PersonalizedRecommendations';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

// Category 타입 정의
interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
}

// ========================================
// Premium Homepage 2025
// 세련된 첫인상 + 프리미엄 경험
// ========================================

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const { scrollY } = useScroll();

  // Parallax effects
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 1.1]);
  const heroY = useTransform(scrollY, [0, 400], [0, 100]);

  // Fetch data from Backend API
  useEffect(() => {
    async function fetchData() {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch(`${API_URL}/api/products`),
          fetch(`${API_URL}/api/categories`),
        ]);

        if (productsRes.ok) {
          const productsData = await productsRes.json();
          if (productsData.success && productsData.data?.products) {
            setProducts(productsData.data.products);
          }
        }

        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json();
          if (categoriesData.success && categoriesData.data) {
            setCategories(categoriesData.data);
          }
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const featuredProducts = products.slice(0, 4);
  const newProducts = products.filter((p: Product) => p.badge === 'NEW');
  const saleProducts = products.filter((p: Product) => p.badge === 'SALE' || p.badge === 'LIMITED');

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Hero Section - Immersive Fullscreen */}
      <section className="relative h-[100vh] min-h-[600px] overflow-hidden">
        {/* Background Slides */}
        <motion.div
          style={{ scale: heroScale, y: heroY }}
          className="absolute inset-0"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <Image
                src={heroSlides[currentSlide].image}
                alt=""
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-4xl"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6"
            >
              <Crown className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-white">2025 NEW COLLECTION</span>
            </motion.div>

            {/* Main Title */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="block"
              >
                <span className="text-primary">LUXE</span> STORE
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="block text-2xl md:text-3xl lg:text-4xl font-light mt-4 text-white/80"
              >
                Elevate Your Style
              </motion.span>
            </h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl mx-auto"
            >
              당신만을 위한 프리미엄 라이프스타일.
              <br className="hidden md:block" />
              세련된 디자인과 최고급 품질의 만남.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/products">
                <Button size="lg" className="group px-8">
                  컬렉션 둘러보기
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/video">
                <Button variant="outline" size="lg" className="bg-white/10 border-white/30 text-white hover:bg-white/20 px-8">
                  <Play className="w-5 h-5 mr-2" />
                  브랜드 스토리
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Slide Indicators */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={cn(
                  'w-12 h-1 rounded-full transition-all',
                  idx === currentSlide
                    ? 'bg-primary'
                    : 'bg-white/30 hover:bg-white/50'
                )}
              />
            ))}
          </div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <ChevronDown className="w-6 h-6 text-white/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* Floating Benefits Bar */}
      <section className="relative z-20 -mt-12">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-card/80 backdrop-blur-xl border border-border rounded-2xl shadow-2xl"
          >
            <BenefitItem icon={<Truck />} title="무료 배송" desc="50,000원 이상" />
            <BenefitItem icon={<Gift />} title="첫 구매 15%" desc="신규 회원 혜택" />
            <BenefitItem icon={<RotateCcw />} title="14일 교환/반품" desc="무료 반품" />
            <BenefitItem icon={<Shield />} title="정품 100%" desc="품질 보증" />
          </motion.div>
        </div>
      </section>

      {/* Categories - Premium Grid */}
      <Section title="카테고리" subtitle="당신의 스타일을 찾아보세요" className="pt-24">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={`/products?category=${category.slug}`}
                className="group flex flex-col items-center gap-3 p-6 rounded-2xl bg-gradient-to-b from-card to-card/50 border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <span className="text-4xl transform group-hover:scale-125 transition-transform duration-300">
                  {category.icon}
                </span>
                <span className="text-sm font-medium">{category.name}</span>
                <span className="text-xs text-foreground-muted">{category.productCount}개</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Featured Products - Showcase */}
      <Section
        title="이번 시즌 PICK"
        subtitle="LUXE 에디터가 엄선한 베스트 아이템"
        action={
          <Link href="/products">
            <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              전체 보기
            </Button>
          </Link>
        }
        className="bg-gradient-to-b from-transparent via-primary/5 to-transparent"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} priority={index < 2} />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Personalized Recommendations */}
      {!isLoading && <PersonalizedRecommendations />}

      {/* Recently Viewed */}
      {!isLoading && <RecentlyViewedSection />}

      {/* Lookbook Banner */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80"
            alt=""
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-lg"
          >
            <span className="inline-block px-3 py-1 bg-primary text-background text-xs font-bold rounded-full mb-4">
              2025 LOOKBOOK
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              New Season,<br />New Style
            </h2>
            <p className="text-foreground-muted mb-8">
              올 시즌 가장 주목받는 트렌드와 스타일링 팁을 확인하세요.
              프리미엄 라이프스타일의 새로운 기준을 제시합니다.
            </p>
            <Link href="/video">
              <Button size="lg">
                룩북 보기
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* New Arrivals */}
      {newProducts.length > 0 && (
        <Section title="신상품" subtitle="방금 입고된 따끈따끈한 아이템">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {newProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      {/* Flash Sale Banner */}
      <section className="py-16 bg-gradient-to-r from-red-600 via-red-500 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6"
            >
              <Zap className="w-5 h-5 text-yellow-300 fill-yellow-300" />
              <span className="text-white font-bold">FLASH SALE</span>
              <Zap className="w-5 h-5 text-yellow-300 fill-yellow-300" />
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
              최대 <span className="text-yellow-300">50%</span> OFF
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              한정 수량 · 한정 시간 · 지금이 찬스!
            </p>

            {/* Countdown Timer */}
            <CountdownTimer />

            <div className="mt-8">
              <Link href="/products?filter=sale">
                <Button size="lg" className="bg-white text-red-600 hover:bg-yellow-300 hover:text-red-700 px-12">
                  할인 상품 보기
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sale Products */}
      {saleProducts.length > 0 && (
        <Section title="특가 상품" subtitle="놓치면 후회할 한정 특가">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {saleProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      {/* Newsletter + App Download */}
      <section className="py-20 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              특별한 혜택을 놓치지 마세요
            </h2>
            <p className="text-foreground-muted mb-8">
              뉴스레터를 구독하고 신상품 소식과 독점 할인 혜택을 가장 먼저 받아보세요.
            </p>

            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8">
              <input
                type="email"
                placeholder="이메일 주소를 입력하세요"
                className="flex-1 px-5 py-4 bg-card border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
              />
              <Button size="lg" className="px-8">
                구독하기
              </Button>
            </form>

            <p className="text-sm text-foreground-muted">
              구독 시 <span className="text-primary font-bold">10% 할인 쿠폰</span>을 드립니다!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Premium Footer */}
      <footer className="bg-card border-t border-border py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="text-2xl font-bold">
                <span className="text-primary">LUXE</span>STORE
              </Link>
              <p className="text-sm text-foreground-muted mt-4">
                2025 트렌드를 선도하는<br />프리미엄 라이프스타일 브랜드
              </p>
            </div>

            <FooterColumn title="쇼핑하기">
              <FooterLink href="/products">전체 상품</FooterLink>
              <FooterLink href="/products?filter=new">신상품</FooterLink>
              <FooterLink href="/products?filter=sale">세일</FooterLink>
              <FooterLink href="/products?filter=best">베스트</FooterLink>
            </FooterColumn>

            <FooterColumn title="고객센터">
              <FooterLink href="/faq">FAQ</FooterLink>
              <FooterLink href="/contact">1:1 문의</FooterLink>
              <FooterLink href="#">배송 조회</FooterLink>
              <FooterLink href="#">반품/교환</FooterLink>
            </FooterColumn>

            <FooterColumn title="회사 정보">
              <FooterLink href="#">회사 소개</FooterLink>
              <FooterLink href="#">채용 안내</FooterLink>
              <FooterLink href="#">제휴 문의</FooterLink>
              <FooterLink href="#">공지사항</FooterLink>
            </FooterColumn>

            <FooterColumn title="정책">
              <FooterLink href="#">이용약관</FooterLink>
              <FooterLink href="#">개인정보처리방침</FooterLink>
              <FooterLink href="#">청소년보호정책</FooterLink>
            </FooterColumn>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-foreground-muted">
              © 2025 LUXE STORE. All rights reserved.
            </p>
            <div className="flex gap-4">
              <SocialIcon>📸</SocialIcon>
              <SocialIcon>▶️</SocialIcon>
              <SocialIcon>💬</SocialIcon>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ========================================
// Hero Slides Data
// ========================================

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80',
    title: 'Winter Collection',
  },
  {
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&q=80',
    title: 'Premium Style',
  },
  {
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',
    title: 'Luxury Items',
  },
];

// ========================================
// Benefit Item Component
// ========================================

function BenefitItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-3 p-2">
      <div className="p-2 bg-primary/10 rounded-lg text-primary">
        {icon}
      </div>
      <div>
        <p className="font-medium text-sm">{title}</p>
        <p className="text-xs text-foreground-muted">{desc}</p>
      </div>
    </div>
  );
}

// ========================================
// Countdown Timer Component
// ========================================

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const newSeconds = prev.seconds - 1;
        if (newSeconds >= 0) return { ...prev, seconds: newSeconds };

        const newMinutes = prev.minutes - 1;
        if (newMinutes >= 0) return { ...prev, minutes: newMinutes, seconds: 59 };

        const newHours = prev.hours - 1;
        if (newHours >= 0) return { hours: newHours, minutes: 59, seconds: 59 };

        return { hours: 23, minutes: 59, seconds: 59 }; // Reset
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-center gap-4">
      {[
        { value: timeLeft.hours, label: '시간' },
        { value: timeLeft.minutes, label: '분' },
        { value: timeLeft.seconds, label: '초' },
      ].map((item) => (
        <div key={item.label} className="bg-white/20 backdrop-blur-sm rounded-xl p-4 min-w-[80px]">
          <p className="text-3xl md:text-4xl font-bold text-white">
            {String(item.value).padStart(2, '0')}
          </p>
          <p className="text-white/70 text-sm">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

// ========================================
// Footer Components
// ========================================

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-bold mb-4">{title}</h3>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-foreground-muted hover:text-foreground transition-colors">
        {children}
      </Link>
    </li>
  );
}

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <button className="w-10 h-10 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-background transition-colors">
      {children}
    </button>
  );
}
