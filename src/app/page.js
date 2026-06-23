"use client";

import { useRef } from "react";
import { motion, useInView, animate, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

function Counter({ target, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, threshold: 0.5 });

  return (
    <div>
      <div ref={ref} className="font-headline-lg text-[clamp(1.8rem,6vw,3rem)] md:text-headline-lg text-secondary-fixed">
        {inView ? <CountUp to={target} /> : 0}
      </div>
      <div className="font-label-sm text-label-sm uppercase tracking-widest opacity-80">{label}</div>
    </div>
  );
}

function CountUp({ to }) {
  const [display, setDisplay] = useState(0);
  const count = useMotionValue(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useMotionValueEvent(count, "change", (v) => {
    setDisplay(Math.round(v));
  });

  if (inView) {
    animate(count, to, { duration: 1.5, ease: "easeOut" });
  }

  return <span ref={ref}>{display}</span>;
}

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
};

const fadeLeft = {
  initial: { opacity: 0, x: -60 },
  whileInView: { opacity: 1, x: 0 },
};

const fadeRight = {
  initial: { opacity: 0, x: 60 },
  whileInView: { opacity: 1, x: 0 },
};

const staggerContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.15 } },
};

const staggerItem = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

export default function Page() {
  return (
    <>
      <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-cover bg-center brightness-75" data-alt="A cinematic, full-screen luxury fashion portrait featuring a model in a complex, regal bespoke gown made of deep purple velvet and gold embroidery. The lighting is high-fashion editorial style with dramatic shadows and golden highlights. The setting is a minimalist, high-end atelier with soft white drapes and marble floors. The overall mood is empowering and prestigious, reflecting a premium learning environment." style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBW9BA24zFgtbSEbIC5NIWZBSQk8aTYGtxIiSWNtDS1ePcmO4mv-YRfSlRZa2GLLKnvkLOfiYgkcNkQhfCyoDDBcSgWRdV22huv_kZt8lgUav9KaETIszP5DkIPqpbE61PastQBihro89_bm1GNcWbHyFBX213aQrbgSiKYI_m8P8Ui8Infj3rTc1VS4SbZn-LV25M_q981wWK4l8B70ybddBgj6eMlzzvMaqgynw1yj4Gx2rvligagVbPY2eMq_LkCH6Qs7JifcPxv')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent"></div>
        </div>
        <motion.div
          className="relative z-10 px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto w-full text-on-primary"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <div className="max-w-2xl">
            <motion.h1
              className="font-display-lg text-[clamp(2rem,7vw,4rem)] md:text-display-lg mb-6 leading-tight"
              variants={fadeUp}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Transforming Lives Through Fashion, Creativity &amp; Skills
            </motion.h1>
            <motion.p
              className="font-body-lg text-body-lg mb-10 opacity-90 leading-relaxed"
              variants={fadeUp}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              Join Africa's leading fashion institute where heritage craftsmanship meets modern innovation. Master the art of tailoring and design under expert mentorship.
            </motion.p>
            <motion.div className="flex flex-wrap gap-4 mb-16" variants={fadeUp} transition={{ duration: 0.8, delay: 0.3 }}>
              <Link className="px-8 py-4 bg-primary border border-secondary rounded-lg font-label-lg text-label-lg hover:scale-105 transition-transform" href="/training">Apply For Training</Link>
              <Link className="px-8 py-4 bg-surface/10 backdrop-blur-md border border-white/30 rounded-lg font-label-lg text-label-lg hover:bg-surface/20 transition-all" href="/shop">Shop Collections</Link>
              <Link className="px-8 py-4 font-label-lg text-label-lg text-on-primary underline underline-offset-8 decoration-secondary" href="/bespoke">Request Custom Design</Link>
            </motion.div>
            <motion.div className="flex gap-12 border-t border-white/20 pt-8" variants={fadeUp} transition={{ duration: 0.8, delay: 0.45 }}>
              <Counter target={5000} label="Students Trained" />
              <Counter target={150} label="Fashion Brands Launched" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      <div className="relative z-10 -mt-[60px] mb-0 leading-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-auto">
          <path
            fill="#fcf9f8"
            d="M0,30 C360,90 720,0 1440,40 L1440,80 L0,80 Z"
          />
        </svg>
      </div>

      <motion.section
        className="py-stack-lg bg-surface -mt-[2px]"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {[
              { icon: "award_star", title: "Certified Excellence", desc: "Accredited training programs recognized globally by industry leaders and fashion councils." },
              { icon: "diversity_3", title: "Community Impact", desc: "Empowering underprivileged youth through sustainable skill acquisition and job placement." },
              { icon: "handyman", title: "Modern Craftsmanship", desc: "Blending traditional tailoring techniques with state-of-the-art digital design software." },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                className={`glass-card p-10 rounded-xl text-center ${i === 1 ? "border-t-4 border-t-secondary shadow-xl" : ""} hover:translate-y-[-8px] transition-transform duration-500`}
                variants={staggerItem}
                transition={{ duration: 0.6 }}
              >
                <span className="material-symbols-outlined text-secondary text-5xl mb-4" data-icon={card.icon}>{card.icon}</span>
                <h3 className="font-headline-sm text-headline-sm mb-2 text-primary">{card.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <section className="py-stack-lg md:py-stack-xl bg-surface-container-low overflow-hidden" id="about">
        <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div className="relative" variants={fadeLeft} initial="initial" whileInView="whileInView" viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                <img className="w-full h-full object-cover" data-alt="A professional, elegant portrait of a mature African woman, Mother Elizabeth, the founder, in a sophisticated custom-tailored dress with intricate patterns. She is smiling warmly in a beautifully lit designer workshop filled with mannequins and high-end fabrics. The style is soft-focus editorial, highlighting her as a visionary leader in the fashion education space." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyr1TD2b9MjPZxV03h_C74btFiHKo5qpfcmQdv8oOWR1qcDwhhZsEtMrjgJRj_tpBaNxH4ZaWSX-DygxF6ZUFIHEDk3fD9iJmVn-_OZfHTbH4WuayYbFgGw8X-6K8v2HpYeNjpJQ7PX6sXZqWNimRNbrXJNIEV7SgFA0qHz-phwX2q6XtJT0Ecsvb2onrA9TfVb-CYZM3-tjvNVp2mgGM0GvH9gGcHrPA1p5C5MHjAw9UBZyxbMgyq2doc5I1fNLMBYCwsba0ywGmw"/>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 border-4 border-secondary/30 rounded-2xl -z-10"></div>
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-primary/5 rounded-full -z-10 blur-3xl"></div>
            </motion.div>
            <motion.div variants={fadeRight} initial="initial" whileInView="whileInView" viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
              <span className="font-label-lg text-label-lg text-secondary uppercase tracking-[0.2em] mb-4 block">Our Heritage</span>
              <h2 className="font-headline-lg text-[clamp(1.5rem,5vw,3rem)] md:text-headline-lg text-primary mb-8">The Vision of Mother Elizabeth</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6 leading-relaxed">
                What started as a small tailoring workshop has blossomed into a beacon of excellence for African fashion. Mother Elizabeth's sewing institute was founded on the belief that fashion is a powerful tool for economic independence.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mb-10 opacity-80">
                Today, MESI stands as a world-class institute dedicated to nurturing the next generation of fashion moguls, tailors, and designers, ensuring the rich legacy of bespoke craftsmanship continues to thrive in a modern world.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="font-headline-sm text-headline-sm text-primary mb-2 italic">Vision</h4>
                  <p className="font-body-md text-body-md opacity-70">To lead the global conversation on African couture and technical education.</p>
                </div>
                <div>
                  <h4 className="font-headline-sm text-headline-sm text-primary mb-2 italic">Mission</h4>
                  <p className="font-body-md text-body-md opacity-70">Empowering individuals through rigorous skill-based training and professional mentorship.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.section
        className="py-stack-lg md:py-stack-xl relative"
        id="training"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto relative z-10">
          <motion.div className="text-center mb-16" variants={fadeUp}>
            <h2 className="font-headline-lg text-[clamp(1.5rem,5vw,3rem)] md:text-headline-lg text-primary mb-4">Elite Training Curriculums</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Master the intricacies of garment construction through our specialized vocational paths.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {[
              { title: "Fashion Design & Illustration", desc: "From concept to catwalk. Learn sketching, color theory, and digital fashion rendering.", badge: "6 Months", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1KFIhq05_0wB0Fpui4VaNp1yAFXN4qECobrU3uKi8FsLg7RT1LGK-9Dt8agsjzy_k6UkMdH_saMBZ9k_zYB5Aa42SKuRAqRCQmByDJnkY13NKYVlBkvAWpwySIei3-kNu1CHAKyLvRMYAdzS4nj_x07Fy-IS_yjDBbcj10IZwDcdj_h-iFpdhmaJO-RuZA9u2inGvzW9h4CWZblpQeatBHPMGCYqV3ISfuq23EzFB2CzNd2u34_idk7KOGadsxIVy8xeaBGh0IFI3", alt: "A top-down view of a designer's workspace with sketches of luxury dresses, fabric swatches in deep purple and cream, golden scissors, and a measuring tape." },
              { title: "Advanced Bespoke Tailoring", desc: "The pinnacle of technical skill. Master pattern drafting, fitting, and structural construction.", badge: "1 Year", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1ikGIpfnPhjI3N-MKjhT_nHLRbZVYAVpYV9yJTRjsX9_k0J4zGNogZe-KaZnCh9m-sGHa64o3tGx8OBsx52mc0GaFP04p3B3584dt0OriP95tenGK-s0x19a_24AHGpQlUfkly4UG3e59Iz7N_-t02b9iFvSGrhttyv2GAf3t69sk1-LauC1kTeZW3GQ-mtChTsuvY3o8b_FObMDHWeCc9u3R2HBCJCZIau-4G3KCeobLUud17laovuNW9GAPbP1_RY1HPlytS9IQ", alt: "A close-up of a professional tailor's hands precisely cutting rich, gold-threaded fabric." },
              { title: "Bridal & Evening Wear", desc: "Specialized techniques for couture finishing, lace manipulation, and corsetry.", badge: "4 Months", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAG8sp6RL_BNsGUREPGViZKeoZib1iJI6JMvi7y5gsOXSKwoZ5vRGB2ghQLD7Y1WOdSpMEiPHYBQFWlzfPS7I3rxnxrkBOYCR0RIft8hhmf3kFCNCAlbLpTQM-LosBXnNEO8-1_D3rRmmwYPW3XPBB_8EydJ7BTDS2JVm9bzJeu-BJIsK2VBCVLg1Hi2cCjNC5naDTCWzPJMQAzupGFUiB6HhEAJg3fFzNl7To2ud77V2d9C6lg4CW75U0LxQjQ35zyCNha32SnrZuk", alt: "A breathtaking white lace bridal gown being finished on a mannequin." },
            ].map((course, i) => (
              <motion.div
                key={course.title}
                className="group relative overflow-hidden rounded-2xl glass-card transition-all duration-500 hover:shadow-2xl"
                variants={staggerItem}
                transition={{ duration: 0.6 }}
              >
                <div className="aspect-square relative overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={course.alt} src={course.img} />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-primary/80 backdrop-blur-md text-on-primary rounded-full font-label-sm text-label-sm">{course.badge}</div>
                </div>
                <div className="p-8">
                  <h3 className="font-headline-sm text-headline-sm text-primary mb-3">{course.title}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">{course.desc}</p>
                  <a className="inline-flex items-center gap-2 font-label-lg text-label-lg text-secondary group/btn" href="#">
                    Course Details
                    <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-1" data-icon="arrow_forward">arrow_forward</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-stack-lg bg-primary text-on-primary"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: "verified", title: "Certified Training", desc: "Globally recognized certifications that open doors to international fashion houses." },
              { icon: "person_celebrate", title: "Industry Experts", desc: "Learn directly from veteran designers with decades of experience in bespoke couture." },
              { icon: "trending_up", title: "Career Support", desc: "Dedicated incubation center to help you launch your own brand upon graduation." },
              { icon: "architecture", title: "Modern Facilities", desc: "High-end industrial machines and CAD labs for advanced garment technology." },
            ].map((item, i) => (
              <motion.div key={item.title} className="flex flex-col gap-4" variants={staggerItem} transition={{ duration: 0.6 }}>
                <div className="w-16 h-16 rounded-xl bg-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-secondary-container text-3xl" data-icon={item.icon}>{item.icon}</span>
                </div>
                <h4 className="font-headline-sm text-headline-sm">{item.title}</h4>
                <p className="font-body-md text-body-md opacity-70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-stack-lg md:py-stack-xl bg-surface-container-low"
        id="tailoring"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
          <motion.div className="text-center mb-16" variants={fadeUp}>
            <span className="font-label-lg text-label-lg text-secondary uppercase tracking-widest mb-4 block">Bespoke Services</span>
            <h2 className="font-headline-lg text-[clamp(1.5rem,5vw,3rem)] md:text-headline-lg text-primary mb-4">Your Custom Masterpiece in 5 Steps</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-[2px] bg-secondary/20 -z-0"></div>
            {[
              { icon: "style", step: "01.", title: "Choose Design", desc: "Select from our catalog or provide yours." },
              { icon: "upload_file", step: "02.", title: "Upload Ref", desc: "Send us your fabric preferences and ideas." },
              { icon: "straighten", step: "03.", title: "Measurements", desc: "Submit digital sizes via our dashboard." },
              { icon: "precision_manufacturing", step: "04.", title: "Production", desc: "Our artisans handcraft your garment." },
              { icon: "local_shipping", step: "05.", title: "Delivery", desc: "Worldwide shipping to your doorstep." },
            ].map((step, i) => (
              <motion.div
                key={step.title}
                className="relative z-10 text-center"
                variants={staggerItem}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="w-24 h-24 mx-auto bg-surface rounded-full flex items-center justify-center border-4 border-secondary shadow-lg mb-6 group hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-primary text-3xl" data-icon={step.icon}>{step.icon}</span>
                </div>
                <h5 className="font-label-lg text-label-lg text-primary mb-2">{step.step} {step.title}</h5>
                <p className="font-label-sm text-label-sm opacity-70">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-stack-lg md:py-stack-xl"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-12">
            <motion.div variants={fadeUp}>
              <h2 className="font-headline-lg text-[clamp(1.5rem,5vw,3rem)] md:text-headline-lg text-primary">The Atelier Collection</h2>
              <p className="font-body-md text-body-md text-on-surface-variant opacity-70 mt-2">A showcase of graduate projects and bespoke native wear.</p>
            </motion.div>
            <div className="flex gap-4">
              <button className="px-6 py-2 border border-primary text-primary rounded-full font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-all">Bridal</button>
              <button className="px-6 py-2 border border-primary text-primary rounded-full font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-all">Native</button>
              <button className="px-6 py-2 border border-primary text-primary rounded-full font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-all">Contemporary</button>
            </div>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-gutter space-y-gutter">
            {[
              { title: "Regal Bride Collection", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDm3PbEppi7ofUV3znLqyGg8qS28fn9_slHxiURFoWZd7UQmjpfh2RJxj0Ral6-UiM5QqsC5EXllAFfXkwhRos6WvF8Sn7Gjmo9lR1HG39FKdVUf68_BGazwmlLhcVywZqi4I7Mcy8-zMmypjUPG2U6taZJbPeywzKkyzExDmQeHzht83ZYp4qqVvFrh0DqrBV5AlR6EFartf02TcXjB912gGHpq_ujQXCzoEJkSHCx5H2QFn4wcsWf3DQt7HSkrTDFPISwRBKDc0m1", alt: "High-fashion photo of a stunning traditional African bridal ensemble in vibrant gold and cream fabrics." },
              { title: "Contemporary Fusion", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAePU1JR1-TYM54Mm1LIuOCfQI_VOOZSPkAc6lwcfWudxmYoY4ZV8SwyBIPmDM_Bij431lIlmcUjp3Gj8rMNOzBjoiHicxUQ4NsUAhj4IS-zXdS_tAoAbk8Vv0X3_yUmNRuLU4AB82MH7TlrfWDKO4eKv5UdTCIF367H6E8BitnbyylIaDnkImAh43NpnRCEqjsNyaO-kIIhid8j4wpbSRBJKPsLo2pPo8Hiiz0paNYj0A5wSlVLLkiG5mre1lLAFjyK1A0TMzUKhKa", alt: "A modern interpretation of African print fashion." },
              { title: "Graduate Showcase", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuADtKUgyT2Mo8nCSNmDQEWOfp7ASUZx5J9wJyXv_2CCxBF4uaaFbZXtGhh-1-PeJOjBe_Lq58yhjPOgwfXY-fm1gZSAOKvLGqrC6JneD7zZBuu9k1s7TnVBbu9RemEXhWHi3cQtg_BAHll0aJY6h-mxMMnku79hSDNxQy7JBeljCelHcg0ZycbClpege8AlaQRH5zngRNTXzhR2tBp0qSPyhxd-SqSw4qKHEWX7mgVm-_J78fnK7nzSgjZrDETVtVynql-fV3SrTI-c", alt: "A detailed shot of a student project featuring complex draping techniques." },
              { title: "Gentleman's Couture", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_IIxeQzh6wmMzHZ31LQYZs8YxBDsq5lXMYUH07A6il83lNDTNfPSfz5jnvPuo3EOhTwUY3l93nFtkNTBfxPhSQe9Bqcf-k77mV4966b-iqt0geOIW6v0HDoaG6YwHwmDkgJfUxZsl0Pijx46Wh2W-0IHvdDaPy_pKUEfCEVW3342CEjJY0F0HfwkQAMX4eVa6U-t3u3nNTXpuhSKQcpZsC6UwXe6_T0PnSVnd4wOCHBVmfnqlAk1SQPvuENdVJoC8QQmWV7poSjLv", alt: "A male model in a custom-tailored bespoke suit." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="break-inside-avoid group relative overflow-hidden rounded-xl cursor-pointer"
                variants={staggerItem}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <img className="w-full h-auto group-hover:scale-105 transition-transform duration-700" alt={item.alt} src={item.img} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <span className="text-white font-headline-sm text-headline-sm">{item.title}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <section className="py-stack-lg md:py-stack-xl bg-primary-container text-on-primary">
        <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div variants={fadeLeft} initial="initial" whileInView="whileInView" viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <h2 className="font-headline-lg text-[clamp(1.5rem,5vw,3rem)] md:text-headline-lg mb-6">Digital Precision Tailoring</h2>
              <p className="font-body-lg text-body-lg opacity-80 mb-8 leading-relaxed">Submit your measurements through our intuitive portal. Our proprietary system ensures a perfect fit for men, women, and children, wherever you are in the world.</p>
              <ul className="space-y-6">
                {["Detailed guide for 30+ measurement points", "Profile storage for repeat bespoke orders", "AI-assisted measurement verification"].map((item, i) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                  >
                    <span className="material-symbols-outlined text-secondary-container" data-icon="check_circle">check_circle</span>
                    <span className="font-label-lg text-label-lg">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              className="glass-card p-4 rounded-3xl border border-white/20 shadow-2xl overflow-hidden"
              variants={fadeRight}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-surface rounded-2xl overflow-hidden p-6 text-on-surface">
                <div className="flex justify-between items-center mb-8 border-b border-surface-variant pb-4">
                  <div>
                    <h4 className="font-headline-sm text-headline-sm text-primary">Measurement Profile</h4>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Client: Alexander M. | Category: Bespoke Suit</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center"><span className="material-symbols-outlined text-xs" data-icon="edit">edit</span></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    {[
                      { label: "Neck Circumference", value: "42 cm" },
                      { label: "Shoulder Width", value: "48 cm" },
                      { label: "Chest", value: "104 cm" },
                    ].map((m, i) => (
                      <motion.div
                        key={m.label}
                        className="bg-surface-container-low p-4 rounded-xl"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase">{m.label}</label>
                        <div className="font-headline-sm text-headline-sm text-primary">{m.value}</div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="relative flex items-center justify-center">
                    <img className="w-full h-auto opacity-80" alt="A clean, minimalist vector-style diagram of a male torso highlighting key tailoring measurement lines." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDzJnTsOZPEOuXHiTUAJININwM3-FgfWr8pOXpnG5stlWGMn_lPmElL_bzcdzRvKH8ysnpUfRzW5mDkN8e1s0Rc0Yi2shJjCN5nmROqcJXFQLeHgx2EgzU4Vx8IdofdLDlQkohorrBVkziRKpF7t67nz_42zff_BBR5vUDGxe81MUnKij1ZqNr3NYOputQSIowCMQv1KXw3wQYVzpIdF6OKiuZXHPch5AuvgjVi7r28kwcdJPFcY2xYHKRamDp3l2qauD2o0U8dzmR"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent"></div>
                  </div>
                </div>
                <button className="w-full mt-8 py-4 bg-primary text-on-primary rounded-xl font-label-lg text-label-lg hover:bg-primary/90 transition-colors">Submit Measurement Data</button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.section
        className="py-stack-lg md:py-stack-xl bg-surface relative overflow-hidden"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-50px" }}
      >
        <motion.div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto text-center mb-16" variants={fadeUp}>
          <h2 className="font-headline-lg text-[clamp(1.5rem,5vw,3rem)] md:text-headline-lg text-primary">Stories of Transformation</h2>
        </motion.div>
        <div className="flex overflow-x-auto gap-8 px-edge-margin-mobile md:px-edge-margin-desktop pb-12 snap-x hide-scrollbar">
          {[
            { quote: "MESI didn't just teach me how to sew; they taught me how to think like a designer. I launched my bridal line just 3 months after graduation.", name: "Amara Nwosu", role: "Founder, Amara Bridal", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuClR7jDKrdPvksQyBsIhwyOpNGqnSqocRSlBdoCpfFhDGf-QdGVIfo3MsAGe4Gy2FXxJOIz8KauCsTh5UzCSFttGxZvjJV3YBzPGNT-lu_1sy2Cg1dWrxlJHZoGOuJvluEuDfKsGXxwopNY-S_R8DoohJGZtDMp2Lp_-3kX-cf9_SuKghYTNglCWvFm-718V_8p9hlOKxHbBoWfQDzHSbiEOXTHJDAA-krCIfU_YsVOd7m_0ua_CT2hUIJ2OfLhSU4N6KYG7KFksSUi", imgAlt: "A portrait of a young, confident fashion designer." },
            { quote: "The tailoring skills I acquired here are world-class. The attention to detail has set me apart in the industry.", name: "David Okafor", role: "Creative Director, Okafor Menswear", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdMspftqtbr_r2u-MfubgV9vKpmCIf8PwFVQYDusmvk32wXzBdql9UmqKiJqvbkmOPv8Oinsk22dKUTBxl7CS-GXxNwSIp6hBrlDy1adav2Y4_kEVAW8TNe4pZCNIMn-UcBmtKcm1fx8ixCrq7omuB2uuc5rLP4GOaA7epAeQB2cdaeDinTB65HcmjSt5Bp7cIdz_Qay93qGXCg4ANyQ0FI0HSdTqW2rKCRDDHwfgvgW6aW6nGHt7iHtK__lGeXl7EkX6Ul1Zr4cj4", imgAlt: "A portrait of a male fashion entrepreneur." },
            { quote: "The mentorship from Mother Elizabeth is invaluable. She pushed me to find my unique voice.", name: "Sarah Bello", role: "Textile Artist & Designer", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDafKiUjmLIG3ATrpT2CWt0tWXakw1caF4GSGBpvtIqHkG1vugwTdO6eCEC_4-I9ytUgemmSfkLsSY3l4hHKswpUXsgrWlovCbYsHvzuif5XUMouyUbRoWSQnkk59z60PSggIh14M9VIfegB9GoBbK9gpK2bri9g3xdb7trcHWoCKh56Bb0enj8IoLsK-gCCbuy_3Ehwm1Fhfbdo3c7Zl6kmZ-Ky5rG7eMrPma4nxGo2wsdbzS6Fna_Huu0CP_xc7tIU_71NQaJsA_n", imgAlt: "A cheerful woman in her late 20s." },
          ].map((t, i) => (
            <motion.div
              key={t.name}
              className="snap-center min-w-[300px] md:min-w-[400px] glass-card p-10 rounded-2xl border border-secondary/20 shadow-sm flex flex-col justify-between"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div>
                <span className="material-symbols-outlined text-secondary text-5xl mb-6" data-icon="format_quote">format_quote</span>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 italic">"{t.quote}"</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-secondary p-0.5">
                  <img className="w-full h-full object-cover rounded-full" alt={t.imgAlt} src={t.img} />
                </div>
                <div>
                  <h6 className="font-label-lg text-label-lg text-primary">{t.name}</h6>
                  <p className="font-label-sm text-label-sm opacity-60">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="py-stack-lg md:py-stack-xl relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-primary">
          <div className="w-full h-full object-cover opacity-30" alt="An abstract, high-resolution texture image of raw purple silk fabric with golden threads woven through it. This is a background plate for a luxury call-to-action banner." style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCfITnjm-I3-hl_QZJh19hs77ENj7Dv-Q8fjE65dW_xW4P6jWNfCFFoB-tXxSUQOa17YTOmZPV5gFgEGg8NQdn5YYKgSi9TgZkNXRuKM3H6IWq9-XgqbOqBjvL9TcmMWoBayDbVZN6aJkJhRi1o-LJZRitUXo6Aic5TA-5pYARwhpsTYzvC-tklGO3tVdau70X6HlQa5BDpbNaMCs_J9cCIYW2LbbBomnUawILB5yP0luPT1693rvG1PWWl2WkqGmsr2i--rcqNmRrV')" }}></div>
        </div>
        <div className="relative z-10 px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto text-center">
          <motion.h2
            className="font-display-lg text-display-lg text-on-primary mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Begin Your Fashion Journey Today
          </motion.h2>
          <motion.p
            className="font-body-lg text-body-lg text-on-primary/80 max-w-2xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Whether you're looking to master the craft or own a bespoke masterpiece, Mother Elizabeth's Sewing Institute is where your excellence begins.
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <button className="bg-secondary text-on-secondary font-label-lg text-label-lg px-10 py-5 rounded-lg border border-secondary shadow-2xl hover:bg-secondary/90 transition-all">Enroll for Training</button>
            <button className="bg-transparent text-on-primary border border-on-primary font-label-lg text-label-lg px-10 py-5 rounded-lg hover:bg-on-primary/10 transition-all">Book Consultation</button>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
