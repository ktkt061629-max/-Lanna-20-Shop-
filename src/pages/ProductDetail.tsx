import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Minus, Plus, Star, ChevronRight, Truck, Shield, RotateCcw } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import ProductCard from '@/components/product/ProductCard';
import { Button } from '@/components/ui/button';
import { getProductById, products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { toast } from '@/hooks/use-toast';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto py-16 text-center">
          <div className="text-6xl mb-4">😢</div>
          <h1 className="text-2xl font-bold mb-4">ไม่พบสินค้า</h1>
          <Link to="/products">
            <Button>กลับไปหน้าสินค้า</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "เพิ่มลงตะกร้าแล้ว",
      description: `${product.name} x ${quantity}`,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    window.location.href = '/cart';
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <Layout>
      <div className="container mx-auto py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">หน้าแรก</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/products" className="hover:text-foreground">สินค้าทั้งหมด</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{product.name}</span>
        </nav>

        {/* Product Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="bg-card rounded-2xl overflow-hidden shadow-card">
            <div className="aspect-square relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className={`absolute top-4 left-4 ${
                  product.badge === 'bestseller' ? 'badge-bestseller' :
                  product.badge === 'new' ? 'badge-new' : 'badge-promo'
                }`}>
                  {product.badge === 'bestseller' ? '🔥 ขายดี' :
                   product.badge === 'new' ? '🆕 ใหม่' : '🎁 โปร'}
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                {product.name}
              </h1>
              {product.rating && (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(product.rating!)
                            ? 'fill-primary text-primary'
                            : 'text-muted'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-muted-foreground">({product.reviews} รีวิว)</span>
                </div>
              )}
            </div>

            <div className="text-4xl font-bold text-primary">
              ฿{product.price}
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Product Details */}
            {product.details && (
              <div className="bg-secondary/50 rounded-xl p-4 space-y-3">
                <h3 className="font-semibold">รายละเอียดสินค้า</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {product.details.size && (
                    <div><span className="text-muted-foreground">ขนาด:</span> {product.details.size}</div>
                  )}
                  {product.details.material && (
                    <div><span className="text-muted-foreground">วัสดุ:</span> {product.details.material}</div>
                  )}
                  {product.details.color && (
                    <div><span className="text-muted-foreground">สี:</span> {product.details.color}</div>
                  )}
                  {product.details.weight && (
                    <div><span className="text-muted-foreground">น้ำหนัก:</span> {product.details.weight}</div>
                  )}
                </div>
              </div>
            )}

            {/* Stock */}
            <div className="flex items-center gap-2">
              <span className={`text-sm ${product.stock > 10 ? 'text-green-600' : 'text-destructive'}`}>
                {product.stock > 10 ? '✓ มีสินค้า' : `เหลือ ${product.stock} ชิ้น`}
              </span>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="font-medium">จำนวน:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                size="lg"
                className="flex-1 btn-primary rounded-full"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                เพิ่มลงตะกร้า
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={handleBuyNow}
              >
                สั่งซื้อทันที
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="h-6 w-6 text-primary" />
                <span className="text-xs">ส่งฟรี 200+</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                <span className="text-xs">สินค้าคุณภาพ</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw className="h-6 w-6 text-primary" />
                <span className="text-xs">เปลี่ยนได้ 7 วัน</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-6">สินค้าที่เกี่ยวข้อง</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
};

export default ProductDetail;
