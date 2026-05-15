import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutUs() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const container = sliderContainerRef.current;
      const slider = sliderRef.current;
      
      if (container && slider) {
        const scrollAmount = slider.scrollWidth - window.innerWidth;
        
        if (scrollAmount > 0) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: `+=${scrollAmount * 1.5}`, // 1.5x gives it a more luxurious, slow scroll feel
              pin: true,
              scrub: 1.2,
              invalidateOnRefresh: true,
            }
          });

          // Move the entire timeline track left
          tl.to(slider, {
            x: -scrollAmount,
            ease: "none",
          });

          // Parallax the giant year background text to move slightly slower
          const years = gsap.utils.toArray('.timeline-year-parallax');
          years.forEach((year) => {
             gsap.to(year as HTMLElement, {
               x: 200, 
               ease: "none",
               scrollTrigger: {
                 trigger: container,
                 start: "top top",
                 end: `+=${scrollAmount * 1.5}`,
                 scrub: 1.2,
               }
             });
          });
        }
      }
    });

    return () => ctx.revert();
  }, []);

  const timelineData = [
    { year: "2023", text: "Reve Banque is founded. We assembled a team of finance veterans and technology experts with a shared vision." },
    { year: "2024", text: "Launched our flagship app. Within six months, we surpassed 1 million users globally." },
    { year: "2025", text: "Introduced high-yield savings accounts and international physical cards, removing borders from banking." },
    { year: "2026", text: "Achieved profitability and launched our business suite to support entrepreneurs worldwide." },
  ];

  const teamData = [
    { name: "Julian Vance", role: "CEO & Co-founder", desc: "Former investment banker on a mission to democratize finance." },
    { name: "Elena Rostova", role: "Chief Technology Officer", desc: "Security and distributed systems expert from top tech firms." },
    { name: "Marcus Chen", role: "Chief Financial Officer", desc: "Guiding our compliance and financial stability strategies." },
    { name: "Sarah Al-Fayed", role: "Head of Product", desc: "Designing intuitive, user-centric banking experiences." },
    { name: "David Osei", role: "VP of Engineering", desc: "Architecting scale and ensuring zero downtime." },
    { name: "Jessica Bloom", role: "Head of Customer Success", desc: "Dedicated to ensuring every user is financially empowered." },
  ];

  return (
    <div className="w-full pointer-events-auto bg-transparent">
      
      {/* Hero + Horizontal timeline slider */}
      <section ref={sliderContainerRef} className="w-full h-screen flex flex-col pt-32 sm:pt-40 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/0 pointer-events-none z-0" />
        
        <div className="px-5 sm:px-8 max-w-7xl mx-auto w-full z-10 shrink-0">
          <h1 className="text-5xl sm:text-7xl font-bold text-white tracking-tight mb-6 mt-8 sm:mt-12">
            Our Story.
          </h1>
          <p className="text-xl sm:text-2xl text-white/80 leading-relaxed max-w-3xl font-light">
            We are a collective of financial innovators and engineers dedicated to a simple but profound mission: making premium banking accessible to everyone.
          </p>
        </div>

        <div className="flex-1 flex items-center relative z-10 w-full overflow-hidden">
          <div ref={sliderRef} className="flex gap-16 sm:gap-32 px-5 sm:px-8 pl-5 sm:pl-[10vw] pr-[50vw]">
            {timelineData.map((item, i) => (
              <div key={i} className="flex flex-col min-w-[320px] w-[320px] sm:min-w-[450px] sm:w-[450px] relative">
                {/* Parallax background year */}
                <span className="timeline-year-parallax absolute -top-16 sm:-top-24 left-0 text-[8rem] sm:text-[14rem] font-extrabold text-white/5 pointer-events-none tracking-tighter leading-none select-none">
                  {item.year}
                </span>
                
                <div className="relative z-10 border-t border-white/30 pt-6 mt-16 sm:mt-24">
                  <h3 className="text-3xl font-bold text-white mb-4">{item.year}</h3>
                  <p className="text-white/70 font-light text-lg sm:text-xl leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto w-full">
        {/* Small description below slider */}
        <div className="mb-24">
          <p className="text-[16px] text-white/70 leading-relaxed max-w-[20rem] font-light">
            Since our inception, our focus has always been on user-centric design paired with uncompromising financial security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20">
            <div className="flex gap-1 mb-6 text-yellow-400">
              {'★★★★★'}
            </div>
            <p className="text-xl text-white font-medium mb-6 leading-relaxed">
              "Reve Banque completely changed the way I manage my money. The instant notifications and zero-fee international transfers are absolute game changers."
            </p>
            <p className="text-sm text-white/60 font-bold uppercase tracking-wider">— Amanda L.</p>
          </div>
          
          <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20">
            <div className="flex gap-1 mb-6 text-yellow-400">
              {'★★★★★'}
            </div>
            <p className="text-xl text-white font-medium mb-6 leading-relaxed">
              "As a freelancer working with global clients, the multi-currency accounts have saved me thousands in conversion fees. Support is also exceptional."
            </p>
            <p className="text-sm text-white/60 font-bold uppercase tracking-wider">— Robert T.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-5 sm:px-8 max-w-7xl mx-auto w-full border-t border-white/20">
        <h2 className="text-4xl font-bold text-white mb-16 tracking-tight text-left">The minds behind the bank.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamData.map((member, i) => (
            <div key={i} className="p-8 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 text-white border border-white/20">
                <User size={28} />
              </div>
              <h4 className="font-bold text-white text-xl mb-1">{member.name}</h4>
              <p className="text-xs font-bold text-white/70 uppercase tracking-widest mb-4">{member.role}</p>
              <p className="text-base text-white/80 leading-relaxed font-light">{member.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-5 sm:px-8 max-w-3xl mx-auto w-full mb-32">
        <h2 className="text-4xl font-bold text-white mb-12 tracking-tight text-center">Questions? We have answers.</h2>
        
        <div className="space-y-4">
          {[
            { q: "Is my money safe with Reve Banque?", a: "Absolutely. All funds are held by our partner banks and are protected up to the maximum legal limit." },
            { q: "Are there really zero hidden fees?", a: "Yes. We don't charge maintenance fees, overdraft fees, or hidden foreign transaction marks. Our pricing is completely transparent." },
            { q: "How long does it take to open an account?", a: "Usually less than 3 minutes. Just download the app, verify your identity, and your virtual card is ready to use instantly." },
            { q: "Can I use Reve Banque for my business?", a: "Yes, we offer specialized business accounts tailored for freelancers, startups, and growing enterprises." },
          ].map((faq, i) => (
            <div key={i} className="rounded-2xl p-6 bg-white/10 backdrop-blur-md border border-white/20">
              <div className="flex justify-between items-center cursor-pointer group">
                <h4 className="font-semibold text-white text-lg">{faq.q}</h4>
                <ChevronDown className="text-white/50 group-hover:text-white transition-colors" size={20} />
              </div>
              <p className="text-white/80 mt-4 leading-relaxed font-light">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
