import React, { useState, useEffect } from 'react';
import { ClipboardList, Package, Clock, CheckCircle, XCircle, Utensils } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Navigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'completed' | 'cancelled';

interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  payment_method: string;
  items: OrderItem[];
  total_amount: number;
  status: OrderStatus;
  created_at: string;
}

const statusConfig: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending: { label: 'รอยืนยัน', color: 'bg-yellow-500', icon: <Clock className="h-4 w-4" /> },
  confirmed: { label: 'ยืนยันแล้ว', color: 'bg-blue-500', icon: <CheckCircle className="h-4 w-4" /> },
  preparing: { label: 'กำลังเตรียม', color: 'bg-orange-500', icon: <Utensils className="h-4 w-4" /> },
  completed: { label: 'เสร็จสิ้น', color: 'bg-green-500', icon: <CheckCircle className="h-4 w-4" /> },
  cancelled: { label: 'ยกเลิก', color: 'bg-red-500', icon: <XCircle className="h-4 w-4" /> },
};

const OrderHistory: React.FC = () => {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (user) {
      fetchOrders();
      
      // Realtime subscription
      const channel = supabase
        .channel('user-orders')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'orders',
            filter: `user_id=eq.${user.id}`,
          },
          (payload) => {
            if (payload.eventType === 'INSERT') {
              setOrders(prev => [payload.new as Order, ...prev]);
            } else if (payload.eventType === 'UPDATE') {
              setOrders(prev => prev.map(order => 
                order.id === payload.new.id ? payload.new as Order : order
              ));
            }
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      const formattedOrders = (data || []).map(order => ({
        ...order,
        items: order.items as unknown as OrderItem[],
      }));
      setOrders(formattedOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoadingOrders(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto py-16 text-center">
          <div className="animate-spin h-12 w-12 border-4 border-primary border-t-transparent rounded-full mx-auto" />
        </div>
      </Layout>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <Layout>
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center gap-3 mb-8">
          <ClipboardList className="h-8 w-8 text-primary" />
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            ประวัติการสั่งซื้อ
          </h1>
        </div>

        {loadingOrders ? (
          <div className="text-center py-12">
            <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-card rounded-xl p-8 shadow-card text-center">
            <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">ยังไม่มีประวัติการสั่งซื้อ</h2>
            <p className="text-muted-foreground">
              เมื่อคุณสั่งซื้อสินค้า ประวัติการสั่งซื้อจะแสดงที่นี่
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-card rounded-xl p-4 shadow-card">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Badge className={`${statusConfig[order.status]?.color} text-white`}>
                      {statusConfig[order.status]?.icon}
                      <span className="ml-1">{statusConfig[order.status]?.label}</span>
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      #{order.id.slice(0, 8)}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {new Date(order.created_at).toLocaleString('th-TH')}
                  </span>
                </div>

                <div className="space-y-2 border-t pt-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span>{item.name} x{item.quantity}</span>
                      <span>฿{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center border-t mt-4 pt-4">
                  <span className="text-sm text-muted-foreground">
                    {order.payment_method === 'cash' ? '💵 เงินสด' : '🏦 โอนเงิน'}
                  </span>
                  <span className="text-lg font-bold text-primary">
                    ฿{order.total_amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default OrderHistory;
