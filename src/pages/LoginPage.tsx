import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Leaf, Eye, EyeOff, Store, Phone, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

const LoginPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'masuk' | 'daftar'>('masuk');
  
  // Form fields
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [storeName, setStoreName] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || !password) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dashboard/mitra');
    }, 1000);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName || !phoneNumber || !password) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/become-mitra');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col md:flex-row overflow-hidden font-sans">
      {/* Left Pane (Web Branding) */}
      <div className="hidden md:flex md:w-5/12 lg:w-1/2 relative bg-zinc-950 overflow-hidden p-16 flex-col justify-between">
        <img 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop" 
          alt="Branding" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 text-[#00A36C]">
            <Leaf className="w-10 h-10 fill-[#00A36C] stroke-[#00A36C]" />
            <span className="text-3xl font-extrabold tracking-tighter text-white">FoodRescue</span>
          </div>
        </div>

        <div className="relative z-10 max-w-md space-y-4">
          <h1 className="text-5xl font-extrabold text-white leading-tight">Nutrisi untuk komunitas.</h1>
          <p className="text-lg text-white/80">Bergabunglah dengan 10.000+ mitra lokal yang menyelamatkan makanan layak konsumsi dari limbah, mengubah surplus menjadi dampak nyata.</p>
        </div>
      </div>

      {/* Right Pane (Interactive Form) */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative bg-white">
        {/* Mobile Header (Branding) */}
        <div className="absolute top-8 left-6 flex items-center gap-2">
          <Leaf className="w-8 h-8 fill-[#00A36C] stroke-[#00A36C] transform rotate-12" />
          <span className="text-2xl font-extrabold tracking-tight text-[#00A36C]">FoodRescue</span>
        </div>

        <div className="w-full max-w-[400px] mt-16 md:mt-0 space-y-8">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-3xl font-black text-zinc-900 tracking-tight">Selamat datang</h2>
            <p className="text-sm text-zinc-500">
              {activeTab === 'masuk' 
                ? 'Masuk ke akun mitra Anda untuk mengelola produk surplus.' 
                : 'Daftarkan bisnis Anda dan mulai menyelamatkan makanan hari ini.'}
            </p>
          </div>

          {/* Segmented Tab Navigation */}
          <div className="flex bg-[#F1F3F5] p-1 rounded-xl w-full">
            <button
              type="button"
              onClick={() => {
                setActiveTab('masuk');
                setShowPassword(false);
              }}
              className={cn(
                "flex-grow py-2.5 text-sm font-bold rounded-lg transition-all cursor-pointer",
                activeTab === 'masuk' 
                  ? "bg-[#00A36C] text-white shadow-sm" 
                  : "text-zinc-500 hover:text-zinc-800"
              )}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('daftar');
                setShowPassword(false);
              }}
              className={cn(
                "flex-grow py-2.5 text-sm font-bold rounded-lg transition-all cursor-pointer",
                activeTab === 'daftar' 
                  ? "bg-[#00A36C] text-white shadow-sm" 
                  : "text-zinc-500 hover:text-zinc-800"
              )}
            >
              Daftar
            </button>
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            {activeTab === 'masuk' ? (
              <motion.form
                key="login-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleLoginSubmit}
                className="space-y-4"
              >
                {/* Phone Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Nomor Telepon</label>
                  <div className="flex items-center bg-[#F1F3F5] rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#00A36C]/20 transition-all">
                    <span className="text-base font-bold text-zinc-500 mr-2 border-r border-zinc-300 pr-2">+62</span>
                    <input 
                      type="tel"
                      required
                      placeholder="812 3456 7890"
                      className="bg-transparent border-none outline-none w-full text-base font-semibold text-zinc-800 placeholder-zinc-400 focus:ring-0 p-0"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Kata Sandi</label>
                    <a href="#" className="text-xs font-bold text-[#00A36C] hover:underline">Lupa Sandi?</a>
                  </div>
                  <div className="flex items-center bg-[#F1F3F5] rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#00A36C]/20 transition-all">
                    <input 
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Masukkan kata sandi"
                      className="bg-transparent border-none outline-none w-full text-base font-semibold text-zinc-800 placeholder-zinc-400 focus:ring-0 p-0"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-zinc-400 hover:text-zinc-600 focus:outline-none ml-2"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#00A36C] hover:bg-[#009260] text-white rounded-xl font-bold text-base shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer mt-6 disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <span>Masuk Sekarang</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="register-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleRegisterSubmit}
                className="space-y-4"
              >
                {/* Store Name Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Nama Toko / Bisnis</label>
                  <div className="flex items-center bg-[#F1F3F5] rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#00A36C]/20 transition-all">
                    <input 
                      type="text"
                      required
                      placeholder="Masukkan nama bisnis Anda"
                      className="bg-transparent border-none outline-none w-full text-base font-semibold text-zinc-800 placeholder-zinc-400 focus:ring-0 p-0"
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                    />
                  </div>
                </div>

                {/* Phone Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Nomor Telepon</label>
                  <div className="flex items-center bg-[#F1F3F5] rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#00A36C]/20 transition-all">
                    <span className="text-base font-bold text-zinc-500 mr-2 border-r border-zinc-300 pr-2">+62</span>
                    <input 
                      type="tel"
                      required
                      placeholder="812 3456 7890"
                      className="bg-transparent border-none outline-none w-full text-base font-semibold text-zinc-800 placeholder-zinc-400 focus:ring-0 p-0"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Kata Sandi Baru</label>
                  <div className="flex items-center bg-[#F1F3F5] rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#00A36C]/20 transition-all">
                    <input 
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Buat kata sandi aman"
                      className="bg-transparent border-none outline-none w-full text-base font-semibold text-zinc-800 placeholder-zinc-400 focus:ring-0 p-0"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-zinc-400 hover:text-zinc-600 focus:outline-none ml-2"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#00A36C] hover:bg-[#009260] text-white rounded-xl font-bold text-base shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer mt-6 disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <span>Daftar Sekarang</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Divider */}
          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-zinc-200"></div>
            <span className="flex-shrink mx-4 text-xs font-bold text-zinc-400 tracking-wider">ATAU MASUK DENGAN</span>
            <div className="flex-grow border-t border-zinc-200"></div>
          </div>

          {/* SSO Options */}
          <div className="flex justify-center gap-4">
            <button type="button" className="w-12 h-12 rounded-full bg-[#F1F3F5] hover:bg-zinc-200 flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95" title="Google">
              <svg className="w-5 h-5 text-zinc-700 fill-current" viewBox="0 0 24 24">
                <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C18.155 2.502 15.427 1 12.24 1 5.923 1 1 5.923 1 12s4.923 11 11.24 11c6.592 0 11-4.64 11-11.2 0-.756-.08-1.334-.176-1.515H12.24z"/>
              </svg>
            </button>
            <button type="button" className="w-12 h-12 rounded-full bg-[#F1F3F5] hover:bg-zinc-200 flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95" title="Facebook">
              <svg className="w-5 h-5 text-zinc-700 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </button>
            <button type="button" className="w-12 h-12 rounded-full bg-[#F1F3F5] hover:bg-zinc-200 flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95" title="GitHub">
              <svg className="w-5 h-5 text-zinc-700 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
            </button>
            <button type="button" className="w-12 h-12 rounded-full bg-[#F1F3F5] hover:bg-zinc-200 flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95" title="Apple">
              <svg className="w-5 h-5 text-zinc-700 fill-current" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.84-.98 2.94.1.08.2.12.3.12.87 0 1.95-.57 2.51-1.45z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
