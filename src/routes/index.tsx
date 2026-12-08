import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, Cpu, Globe2, ShieldCheck, Truck, Network, Boxes, Sparkles,
  Factory, Award, Zap, Layers, ChevronDown, CircuitBoard, Server, MapPin, Plus, Star,
} from "lucide-react";
import Layout from "@/components/Layout";
import { Reveal } from "@/components/Reveal";
import { products } from "@/data/products";
import { useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <Layout>
      <Hero />
      <BrandIntro />
      <TechShowcase />
      <WhyChooseUs />
      <Categories />
      <GlobalNetwork />
      <Logistics />
      <Stats />
      <Timeline />
      <Strengths />
      <ImportExport />
      <TechHighlights />
      <FeaturedProducts />
      <Industries />
      <Certifications />
      <Coverage />
      <FAQ />
      <CTABanner />
    </Layout>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden bg-[#0a0a0a] pt-32 pb-20">
      {/* Background mờ ảo */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent blur-3xl" />
      </div>

      <div className="container relative z-10 px-4 flex flex-col items-center">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 px-4 py-1 border border-primary/30 rounded-full bg-primary/5 backdrop-blur-md"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">
            The Next Gen Supply Chain
          </span>
        </motion.div>

        {/* PHẦN CHỮ - Đẩy lên trên cùng bằng z-index cao */}
        <div className="relative z-20 text-center mb-[-20px]"> {/* Giảm margin-bottom âm xuống để không đè nhiều */}
          <motion.h1 
            style={{ y: y1 }}
            className="text-[13vw] md:text-[11vw] font-black leading-[0.8] tracking-tighter uppercase italic select-none"
          >
            <span className="block text-white">Powering</span>
            <span className="block text-transparent stroke-text opacity-40">Global</span>
            <span className="block bg-gradient-to-r from-primary via-emerald-400 to-primary bg-clip-text text-transparent">
              Tech
            </span>
          </motion.h1>
        </div>

        {/* PHẦN ẢNH & STATS - Dùng margin âm để kéo sát lên trên chữ */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-5xl z-10 mx-auto" 
        >
          <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200" 
              className="w-full h-[400px] object-cover grayscale brightness-90"
              alt="Hardware"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </motion.div>
      </div>
      
        <div className="absolute right-4 md:right-10 top-[60%] -translate-y-1/2 flex flex-col gap-12 z-30">
          {[
            ["Global", "Trade Orientation"],
            ["Technical", "Product Focus"],
            ["B2B", "Supply Approach"],
          ].map(([val, label], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-right flex flex-col items-end group"
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl md:text-5xl font-black text-white group-hover:text-primary transition-all italic leading-none">
                  {val}
                </div>

                <div className="w-1.5 h-12 bg-primary rounded-full shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
              </div>

              <div className="text-[10px] tracking-[0.3em] uppercase text-primary/70 font-bold mt-2 pr-4">
                {label}
              </div>
            </motion.div>
          ))}
        </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .stroke-text {
          -webkit-text-stroke: 1.5px rgba(255,255,255,0.2);
        }
      `}} />
    </section>
  );
}

function BrandIntro() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">The Company</div>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-gradient">Global technology trade</span> and Marketing Ads
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="mb-2 text-xl font-semibold">Technology Import &amp; Export</h3>
                <p className="text-muted-foreground leading-relaxed">
                  GREENTECH IMPORT AND EXPORT COMPANY LIMITED supplies computer components, industrial
                  computing systems, networking equipment and AI hardware. We support international buyers
                  with procurement, quality inspection, trade compliance and logistics.
                </p>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold">Marketing Ads</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We help businesses promote their products and services and reach relevant audiences through
                  paid digital advertising.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TechShowcase() {
  const items = [
    { icon: CircuitBoard, title: "Components", desc: "SSDs, RAM, GPUs, CPUs and motherboards from premium tier suppliers." },
    { icon: Server, title: "Industrial Systems", desc: "Rugged industrial PCs, edge servers and embedded modules for harsh environments." },
    { icon: Network, title: "Network Infrastructure", desc: "Enterprise switching, 10G/100G transceivers and 5G connectivity hardware." },
    { icon: Cpu, title: "AI & Embedded", desc: "Edge AI accelerators, FPGA boards and IoT devices for next-gen applications." },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Technology Showcase</div>
          <h2 className="text-4xl lg:text-5xl font-bold">Engineered for the modern enterprise</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6 }} className="relative h-full p-7 rounded-2xl glass glow-border overflow-hidden group">
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl group-hover:bg-primary/30 transition" />
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-5 ring-1 ring-primary/30">
                  <it.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{it.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const reasons = [
    { icon: ShieldCheck, title: "Verified Quality", desc: "Multi-stage inspection at origin and pre-shipment, full traceability on every SKU." },
    { icon: Globe2, title: "Global Reach", desc: "Active customer base across many countries with localized fulfilment partners." },
    { icon: Truck, title: "Logistics Excellence", desc: "FCL, LCL, air & express options optimized by lane and Incoterm." },
    { icon: Award, title: "Certified Operations", desc: "ISO 9001 quality management plus product CE / FCC / RoHS compliance." },
    { icon: Zap, title: "Fast Quotations", desc: "Structured RFQ workflow returning detailed offers within 24 business hours." },
    { icon: Layers, title: "OEM Capabilities", desc: "White-label, custom firmware, packaging and BOM optimization at scale." },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Why Choose Us</div>
          <h2 className="text-4xl lg:text-5xl font-bold">Six reasons clients keep coming back</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="h-full p-6 rounded-2xl glass hover:bg-primary/5 transition group">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition">
                    <r.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1.5">{r.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Categories() {
  const cats = [
    { name: "Storage & Memory", img: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80", count: "SSD · RAM · NAS" },
    { name: "Graphics & Compute", img: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=80", count: "GPU · CPU · AI" },
    { name: "Industrial Systems", img: "/assets/thumb/2.jpg", count: "Industrial PC · Edge" },
    { name: "Networking", img: "/assets/thumb/1.jpg", count: "Switch · 5G · Fiber" },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Featured Categories</div>
            <h2 className="text-4xl lg:text-5xl font-bold">Built around four core verticals</h2>
          </div>
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">View all <ArrowRight className="w-4 h-4" /></Link>
        </Reveal>
        <div className="grid grid-cols-12 gap-4 auto-rows-[260px]">
          {cats.map((c, i) => (
            <Reveal key={i} delay={i * 0.08} className={`relative col-span-12 sm:col-span-6 ${i === 0 ? "lg:col-span-5 lg:row-span-2" : "lg:col-span-" + (i === 1 ? "7" : i === 2 ? "4" : "3")}`}>
              <Link to="/products" className="group relative block h-full rounded-3xl overflow-hidden glass">
                <img src={c.img} alt={c.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-xs uppercase tracking-wider text-primary mb-2">{c.count}</div>
                  <div className="text-2xl font-bold">{c.name}</div>
                </div>
                <div className="absolute top-5 right-5 w-10 h-10 rounded-full glass-strong flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GlobalNetwork() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Global Network</div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">A worldwide trading lattice</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              From Asia-Pacific manufacturing clusters to North American distribution hubs and European service centers,
              our trade lanes are tuned for predictable lead times and resilient sourcing.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[["Asia Pacific", "Primary sourcing"], ["Europe", "Distribution & RMA"], ["North America", "Regional fulfilment"], ["MEA & LATAM", "Emerging markets"]].map(([t, d], i) => (
                <div key={i} className="p-4 rounded-xl glass flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold">{t}</div>
                    <div className="text-xs text-muted-foreground">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="relative aspect-square rounded-3xl glass-strong p-8 overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div className="relative w-full h-full">
                {[
                  [20, 30], [70, 25], [45, 50], [80, 60], [25, 70], [60, 78], [50, 18],
                ].map(([x, y], i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.15, type: "spring" }}
                    className="absolute"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div className="relative w-3 h-3 rounded-full bg-primary glow">
                      <div className="absolute inset-0 rounded-full bg-primary animate-ping" />
                    </div>
                  </motion.div>
                ))}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="lg" x1="0" x2="1">
                      <stop offset="0" stopColor="oklch(0.72 0.19 152)" stopOpacity="0.6" />
                      <stop offset="1" stopColor="oklch(0.85 0.22 138)" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  <path d="M20,30 Q45,5 70,25 T80,60" stroke="url(#lg)" strokeWidth="0.3" fill="none" strokeDasharray="1 1" />
                  <path d="M45,50 Q60,40 80,60" stroke="url(#lg)" strokeWidth="0.3" fill="none" strokeDasharray="1 1" />
                  <path d="M25,70 Q40,60 60,78" stroke="url(#lg)" strokeWidth="0.3" fill="none" strokeDasharray="1 1" />
                </svg>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Logistics() {
  const items = [
    { icon: Truck, title: "Multi-modal", desc: "Air · Sea · Rail · Express" },
    { icon: Boxes, title: "Bonded Warehousing", desc: "Strategic hubs in 4 regions" },
    { icon: ShieldCheck, title: "Trade Compliance", desc: "HS coding, customs, certs" },
    { icon: Network, title: "Track & Trace", desc: "Real-time visibility per SKU" },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">International Logistics</div>
          <h2 className="text-4xl lg:text-5xl font-bold">Moving high-value cargo with confidence</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="p-6 rounded-2xl glass border border-border/50 hover:border-primary/40 transition">
                <it.icon className="w-7 h-7 text-primary mb-4" />
                <div className="font-semibold">{it.title}</div>
                <div className="text-sm text-muted-foreground mt-1">{it.desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    ["Procurement", "Product Inquiry Handling"],
    ["Categories", "Electronics & Hardware Supply"],
    ["Customization", "OEM / ODM Request Support"],
    ["Documents", "Packing & Export Information"],
  ];

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="rounded-3xl glass-strong p-10 lg:p-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(([n, l], i) => (
              <div key={i} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-gradient">
                  {n}
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Timeline() {
  const events = [
    ["Requirement Review", "Understand product type, target application, quantity range, and key technical requirements before recommending suitable options."],
    ["Product Matching", "Compare available product categories, specifications, images, and usage scenarios to identify suitable models for B2B buyers."],
    ["Supplier Coordination", "Coordinate product availability, packaging details, customization options, and commercial information for inquiry preparation."],
    ["Quotation Preparation", "Organize product details, specification references, estimated packing data, and quotation-ready information for buyer review."],
    ["Order Follow-up", "Support communication on product confirmation, sample discussion, order details, and delivery preparation."],
    ["Export Support", "Assist with product information, packing references, invoice-related details, and shipment coordination when required."],
  ];

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            Working Process
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold">
            Structured support from product inquiry to export preparation
          </h2>
        </Reveal>

        <div className="relative">
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

          <div className="space-y-10">
            {events.map(([stage, text], i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className={`relative flex flex-col lg:flex-row items-start gap-6 ${i % 2 ? "lg:flex-row-reverse" : ""}`}>
                  <div className="lg:w-1/2 lg:px-10">
                    <div className="glass rounded-2xl p-6">
                      <div className="text-xs font-bold text-primary tracking-widest mb-2 uppercase">
                        {stage}
                      </div>
                      <div className="text-base text-muted-foreground">
                        {text}
                      </div>
                    </div>
                  </div>

                  <div className="absolute left-4 lg:left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-primary glow" />
                  <div className="lg:w-1/2" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Strengths() {
  const items = [
    { title: "Quality DNA", desc: "Every shipment passes structured inspection points before leaving origin." },
    { title: "Engineering Mindset", desc: "Technical pre-sales engineers translate requirements into the right BOM." },
    { title: "Financial Stability", desc: "Decades of profitable operation funding inventory and credit terms." },
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="relative h-full p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent glow-border">
              <div className="text-5xl font-bold text-gradient mb-4">0{i + 1}</div>
              <div className="text-xl font-semibold mb-2">{it.title}</div>
              <p className="text-muted-foreground">{it.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ImportExport() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-10">
        <Reveal>
          <div className="relative h-full rounded-3xl overflow-hidden glass-strong p-2">
            <img src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1200&q=80" alt="Container shipping" className="w-full h-full min-h-[420px] object-cover rounded-2xl" />
            <div className="absolute inset-2 rounded-2xl bg-gradient-to-tr from-background/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-3">
              {[["FCL", "Full Container"], ["LCL", "Consolidation"], ["Air", "Express"]].map(([t, s], i) => (
                <div key={i} className="glass-strong rounded-xl p-3 text-center">
                  <div className="text-sm font-semibold">{t}</div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">{s}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Import & Export</div>
          <h2 className="text-4xl font-bold mb-6">Two-way trade. One trusted partner.</h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Whether you are importing components into your home market or exporting branded systems globally,
            our trade desk handles every step — from sourcing and inspection to documentation, customs and last-mile delivery.
          </p>
          <ul className="space-y-3">
              {["Door-to-door fulfilment under EXW, FOB, CIF, DDP", "Multi-currency invoicing and trade finance support", "Pre-shipment inspection with photo & video reports", "Complete export documentation, certificates and HS coding"].map((t, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5"><div className="w-1.5 h-1.5 rounded-full bg-primary" /></div>
                  <span className="text-sm text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
        </Reveal>
      </div>
    </section>
  );
}

function TechHighlights() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative">
        <Reveal className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Product Technology</div>
          <h2 className="text-4xl lg:text-5xl font-bold">Performance you can specify with confidence</h2>
        </Reveal>
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            { t: "PCIe 5.0 & DDR5 Ready", d: "Latest-generation interfaces validated for sustained workloads." },
            { t: "Industrial-grade durability", d: "Wide-temperature, fanless and IP-rated platforms." },
            { t: "AI-accelerated compute", d: "Edge inference modules from 8 to 275 TOPS." },
          ].map((x, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="relative p-7 rounded-3xl glass overflow-hidden">
                <Factory className="w-7 h-7 text-primary mb-4" />
                <div className="text-lg font-semibold mb-2">{x.t}</div>
                <p className="text-sm text-muted-foreground">{x.d}</p>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-accent/10 blur-3xl" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const featured = products.slice(0, 6);
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Featured Products</div>
            <h2 className="text-4xl lg:text-5xl font-bold">A glimpse of our catalogue</h2>
          </div>
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">View all 22 products <ArrowRight className="w-4 h-4" /></Link>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <Link to="/products/$id" params={{ id: p.id }} className="group relative block rounded-2xl overflow-hidden glass hover:bg-primary/5 transition">
                <div className="aspect-[4/3] relative overflow-hidden bg-white">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-contain p-4 transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/70 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-primary/20 text-primary backdrop-blur">
                    {p.category}
                  </div>
                </div>
                <div className="p-5">
                  <div className="font-semibold mb-1 group-hover:text-primary transition">{p.name}</div>
                  <div className="text-xs text-muted-foreground line-clamp-2">{p.tagline}</div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const inds = ["Datacenter & Cloud", "Industrial Automation", "Smart City & IoT", "Telecom & 5G", "Education & Research", "Energy & Utilities", "Defense & Aerospace", "Retail & POS"];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-12 max-w-2xl">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Industry Applications</div>
          <h2 className="text-4xl lg:text-5xl font-bold">Trusted across critical sectors</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {inds.map((n, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="p-6 rounded-2xl glass text-center hover:bg-primary/10 transition">
                <div className="w-10 h-10 mx-auto rounded-lg bg-primary/15 flex items-center justify-center mb-3"><Factory className="w-5 h-5 text-primary" /></div>
                <div className="text-sm font-medium">{n}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const certs = ["ISO 9001", "CE", "FCC", "RoHS", "REACH", "Customs AEO"];
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center mb-10">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Certifications & Compliance</div>
          <h2 className="text-3xl lg:text-4xl font-bold">Audited, certified, internationally recognised</h2>
        </Reveal>
        <Reveal>
          <div className="rounded-3xl glass-strong p-10 grid grid-cols-3 md:grid-cols-6 gap-6 items-center">
            {certs.map((c, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-2 ring-1 ring-primary/30"><Award className="w-6 h-6 text-primary" /></div>
                <div className="text-xs font-semibold tracking-wider">{c}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Coverage() {
  const regions = ["North America", "Latin America", "Europe", "Middle East", "Africa", "South Asia", "East Asia", "Oceania"];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mb-12 max-w-2xl">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Worldwide Supply Coverage</div>
          <h2 className="text-4xl lg:text-5xl font-bold">Active in every major region</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {regions.map((r, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="relative p-6 rounded-2xl glass overflow-hidden group">
                <Globe2 className="w-7 h-7 text-primary mb-3" />
                <div className="font-semibold">{r}</div>
                <div className="text-xs text-muted-foreground mt-1">Active trade lanes</div>
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    ["What's the typical MOQ?", "MOQ depends on the SKU and supplier — we negotiate flexible MOQs for both sample orders and full container shipments."],
    ["Which Incoterms do you support?", "EXW, FOB, CIF, CFR and DDP are all available. Our team will advise the most cost-effective route per lane."],
    ["Do you provide pre-shipment inspection?", "Yes. Every order includes structured QC with photo/video reporting before release for shipment."],
    ["How quickly can I get a quotation?", "Detailed RFQs are returned within 24 business hours, including pricing, lead time and logistics options."],
    ["Can you handle OEM / private label?", "Yes — we offer custom firmware, branded packaging, and BOM optimisation for OEM partners worldwide."],
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal className="text-center mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Frequently Asked</div>
          <h2 className="text-4xl lg:text-5xl font-bold">Answers for international buyers</h2>
        </Reveal>
        <div className="space-y-3">
          {items.map(([q, a], i) => (
            <Reveal key={i} delay={i * 0.05}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left p-6 rounded-2xl glass hover:bg-primary/5 transition">
                <div className="flex justify-between items-start gap-4">
                  <div className="font-semibold">{q}</div>
                  <Plus className={`w-5 h-5 text-primary shrink-0 transition ${open === i ? "rotate-45" : ""}`} />
                </div>
                <motion.div
                  initial={false}
                  animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0, marginTop: open === i ? 12 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
                </motion.div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl p-10 lg:p-16 glass-strong">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary/30 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
              <div>
                <h2 className="text-3xl lg:text-5xl font-bold mb-4">Ready to source globally?</h2>
                <p className="text-muted-foreground max-w-xl">Get a structured quotation from GREENTECH IMPORT AND EXPORT COMPANY LIMITED within 24 business hours.</p>
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold glow hover:opacity-90 transition">
                Request a Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
