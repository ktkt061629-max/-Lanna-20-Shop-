import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Sparkles, Grid } from 'lucide-react';

const shortcuts = [
  { icon: Star, label: 'สินค้าขายดี', link: '/products?filter=bestseller', color: 'from-amber-400 to-orange-500' },
  { icon: Sparkles, label: 'สินค้าใหม่', link: '/products?filter=new', color: 'from-emerald-400 to-teal-500' },
  { icon: Grid, label: 'หมวดหมู่ทั้งหมด', link: '/categories', color: 'from-violet-400 to-purple-500' },
];

const ShortcutMenu: React.FC = () => {
  return (
    <div className="container mx-auto py-8">
      <div className="grid grid-cols-3 gap-4">
        {shortcuts.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              to={item.link}
              className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-card hover:shadow-md transition-all group"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                <Icon className="h-7 w-7 text-white" />
              </div>
              <span className="font-medium text-sm text-foreground">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default ShortcutMenu;
