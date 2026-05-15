import { ArrowRight, ShieldCheck, Zap, Globe, Smartphone, CreditCard, Landmark } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 100 } }
  };

  return (
    <>
      {/* Hero section */}
      <section className="relative w-full min-h-[90vh] flex flex-col pl-0 pr-0 items-center justify-center pt-32 sm:pt-40 text-center overflow-hidden pointer-events-auto bg-transparent">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="px-5 z-10 flex flex-col items-center max-w-5xl mx-auto"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs font-bold uppercase tracking-wider mb-8">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
            Elevating Your Finances
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.05] mb-8 tracking-tight">
            Banking beyond <br className="hidden sm:block" /> the traditional.
          </motion.h1>
          <motion.p variants={itemVariants} className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl font-light">
            Empowering your financial dreams with seamless, secure, and smart banking solutions designed for the modern world.
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-center w-full sm:w-auto">
            <button className="cursor-none w-full sm:w-auto bg-white text-blue-900 text-base font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-all shadow-lg hover:-translate-y-0.5">
              Open Free Account
            </button>
            <button className="cursor-none w-full sm:w-auto flex items-center justify-center gap-2 text-white border border-white/30 bg-white/10 backdrop-blur-sm text-base font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-colors group">
              Explore Features <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
          
          <motion.div variants={itemVariants} className="mt-20 pt-10 border-t border-white/20 w-full flex flex-wrap justify-center gap-8 sm:gap-16 opacity-80 text-white hover:opacity-100 transition-opacity duration-500">
            {/* Mock partner logos */}
            <div className="text-xl font-bold font-serif">TechCrunch</div>
            <div className="text-xl font-bold font-sans tracking-tighter">Bloomberg</div>
            <div className="text-xl font-bold font-mono">FORBES</div>
            <div className="text-xl font-bold font-serif italic">The Wall Street Journal</div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Us Section (Teaser) */}
      <section className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col justify-center w-full pointer-events-auto bg-transparent">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">Our Vision.</h2>
            <p className="text-lg text-white/80 mb-6 leading-relaxed">
              We believe that financial freedom shouldn't be a luxury. Reve Banque was founded in 2023 with a mission to dismantle the barriers of traditional banking, offering transparent, accessible, and high-yield financial products for everyone.
            </p>
            <p className="text-lg text-white/80 leading-relaxed mb-8">
              Through intuitive technology and a commitment to zero hidden fees, we are building a financial ecosystem that works for you, not against you. Your dreams are our blueprint.
            </p>
            <button className="flex items-center gap-2 text-white font-semibold hover:text-white/80 transition-colors">
              Learn about our journey <ArrowRight size={16} />
            </button>
          </div>
          <div className="relative">
            <div className="aspect-square bg-white/10 backdrop-blur-md rounded-[2rem] p-8 flex items-center justify-center relative overflow-hidden border border-white/20">
               <div className="relative z-10 w-full max-w-xs bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl p-6 border border-white/50 transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                 <div className="flex justify-between items-start mb-8">
                   <Landmark className="text-blue-600" size={32} />
                   <Globe className="text-gray-300" size={24} />
                 </div>
                 <div className="mb-6">
                   <div className="text-sm text-gray-500 mb-1">Total Balance</div>
                   <div className="text-3xl font-bold text-gray-900">$24,592.00</div>
                 </div>
                 <div className="space-y-3">
                   <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center"><ArrowRight size={14} className="text-green-600 rotate-[-45deg]" /></div>
                     <div>
                       <div className="text-sm font-bold text-gray-900">Salary</div>
                       <div className="text-xs text-gray-500">Today</div>
                     </div>
                     <div className="ml-auto font-bold text-green-600">+$4,200.00</div>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 sm:py-32 px-5 sm:px-8 flex flex-col justify-center w-full pointer-events-auto bg-transparent">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
            <p className="text-xs font-bold tracking-widest text-white/80 uppercase mb-4">Financial Engineering</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Everything you need.<br/>Nothing you don't.</h2>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed font-light">
              A comprehensive suite of financial tools packed into one elegant application.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 sm:p-10 shadow-sm border border-white/20 hover:bg-white/20 transition-colors">
              <div className="w-14 h-14 bg-white/20 border border-white/20 rounded-2xl flex items-center justify-center mb-8">
                <ShieldCheck className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Bank-Grade Security</h3>
              <p className="text-white/80 leading-relaxed">
                Your outmost security is our priority. AES-256 encryption, biometric login, and real-time fraud detection.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 sm:p-10 shadow-sm border border-white/20 hover:bg-white/20 transition-colors">
              <div className="w-14 h-14 bg-white/20 border border-white/20 rounded-2xl flex items-center justify-center mb-8">
                <Zap className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Transfers</h3>
              <p className="text-white/80 leading-relaxed">
                Send and receive money instantly, anywhere in the world, without the exorbitant fees.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 sm:p-10 shadow-sm border border-white/20 hover:bg-white/20 transition-colors">
              <div className="w-14 h-14 bg-white/20 border border-white/20 rounded-2xl flex items-center justify-center mb-8">
                <CreditCard className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Global Cards</h3>
              <p className="text-white/80 leading-relaxed">
                Virtual and physical cards with zero foreign transaction fees. Spend like a local everywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 sm:py-32 px-5 sm:px-8 max-w-7xl mx-auto border-b border-white/20 flex flex-col justify-center w-full pointer-events-auto bg-transparent">
        <div className="w-full">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 tracking-tight">Empowering a new economy.</h2>
          <p className="text-lg text-white/80 leading-relaxed font-light">
            Join thousands of users who have already made the switch to a smarter way of banking.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 sm:gap-16">
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-5xl sm:text-6xl font-bold text-white mb-3">2M+</span>
            <span className="text-sm font-semibold text-white/70 uppercase tracking-widest">Active Users</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-5xl sm:text-6xl font-bold text-white mb-3">$0</span>
            <span className="text-sm font-semibold text-white/70 uppercase tracking-widest">Hidden Fees</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-5xl sm:text-6xl font-bold text-white mb-3">5%</span>
            <span className="text-sm font-semibold text-white/70 uppercase tracking-widest">APY Savings</span>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-5xl sm:text-6xl font-bold text-white mb-3">150+</span>
            <span className="text-sm font-semibold text-white/70 uppercase tracking-widest">Countries Supported</span>
          </div>
        </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-32 px-5 sm:px-8 flex flex-col items-center text-center pointer-events-auto bg-transparent">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8 tracking-tight">Ready to start dreaming?</h2>
        <button className="bg-white text-blue-900 text-lg font-semibold px-10 py-5 rounded-2xl hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
          Create Account in 3 Minutes
        </button>
      </section>
    </>
  );
}
