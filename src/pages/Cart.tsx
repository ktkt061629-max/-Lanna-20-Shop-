import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

const Cart: React.FC = () => {
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    paymentMethod: 'cash',
  });

  const handleRemove = (id: string, name: string) => {
    removeFromCart(id);
    toast({
      title: "ลบสินค้าแล้ว",
      description: name,
    });
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.name.trim() || !customerInfo.phone.trim()) {
      toast({
        title: "กรุณากรอกข้อมูลให้ครบ",
        description: "ต้องกรอกชื่อและเบอร์โทรศัพท์",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare order items
      const orderItems = items.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      }));

      // Insert order to database
      const { error } = await supabase
        .from('orders')
        .insert({
          user_id: user?.id || null,
          customer_name: customerInfo.name,
          customer_phone: customerInfo.phone,
          payment_method: customerInfo.paymentMethod,
          items: orderItems,
          total_amount: totalPrice,
          status: 'pending',
        });

      if (error) throw error;

      // Complete order
      setOrderComplete(true);
      clearCart();
      toast({
        title: "สั่งซื้อสำเร็จ!",
        description: "ขอบคุณที่ใช้บริการ",
      });
    } catch (error: any) {
      console.error('Order error:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถส่งคำสั่งซื้อได้ กรุณาลองใหม่",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderComplete) {
    return (
      <Layout>
        <div className="container mx-auto py-16 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold mb-4 text-foreground">สั่งซื้อสำเร็จ!</h1>
          <p className="text-muted-foreground mb-2">
            ขอบคุณที่สั่งซื้อสินค้า คุณ{customerInfo.name}
          </p>
          <p className="text-muted-foreground mb-6">
            เราจะติดต่อกลับทางเบอร์ {customerInfo.phone} เพื่อยืนยันการสั่งซื้อ
          </p>
          <p className="text-lg font-semibold text-primary mb-8">
            ยอดรวม: ฿{totalPrice}
          </p>
          <Link to="/products">
            <Button className="btn-primary rounded-full px-8">
              เลือกซื้อสินค้าเพิ่ม
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto py-16 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-4">ตะกร้าสินค้าว่างเปล่า</h1>
          <p className="text-muted-foreground mb-6">
            เลือกสินค้าที่คุณชอบแล้วเพิ่มลงตะกร้าได้เลย!
          </p>
          <Link to="/products">
            <Button className="btn-primary rounded-full px-8">
              เลือกซื้อสินค้า
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            🛒 ตะกร้าสินค้า
          </h1>
          <Link to="/products">
            <Button variant="ghost" className="text-muted-foreground">
              <ArrowLeft className="h-4 w-4 mr-2" />
              เลือกซื้อต่อ
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-card rounded-xl p-4 shadow-card flex gap-4"
              >
                <Link to={`/product/${item.id}`} className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg"
                  />
                </Link>
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="font-medium text-foreground hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-lg font-bold text-primary mt-1">
                      ฿{item.price}
                    </p>
                    {item.stock < 10 && (
                      <p className="text-xs text-destructive mt-1">
                        เหลือ {item.stock} ชิ้น
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    {/* Quantity */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>

                    {/* Subtotal */}
                    <div className="text-right">
                      <p className="text-lg font-bold">฿{item.price * item.quantity}</p>
                    </div>

                    {/* Remove */}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={() => handleRemove(item.id, item.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear Cart */}
            <div className="flex justify-end">
              <Button variant="ghost" onClick={clearCart} className="text-muted-foreground">
                <Trash2 className="h-4 w-4 mr-2" />
                ล้างตะกร้า
              </Button>
            </div>
          </div>

          {/* Summary & Checkout */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl p-6 shadow-card sticky top-32">
              {!showCheckout ? (
                <>
                  <h2 className="text-lg font-bold mb-4">สรุปคำสั่งซื้อ</h2>
                  
                  <div className="space-y-3 pb-4 border-b">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{item.name} x{item.quantity}</span>
                        <span>฿{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between py-4 text-lg font-bold">
                    <span>ยอดรวมทั้งหมด</span>
                    <span className="text-primary">฿{totalPrice}</span>
                  </div>

                  <Button 
                    className="w-full btn-primary rounded-full" 
                    size="lg"
                    onClick={() => setShowCheckout(true)}
                  >
                    ดำเนินการสั่งซื้อ
                  </Button>

                  <p className="text-xs text-center text-muted-foreground mt-4">
                    รับสินค้าที่หน้าร้าน
                  </p>
                </>
              ) : (
                <form onSubmit={handleSubmitOrder}>
                  <h2 className="text-lg font-bold mb-4">ข้อมูลผู้สั่งซื้อ</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">ชื่อ-นามสกุล *</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="กรอกชื่อของคุณ"
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">เบอร์โทรศัพท์ *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="08x-xxx-xxxx"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <Label>วิธีชำระเงิน</Label>
                      <RadioGroup
                        value={customerInfo.paymentMethod}
                        onValueChange={(value) => setCustomerInfo({ ...customerInfo, paymentMethod: value })}
                        className="mt-2"
                      >
                        <div className="flex items-center space-x-2 p-3 rounded-lg border bg-secondary/30">
                          <RadioGroupItem value="cash" id="cash" />
                          <Label htmlFor="cash" className="cursor-pointer flex-1">
                            💵 ชำระเงินสดที่ร้าน
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-3 rounded-lg border bg-secondary/30">
                          <RadioGroupItem value="transfer" id="transfer" />
                          <Label htmlFor="transfer" className="cursor-pointer flex-1">
                            🏦 โอนเงินผ่านธนาคาร
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  <div className="flex justify-between py-4 mt-4 border-t text-lg font-bold">
                    <span>ยอดรวมทั้งหมด</span>
                    <span className="text-primary">฿{totalPrice}</span>
                  </div>

                  <div className="space-y-2">
                    <Button 
                      type="submit" 
                      className="w-full btn-primary rounded-full" 
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          กำลังส่งคำสั่งซื้อ...
                        </>
                      ) : (
                        'ยืนยันสั่งซื้อ'
                      )}
                    </Button>
                    <Button 
                      type="button"
                      variant="outline" 
                      className="w-full rounded-full"
                      onClick={() => setShowCheckout(false)}
                    >
                      กลับ
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
