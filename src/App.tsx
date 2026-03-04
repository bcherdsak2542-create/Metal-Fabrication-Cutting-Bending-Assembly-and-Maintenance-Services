import React, { useState } from 'react';
import { 
  Phone, 
  ArrowRight, 
  CheckCircle2, 
  Bolt, 
  MapPin, 
  Clock, 
  Menu, 
  X,
  Wrench,
  Layers,
  Factory,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const IMS_LOGO = (
  <div className="flex items-center gap-2">
    <div className="size-8 bg-slate-800 text-white rounded-lg flex items-center justify-center">
      <Factory size={20} />
    </div>
    <span className="text-xl font-bold tracking-tight text-white">IMS</span>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'หน้าแรก', href: '#' },
    { name: 'บริการของเรา', href: '#services' },
    { name: 'ผลงาน', href: '#works' },
    { name: 'เกี่ยวกับเรา', href: '#about' },
    { name: 'ติดต่อเรา', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 font-sans selection:bg-slate-700 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {IMS_LOGO}
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-white text-black px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-slate-200 transition-all shadow-lg shadow-white/5">
              ขอใบเสนอราคา
            </button>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-20 left-0 w-full bg-[#0a0a0a] border-b border-white/5 p-6 flex flex-col gap-4"
            >
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-medium text-slate-400"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-white text-black w-full py-4 rounded-xl font-bold">
                ขอใบเสนอราคา
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          {/* Background Image with Overlays */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1sVZ7YSTbT4yaZhlMFteR-czrQHp5wf5uDav0adLZOl6qTc_bJaO5vzB7cio8IyqgDpY77GYd8NVeGOwZe6qfpcIIpea3bLbLpVQu6IfREONdsaNQbz0l_bSJ86gHcmpZlwASEbSgs1_aI2J8D4yJyl92lewcIlo1zSmJaFNMEYm03Tv-Q3nOhqty34qxdMXu_z4Q1osQZlSKNsRGVArPXtZRH7emIgkbz1E7gEy7N3w77O5ntCV1CZDTdJ_xrrtn9IjpoGbfa2kJ" 
              alt="Industrial laser cutting"
              className="w-full h-full object-cover opacity-40"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
                <CheckCircle2 size={14} className="text-slate-400" />
                <span className="text-xs font-bold tracking-widest uppercase text-slate-300">Industrial Fabrication Experts</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-8 tracking-tight">
                IMS - รับตัดเลเซอร์<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-500">
                  พับเหล็ก งานแฟ็บครบวงจร
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
                บริการตัดเลเซอร์ พับเหล็ก และงานแฟ็บโลหะครบวงจรในระยอง ด้วยเครื่องจักร Pride Laser ที่ทันสมัยและแม่นยำสูง มั่นใจได้ในคุณภาพและเวลาส่งมอบ
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-3 bg-white text-black h-16 px-8 rounded-xl font-bold text-lg hover:bg-slate-200 transition-all group">
                  <Phone size={20} />
                  <span>โทรด่วน: 063-482-7383</span>
                </button>
                <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 h-16 px-8 rounded-xl font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
                  <span>ดูผลงานของเรา</span>
                  <ArrowRight size={20} />
                </button>
              </div>

              <div className="mt-16 flex items-center gap-12 border-t border-white/10 pt-12">
                <div>
                  <div className="text-4xl font-bold text-white mb-1">10+</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">ปีแห่งประสบการณ์</div>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div>
                  <div className="text-4xl font-bold text-white mb-1">100%</div>
                  <div className="text-sm text-slate-500 uppercase tracking-wider">ความพึงพอใจลูกค้า</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16">
              <h2 className="text-4xl font-bold mb-4">บริการของเรา</h2>
              <p className="text-slate-400 max-w-2xl">โซลูชั่นครบวงจรสำหรับงานตัดเลเซอร์ แปรรูปโลหะ และซ่อมบำรุงเครื่องจักรในจังหวัดระยอง</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "ตัดเลเซอร์ไฟเบอร์ความแม่นยำสูง",
                  desc: "บริการตัดเลเซอร์ที่แม่นยำสูงสำหรับโลหะหลากหลายชนิด รอยตัดเรียบเนียน และส่งมอบงานรวดเร็ว",
                  icon: <Bolt className="text-white" />
                },
                {
                  title: "พับและขึ้นรูปโลหะ",
                  desc: "บริการพับและขึ้นรูปโลหะโดยผู้เชี่ยวชาญ เพื่อปรับแต่งวัสดุของคุณอย่างแม่นยำตามแบบร่าง",
                  icon: <Layers className="text-white" />
                },
                {
                  title: "งานประกอบและเชื่อม",
                  desc: "บริการงานประกอบและเชื่อมแบบครบวงจร โดยช่างมืออาชีพที่ได้รับการรับรองมาตรฐาน",
                  icon: <Wrench className="text-white" />
                },
                {
                  title: "ซ่อมบำรุงรักษาเชิงรุก",
                  desc: "บริการบำรุงรักษาเชิงป้องกันและดูแลรักษาเครื่องจักรอุตสาหกรรมของคุณเพื่อให้ทำงานได้อย่างมีประสิทธิภาพสูงสุด",
                  icon: <Factory className="text-white" />
                }
              ].map((service, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                >
                  <div className="size-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-[#0f0f0f]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-8 leading-tight">ทำไมต้องเลือก IMS?</h2>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="size-12 shrink-0 bg-white/10 rounded-xl flex items-center justify-center">
                      <Bolt className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">รับงานด่วน! เร่งได้ งานเสร็จไว พร้อมใช้งาน</h3>
                      <p className="text-slate-400">เราเข้าใจว่าเวลาคือสิ่งสำคัญ บริการงานด่วนคุณภาพสูงเพื่อตอบโจทย์ธุรกิจของคุณ</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="size-12 shrink-0 bg-white/10 rounded-xl flex items-center justify-center">
                      <MapPin className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">ให้บริการในเขตระยอง และพื้นที่ใกล้เคียง</h3>
                      <p className="text-slate-400">ตั้งอยู่ในจุดยุทธศาสตร์อุตสาหกรรม พร้อมให้บริการรับ-ส่งงานที่รวดเร็ว</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPQZhPPv1t1DKooqKFGV-6JWq5tZXx2HamyP1Iaf8RoD6BPw32QpFMgiW4MsoxlxKQi-sUwDb2fR6Ey5NN-pRoGPNr92pITh2gTj6PQfSWwSjusS7F-LZ_OqrAKFTTDKGnXeBIwV92m5GC-olI8PUdJI9AJ5wi4KEC8vrAHAZodI7Ie-N4Q6O5_4KPLTQCAyzzDl_eg9-FzjYSyP0Qn2pfK2ERLoHYXFhW4tMnU-y7vVEnrO6KK4d3au6SpsJeS6A4f__GkGpZsQMO" 
                  alt="Machine detail"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <p className="text-white font-medium">State-of-the-art equipment ensuring precision in every cut.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">ติดต่อเรา</h2>
              <p className="text-slate-400">เราพร้อมให้คำปรึกษาและประเมินราคาสำหรับโครงการของคุณ</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="size-14 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Phone / Line ID</h3>
                <p className="text-slate-400">063-482-7383</p>
              </div>
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="size-14 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Working Hours</h3>
                <p className="text-slate-400">จันทร์ - ศุกร์<br />8:00 - 17:00 น.</p>
              </div>
              <div className="p-8 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="size-14 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Location</h3>
                <p className="text-slate-400">ระยอง, ประเทศไทย</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12">
                <h3 className="text-2xl font-bold mb-8">ส่งข้อความหาเรา</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-400">ชื่อ-นามสกุล</label>
                      <input 
                        type="text" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white/30 focus:ring-0 transition-all outline-none"
                        placeholder="กรอกชื่อของคุณ"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-400">อีเมล</label>
                      <input 
                        type="email" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white/30 focus:ring-0 transition-all outline-none"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">ข้อความ</label>
                    <textarea 
                      rows={4}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-white/30 focus:ring-0 transition-all outline-none resize-none"
                      placeholder="รายละเอียดโครงการของคุณ..."
                    />
                  </div>
                  <button className="w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-slate-200 transition-all">
                    ส่งข้อความ
                  </button>
                </form>
              </div>
              <div className="rounded-3xl overflow-hidden border border-white/10 h-full min-h-[400px]">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1s7bc-n8Z9xaAUtMX-8oR-mNUw1d99cDYF8tTSgkMF3Lbxt3bRGVqdbKtGDP7e3Mdj9nqV_RctH47x239-oQQpn8cnuDHTk5bKy73sQGitSZSd4jN4Kz9m3iKgKXpKOcwZEuDkkOKNkOi6LlrhfpcNwCQ1QI2rJMuKVRXVd0AkkuZQtHS_3vX75lLFTVK_QlliIIXZYQwOI8-lPzHG7W0ukGeurqNQIqXOJw3K6lp1jNWiI9RimT2_Sch_T8LWernWfNzVPBpHSOL" 
                  alt="Map location"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {IMS_LOGO}
            <div className="flex gap-8 text-sm text-slate-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
            <p className="text-sm text-slate-600">© 2024 IMS Metal Fabrication. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
