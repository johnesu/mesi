"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  { num: 1, label: "Inspiration" },
  { num: 2, label: "Details" },
  { num: 3, label: "Measurements" },
  { num: 4, label: "Appointment" },
];

const fabrics = [
  { value: "Silk / Satin", icon: "texture" },
  { value: "Wool Blend", icon: "grid_view" },
  { value: "Lace / Tulle", icon: "water_drop" },
  { value: "Not Sure", icon: "psychology" },
];

const garmentOptions = [
  "Bespoke Bridal Gown",
  "Evening Wear / Cocktail",
  "Corporate Suit / Tailoring",
  "Traditional / Native Attire",
];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
};

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.12 } },
};

export default function Page() {
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [garmentType, setGarmentType] = useState("");
  const [fabricPref, setFabricPref] = useState("");
  const [occasionDate, setOccasionDate] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [hips, setHips] = useState("");
  const [shoulder, setShoulder] = useState("");
  const [consultType, setConsultType] = useState("virtual");
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [rush, setRush] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const goToStep = (n) => {
    if (n < step) {
      setDir(-1);
      setStep(n);
    }
  };

  const nextStep = (n) => {
    const errs = validateStep(step);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setDir(1);
    setStep(n);
  };

  const prevStep = (n) => {
    setDir(-1);
    setStep(n);
  };

  const validateStep = (s) => {
    const e = {};
    if (s === 2 && !garmentType) e.garmentType = "Select a garment type";
    if (s === 3) {
      if (!chest || isNaN(Number(chest))) e.chest = "Required";
      if (!waist || isNaN(Number(waist))) e.waist = "Required";
      if (!hips || isNaN(Number(hips))) e.hips = "Required";
      if (!shoulder || isNaN(Number(shoulder))) e.shoulder = "Required";
    }
    if (s === 4 && !selectedDate) e.date = "Select a date";
    return e;
  };

  const total = useMemo(() => {
    let t = 1200;
    if (fabricPref === "Silk / Satin") t += 450;
    if (rush) t += 200;
    return t;
  }, [fabricPref, rush]);

  const calendarDays = useMemo(() => {
    const firstDow = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const prevDays = new Date(calYear, calMonth, 0).getDate();
    const cells = [];
    for (let i = firstDow - 1; i >= 0; i--) cells.push({ day: prevDays - i, other: true });
    for (let i = 1; i <= daysInMonth; i++) cells.push({ day: i, other: false });
    while (cells.length % 7 !== 0) cells.push({ day: cells.length - firstDow - daysInMonth + 1, other: true });
    return cells;
  }, [calMonth, calYear]);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const today = new Date();

  if (submitted) {
    return (
      <motion.div
        className="min-h-[70vh] flex items-center justify-center px-edge-margin-mobile md:px-edge-margin-desktop"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center max-w-lg">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 mx-auto bg-secondary rounded-full flex items-center justify-center mb-8"
          >
            <span className="material-symbols-outlined text-on-secondary text-4xl">check</span>
          </motion.div>
          <h1 className="font-display-lg text-[clamp(1.8rem,6vw,4rem)] md:text-display-lg text-primary mb-4">Request Submitted</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
            Thank you for your custom design request. Our team will review your details and contact you within 24–48 hours to schedule your consultation.
          </p>
          <a
            href="/"
            className="inline-block px-10 py-4 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shadow-lg"
          >
            Back to Home
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <>
      <div className="pb-stack-lg md:pb-stack-xl max-w-container-max mx-auto px-edge-margin-mobile md:px-edge-margin-desktop">
        <motion.div
          className="mb-stack-md text-center"
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.6 }}
        >
          <span className="font-label-lg text-label-lg text-secondary tracking-widest uppercase mb-4 block">
            Bespoke Excellence
          </span>
          <h1 className="font-display-lg text-[clamp(1.8rem,6vw,4rem)] md:text-display-lg text-primary mb-4">
            Custom Design Request
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Transform your vision into a masterfully crafted reality. Our artisans await your unique requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-8">
            <motion.div
              className="glass-card rounded-xl p-8 shadow-sm"
              variants={fadeUp}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="flex justify-between items-center mb-stack-md relative">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-secondary-fixed/30 -z-10 hidden sm:block" />
                {steps.map((s) => (
                  <div
                    key={s.num}
                    className="flex flex-col items-center gap-1 sm:gap-2 group cursor-pointer"
                    onClick={() => goToStep(s.num)}
                  >
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm sm:text-base font-bold transition-all shadow-md ${
                        s.num === step
                          ? "bg-secondary text-on-secondary"
                          : s.num < step
                            ? "bg-secondary/30 text-on-secondary"
                            : "bg-surface-container-high text-on-surface-variant"
                      }`}
                    >
                      {s.num < step ? (
                        <span className="material-symbols-outlined text-[16px] sm:text-sm">check</span>
                      ) : (
                        s.num
                      )}
                    </div>
                    <span
                      className={`text-[10px] sm:text-label-sm sm:font-label-sm ${
                        s.num === step
                          ? "text-secondary"
                          : "text-on-surface-variant"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={step}
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  {/* Step 1 - Inspiration */}
                  {step === 1 && (
                    <div>
                      <h2 className="font-headline-md text-headline-md text-primary mb-6">
                        Share Your Inspiration
                      </h2>
                      <div className="border-2 border-dashed border-secondary/30 rounded-xl p-12 text-center bg-surface-container-lowest/50 hover:bg-surface-container-lowest transition-all group cursor-pointer">
                        <span className="material-symbols-outlined text-4xl text-secondary mb-4 group-hover:scale-110 transition-transform">
                          cloud_upload
                        </span>
                        <p className="font-body-md text-on-surface-variant mb-2">
                          Drag and drop mood boards or reference images
                        </p>
                        <p className="font-label-sm text-on-surface-variant/60">
                          Supported formats: JPG, PNG, PDF (Max 10MB)
                        </p>
                        <button className="mt-6 px-8 py-2 rounded-full border border-secondary text-secondary font-label-lg hover:bg-secondary hover:text-on-secondary transition-all">
                          Select Files
                        </button>
                      </div>
                      <div className="mt-8 flex justify-end">
                        <button
                          className="px-10 py-3 rounded-full bg-primary text-on-primary font-label-lg shadow-lg gold-glow"
                          onClick={() => nextStep(2)}
                        >
                          Continue to Details
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2 - Details */}
                  {step === 2 && (
                    <div>
                      <h2 className="font-headline-md text-headline-md text-primary mb-6">
                        Garment Specifications
                      </h2>
                      <div className="space-y-6">
                        <div>
                          <label className="font-label-lg text-label-lg text-primary mb-2 block">
                            Garment Type <span className="text-error">*</span>
                          </label>
                          <select
                            value={garmentType}
                            onChange={(e) => setGarmentType(e.target.value)}
                            className={`w-full bg-surface-container-low border-b focus:border-secondary transition-all py-3 px-4 rounded-t-lg outline-none appearance-none ${
                              errors.garmentType ? "border-error" : "border-primary/20"
                            }`}
                          >
                            <option value="">Select a garment type</option>
                            {garmentOptions.map((g) => (
                              <option key={g} value={g}>{g}</option>
                            ))}
                          </select>
                          {errors.garmentType && (
                            <p className="text-error font-label-sm text-label-sm mt-1">{errors.garmentType}</p>
                          )}
                        </div>
                        <div>
                          <label className="font-label-lg text-label-lg text-primary mb-2 block">
                            Fabric Preference
                          </label>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {fabrics.map((f) => (
                              <div
                                key={f.value}
                                onClick={() => setFabricPref(f.value)}
                                className={`p-4 rounded-xl border cursor-pointer transition-all bg-surface-container-lowest text-center ${
                                  fabricPref === f.value
                                    ? "border-secondary bg-secondary/5"
                                    : "border-outline-variant hover:border-secondary"
                                }`}
                              >
                                <span className="material-symbols-outlined text-secondary block mb-2">
                                  {f.icon}
                                </span>
                                <span className="font-label-sm">{f.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="font-label-lg text-label-lg text-primary mb-2 block">
                            Occasion Date
                          </label>
                          <input
                            value={occasionDate}
                            onChange={(e) => setOccasionDate(e.target.value)}
                            className="w-full bg-surface-container-low border-b border-primary/20 focus:border-secondary transition-all py-3 px-4 rounded-t-lg outline-none"
                            type="date"
                          />
                        </div>
                      </div>
                      <div className="mt-8 flex justify-between">
                        <button
                          className="px-8 py-3 rounded-full border border-outline text-on-surface-variant font-label-lg"
                          onClick={() => prevStep(1)}
                        >
                          Back
                        </button>
                        <button
                          className="px-10 py-3 rounded-full bg-primary text-on-primary font-label-lg shadow-lg gold-glow"
                          onClick={() => nextStep(3)}
                        >
                          Enter Measurements
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3 - Measurements */}
                  {step === 3 && (
                    <div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div>
                          <h2 className="font-headline-md text-headline-md text-primary mb-4">
                            Precision Measurements
                          </h2>
                          <p className="font-body-md text-on-surface-variant mb-6">
                            Enter your dimensions below. Our system will validate them for tailored accuracy.
                          </p>
                          <div className="space-y-4">
                            {[
                              { label: "Chest", key: "chest", val: chest, set: setChest },
                              { label: "Waist", key: "waist", val: waist, set: setWaist },
                              { label: "Hips", key: "hips", val: hips, set: setHips },
                              { label: "Shoulder", key: "shoulder", val: shoulder, set: setShoulder },
                            ].map((m, i) => (
                              <div
                                key={m.key}
                                className={`flex items-center gap-4 bg-surface-container-low p-3 rounded-lg ${
                                  i === 0 ? "border-l-4 border-secondary" : ""
                                } ${errors[m.key] ? "border border-error" : ""}`}
                              >
                                <span className="font-label-lg text-primary w-24">{m.label}:</span>
                                <input
                                  value={m.val}
                                  onChange={(e) => m.set(e.target.value)}
                                  className="bg-transparent border-none focus:ring-0 text-primary font-bold w-20 outline-none"
                                  placeholder="0.0"
                                  type="text"
                                />
                                <span className="text-on-surface-variant/60">inches</span>
                                {errors[m.key] && (
                                  <span className="text-error text-xs ml-auto">{errors[m.key]}</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="relative group">
                          <div className="absolute inset-0 bg-secondary/5 rounded-2xl blur-xl group-hover:bg-secondary/10 transition-all" />
                          <div className="relative rounded-2xl border border-secondary/20 overflow-hidden bg-white aspect-[3/4] flex items-center justify-center p-8">
                            <img
                              className="h-full object-contain"
                              alt="Minimalist fashion illustration diagram for measurement guide"
                              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4Sat7cH2hVDLjkevdWugrv8zlsmUDSIFBlk0LkfICr2dOLa3XD1Qnjd5kRxmdB92KJ92O824sCxvJAF1DOj-VoowyQcl6ztwgFORASW2tRghrXQOSqe9y8WJWgRF-NOz9eKZIedqRNkfANO4IbJt4ycnuB4J1uuAg123dU7QE8h5Ir0efr4V1lzhQHLUGtT4gMI_gVIYYoKo6MIpfgG9H8P2nkRPzV2CBVemEZv_JK4MteB7NPuXq39CV5YjcpuNEwUe0CIiDR6Bk"
                            />
                            <div className="absolute bottom-4 left-4 right-4 bg-primary/90 text-white p-3 rounded-lg text-center backdrop-blur-md">
                              <p className="font-label-sm">Visual Measurement Guide</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-8 flex justify-between">
                        <button
                          className="px-8 py-3 rounded-full border border-outline text-on-surface-variant font-label-lg"
                          onClick={() => prevStep(2)}
                        >
                          Back
                        </button>
                        <button
                          className="px-10 py-3 rounded-full bg-primary text-on-primary font-label-lg shadow-lg gold-glow"
                          onClick={() => nextStep(4)}
                        >
                          Schedule Appointment
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 4 - Appointment */}
                  {step === 4 && (
                    <div>
                      <h2 className="font-headline-md text-headline-md text-primary mb-6">
                        Schedule Your Consultation
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                          <div
                            onClick={() => setConsultType("virtual")}
                            className={`p-6 rounded-xl cursor-pointer ${
                              consultType === "virtual"
                                ? "border-2 border-secondary bg-secondary/5"
                                : "border border-outline-variant hover:border-secondary"
                            }`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <span className="material-symbols-outlined text-secondary text-3xl">
                                videocam
                              </span>
                              {consultType === "virtual" && (
                                <span className="bg-secondary text-on-secondary px-2 py-0.5 rounded text-[10px] uppercase font-bold">
                                  Selected
                                </span>
                              )}
                            </div>
                            <h3 className="font-headline-sm text-headline-sm text-primary mb-1">
                              Virtual Consultation
                            </h3>
                            <p className="font-body-md text-on-surface-variant/80">
                              30-min Zoom session with a Head Designer.
                            </p>
                          </div>
                          <div
                            onClick={() => setConsultType("inperson")}
                            className={`p-6 rounded-xl cursor-pointer ${
                              consultType === "inperson"
                                ? "border-2 border-secondary bg-secondary/5"
                                : "border border-outline-variant hover:border-secondary"
                            }`}
                          >
                            <span className="material-symbols-outlined text-3xl mb-2 block text-on-surface-variant">
                              store
                            </span>
                            <h3 className="font-headline-sm text-headline-sm text-primary mb-1">
                              In-Person Atelier
                            </h3>
                            <p className="font-body-md text-on-surface-variant/80">
                              Full measurement session at our London studio.
                            </p>
                          </div>
                        </div>
                        <div className="bg-surface-container-low rounded-xl p-4">
                          <div className="flex justify-between items-center mb-4">
                            <span className="font-label-lg">
                              {monthNames[calMonth]} {calYear}
                            </span>
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  if (calMonth === 0) {
                                    setCalMonth(11);
                                    setCalYear(calYear - 1);
                                  } else {
                                    setCalMonth(calMonth - 1);
                                  }
                                }}
                                className="p-1 rounded hover:bg-surface-container-higher transition-colors"
                              >
                                <span className="material-symbols-outlined">chevron_left</span>
                              </button>
                              <button
                                onClick={() => {
                                  if (calMonth === 11) {
                                    setCalMonth(0);
                                    setCalYear(calYear + 1);
                                  } else {
                                    setCalMonth(calMonth + 1);
                                  }
                                }}
                                className="p-1 rounded hover:bg-surface-container-higher transition-colors"
                              >
                                <span className="material-symbols-outlined">chevron_right</span>
                              </button>
                            </div>
                          </div>
                          <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-on-surface-variant/40 mb-2">
                            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                          </div>
                          <div className="grid grid-cols-7 gap-2 text-center">
                            {calendarDays.map((d, i) => {
                              const isToday =
                                d.day === today.getDate() &&
                                calMonth === today.getMonth() &&
                                calYear === today.getFullYear() &&
                                !d.other;
                              const isSelected = d.day === selectedDate && !d.other;
                              const isPast =
                                d.other ||
                                (calYear < today.getFullYear()) ||
                                (calYear === today.getFullYear() && calMonth < today.getMonth()) ||
                                (calYear === today.getFullYear() && calMonth === today.getMonth() && d.day < today.getDate());

                              return (
                                <div
                                  key={i}
                                  onClick={() => !isPast && !d.other && setSelectedDate(d.day)}
                                  className={`p-2 text-sm rounded-lg transition-all ${
                                    isSelected
                                      ? "bg-secondary text-white font-bold"
                                      : isToday
                                        ? "bg-secondary/10 text-primary font-bold"
                                        : d.other || isPast
                                          ? "text-on-surface-variant/20 cursor-default"
                                          : "hover:bg-secondary/10 cursor-pointer text-primary"
                                  }`}
                                >
                                  {d.day}
                                </div>
                              );
                            })}
                          </div>
                          {errors.date && (
                            <p className="text-error font-label-sm text-label-sm mt-2">{errors.date}</p>
                          )}
                        </div>
                      </div>
                      <div className="mt-6 flex items-center gap-3">
                        <input
                          id="rush"
                          type="checkbox"
                          checked={rush}
                          onChange={(e) => setRush(e.target.checked)}
                          className="w-5 h-5 rounded border-outline-variant text-secondary focus:ring-secondary"
                        />
                        <label htmlFor="rush" className="font-body-md text-body-md text-primary cursor-pointer">
                          Rush Processing (+$200) — expedite your order
                        </label>
                      </div>
                      <div className="mt-8 flex justify-between">
                        <button
                          className="px-8 py-3 rounded-full border border-outline text-on-surface-variant font-label-lg"
                          onClick={() => prevStep(3)}
                        >
                          Back
                        </button>
                        <button
                          className="px-10 py-3 rounded-full bg-primary text-on-primary font-label-lg shadow-lg gold-glow"
                          onClick={() => {
                            const errs = validateStep(4);
                            setErrors(errs);
                            if (Object.keys(errs).length === 0) setSubmitted(true);
                          }}
                        >
                          Submit Custom Request
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div
            className="lg:col-span-4 md:sticky md:top-28 space-y-gutter"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div className="glass-card rounded-xl p-6 border-l-4 border-secondary" variants={fadeUp}>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-4">
                Estimated Investment
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-body-md">
                  <span className="text-on-surface-variant">Base Tailoring</span>
                  <span className="font-bold">$1,200.00</span>
                </div>
                {fabricPref === "Silk / Satin" && (
                  <motion.div
                    className="flex justify-between text-body-md"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                  >
                    <span className="text-on-surface-variant">Premium Silk</span>
                    <span className="font-bold">$450.00</span>
                  </motion.div>
                )}
                {rush && (
                  <motion.div
                    className="flex justify-between text-body-md"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                  >
                    <span className="text-on-surface-variant">Rush Processing</span>
                    <span className="text-secondary">+$200.00</span>
                  </motion.div>
                )}
                <div className="h-[1px] bg-outline-variant my-2" />
                <div className="flex justify-between text-headline-sm items-center">
                  <span className="text-primary">Total Est.</span>
                  <span className="text-secondary font-bold">${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="bg-primary/5 p-4 rounded-lg flex gap-3">
                <span className="material-symbols-outlined text-secondary text-sm">info</span>
                <p className="text-[11px] text-on-surface-variant italic">
                  Final pricing is confirmed after your technical design consultation and fabric finalization.
                </p>
              </div>
            </motion.div>

            <motion.div className="glass-card rounded-xl p-6" variants={fadeUp}>
              <h3 className="font-label-lg text-label-lg text-primary uppercase tracking-wider mb-4">
                Bespoke Heritage
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfRnrfVbPEJKROJs6OgguBZZMahzffpcGld4hDunBfPaI_Pkn6yG0pXdfuoN6iSkJJKuynmekdyI_FrqKIB3KZKRgbY8j2jb4GO2Mk6ONY2vnN9iSrpG7133syUDOuQryx9GBy6Al0iTHZGCENHv56y_5Is3oKpycwfrtec5sAW1FFL00X3UPrkQYSWL4NNqzR_wpHQ_YaWYsRvZlGUPrf7pFdI06_mTzCKCkDYIQ-WFhGwnzXWej3dI9DzPSS4AosCv8Z0yWxHBBc", alt: "Bridal gown with intricate lace" },
                  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIGiM68Ugm_zRD8KL-ZF0402VqxafSbMU5afzGov2_GSUj6Zho5IS1kESYi6Bg99Kqz4x1LcdO9Z_ttLWW5T8miunkg2dXJWojfLaPTctA6s9YIfm5_oq0WWkmRt6FVupBiLVjHrKWaEnwVjigo-cnnY8PdIAHfWHYvrc6I16FahDdQlfelxhUE3G8x5ZVD8pkv5xPUKBRxSVmifkiRgXHKK_dg08E9KOxxN0SFsQv0kHUDWl6G14tNGcEwGPsm-EnZtvm91ZVs_0O", alt: "Velvet tuxedo with gold stitching" },
                  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEqLAslTpHWIE-O9A-P1idNhBwv4Ib5VQ61QMfPS0INGYT-5MdgUbe23Muvjdu_qoEkrArrox0xCX8ArV2yhk4UM_pwsa-w6kf2_vn7wKnlMOldgCUosqsZyqJBfGGgKy-12zSP3qhToJC5T6ROuR2-Jx2xIjMS1VJGVZMLujhJkHnjobLdYBsbGIvZ3C6LJHSX9NdR5J_vJVe06kfdh3egtCNZu-zfMKcaOPBE7iZSK-M7m1NHH_NPinrETHPHZ-DCdtge8Iq_Chr", alt: "Architectural drapery dress" },
                  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgQI8bgJXo4wcw1B90oVbLMkUBYO6eY4TytCrs4ggup5yEHczj9PbARHxqykLPDBXuT0pzuo9NYJFSfk2JfzqMPaV-YKECDuxAj4NQvQP0LkiyHiUxxl1CmKbq6pjs0uC4pvhP17AHvVCkLg4U62IOGxWqkRkjrx-ui29of4dgAtb7U3zU7NC0xTLGVb7lAy6Ea89MW5kICVZ57I8SI2vRiujSetbpUVJ2wWv1D5_Au-PeGLxLBO8p536ktMltarAWLZ4F-TwzL2Ow", alt: "Royal purple and gold wedding attire" },
                ].map((img, i) => (
                  <motion.div
                    key={i}
                    className="aspect-[3/4] rounded-lg overflow-hidden relative group"
                    variants={fadeUp}
                    transition={{ delay: i * 0.1 }}
                  >
                    <img
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      alt={img.alt}
                      src={img.src}
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                ))}
              </div>
              <button className="w-full mt-4 text-center font-label-sm text-secondary hover:underline">
                View Full Portfolio
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
