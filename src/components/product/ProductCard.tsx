import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';
import { toast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "เพิ่มลงตะกร้าแล้ว",
      description: `${product.name} x 1`,
    });
  };

  const getBadgeClass = () => {
    switch (product.badge) {
      case 'bestseller':
        return 'badge-bestseller';
      case 'new':
        return 'badge-new';
      case 'promo':
        return 'badge-promo';
      default:
        return '';
    }
  };

  const getBadgeText = () => {
    switch (product.badge) {
      case 'bestseller':
        return '🔥 ขายดี';
      case 'new':
        return '🆕 ใหม่';
      case 'promo':
        return '🎁 โปร';
      default:
        return '';
    }
  };

  return (
    <Link to={`/product/${product.id}`} className="block">
      <div className="card-product group">
        {/* Image Container */}
        <div className="relative aspect-square bg-secondary overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {/* Badge */}
          {product.badge && (
            <span className={`absolute top-3 left-3 ${getBadgeClass()}`}>
              {getBadgeText()}
            </span>
          )}

          {/* Stock Warning */}
          {product.stock < 10 && (
            <span className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-full">
              เหลือ {product.stock} ชิ้น
            </span>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
            <Button size="sm" variant="secondary" className="mr-2">
              <Eye className="h-4 w-4 mr-1" />
              ดูรายละเอียด
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-medium text-foreground line-clamp-2 min-h-[2.5rem] text-sm">
            {product.name}
          </h3>
          
          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-1 mt-2">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-xs text-muted-foreground">({product.reviews} รีวิว)</span>
            </div>
          )}

          {/* Price & Action */}
          <div className="flex items-center justify-between mt-3">
            <span className="text-xl font-bold text-primary">฿{product.price}</span>
            <Button
              size="sm"
              onClick={handleAddToCart}
              className="btn-primary rounded-full"
              disabled={product.stock === 0}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
