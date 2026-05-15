import { ChevronDown, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactUs() {
  return (
    <div className="w-full min-h-[120vh] pointer-events-auto bg-transparent pt-32 sm:pt-40 pb-20 flex flex-col items-center justify-center">
      
      <div className="w-full max-w-xl px-5 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight mb-4 shadow-sm">
            Let's connect.
          </h1>
          <p className="text-xl text-white/80 font-light">
            Experiencing luxury starts with a conversation. Reach out to our concierges today.
          </p>
        </motion.div>

        {/* Liquid Glass Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="bg-white/10 backdrop-blur-3xl border border-white/20 shadow-2xl rounded-[2rem] p-8 sm:p-12 relative overflow-hidden"
        >
          {/* Subtle light leak effects inside the glass */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-400/20 blur-3xl rounded-full pointer-events-none"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-indigo-400/20 blur-3xl rounded-full pointer-events-none"></div>

          <form className="relative z-10 flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[11px] font-bold text-white/70 uppercase tracking-[0.2em] pl-1">Name</label>
              <input 
                type="text" 
                id="name"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all font-light text-lg cursor-none"
                placeholder="E.g. Jane Doe"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[11px] font-bold text-white/70 uppercase tracking-[0.2em] pl-1">Email</label>
              <input 
                type="email" 
                id="email"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all font-light text-lg cursor-none"
                placeholder="jane@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-[11px] font-bold text-white/70 uppercase tracking-[0.2em] pl-1">Phone Number</label>
              <input 
                type="tel" 
                id="phone"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all font-light text-lg cursor-none"
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="request" className="text-[11px] font-bold text-white/70 uppercase tracking-[0.2em] pl-1">Request Area</label>
              <div className="relative">
                <select 
                  id="request"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all font-light text-lg appearance-none cursor-none"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.05)"
                  }}
                  defaultValue="default"
                >
                  <option value="default" disabled className="bg-black text-white">Select an option...</option>
                  <option value="account" className="bg-black text-white">Account Opening</option>
                  <option value="business" className="bg-black text-white">Business Services</option>
                  <option value="support" className="bg-black text-white">Technical Support</option>
                  <option value="wealth" className="bg-black text-white">Wealth Management</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
                  <ChevronDown size={20} />
                </div>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="mt-4 w-full bg-white text-blue-900 font-bold text-lg py-5 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl hover:shadow-2xl cursor-none"
            >
              Submit Request <Send size={18} className="translate-x-1" />
            </motion.button>
          </form>

        </motion.div>
      </div>
    </div>
  );
}
