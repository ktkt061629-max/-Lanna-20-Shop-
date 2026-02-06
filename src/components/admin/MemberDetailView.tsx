import React, { useState, useEffect } from 'react';
import { 
  UserRound, Phone, Mail, Calendar, ShoppingCart, Receipt, 
  ChevronDown, ChevronUp, Image as ImageIcon, X, ExternalLink
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';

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

interface MemberDetailViewProps {
  member: MemberWithDetails;
  onClose: () => void;
}

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: 'รอยืนยัน', color: 'bg-yellow-500' },
  confirmed: { label: 'ยืนยันแล้ว', color: 'bg-blue-500' },
  preparing: { label: 'กำลังเตรียม', color: 'bg-orange-500' },
  completed: { label: 'เสร็จสิ้น', color: 'bg-green-500' },
  cancelled: { label: 'ยกเลิก', color: 'bg-red-500' },
};

const MemberDetailView: React.FC<MemberDetailViewProps> = ({ member, onClose }) => {
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());
  const [slipModalOpen, setSlipModalOpen] = useState(false);
  const [selectedSlipUrl, setSelectedSlipUrl] = useState<string | null>(null);

  const toggleOrderExpand = (orderId: string) => {
    setExpandedOrders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(orderId)) {
        newSet.delete(orderId);
      } else {
        newSet.add(orderId);
      }
      return newSet;
    });
  };

  const openSlipModal = (url: string) => {
    setSelectedSlipUrl(url);
    setSlipModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Member Info Card */}
      <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
            <UserRound className="h-8 w-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">
              {member.full_name || member.email || 'ไม่ระบุชื่อ'}
            </h2>
            <div className="mt-2 space-y-1">
              {member.email && (
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <Mail className="h-4 w-4" />
                  <span>{member.email}</span>
                </div>
              )}
              {member.phone && (
                <div className="flex items-center gap-2 text-sm opacity-90">
                  <Phone className="h-4 w-4" />
                  <span>{member.phone}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm opacity-90">
                <Calendar className="h-4 w-4" />
                <span>
                  สมัครเมื่อ {new Date(member.created_at).toLocaleDateString('th-TH', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card rounded-xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <ShoppingCart className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{member.orderCount}</p>
              <p className="text-xs text-muted-foreground">ออเดอร์ทั้งหมด</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <Receipt className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">฿{member.totalSpent.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">ยอดซื้อรวม</p>
            </div>
          </div>
        </div>
      </div>

      {/* Order History */}
      <div className="bg-card rounded-xl shadow-card overflow-hidden">
        <div className="p-4 bg-primary/10 border-b">
          <div className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">ประวัติการสั่งซื้อ</h3>
          </div>
        </div>

        {member.orders.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <ShoppingCart className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>ยังไม่มีประวัติการสั่งซื้อ</p>
          </div>
        ) : (
          <div className="divide-y">
            {member.orders.map((order) => {
              const isExpanded = expandedOrders.has(order.id);
              return (
                <div key={order.id} className="p-4">
                  {/* Order Header */}
                  <div 
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() => toggleOrderExpand(order.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Badge className={`${statusConfig[order.status]?.color} text-white`}>
                        {statusConfig[order.status]?.label}
                      </Badge>
                      <div>
                        <p className="text-sm font-medium">
                          #{order.id.slice(0, 8)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(order.created_at).toLocaleDateString('th-TH', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-primary">
                        ฿{order.total_amount.toLocaleString()}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                  </div>

                  {/* Order Details */}
                  {isExpanded && (
                    <div className="mt-4 space-y-4">
                      {/* Payment Info */}
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-muted-foreground">การชำระเงิน:</span>
                        <span className="font-medium">
                          {order.payment_method === 'cash' ? '💵 เงินสด' : '🏦 โอน/พร้อมเพย์'}
                        </span>
                        
                        {/* Payment Slip */}
                        {order.payment_method !== 'cash' && order.payment_slip_url && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              openSlipModal(order.payment_slip_url!);
                            }}
                            className="gap-1"
                          >
                            <ImageIcon className="h-4 w-4" />
                            ดูสลิป
                          </Button>
                        )}
                        
                        {order.payment_method !== 'cash' && !order.payment_slip_url && (
                          <span className="text-xs text-muted-foreground">(ไม่มีสลิป)</span>
                        )}
                      </div>

                      {/* Order Items */}
                      <div className="bg-secondary/30 rounded-lg p-3">
                        <p className="text-xs text-muted-foreground mb-2">รายการสินค้า:</p>
                        <div className="space-y-2">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                              <div className="flex items-center gap-2">
                                <span>{item.name}</span>
                                <Badge variant="secondary" className="text-xs">
                                  x{item.quantity}
                                </Badge>
                              </div>
                              <div className="text-right">
                                <span className="text-muted-foreground text-xs">
                                  ฿{item.price} × {item.quantity} = 
                                </span>
                                <span className="font-medium ml-1">
                                  ฿{(item.price * item.quantity).toLocaleString()}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="border-t mt-3 pt-3 flex justify-between font-bold">
                          <span>รวมทั้งสิ้น</span>
                          <span className="text-primary">฿{order.total_amount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Slip Modal */}
      <Dialog open={slipModalOpen} onOpenChange={setSlipModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5" />
              สลิปการโอนเงิน
            </DialogTitle>
          </DialogHeader>
          {selectedSlipUrl && (
            <div className="space-y-4">
              <img 
                src={selectedSlipUrl} 
                alt="Payment slip" 
                className="w-full rounded-lg border"
              />
              <Button
                variant="outline"
                className="w-full gap-2"
                onClick={() => window.open(selectedSlipUrl, '_blank')}
              >
                <ExternalLink className="h-4 w-4" />
                เปิดในแท็บใหม่
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MemberDetailView;
