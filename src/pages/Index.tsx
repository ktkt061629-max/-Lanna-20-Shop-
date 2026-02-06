import React from 'react';
import Layout from '@/components/layout/Layout';
import ShortcutMenu from '@/components/home/ShortcutMenu';
import ProductSection from '@/components/home/ProductSection';
import CategorySection from '@/components/home/CategorySection';
import { getBestSellers, getNewArrivals } from '@/data/products';

const Index: React.FC = () => {
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();

  return (
    <Layout>
      {/* Shortcut Menu */}
      <ShortcutMenu />

      {/* Best Sellers */}
      <ProductSection
        title="สินค้าขายดี"
        icon="🔥"
        products={bestSellers}
        viewAllLink="/products?filter=bestseller"
      />

      {/* New Arrivals */}
      <ProductSection
        title="สินค้าเข้าใหม่"
        icon="🆕"
        products={newArrivals}
        viewAllLink="/products?filter=new"
      />

      {/* Categories */}
      <CategorySection />

      {/* Features Section */}
      <section className="container mx-auto py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: '🏪', title: 'รับสินค้าที่ร้าน', desc: 'สะดวก รวดเร็ว' },
            { icon: '💯', title: 'สินค้าคุณภาพ', desc: 'คัดสรรมาอย่างดี' },
            { icon: '💰', title: 'ราคาประหยัด', desc: 'เริ่มต้นเพียง 20 บาท' },
            { icon: '🔄', title: 'เปลี่ยนสินค้าได้', desc: 'ภายใน 7 วัน' },
          ].map((feature) => (
            <div key={feature.title} className="flex items-center gap-4 p-4 bg-card rounded-xl shadow-card">
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-2xl flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Index;
