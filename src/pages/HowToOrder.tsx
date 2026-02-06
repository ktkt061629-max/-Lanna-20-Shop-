import React from 'react';
import { CreditCard, Phone } from 'lucide-react';
import Layout from '@/components/layout/Layout';

const HowToOrder: React.FC = () => {
  const paymentMethods = [
    {
      title: 'โอนเงินผ่านธนาคาร',
      banks: [
        { name: 'ธนาคารกสิกรไทย', account: 'xxx-x-xxxxx-x', holder: 'ร้านล้านนา 20' },
        { name: 'ธนาคารไทยพาณิชย์', account: 'xxx-x-xxxxx-x', holder: 'ร้านล้านนา 20' },
      ],
    },
    {
      title: 'ชำระเงินที่หน้าร้าน',
      description: 'ชำระเงินสดหรือโอนเงินเมื่อมารับสินค้าที่ร้าน',
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
          💳 วิธีชำระเงิน
        </h1>

        {/* Payment */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paymentMethods.map((method) => (
              <div key={method.title} className="bg-card rounded-xl p-6 shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <CreditCard className="h-6 w-6 text-primary" />
                  <h3 className="font-semibold">{method.title}</h3>
                </div>
                {method.banks ? (
                  <div className="space-y-3">
                    {method.banks.map((bank) => (
                      <div key={bank.name} className="bg-secondary/50 rounded-lg p-3">
                        <p className="font-medium">{bank.name}</p>
                        <p className="text-sm text-muted-foreground">เลขที่บัญชี: {bank.account}</p>
                        <p className="text-sm text-muted-foreground">ชื่อบัญชี: {bank.holder}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">{method.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Pickup Info */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">📦 การรับสินค้า</h2>
            <p className="text-muted-foreground">
              มารับสินค้าได้ที่หน้าร้านล้านนา 20 หลังจากชำระเงินเรียบร้อยแล้ว
              กรุณาแจ้งหมายเลขออเดอร์หรือแสดงหลักฐานการชำระเงินที่หน้าร้าน
            </p>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-card rounded-2xl p-8 text-center shadow-card">
          <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">มีคำถามเพิ่มเติม?</h2>
          <p className="text-muted-foreground mb-4">
            ติดต่อเราได้ทางโทรศัพท์
          </p>
          <a href="tel:087-5445184" className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-full font-medium hover:bg-primary/90 transition-colors">
            📞 087-5445184
          </a>
        </section>
      </div>
    </Layout>
  );
};

export default HowToOrder;
