"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Do I need my own sewing machine to enroll?",
    a: "While we provide high-end industrial machines in our labs for all students, we recommend having a basic domestic machine for home practice. Our faculty provides a list of recommended brands for various budgets during orientation.",
  },
  {
    q: "Are the certifications internationally recognized?",
    a: "Yes, MESI is accredited by regional vocational boards and our curriculum is designed in partnership with global fashion houses. Our alumni have successfully transitioned to roles in London, Milan, and New York.",
  },
  {
    q: "Can I take these courses online?",
    a: "We offer 'Digital Drafting' and 'Fashion Business' as hybrid courses. However, our signature tailoring and sewing modules are strictly in-person to ensure you master the tactile techniques under expert supervision.",
  },
  {
    q: "How do I pay my tuition?",
    a: "We offer three payment plans: Lump sum (5% discount), Semesterly, and Monthly. We accept all major credit cards, bank transfers, and sponsored scholarships.",
  },
];

export default function Page() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <div>
        <section className="relative min-h-[500px] md:h-[819px] md:min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div
              className="w-full h-full bg-cover bg-center scale-105 transform hover:scale-100 transition-transform duration-700"
              data-alt="A high-fashion, wide-angle interior photograph of a modern sewing studio featuring bright, natural light filtering through large windows."
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCcn6Uefv_z0MuO6zQat4LGjhHpxlf34cWTaJLStdmBNJO8d4QIy100BwCeE55BF22lk5Zy2EkGRNmJeQBWeVantNhiXJMidDa1ZPsLmUVC-UdUF_TR2JDpwmZEfIhcrFPmqQTgz0k47ROEo0xqqW39zmpIHeGKhEsafOKDWNJBfHsYpiuDXoJoWBs84bQQGlgE1BqvZQ2ypfE1ghWmIftk9uF0AXhFdUige37NyMhEqgLxUn4DSNsx1jjZ5VJbMeTnr_tstHq--XX5')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />
          </div>
          <div className="relative z-10 px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto w-full">
            <div className="max-w-2xl text-on-primary">
              <span className="font-label-lg text-label-lg uppercase tracking-widest text-secondary-fixed mb-4 block">
                World-Class Craftsmanship
              </span>
              <h1 className="font-display-lg text-[clamp(2rem,7vw,4rem)] md:text-display-lg mb-6 leading-tight">
                Excellence in Fashion Education
              </h1>
              <p className="font-body-lg text-body-lg text-white/90 mb-8 max-w-lg">
                Master the art of bespoke tailoring and modern fashion design in
                our elite atelier. From foundational skills to advanced
                technology, we shape the next generation of global fashion
                leaders.
              </p>
              <div className="flex gap-4">
                <a
                  className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-lg font-label-lg text-label-lg font-bold hover:brightness-110 transition-all shadow-lg inline-block"
                  href="#catalog"
                >
                  Explore Programs
                </a>
                <a
                  className="border border-white/30 backdrop-blur-md text-white px-8 py-4 rounded-lg font-label-lg text-label-lg hover:bg-white/10 transition-all inline-block"
                  href="#scholarship"
                >
                  View Scholarships
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          className="py-stack-lg md:py-stack-xl px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto"
          id="catalog"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            <div className="lg:col-span-8 space-y-stack-md">
              <div className="flex flex-col gap-2 mb-8">
                <h2 className="font-headline-lg text-[clamp(1.5rem,5vw,3rem)] md:text-headline-lg text-primary">
                  Academic Catalog
                </h2>
                <div className="h-1 w-24 bg-secondary" />
              </div>

              {[
                {
                  title: "Fashion Design Mastery",
                  desc: "A comprehensive journey from conceptualization to collection launch. Students learn color theory, mood-boarding, and structural design.",
                  duration: "12 Months",
                  schedule: "Full-Time",
                  badge: "Professional Certificate",
                  badgeClass: "bg-primary text-on-primary",
                  highlights: [
                    "Creative Direction & Textiles",
                    "Portfolio Development",
                    "Fashion Business & Ethics",
                  ],
                  instructor: "Madame Elizabeth",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtr46rFK3T4eKqOG-u34vp0vkKuifP9iti0x06AFYInV9x8o0Tyr4N-SMkqqEyCSrxU_nFyAKvXLy5Z0BbnDfUWAB0WCiNxHg1B30h9VasQn4mdf0dSI6QxEAaGpFYNywMMJqViyoZybUolO4c3kgfKxHJ-OHEugCM7Aw4OurRnZU4yEm0hmVaA7l6a3RaHMaphpqPrCnglMrLqeY7LQF0nJV0ASnEvNNoEKI4DVnaFAcSJ52sHNj48Mv9qF8DlDr4uYYJyKAzdjhm",
                  imgAlt:
                    "Student meticulously draping premium silk fabric on a professional dress form.",
                  order: "order-1 md:order-1",
                },
                {
                  title: "Precision Pattern Drafting",
                  desc: "The architectural core of tailoring. Master the mathematical precision required to create perfectly fitted garments for any body type.",
                  duration: "6 Months",
                  schedule: "Intermediate",
                  badge: "Specialist Track",
                  badgeClass: "bg-secondary text-on-secondary",
                  highlights: [
                    "Flat Pattern Manipulation",
                    "Fit Correction Techniques",
                    "Industrial Grading Methods",
                  ],
                  instructor: "Prof. Alistair Kaye",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIUqxFQXGfZ4bgjvWSPUTXr_zLGdYrMEumHnRAEyDzWMgHQDNHEnR4it3w19jTfHRYSTfrNNsC6vT1DCWq5NCl-G323w_ZpoMaiwQF0kuUZv__lEPByILrWePPd_qILekM_-erLW-qR8r8RoEZ7b06nWa8-2eBBtBYDoJOwmxZkFe4GjTCPJOwMAf25S16B1pmpWWjG3ipHnG8cv5Hj3Az3VvRDcPTVPoIKmG_5XC71bVqi3v6KT-MqMuYh-nkrg-POOlRMZbrknuz",
                  imgAlt:
                    "Architectural pattern drafting on high-quality parchment paper with professional tools.",
                  order: "order-1 md:order-2",
                },
                {
                  title: "Advanced Fashion Tech",
                  desc: "Bridging the gap between traditional craft and digital innovation. Includes 3D garment rendering and sustainable tech solutions.",
                  duration: "18 Months",
                  schedule: "Digital & Sustainable",
                  badge: "Advanced Diploma",
                  badgeClass: "bg-primary-container text-on-primary-container",
                  highlights: [
                    "CLO3D Digital Design",
                    "Sustainable Material Science",
                    "Smart Textile Integration",
                  ],
                  instructor: "Dr. Elena Vane",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdQYtomzIV6yeAQDNPGNHSbMfEHAmD9g9dOLru7iArmTpygCKZ49rY0MLYqZTPBtFhiPcfN01bdlb_ZwD6m4WPC2Nt1zX3kvIW3rZXr1lU2vWCPb_u7qwrRGu-G9UOsvW4eYuzKkpfcQaTiE6ruOZ13mLWJDe3SdWHQGqpnFvVssNZ0xFG4myKbj2T941kiZ_iErheBc4Rt5wtfXJ4Oiep9saWYWJKkgHcVNQT2qb4ASPSQrUgUL0rzCH7xi1bFjLj7jYfEzyMduvs",
                  imgAlt:
                    "Futuristic workspace with dual-monitor setup showing 3D garment simulation software.",
                  order: "order-1 md:order-1",
                },
              ].map((prog, i) => (
                <div
                  key={i}
                  className="glass-card rounded-xl overflow-hidden shadow-sm group"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div
                      className={`h-64 md:h-auto overflow-hidden relative ${prog.order}`}
                    >
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        alt={prog.imgAlt}
                        src={prog.img}
                      />
                      <div
                        className={`absolute top-4 left-4 ${prog.badgeClass} px-3 py-1 rounded font-label-sm text-label-sm`}
                      >
                        {prog.badge}
                      </div>
                    </div>
                    <div className="p-8 flex flex-col justify-between">
                      <div>
                        <h3 className="font-headline-md text-headline-md text-primary mb-4">
                          {prog.title}
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                          {prog.desc}
                        </p>
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div>
                            <span className="block font-label-sm text-label-sm text-secondary uppercase mb-1">
                              Duration
                            </span>
                            <span className="font-body-md text-body-md font-semibold text-on-surface">
                              {prog.duration}
                            </span>
                          </div>
                          <div>
                            <span className="block font-label-sm text-label-sm text-secondary uppercase mb-1">
                              Schedule
                            </span>
                            <span className="font-body-md text-body-md font-semibold text-on-surface">
                              {prog.schedule}
                            </span>
                          </div>
                        </div>
                        <div className="mb-6">
                          <h4 className="font-label-lg text-label-lg text-primary mb-2">
                            Curriculum Highlights
                          </h4>
                          <ul className="space-y-1">
                            {prog.highlights.map((h, j) => (
                              <li
                                key={j}
                                className="flex items-center gap-2 text-body-md"
                              >
                                <span className="material-symbols-outlined text-secondary scale-75">
                                  check_circle
                                </span>{" "}
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="border-t border-outline-variant pt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                            <span className="material-symbols-outlined text-[18px]">
                              person
                            </span>
                          </div>
                          <span className="text-body-md font-semibold">
                            Lead: {prog.instructor}
                          </span>
                        </div>
                        <button className="text-primary font-label-lg flex items-center gap-1 group/btn">
                          Details{" "}
                          <span className="material-symbols-outlined group-hover/btn:translate-x-1 transition-transform">
                            arrow_forward
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-gutter">
              <div className="bg-primary text-on-primary p-8 rounded-xl lg:sticky lg:top-24 shadow-2xl">
                <h3 className="font-headline-sm text-headline-sm mb-6 text-secondary-fixed">
                  Join the Institute
                </h3>
                <form className="space-y-4">
                  <div>
                    <label className="block font-label-sm text-label-sm mb-1 uppercase opacity-80">
                      Full Name
                    </label>
                    <input
                      className="w-full bg-primary-container border-0 border-b border-white/20 text-white focus:ring-0 focus:border-secondary transition-colors"
                      placeholder="Elizabeth M."
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block font-label-sm text-label-sm mb-1 uppercase opacity-80">
                      Email Address
                    </label>
                    <input
                      className="w-full bg-primary-container border-0 border-b border-white/20 text-white focus:ring-0 focus:border-secondary transition-colors"
                      placeholder="talent@mesi.edu"
                      type="email"
                    />
                  </div>
                  <div>
                    <label className="block font-label-sm text-label-sm mb-1 uppercase opacity-80">
                      Desired Program
                    </label>
                    <select className="w-full bg-primary-container border-0 border-b border-white/20 text-white focus:ring-0 focus:border-secondary transition-colors">
                      <option>Fashion Design Mastery</option>
                      <option>Pattern Drafting</option>
                      <option>Advanced Fashion Tech</option>
                    </select>
                  </div>
                  <div className="pt-4">
                    <button
                      className="w-full py-4 bg-secondary text-on-secondary font-label-lg text-label-lg font-bold rounded-lg gold-glint transition-all uppercase tracking-widest"
                      type="submit"
                    >
                      Apply Now
                    </button>
                  </div>
                </form>
                <div className="mt-8 pt-8 border-t border-white/10">
                  <h4 className="font-label-lg text-label-lg text-secondary-fixed mb-4">
                    Tuition Guidance
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-body-md">
                      <span>Full Programs</span>
                      <span className="font-bold">$4,500 - $8,200</span>
                    </div>
                    <div className="flex justify-between items-center text-body-md">
                      <span>Short Courses</span>
                      <span className="font-bold">$850 - $1,200</span>
                    </div>
                    <p className="text-label-sm opacity-70 italic mt-4">
                      Flexible payment plans and early-bird discounts available
                      for all tracks.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container border border-outline-variant p-6 rounded-xl">
                <h4 className="font-headline-sm text-headline-sm text-primary mb-4">
                  Admissions Timeline
                </h4>
                <ul className="space-y-4">
                  <li className="flex gap-4">
                    <div className="font-headline-sm text-headline-sm text-secondary opacity-50">
                      01
                    </div>
                    <div>
                      <p className="font-label-lg text-label-lg font-bold">
                        Fall Intake
                      </p>
                      <p className="text-body-md text-on-surface-variant">
                        Deadline: Aug 15th
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="font-headline-sm text-headline-sm text-secondary opacity-50">
                      02
                    </div>
                    <div>
                      <p className="font-label-lg text-label-lg font-bold">
                        Spring Intake
                      </p>
                      <p className="text-body-md text-on-surface-variant">
                        Deadline: Jan 10th
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section
          className="bg-primary-container py-stack-lg md:py-stack-xl relative overflow-hidden"
          id="scholarship"
        >
          <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 mix-blend-overlay pointer-events-none">
            <span className="material-symbols-outlined text-[400px] leading-none select-none">
              stylus
            </span>
          </div>
          <div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-stack-md items-center">
              <div>
                <span className="font-label-lg text-label-lg text-secondary-fixed mb-4 block uppercase tracking-widest">
                  Community Empowerment
                </span>
                <h2 className="font-headline-lg text-[clamp(1.5rem,5vw,3rem)] md:text-headline-lg text-on-primary mb-6">
                  Sponsor A Student
                </h2>
                <p className="font-body-lg text-body-lg text-on-primary-container/80 mb-8 leading-relaxed">
                  At MESI, we believe excellence shouldn't be limited by
                  financial barriers. Our Scholarship Fund helps talented
                  artisans from underserved backgrounds access world-class
                  training and modern equipment.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                  <div className="glass-card p-4 rounded-lg border-white/10">
                    <h5 className="font-headline-sm text-headline-sm text-secondary-fixed">
                      250+
                    </h5>
                    <p className="text-label-sm text-on-primary uppercase">
                      Alumni Supported
                    </p>
                  </div>
                  <div className="glass-card p-4 rounded-lg border-white/10">
                    <h5 className="font-headline-sm text-headline-sm text-secondary-fixed">
                      15
                    </h5>
                    <p className="text-label-sm text-on-primary uppercase">
                      Full Grants/Yr
                    </p>
                  </div>
                  <div className="glass-card p-4 rounded-lg border-white/10">
                    <h5 className="font-headline-sm text-headline-sm text-secondary-fixed">
                      100%
                    </h5>
                    <p className="text-label-sm text-on-primary uppercase">
                      Job Placement
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-secondary text-on-secondary px-8 py-4 rounded-lg font-label-lg text-label-lg font-bold hover:scale-105 transition-transform shadow-xl">
                    Apply for Scholarship
                  </button>
                  <button className="border border-white/40 text-white px-8 py-4 rounded-lg font-label-lg text-label-lg hover:bg-white/5 transition-all">
                    Support the Fund
                  </button>
                </div>
              </div>
              <div className="relative h-[500px]">
                <div className="absolute inset-0 bg-secondary/20 rounded-2xl transform rotate-3 scale-95" />
                <img
                  className="w-full h-full object-cover rounded-2xl shadow-2xl relative z-10 transform -rotate-1"
                  alt="A touching portrait of a young artisan smiling warmly as they receive a professional sewing kit and certificate."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB59ZWUJW4uqJptPaPvt2GUz0oTPyJ6YYZ_b6aalHQZF1LE1pUIpznqCBBH9_hSpYtQgK7d5fXR0nzjmRaYlahB0_i7YHYY8bbr2ReXwxPAKenjYZZ-GQPGdw3hwd4ujD3nkCB21sZEXs7QBSNqsSOTPAEVjHVHiTmkpMahTAvOE2sdlPdw-TL-mgOQ0fg4tgdBocQHmfFu2ZYOApt6RlSfu5UNK1PhGO7GZZw-_ep-UofQfbwb2YOgdSXSblAq3XppJEoMXlCBCsGr"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-stack-lg md:py-stack-xl px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-stack-md">
            <h2 className="font-headline-lg text-[clamp(1.5rem,5vw,3rem)] md:text-headline-lg text-primary mb-4">
              Training FAQ
            </h2>
            <p className="text-body-lg text-on-surface-variant">
              Everything you need to know about starting your creative journey
              with us.
            </p>
          </div>
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border-b border-outline-variant py-6 group cursor-pointer"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors">
                    {faq.q}
                  </h4>
                  <span
                    className="material-symbols-outlined transition-transform duration-300"
                    style={{
                      transform:
                        openFaq === i ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    expand_more
                  </span>
                </div>
                {openFaq === i && (
                  <div className="mt-4">
                    <p className="text-body-md text-on-surface-variant">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
