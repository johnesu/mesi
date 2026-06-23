"use client";

import { useState } from "react";

export default function Page() {
  const [showFilters, setShowFilters] = useState(false);
  return (
    <>
<div>

<section className="relative min-h-[500px] md:h-[716px] w-full overflow-hidden flex items-center">
<div className="absolute inset-0 z-0">
<div className="w-full h-full bg-cover bg-center" data-alt="A cinematic high-fashion shot of a regal African model in a gold and ivory couture gown, standing in a sun-drenched minimalist atelier. The lighting is soft and directional, highlighting the intricate hand-stitched textures. The overall aesthetic is ethereal and expensive, using a palette of creams, warm golds, and deep royal purples." style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCTzrSnyUViaEggKhYOIRvuoi_gtetyCK2VZen-z-53xnVkAijDoMZruMVF1VkCvQU9r0JrO16PG0qUXs2BUsqwnMk6Ae2VbPr7PiquRmwaBU85ah8HGn792__723kGPsUimhHd9_N7NlhxmpFPJRxKQPRSOgT86A8yc1qOxbMKYDSz7c65dijbsUX1tmL7k2ubEH0vzURcOWt4Ftlb-hduhoyXcqrXpbgyxFlQveFso8IG7JWHb3guNg_gdfcvyNn7G_l4CRqYOFXr')" }}></div>
<div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent"></div>
</div>
<div className="relative z-10 px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto w-full">
<div className="max-w-2xl">
<span className="font-label-lg text-label-lg text-secondary tracking-widest uppercase mb-4 block">New Season Arrival</span>
<h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6 leading-tight">The 2024 Couture <br/>Collection</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-md">Masterfully handcrafted garments that blend ancestral African heritage with contemporary tailoring excellence.</p>
<div className="flex gap-4">
<button className="bg-primary text-on-primary font-label-lg text-label-lg px-8 py-4 rounded-lg shadow-lg hover:bg-primary/90 transition-all">Explore Collection</button>
<button className="border border-outline text-primary font-label-lg text-label-lg px-8 py-4 rounded-lg hover:bg-surface transition-all">View Lookbook</button>
</div>
</div>
</div>
</section>

<section className="py-stack-sm border-y border-surface-container">
<div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto flex flex-wrap justify-between gap-6">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-secondary text-3xl">public</span>
<span className="font-label-lg text-label-lg uppercase tracking-wider text-on-surface">Worldwide Shipping</span>
</div>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-secondary text-3xl">verified_user</span>
<span className="font-label-lg text-label-lg uppercase tracking-wider text-on-surface">Quality Guaranteed</span>
</div>
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-secondary text-3xl">precision_manufacturing</span>
<span className="font-label-lg text-label-lg uppercase tracking-wider text-on-surface">Handcrafted Excellence</span>
</div>
</div>
</section>

<section className="py-stack-md bg-surface-container-low">
<div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto">
<div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
<button className="flex-shrink-0 bg-primary text-on-primary px-8 py-3 rounded-full font-label-lg text-label-lg">All Collections</button>
<button className="flex-shrink-0 bg-white border border-outline-variant text-on-surface-variant px-8 py-3 rounded-full font-label-lg text-label-lg hover:border-secondary hover:text-secondary transition-all">Bridal</button>
<button className="flex-shrink-0 bg-white border border-outline-variant text-on-surface-variant px-8 py-3 rounded-full font-label-lg text-label-lg hover:border-secondary hover:text-secondary transition-all">Native Wear</button>
<button className="flex-shrink-0 bg-white border border-outline-variant text-on-surface-variant px-8 py-3 rounded-full font-label-lg text-label-lg hover:border-secondary hover:text-secondary transition-all">Corporate</button>
<button className="flex-shrink-0 bg-white border border-outline-variant text-on-surface-variant px-8 py-3 rounded-full font-label-lg text-label-lg hover:border-secondary hover:text-secondary transition-all">Casual</button>
<button className="flex-shrink-0 bg-white border border-outline-variant text-on-surface-variant px-8 py-3 rounded-full font-label-lg text-label-lg hover:border-secondary hover:text-secondary transition-all">Student Projects</button>
</div>
</div>
</section>

<section className="py-stack-lg md:py-stack-xl">
<div className="px-edge-margin-mobile md:px-edge-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row gap-12">

<aside className={`w-full md:w-64 space-y-10 ${showFilters ? "block" : "hidden"} md:block`}>
<div className="flex items-center justify-between md:hidden mb-4">
<h3 className="font-label-lg text-label-lg uppercase tracking-widest text-primary">Filters</h3>
<button onClick={() => setShowFilters(false)} className="material-symbols-outlined text-on-surface-variant">close</button>
</div>
<div>
<h3 className="font-label-lg text-label-lg uppercase tracking-widest text-primary mb-6">Occasion</h3>
<div className="space-y-3">
<label className="flex items-center gap-3 cursor-pointer group">
<input className="rounded text-primary focus:ring-primary" type="checkbox"/>
<span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary">Weddings</span>
</label>
<label className="flex items-center gap-3 cursor-pointer group">
<input className="rounded text-primary focus:ring-primary" type="checkbox"/>
<span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary">Gala Events</span>
</label>
<label className="flex items-center gap-3 cursor-pointer group">
<input className="rounded text-primary focus:ring-primary" type="checkbox"/>
<span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary">Business</span>
</label>
</div>
</div>
<div>
<h3 className="font-label-lg text-label-lg uppercase tracking-widest text-primary mb-6">Price Range</h3>
<input className="w-full h-1 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-secondary" type="range"/>
<div className="flex justify-between mt-2 font-label-sm text-label-sm text-on-surface-variant">
<span>$250</span>
<span>$5,000+</span>
</div>
</div>
<div>
<h3 className="font-label-lg text-label-lg uppercase tracking-widest text-primary mb-6">Color Palette</h3>
<div className="flex flex-wrap gap-3">
<button className="w-8 h-8 rounded-full border border-outline-variant bg-[#F5F5DC]" title="Cream"></button>
<button className="w-8 h-8 rounded-full border border-outline-variant bg-[#D4AF37]" title="Gold"></button>
<button className="w-8 h-8 rounded-full border border-outline-variant bg-[#340b5c]" title="Purple"></button>
<button className="w-8 h-8 rounded-full border border-outline-variant bg-[#000000]" title="Black"></button>
</div>
</div>
</aside>

<div className="flex-1">
<div className="flex justify-between items-center mb-10">
<span className="font-body-md text-body-md text-on-surface-variant">Showing 24 products</span>
<button onClick={() => setShowFilters(true)} className="md:hidden flex items-center gap-2 font-label-lg text-label-lg text-primary border border-outline-variant px-4 py-2 rounded-lg">
<span className="material-symbols-outlined text-lg">filter_list</span> Filters
</button>
<select className="border-none bg-transparent font-label-lg text-label-lg text-primary focus:ring-0 cursor-pointer">
<option>Sort by: Newest First</option>
<option>Price: High to Low</option>
<option>Price: Low to High</option>
</select>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-gutter">

<div className="group border border-surface-container p-4 rounded-xl transition-all gold-border-hover">
<div className="aspect-[3/4] relative overflow-hidden rounded-lg mb-6">
<img className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" alt="A portrait shot of an elegant woman wearing a bespoke hand-woven Aso-Oke bridal gown in champagne gold and ivory. The gown features dramatic structural sleeves and subtle beadwork. Shot in a high-fashion editorial style with clean white studio background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBu85UnYRp4g3AyAK45pXPKDqybsGDDBZlmPVMLK_UelP__U6ex-b8oN7n4i5WSCeeAcjn3nOk_0IYwe_PF7DFBEwrtB_pmbRwjmB10dWXrI7mr_r0nbwjKduS-AaEWRknvcc_T7owTEAfKsovxiSDLFI6Zl_yYkqU_e3Zl3jm-BJgI_u4oh_4LI8v6l_0IRB2uSJ8rkqkRfj2HkC2hraC_oEklavHTOxX61oWI70HYwiknJY6qCmQO3vQw_9m9Js9dKDhbHxeYkSrn"/>
<button className="absolute top-4 right-4 bg-white/80 p-2 rounded-full backdrop-blur hover:bg-white transition-colors">
<span className="material-symbols-outlined text-on-surface-variant">favorite</span>
</button>
<div className="absolute bottom-4 left-4">
<span className="bg-primary text-on-primary text-[10px] px-3 py-1 rounded-full uppercase tracking-tighter">Bespoke Only</span>
</div>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Ethereal Aso-Oke Gown</h3>
<div className="flex items-center gap-2 mb-3">
<div className="flex text-gold">
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">(12 Reviews)</span>
</div>
<div className="flex justify-between items-center">
<span className="font-headline-sm text-headline-sm text-gold">$2,850.00</span>
<button className="text-on-surface-variant hover:text-primary flex items-center gap-1 font-label-lg text-label-lg transition-colors">
                                    Quick View <span className="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
</div>

<div className="group border border-surface-container p-4 rounded-xl transition-all gold-border-hover">
<div className="aspect-[3/4] relative overflow-hidden rounded-lg mb-6">
<img className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" alt="A professional male model showcasing a midnight purple bespoke tailored three-piece suit. The fabric has a subtle silk sheen, with high-waisted trousers and a modern slim-cut silhouette. Photographed in an urban architectural setting with morning light casting soft shadows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-8DKOp18T2s8yzGp_vN1yJaOSBU-U53EK354bh_e5pty3Jr_v9Q5c0GASx_3ccrgvOSz2qilB5AEC4W6XWToyaDtbvWsHF1-YEw1P_WcvJtqHgMb7CkaPbDWC0v3pv4uqXY9irokxy00Jj8Umbn8EAybp2G41DWTcz_UFDXodBXuAC0q1bMQeiMgg5ppTCFOovTB-wHTDbplUgNNtZfxH7k10ayxCzK_OUg8WUFoYyGmPlsgG8zj9zS9UscAMfYX4H3JIiXOL8kfF"/>
<button className="absolute top-4 right-4 bg-white/80 p-2 rounded-full backdrop-blur hover:bg-white transition-colors">
<span className="material-symbols-outlined text-on-surface-variant">favorite</span>
</button>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Regal Velvet Suit</h3>
<div className="flex items-center gap-2 mb-3">
<div className="flex text-gold">
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 0" }}>star</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">(45 Reviews)</span>
</div>
<div className="flex justify-between items-center">
<span className="font-headline-sm text-headline-sm text-gold">$1,450.00</span>
<button className="text-on-surface-variant hover:text-primary flex items-center gap-1 font-label-lg text-label-lg transition-colors">
                                    Add to Bag <span className="material-symbols-outlined text-sm">shopping_bag</span>
</button>
</div>
</div>

<div className="group border border-surface-container p-4 rounded-xl transition-all gold-border-hover">
<div className="aspect-[3/4] relative overflow-hidden rounded-lg mb-6">
<img className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" alt="Close up photography of a high-end tailored corporate blazer for women in ivory wool crepe. The image focuses on the precision of the stitching and the luxurious gold button detailing. The lighting is crisp and editorial, highlighting the texture and form of the garment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCAFqCgbnkpXxuE7iPeYimYaXjOuv10pOjJ8g0VJJo2BiEjrpUwNBPobYi2f8WqvQ82v47TMiHckS3e_gfTNyg1tk7RlvCGGQj1ipkGaiTkPhdvfb0IdbiVVyT5ajqSp0GhoXXaNIIcVrrDQg4Pqn7g4OjJ57VonjwLeoB3MnJn6cwCUyoqPm3R3y5Mlb-0uvBx_MAMPHvlk3SVYV72JmXcoz0SbJcWGOQqNQssgRJsv7Lo_2cHVt8-wNSTnsBKSPFotnKD8ew4NlV"/>
<button className="absolute top-4 right-4 bg-white/80 p-2 rounded-full backdrop-blur hover:bg-white transition-colors">
<span className="material-symbols-outlined text-on-surface-variant">favorite</span>
</button>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Signature Ivory Blazer</h3>
<div className="flex items-center gap-2 mb-3">
<div className="flex text-gold">
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">(18 Reviews)</span>
</div>
<div className="flex justify-between items-center">
<span className="font-headline-sm text-headline-sm text-gold">$890.00</span>
<button className="text-on-surface-variant hover:text-primary flex items-center gap-1 font-label-lg text-label-lg transition-colors">
                                    Add to Bag <span className="material-symbols-outlined text-sm">shopping_bag</span>
</button>
</div>
</div>

<div className="group border border-surface-container p-4 rounded-xl transition-all gold-border-hover">
<div className="aspect-[3/4] relative overflow-hidden rounded-lg mb-6">
<img className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" alt="Modern native African print caftan for men, featuring minimalist geometric patterns in slate grey and deep blue. The model is posed in a brutalist concrete courtyard, emphasizing the fusion of tradition and modernity. Low angle shot, soft natural evening light." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBM8B1Ed98mdLf2lM9ktTI8I41nP7vX7KHrApJjXltY1k49gteWQd_yEZksgrGCLqhuyvUp1sc_IkiK8CF3I3riHCIM8eqihnyEmwtuTAIycGfnaDLkLPen9kY8oW8UM2w19mfwHMfII_onOmabrLp7aYwMBakIR69xtQ07PYrtIg6BHaiz_2HpcC8GjCgxhneBfD1omLPs9muO6MgK9V08H6WeIWRhqSqbdgEbdLrohVpuT76vxyNC_vP9-UWdS5hcwKposEgpR-va"/>
<button className="absolute top-4 right-4 bg-white/80 p-2 rounded-full backdrop-blur hover:bg-white transition-colors">
<span className="material-symbols-outlined text-on-surface-variant">favorite</span>
</button>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-1">Metropolitan Caftan</h3>
<div className="flex items-center gap-2 mb-3">
<div className="flex text-gold">
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 0.5" }}>star</span>
<span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 0" }}>star</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">(32 Reviews)</span>
</div>
<div className="flex justify-between items-center">
<span className="font-headline-sm text-headline-sm text-gold">$550.00</span>
<button className="text-on-surface-variant hover:text-primary flex items-center gap-1 font-label-lg text-label-lg transition-colors">
                                    Add to Bag <span className="material-symbols-outlined text-sm">shopping_bag</span>
</button>
</div>
</div>
</div>

<div className="mt-stack-md flex justify-center items-center gap-2">
<button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded hover:border-primary transition-colors">1</button>
<button className="w-10 h-10 flex items-center justify-center border border-primary bg-primary text-on-primary rounded">2</button>
<button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded hover:border-primary transition-colors">3</button>
<span className="px-2">...</span>
<button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded hover:border-primary transition-colors">12</button>
</div>
</div>
</div>
</section>

<section className="py-stack-lg md:py-stack-xl px-edge-margin-mobile md:px-edge-margin-desktop">
<div className="max-w-container-max mx-auto">
<div className="glass-card rounded-[2rem] p-8 md:p-20 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
<div className="relative z-10 md:w-1/2">
<h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6">Can't find your fit?</h2>
<p className="font-body-lg text-body-lg text-on-surface-variant mb-10">Experience the ultimate luxury of a garment designed specifically for your silhouette. Our master tailors will guide you through fabric selection, measurements, and stylistic details to create your bespoke masterpiece.</p>
<button className="bg-primary text-on-primary font-label-lg text-label-lg px-10 py-5 rounded-lg shadow-xl hover:-translate-y-1 transition-all">Request a Bespoke Design</button>
</div>
<div className="md:w-1/2 relative h-80 md:h-[500px] w-full">
<img className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl" alt="A macro shot of a tailor's hand precisely measuring a high-quality silk charcoal fabric with a vintage wooden ruler. The scene is lit with warm, atmospheric light, showcasing the dust motes in the air and the premium texture of the atelier. Artistic and sophisticated." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWhBCTpgUedXqTPuqGhoGKNlT-hoxW74x4kymXvfGBa0X_AUjtPuYzuHi-S3M1VDoYAFQ0b6l7hUXk4o-Sm3bIW54UBpWa1b4v7JQTep3Iz7GWg9pH7TjCP9fnvB2i4PQcj70Rc8_6LNMikjh1zAFuucaTzVpQTzEeYzmRsjxoIT4H8hqWDV1sVNB_VGDg11uwLFvXmW7ZkbHic9jqywGhUN3Ul6WSpye2MygmMuRNswzU7Hj4rYbFk_e4_LEygk7LnT38mnGIQBt1"/>
</div>
</div>
</div>
</section>
</div>


<div className="md:hidden fixed bottom-6 right-6 z-50">
<button className="bg-secondary-container text-on-secondary-container p-4 rounded-full shadow-2xl flex items-center justify-center">
<span className="material-symbols-outlined">shopping_cart</span>
<span className="absolute -top-1 -right-1 bg-error text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">2</span>
</button>
</div>
    </>
  );
}
