import React, { useState } from 'react';
import { Phone, Mail, Clock, MapPin, Send } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "ส่งข้อความเรียบร้อย",
      description: "เราจะติดต่อกลับโดยเร็วที่สุด",
    });
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const contactInfo = [
    { icon: Phone, label: 'โทรศัพท์', value: '087-5445184', link: 'tel:082xxxxxxx' },
    { icon: Mail, label: 'อีเมล', value: 'lannana@Gmail.com', link: 'mailto:contact@lanna20.com' },
    { icon: Clock, label: 'เวลาทำการ', value: 'ทุกวัน 08:00 - 20:00', link: null },
  ];

  return (
    <Layout>
      <div className="container mx-auto py-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
          📞 ติดต่อร้าน
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-card rounded-xl p-6 shadow-card">
              <h2 className="text-lg font-bold mb-4">ข้อมูลติดต่อ</h2>
              <div className="space-y-4">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        {item.link ? (
                          <a href={item.link} className="font-medium hover:text-primary transition-colors">
                            {item.value}
                          </a>
                        ) : (
                          <p className="font-medium">{item.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Location */}
            <div className="bg-card rounded-xl p-6 shadow-card">
              <h2 className="text-lg font-bold mb-4">
                <MapPin className="inline h-5 w-5 mr-2" />
                ที่ตั้งร้าน
              </h2>
              <p className="text-muted-foreground">
              276/6 หมู่ 5 ตำบล ป่าแมต อำเภอ เมืองแพร่ จังหวัด แพร่<br />
                
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card rounded-xl p-6 shadow-card">
            <h2 className="text-lg font-bold mb-4">ส่งข้อความถึงเรา</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">ชื่อ-นามสกุล</label>
                <Input
                  type="text"
                  placeholder="กรอกชื่อของคุณ"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">เบอร์โทรศัพท์</label>
                <Input
                  type="tel"
                  placeholder="08x-xxx-xxxx"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">อีเมล (ถ้ามี)</label>
                <Input
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">ข้อความ</label>
                <Textarea
                  placeholder="เขียนข้อความของคุณ..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>
              <Button type="submit" className="w-full btn-primary rounded-full" size="lg">
                <Send className="h-4 w-4 mr-2" />
                ส่งข้อความ
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
