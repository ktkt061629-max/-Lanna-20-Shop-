import React, { useState, useEffect, useCallback } from 'react';
import { 
  Users, UserRound, Phone, Calendar, ShoppingCart, 
  TrendingUp, RefreshCw, Loader2, ChevronRight, ArrowLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import MemberDetailView from './MemberDetailView';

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

interface MemberWithDetails {
  user_id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  created_at: string;
  orders: Order[];
  orderCount: number;
  totalSpent: number;
}

interface MembersListProps {
  orders: Order[];
  isAdmin: boolean;
}

const MembersList: React.FC<MembersListProps> = ({ orders, isAdmin }) => {
  const [members, setMembers] = useState<MemberWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<MemberWithDetails | null>(null);

  const fetchMembers = useCallback(async () => {
    try {
      setLoading(true);
      
      // ดึงข้อมูล user_roles ที่มี role = 'user' (ไม่ใช่ admin)
      const { data: userRolesData, error: rolesError } = await supabase
        .from('user_roles')
        .select('user_id, created_at')
        .eq('role', 'user')
        .order('created_at', { ascending: false });

      if (rolesError) throw rolesError;

      // ดึง user_id ทั้งหมด
      const userIds = (userRolesData || []).map(r => r.user_id);
      
      // ดึงข้อมูล profiles แยกต่างหาก
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('user_id, email, full_name, phone, created_at')
        .in('user_id', userIds);

      if (profilesError) throw profilesError;

      // สร้าง map สำหรับ lookup profiles
      const profilesMap = new Map(
        (profilesData || []).map(p => [p.user_id, p])
      );

      // รวมข้อมูลกับ orders
      const membersWithStats = (userRolesData || []).map((item: any) => {
        const profile = profilesMap.get(item.user_id);
        const userOrders = orders.filter(o => o.user_id === item.user_id);
        const completedOrders = userOrders.filter(o => o.status === 'completed');
        const totalSpent = completedOrders.reduce((sum, o) => sum + o.total_amount, 0);

        return {
          user_id: item.user_id,
          email: profile?.email || null,
          full_name: profile?.full_name || null,
          phone: profile?.phone || null,
          created_at: profile?.created_at || item.created_at,
          orders: userOrders.sort((a, b) => 
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          ),
          orderCount: userOrders.length,
          totalSpent,
        };
      });

      setMembers(membersWithStats);
    } catch (error) {
      console.error('Error fetching members:', error);
      toast({
        title: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถโหลดข้อมูลสมาชิกได้",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [orders]);

  useEffect(() => {
    if (isAdmin) {
      fetchMembers();
    }
  }, [isAdmin, fetchMembers]);

  // Realtime subscription สำหรับสมาชิกใหม่
  useEffect(() => {
    if (!isAdmin) return;

    const channel = supabase
      .channel('admin-members')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'user_roles',
        },
        (payload) => {
          console.log('New member:', payload);
          // Fetch ข้อมูลใหม่เมื่อมีสมาชิกใหม่
          fetchMembers();
          toast({
            title: "👤 สมาชิกใหม่!",
            description: "มีผู้สมัครสมาชิกใหม่",
          });
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'profiles',
        },
        () => {
          // Fetch ข้อมูลใหม่เมื่อมี profile ใหม่หรืออัพเดท
          fetchMembers();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [isAdmin, fetchMembers]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">กำลังโหลดข้อมูลสมาชิก...</span>
      </div>
    );
  }

  // Show member detail view
  if (selectedMember) {
    return (
      <div className="space-y-4">
        <Button
          variant="ghost"
          onClick={() => setSelectedMember(null)}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          กลับไปรายชื่อสมาชิก
        </Button>
        <MemberDetailView member={selectedMember} onClose={() => setSelectedMember(null)} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">{members.length}</p>
              <p className="text-sm opacity-90">สมาชิกทั้งหมด</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <ShoppingCart className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">{members.reduce((sum, m) => sum + m.orderCount, 0)}</p>
              <p className="text-sm opacity-90">ออเดอร์ทั้งหมด</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <p className="text-3xl font-bold">฿{members.reduce((sum, m) => sum + m.totalSpent, 0).toLocaleString()}</p>
              <p className="text-sm opacity-90">ยอดซื้อรวม</p>
            </div>
          </div>
        </div>
      </div>

      {/* Members Table */}
      <div className="bg-card rounded-xl shadow-card overflow-hidden">
        <div className="p-4 bg-primary/10 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserRound className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">รายชื่อสมาชิก</h3>
            </div>
            <Button variant="ghost" size="sm" onClick={fetchMembers}>
              <RefreshCw className="h-4 w-4 mr-1" />
              รีเฟรช
            </Button>
          </div>
        </div>

        {members.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>ยังไม่มีสมาชิก</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">#</TableHead>
                  <TableHead>ชื่อ-นามสกุล</TableHead>
                  <TableHead>เบอร์โทรศัพท์</TableHead>
                  <TableHead>วันที่สมัครสมาชิก</TableHead>
                  <TableHead className="text-center">จำนวนออเดอร์</TableHead>
                  <TableHead className="text-right">ยอดซื้อรวม</TableHead>
                  <TableHead className="w-[100px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.map((member, index) => (
                  <TableRow 
                    key={member.user_id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => setSelectedMember(member)}
                  >
                    <TableCell className="font-medium">{index + 1}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                          <UserRound className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {member.full_name || member.email || 'ไม่ระบุชื่อ'}
                          </p>
                          {member.full_name && member.email && (
                            <p className="text-xs text-muted-foreground">{member.email}</p>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {member.phone ? (
                        <div className="flex items-center gap-1 text-sm">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span>{member.phone}</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">
                          {new Date(member.created_at).toLocaleDateString('th-TH', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{member.orderCount}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-semibold text-green-600">
                        ฿{member.totalSpent.toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="gap-1">
                        ดูรายละเอียด
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MembersList;
