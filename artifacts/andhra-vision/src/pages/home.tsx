import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight, CheckCircle2, Eye, MapPin, Tablet, Truck, BarChart3, Activity, ShieldCheck, Database, Users, Globe2, ArrowRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import screeningImg from "../assets/images/screening.png";
import dashboardImg from "../assets/images/dashboard.png";
import mapImg from "../assets/images/map-abstract.png";

// Data
const coverageData = [
  { name: "Srikakulam", screenings: 45000, target: 50000 },
  { name: "Vizianagaram", screenings: 38000, target: 45000 },
  { name: "Visakhapatnam", screenings: 62000, target: 65000 },
  { name: "East Godavari", screenings: 55000, target: 60000 },
  { name: "West Godavari", screenings: 58000, target: 65000 },
  { name: "Krishna", screenings: 48000, target: 55000 },
  { name: "Guntur", screenings: 52000, target: 60000 },
];

const timelineData = [
  { month: "Jan", patients: 12000 },
  { month: "Feb", patients: 25000 },
  { month: "Mar", patients: 45000 },
  { month: "Apr", patients: 85000 },
  { month: "May", patients: 120000 },
  { month: "Jun", patients: 185000 },
];

// Animation variants
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary selection:text-white overflow-hidden">
      
      {/* 1. Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-inner">
              <Eye className="text-white w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-lg leading-none tracking-tight text-slate-900">AP Vision Outreach</div>
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mt-1">By Akriti Ophthalmic</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#mission" className="hover:text-primary transition-colors">Mission</a>
            <a href="#workflow" className="hover:text-primary transition-colors">Workflow</a>
            <a href="#impact" className="hover:text-primary transition-colors">Impact Data</a>
            <div className="px-5 py-2.5 bg-primary text-white rounded-md cursor-pointer hover:bg-primary/90 transition-colors shadow-md shadow-primary/20 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Live Dashboard
            </div>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden" 
            animate="show" 
            variants={staggerContainer}
            className="relative z-10"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-sm font-medium text-slate-700 mb-6 border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(10,126,164,0.8)]" />
              Illuminating Lives Across All Districts
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Clear vision for <br/>
              <span className="text-primary relative">
                every citizen.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
              A flagship public health initiative bringing clinical precision and affordable eye care to millions across Andhra Pradesh. Powered by technology, driven by dignity.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4">
              <a href="#mission" className="px-6 py-3.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 flex items-center gap-2 hover:-translate-y-0.5">
                Explore Program Details <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
            style={{ y: heroY, opacity: heroOpacity }}
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative border-4 border-white/50">
              <img src={screeningImg} alt="Eye screening in rural Andhra Pradesh" className="object-cover w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div className="text-white">
                  <div className="text-sm font-medium text-white/80 mb-1">Active Operations</div>
                  <div className="text-lg font-semibold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Live Field Screening
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Stat Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-8 -left-8 bg-white p-5 rounded-xl shadow-xl border border-slate-100 flex items-center gap-4 z-20"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <div className="text-3xl font-extrabold text-slate-900 leading-none mb-1">26</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Districts Covered</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. The Problem Statement */}
      <section id="mission" className="py-24 bg-slate-50 px-6 border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">The Challenge</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">The silent crisis of uncorrected vision.</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              Millions in Andhra Pradesh live with preventable or treatable vision impairments. For large rural populations, formal eye exams have never been accessible, diminishing school performance, workforce productivity, and quality of life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "No Prior Diagnostics", desc: "Large rural populations have never undergone a formal, clinical eye examination.", icon: Eye },
              { title: "Economic Barriers", desc: "High-quality spectacles remain unaffordable for economically weaker sections.", icon: Users },
              { title: "Productivity Loss", desc: "Uncorrected vision quietly severely impairs education outcomes and adult workforce output.", icon: BarChart3 }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 mb-6">
                  <item.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Program Goal / Solution */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="order-2 lg:order-1"
          >
            <motion.h2 variants={fadeInUp} className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Our Mandate</motion.h2>
            <motion.h3 variants={fadeInUp} className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 tracking-tight">Comprehensive care. <br/>Zero compromises.</motion.h3>
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 mb-8 leading-relaxed">
              We are deploying a 100% technology-driven, data-centric model to ensure absolute efficiency, transparency, and accountability across every district.
            </motion.p>
            
            <div className="space-y-6">
              {[
                { title: "Widespread Screening", desc: "Systematic vision screening across all 26 districts.", icon: Globe2 },
                { title: "Affordable Interventions", desc: "Distribution of high-quality, subsidized spectacles.", icon: ShieldCheck },
                { title: "Universal Coverage", desc: "A rigorous framework ensuring no citizen is left behind.", icon: Users }
              ].map((item, i) => (
                <motion.div variants={fadeInUp} key={i} className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center text-primary mt-1">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                    <p className="text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden relative shadow-2xl">
              <img src={mapImg} alt="Data visualization map" className="object-cover w-full h-full" />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent">
                <Database className="w-16 h-16 text-white/90 mb-6" />
                <h3 className="text-3xl font-bold mb-4">100% Data-Centric</h3>
                <p className="text-lg text-white/90">Real-time tracking from patient registration to final spectacle delivery.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Key Stats Banner */}
      <section className="bg-primary py-16 px-6 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-white/20">
            {[
              { value: "26", label: "Districts Covered" },
              { value: "21", label: "Day Spectacle Delivery" },
              { value: "100%", label: "eHR-Compliant EMR" },
              { value: "24/7", label: "Real-time Dashboards" }
            ].map((stat, i) => (
              <div key={i} className="text-center px-4">
                <div className="text-4xl md:text-5xl font-extrabold mb-2 text-white">{stat.value}</div>
                <div className="text-sm md:text-base font-medium text-white/80 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. How it Works / Workflow */}
      <section id="workflow" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">The Workflow</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Clinical precision at scale.</h3>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">An optimized, transparent workflow ensuring rapid diagnosis, accurate prescribing, and timely, verifiable delivery.</p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-slate-100 z-0" />
            
            <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
              {[
                { title: "Patient Screening", desc: "In-field diagnostic units deployed in remote and underserved areas.", icon: MapPin },
                { title: "PMOA Entry", desc: "Trained professionals perform visual acuity tests and refraction.", icon: Tablet },
                { title: "EMR System", desc: "Real-time tablet entry into eHR-compliant electronic medical records.", icon: Database },
                { title: "Government Reporting", desc: "Automated dashboards and spectacle delivery with SMS digital proof.", icon: Activity }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative z-10 flex flex-col items-center text-center group"
                >
                  <div className="w-24 h-24 rounded-full bg-white border-4 border-slate-50 shadow-xl flex items-center justify-center text-primary mb-6 transition-transform group-hover:-translate-y-2 group-hover:border-primary/20 group-hover:shadow-primary/10">
                    <step.icon className="w-10 h-10" />
                  </div>
                  <div className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">Step {i + 1}</div>
                  <h4 className="font-bold text-xl text-slate-900 mb-3">{step.title}</h4>
                  <p className="text-base text-slate-600 leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Tele-ophthalmology Deep Dive */}
      <section className="py-24 px-6 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-slate-900 to-slate-900 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary-foreground border border-primary/30 text-sm font-bold uppercase tracking-wider mb-8">
                <ShieldCheck className="w-4 h-4" /> Advanced Care Routing
              </div>
              <h3 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">Expert care,<br/>reachable anywhere.</h3>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                For complex cases, our trained PMOAs connect instantly with specialists via our secure tele-ophthalmology platform. A structured referral system ensures patients requiring advanced care are seamlessly directed to government and regional hospitals without losing clinical context.
              </p>
              <ul className="space-y-5">
                {[
                  "Remote consultations in real-time",
                  "Structured government hospital referrals",
                  "Continuity of care via eHR standard EMR"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 font-medium text-lg">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary-foreground" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
                <img src={dashboardImg} alt="Medical dashboard on tablet" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-slate-900/20 mix-blend-multiply" />
              </div>
              
              {/* Overlay UI element */}
              <div className="absolute -bottom-8 -left-8 bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-2xl shadow-black/50 max-w-xs">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-bold text-slate-300">Live Consult</div>
                  <span className="flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-2/3" />
                </div>
                <div className="mt-3 text-xs text-slate-400">Secure connection established</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Tech & Reporting Dashboard Section */}
      <section id="impact" className="py-24 bg-slate-50 px-6 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-1">
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Command Center</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">Real-time policy insights.</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Data isn't just collected; it's activated. Our centralized dashboard provides government officials with real-time monitoring, performance insights, and automated, policy-ready reporting.
              </p>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-primary/30 transition-colors">
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Automated Output</div>
                  <div className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Database className="w-5 h-5 text-primary" /> Government Reporting
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-accent/30 transition-colors">
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Patient Feedback</div>
                  <div className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Tablet className="w-5 h-5 text-accent" /> SMS Digital Proof
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-8">
              {/* Chart 1 */}
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" /> District Coverage Progress
                    </h4>
                    <div className="text-sm text-slate-500 mt-1">Screenings completed vs targets</div>
                  </div>
                  <span className="text-xs font-bold px-3 py-1.5 bg-green-50 text-green-700 rounded-full border border-green-200 w-fit flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Live Data
                  </span>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={coverageData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <RechartsTooltip 
                        cursor={{ fill: '#f8fafc' }}
                        contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Bar dataKey="screenings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Screenings Completed" maxBarSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2 */}
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                      <Activity className="w-5 h-5 text-accent" /> Program Acceleration
                    </h4>
                    <div className="text-sm text-slate-500 mt-1">Cumulative patients screened over time</div>
                  </div>
                </div>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={timelineData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <RechartsTooltip 
                        contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Area type="monotone" dataKey="patients" stroke="hsl(var(--accent))" strokeWidth={3} fillOpacity={1} fill="url(#colorPatients)" name="Total Screened" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 9. Future Vision & CTA */}
      <section className="relative py-32 px-6 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 bg-primary">
          <img src={mapImg} alt="Abstract map background" className="w-full h-full object-cover opacity-30 mix-blend-luminosity" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm font-bold uppercase tracking-widest mb-8">
            Future Vision
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-[1.1] tracking-tight">A scalable model for a clearer India.</h2>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            The AP Vision Outreach Program demonstrates that technology-enabled transparency and clinical rigor can operate at state-wide scale. A clear vision for every citizen is possible. It is replicable.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-slate-50 transition-colors w-full sm:w-auto shadow-xl flex items-center justify-center gap-2 group">
              Access Policy Report <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-primary-foreground/10 text-white border-2 border-white/30 font-bold rounded-lg hover:bg-white/20 transition-colors w-full sm:w-auto">
              National Scaling Inquiry
            </button>
          </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 text-white mb-6">
                <Eye className="w-8 h-8 text-primary" />
                <span className="font-bold tracking-tight text-xl">AP Vision Outreach</span>
              </div>
              <p className="text-slate-400 leading-relaxed max-w-sm mb-6">
                A flagship health initiative illuminating lives across all districts. Bringing clinical precision and affordable eye care to millions.
              </p>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">
                Implemented By
              </div>
              <div className="text-white font-bold text-lg mt-1">Akriti Ophthalmic Pvt Ltd</div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 tracking-wide">Program</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#mission" className="hover:text-primary transition-colors">Mission & Mandate</a></li>
                <li><a href="#workflow" className="hover:text-primary transition-colors">Clinical Workflow</a></li>
                <li><a href="#impact" className="hover:text-primary transition-colors">Data Dashboard</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Tele-ophthalmology</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 tracking-wide">Resources</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-primary transition-colors">Government Reports</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">PMOA Training Portal</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">eHR Standards</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Admin</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div>&copy; {new Date().getFullYear()} Akriti Ophthalmic Pvt Ltd. All rights reserved.</div>
            <div className="flex gap-6 font-medium">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}