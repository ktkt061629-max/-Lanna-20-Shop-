import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { categories } from '@/data/products';

const CategorySection: React.FC = () => {
  return (
    <section className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
          <span className="text-2xl">📚</span>
          หมวดหมู่ยอดนิยม
        </h2>
        <Link to="/categories">
          <Button variant="ghost" className="text-primary hover:text-primary/80">
            ดูทั้งหมด
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${category.id}`}
            className="group"
          >
            <div className="card-product p-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-secondary flex items-center justify-center text-3xl mb-3 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="font-medium text-sm text-foreground">{category.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{category.productCount} สินค้า</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
