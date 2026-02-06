import React, { useState, useEffect, useMemo } from 'react';
import { Shield, UserCheck, UserX, Crown, Loader2, Package, Users, Clock, CheckCircle, XCircle, Utensils, RefreshCw, Calendar, TrendingUp, ShoppingBag, CalendarDays, UserRound } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { Navigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import MembersList from '@/components/admin/MembersList';

interface UserWithRole {
  user_id: string;
  email: string;
  role: string;
  created_at: string;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'completed' | 'cancelled';

interface Order {
  id: string;
  user_id: string | null;
  customer_name: string;
  customer_phone: string;
  payment_method: string;
  payment_slip_url?: string | null;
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

interface DailySummary {
  date: string;
  dateLabel: string;
  totalItems: number;
  totalRevenue: number;
  completedOrders: number;
  orders: Order[];
}

const DailySalesSummary: React.FC<{ orders: Order[] }> = ({ orders }) => {
  const dailySummaries = useMemo(() => {
    // กรองเฉพาะ orders ที่ completed
    const completedOrders = orders.filter(o => o.status === 'completed');
    
    // จัดกลุ่มตามวัน
    const grouped = completedOrders.reduce((acc, order) => {
      const date = new Date(order.created_at).toLocaleDateString('th-TH');
      if (!acc[date]) {
        acc[date] = {
          date: order.created_at,
          dateLabel: date,
          totalItems: 0,
          totalRevenue: 0,
          completedOrders: 0,
          orders: [],
        };
      }
      
      // นับจำนวนสินค้าทั้งหมด
      const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
      acc[date].totalItems += itemCount;
      acc[date].totalRevenue += order.total_amount;
      acc[date].completedOrders += 1;
      acc[date].orders.push(order);
      
      return acc;
    }, {} as Record<string, DailySummary>);
    
    // เรียงลำดับจากวันล่าสุด
    return Object.values(grouped).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [orders]);

  const totalAllItems = dailySummaries.reduce((sum, day) => sum + day.totalItems, 0);
  const totalAllRevenue = dailySummaries.reduce((sum, day) => sum + day.totalRevenue, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">฿{totalAllRevenue.toLocaleString()}</p>
              <p className="text-sm opacity-90">ยอดขายรวมทั้งหมด</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">{totalAllItems.toLocaleString()}</p>
              <p className="text-sm opacity-90">สินค้าขายได้ทั้งหมด</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">{dailySummaries.reduce((sum, d) => sum + d.completedOrders, 0)}</p>
              <p className="text-sm opacity-90">ออเดอร์เสร็จสิ้น</p>
            </div>
          </div>
        </div>
      </div>

      {/* Daily List */}
      <div className="bg-card rounded-xl shadow-card overflow-hidden">
        <div className="p-4 bg-primary/10 border-b">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">สรุปยอดขายรายวัน (เฉพาะที่เสร็จสิ้น)</h3>
          </div>
        </div>

        {dailySummaries.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <ShoppingBag className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>ยังไม่มีออเดอร์ที่เสร็จสิ้น</p>
          </div>
        ) : (
          <div className="divide-y">
            {dailySummaries.map((day) => (
              <div key={day.dateLabel} className="p-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex flex-col items-center justify-center">
                      <Calendar className="h-5 w-5 text-primary mb-1" />
                      <span className="text-xs font-medium text-primary">
                        {new Date(day.date).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {new Date(day.date).toLocaleDateString('th-TH', { 
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {day.completedOrders} ออเดอร์เสร็จสิ้น
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 md:gap-8">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{day.totalItems}</p>
                      <p className="text-xs text-muted-foreground">ชิ้น</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">฿{day.totalRevenue.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">ยอดขาย</p>
                    </div>
                  </div>
                </div>

                {/* รายละเอียดสินค้าที่ขายได้ในวันนั้น */}
                <div className="mt-3 bg-secondary/30 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-2">สินค้าที่ขายได้:</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(
                      day.orders.flatMap(o => o.items).reduce((acc, item) => {
                        acc[item.name] = (acc[item.name] || 0) + item.quantity;
                        return acc;
                      }, {} as Record<string, number>)
                    ).map(([name, qty]) => (
                      <Badge key={name} variant="secondary" className="text-xs">
                        {name} x{qty}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface MonthlySummary {
  month: string;
  monthLabel: string;
  totalItems: number;
  totalRevenue: number;
  completedOrders: number;
  orders: Order[];
}

const MonthlySalesSummary: React.FC<{ orders: Order[] }> = ({ orders }) => {
  const monthlySummaries = useMemo(() => {
    // กรองเฉพาะ orders ที่ completed
    const completedOrders = orders.filter(o => o.status === 'completed');
    
    // จัดกลุ่มตามเดือน
    const grouped = completedOrders.reduce((acc, order) => {
      const date = new Date(order.created_at);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = date.toLocaleDateString('th-TH', { year: 'numeric', month: 'long' });
      
      if (!acc[monthKey]) {
        acc[monthKey] = {
          month: monthKey,
          monthLabel: monthLabel,
          totalItems: 0,
          totalRevenue: 0,
          completedOrders: 0,
          orders: [],
        };
      }
      
      // นับจำนวนสินค้าทั้งหมด
      const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
      acc[monthKey].totalItems += itemCount;
      acc[monthKey].totalRevenue += order.total_amount;
      acc[monthKey].completedOrders += 1;
      acc[monthKey].orders.push(order);
      
      return acc;
    }, {} as Record<string, MonthlySummary>);
    
    // เรียงลำดับจากเดือนล่าสุด
    return Object.values(grouped).sort((a, b) => b.month.localeCompare(a.month));
  }, [orders]);

  const totalAllItems = monthlySummaries.reduce((sum, month) => sum + month.totalItems, 0);
  const totalAllRevenue = monthlySummaries.reduce((sum, month) => sum + month.totalRevenue, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">฿{totalAllRevenue.toLocaleString()}</p>
              <p className="text-sm opacity-90">ยอดขายรวมทั้งหมด</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">{totalAllItems.toLocaleString()}</p>
              <p className="text-sm opacity-90">สินค้าขายได้ทั้งหมด</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <CalendarDays className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">{monthlySummaries.length}</p>
              <p className="text-sm opacity-90">เดือนที่มียอดขาย</p>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly List */}
      <div className="bg-card rounded-xl shadow-card overflow-hidden">
        <div className="p-4 bg-primary/10 border-b">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">สรุปยอดขายรายเดือน (เฉพาะที่เสร็จสิ้น)</h3>
          </div>
        </div>

        {monthlySummaries.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <ShoppingBag className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>ยังไม่มีออเดอร์ที่เสร็จสิ้น</p>
          </div>
        ) : (
          <div className="divide-y">
            {monthlySummaries.map((month) => (
              <div key={month.month} className="p-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex flex-col items-center justify-center">
                      <CalendarDays className="h-6 w-6 text-primary mb-1" />
                      <span className="text-xs font-bold text-primary">
                        {month.month.split('-')[1]}/{month.month.split('-')[0].slice(2)}
                      </span>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-foreground">
                        {month.monthLabel}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {month.completedOrders} ออเดอร์เสร็จสิ้น
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-8 md:gap-12">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-teal-600">{month.totalItems}</p>
                      <p className="text-xs text-muted-foreground">ชิ้น</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-indigo-600">฿{month.totalRevenue.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">ยอดขาย</p>
                    </div>
                  </div>
                </div>

                {/* รายละเอียดสินค้าที่ขายได้ในเดือนนั้น */}
                <div className="mt-3 bg-secondary/30 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-2">สินค้าขายดีประจำเดือน:</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(
                      month.orders.flatMap(o => o.items).reduce((acc, item) => {
                        acc[item.name] = (acc[item.name] || 0) + item.quantity;
                        return acc;
                      }, {} as Record<string, number>)
                    )
                      .sort((a, b) => b[1] - a[1]) // เรียงตามจำนวนมากไปน้อย
                      .slice(0, 10) // แสดงแค่ 10 อันดับแรก
                      .map(([name, qty]) => (
                        <Badge key={name} variant="secondary" className="text-xs">
                          {name} x{qty}
                        </Badge>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const Admin: React.FC = () => {
  const { user, session, isAdmin, role, loading: authLoading } = useAuth();
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [hasAnyAdmin, setHasAnyAdmin] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    if (!authLoading) {
      checkAndFetch();
    }
  }, [authLoading, isAdmin]);

  // Realtime subscription for orders
  useEffect(() => {
    if (!isAdmin) return;

    const channel = supabase
      .channel('admin-orders')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'orders',
        },
        (payload) => {
          console.log('Order change:', payload);
          if (payload.eventType === 'INSERT') {
            setOrders(prev => [payload.new as Order, ...prev]);
            toast({
              title: "📦 คำสั่งซื้อใหม่!",
              description: `${(payload.new as Order).customer_name} สั่งซื้อ ฿${(payload.new as Order).total_amount}`,
            });
          } else if (payload.eventType === 'UPDATE') {
            setOrders(prev => prev.map(order => 
              order.id === payload.new.id ? payload.new as Order : order
            ));
          } else if (payload.eventType === 'DELETE') {
            setOrders(prev => prev.filter(order => order.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [isAdmin]);

  const checkAndFetch = async () => {
    try {
      const { data: adminData } = await supabase
        .from('user_roles')
        .select('id')
        .eq('role', 'admin')
        .limit(1);
      
      const hasAdmin = (adminData?.length || 0) > 0;
      setHasAnyAdmin(hasAdmin);

      if (isAdmin) {
        await Promise.all([fetchAllUsers(), fetchAllOrders()]);
      } else {
        setLoading(false);
      }
    } catch {
      setLoading(false);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select(`
          user_id,
          role,
          created_at,
          profiles!inner(email)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedUsers = data?.map((item: any) => ({
        user_id: item.user_id,
        role: item.role,
        created_at: item.created_at,
        email: item.profiles?.email || 'No email',
      })) || [];

      setUsers(formattedUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('orders')
        .select('*')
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
      setLoading(false);
    }
  };

  const promoteToFirstAdmin = async () => {
    if (!session?.access_token) return;

    try {
      setLoading(true);
      const response = await supabase.functions.invoke('promote-first-admin', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (response.error) throw response.error;

      if (response.data.success) {
        toast({
          title: "สำเร็จ!",
          description: response.data.message,
        });
        window.location.reload();
      } else {
        toast({
          title: "ไม่สามารถดำเนินการได้",
          description: response.data.message,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateUserRole = async (targetUserId: string, newRole: string) => {
    if (!session?.access_token) return;

    try {
      setUpdating(targetUserId);
      const response = await supabase.functions.invoke('update-user-role', {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
        body: { targetUserId, newRole },
      });

      if (response.error) throw response.error;

      if (response.data.success) {
        toast({
          title: "อัพเดทสำเร็จ",
          description: response.data.message,
        });
        await fetchAllUsers();
      }
    } catch (error: any) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUpdating(null);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    try {
      setUpdating(orderId);
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (error) throw error;

      toast({
        title: "อัพเดทสถานะสำเร็จ",
        description: `เปลี่ยนสถานะเป็น "${statusConfig[newStatus]?.label}"`,
      });
    } catch (error: any) {
      toast({
        title: "เกิดข้อผิดพลาด",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setUpdating(null);
    }
  };

  // Not logged in
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // Loading state
  if (authLoading || loading || hasAnyAdmin === null) {
    return (
      <Layout>
        <div className="container mx-auto py-16 text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
          <p className="mt-4 text-muted-foreground">กำลังโหลดข้อมูล...</p>
        </div>
      </Layout>
    );
  }

  // No admin exists yet
  if (!hasAnyAdmin && !isAdmin) {
    return (
      <Layout>
        <div className="container mx-auto py-16 text-center">
          <div className="max-w-md mx-auto bg-card rounded-xl p-8 shadow-card">
            <Shield className="h-16 w-16 mx-auto text-primary mb-4" />
            <h1 className="text-2xl font-bold mb-4">ระบบจัดการผู้ดูแล</h1>
            <p className="text-muted-foreground mb-6">
              ยังไม่มี Admin ในระบบ<br />
              คุณสามารถตั้งตัวเองเป็น Admin คนแรกได้
            </p>
            <Button 
              onClick={promoteToFirstAdmin}
              className="btn-primary rounded-full px-8"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Crown className="h-4 w-4 mr-2" />
              )}
              ตั้งเป็น Admin คนแรก
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  // Not admin
  if (!isAdmin && hasAnyAdmin) {
    return <Navigate to="/order-history" replace />;
  }

  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const todayOrders = orders.filter(o => 
    new Date(o.created_at).toDateString() === new Date().toDateString()
  ).length;
  const totalRevenue = orders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + o.total_amount, 0);

  return (
    <Layout>
      <div className="container mx-auto py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              Admin Dashboard
            </h1>
          </div>
          <Button variant="outline" onClick={() => { fetchAllOrders(); fetchAllUsers(); }}>
            <RefreshCw className="h-4 w-4 mr-2" />
            รีเฟรช
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{pendingOrders}</p>
                <p className="text-xs text-muted-foreground">รอยืนยัน</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Package className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{todayOrders}</p>
                <p className="text-xs text-muted-foreground">ออเดอร์วันนี้</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">฿{totalRevenue.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">ยอดขาย</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl p-4 shadow-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Users className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{users.length}</p>
                <p className="text-xs text-muted-foreground">ผู้ใช้ทั้งหมด</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="orders" className="gap-2">
              <Package className="h-4 w-4" />
              คำสั่งซื้อ
              {pendingOrders > 0 && (
                <Badge variant="destructive" className="ml-1">{pendingOrders}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="daily-summary" className="gap-2">
              <Calendar className="h-4 w-4" />
              รายวัน
            </TabsTrigger>
            <TabsTrigger value="monthly-summary" className="gap-2">
              <CalendarDays className="h-4 w-4" />
              รายเดือน
            </TabsTrigger>
            <TabsTrigger value="members" className="gap-2">
              <UserRound className="h-4 w-4" />
              สมาชิก
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Shield className="h-4 w-4" />
              จัดการสิทธิ์
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <div className="bg-card rounded-xl shadow-card overflow-hidden">
              <div className="p-4 bg-primary/10 border-b">
                <p className="text-sm text-muted-foreground">
                  คำสั่งซื้อทั้งหมด: {orders.length} รายการ
                </p>
              </div>

              {orders.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>ยังไม่มีคำสั่งซื้อ</p>
                </div>
              ) : (
                <div className="divide-y">
                  {orders.map((order) => (
                    <div key={order.id} className="p-4">
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        {/* Order Info */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={`${statusConfig[order.status]?.color} text-white`}>
                              {statusConfig[order.status]?.icon}
                              <span className="ml-1">{statusConfig[order.status]?.label}</span>
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              #{order.id.slice(0, 8)}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                            <div>
                              <p className="text-muted-foreground">ลูกค้า</p>
                              <p className="font-medium">{order.customer_name}</p>
                              <p className="text-muted-foreground">{order.customer_phone}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">ชำระเงิน</p>
                              <p className="font-medium">
                                {order.payment_method === 'cash' ? '💵 เงินสด' : '🏦 โอนเงิน'}
                              </p>
                              <p className="text-muted-foreground">
                                {new Date(order.created_at).toLocaleString('th-TH')}
                              </p>
                            </div>
                          </div>

                          {/* Order Items */}
                          <div className="bg-secondary/30 rounded-lg p-3">
                            <p className="text-xs text-muted-foreground mb-2">รายการสินค้า:</p>
                            <div className="space-y-1">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between text-sm">
                                  <span>{item.name} x{item.quantity}</span>
                                  <span>฿{item.price * item.quantity}</span>
                                </div>
                              ))}
                            </div>
                            <div className="border-t mt-2 pt-2 flex justify-between font-bold">
                              <span>รวม</span>
                              <span className="text-primary">฿{order.total_amount}</span>
                            </div>
                          </div>
                        </div>

                        {/* Status Change */}
                        <div className="flex-shrink-0">
                          <Select
                            value={order.status}
                            onValueChange={(value: OrderStatus) => updateOrderStatus(order.id, value)}
                            disabled={updating === order.id}
                          >
                            <SelectTrigger className="w-[160px]">
                              {updating === order.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <SelectValue />
                              )}
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">🕐 รอยืนยัน</SelectItem>
                              <SelectItem value="confirmed">✅ ยืนยันแล้ว</SelectItem>
                              <SelectItem value="preparing">🍳 กำลังเตรียม</SelectItem>
                              <SelectItem value="completed">🎉 เสร็จสิ้น</SelectItem>
                              <SelectItem value="cancelled">❌ ยกเลิก</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Daily Summary Tab */}
          <TabsContent value="daily-summary">
            <DailySalesSummary orders={orders} />
          </TabsContent>

          {/* Monthly Summary Tab */}
          <TabsContent value="monthly-summary">
            <MonthlySalesSummary orders={orders} />
          </TabsContent>

          {/* Members Tab */}
          <TabsContent value="members">
            <MembersList orders={orders} isAdmin={isAdmin} />
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <div className="bg-card rounded-xl shadow-card overflow-hidden">
              <div className="p-4 bg-primary/10 border-b">
                <p className="text-sm text-muted-foreground">
                  ผู้ใช้ทั้งหมด: {users.length} คน
                </p>
              </div>

              <div className="divide-y">
                {users.map((u) => (
                  <div key={u.user_id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-foreground">{u.email}</p>
                        {u.role === 'admin' && (
                          <Badge className="bg-primary text-primary-foreground">
                            Admin
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        สมัครเมื่อ: {new Date(u.created_at).toLocaleDateString('th-TH')}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {u.role !== 'admin' ? (
                        <Button
                          size="sm"
                          onClick={() => updateUserRole(u.user_id, 'admin')}
                          disabled={updating === u.user_id}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          {updating === u.user_id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              <UserCheck className="h-4 w-4 mr-1" />
                              ตั้งเป็น Admin
                            </>
                          )}
                        </Button>
                      ) : u.user_id !== user.id ? (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateUserRole(u.user_id, 'user')}
                          disabled={updating === u.user_id}
                          className="text-destructive border-destructive hover:bg-destructive/10"
                        >
                          {updating === u.user_id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              <UserX className="h-4 w-4 mr-1" />
                              ลบสิทธิ์ Admin
                            </>
                          )}
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">(คุณ)</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Admin;
