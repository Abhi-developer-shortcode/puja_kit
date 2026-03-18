export default function LandingPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-sans text-slate-900 dark:text-slate-100 pattern-om">
      <nav className="sticky top-0 z-50 w-full border-b-2 border-accent-gold/30 bg-background-light/95 backdrop-blur-md dark:bg-background-dark/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-4xl">temple_hindu</span>
            <div className="flex flex-col leading-none">
              <h2 className="font-display text-2xl font-black tracking-tight text-accent-maroon dark:text-primary uppercase">
                Puja Kit
              </h2>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent-gold">
                Divine Ritual Essentials
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a
              className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors text-accent-maroon dark:text-slate-300"
              href="#"
            >
              Home
            </a>
            <a
              className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors text-accent-maroon dark:text-slate-300"
              href="#categories"
            >
              Categories
            </a>
            <a
              className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors text-accent-maroon dark:text-slate-300"
              href="#pricing"
            >
              Pricing
            </a>
            <a
              className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors text-accent-maroon dark:text-slate-300"
              href="#contact"
            >
              Contact
            </a>
          </div>
          <button className="rounded-none border-2 border-accent-maroon bg-accent-maroon px-6 py-2 text-sm font-bold uppercase tracking-widest text-white hover:bg-transparent hover:text-accent-maroon transition-all shadow-md">
            Buy Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="spiritual-gradient dark:bg-none dark:bg-background-dark px-6 py-16 md:py-24 border-b border-accent-gold/20">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 border-y border-accent-gold/40 py-2">
              <span className="text-accent-gold text-lg">ॐ</span>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-accent-maroon dark:text-primary">
                Authentic &amp; Pure Rituals
              </span>
              <span className="text-accent-gold text-lg">ॐ</span>
            </div>

            <h1 className="font-display text-4xl font-black leading-tight text-accent-maroon dark:text-slate-50 md:text-6xl">
              Complete Puja Saamagri Kit Delivered to{' '}
              <span className="text-primary underline decoration-accent-gold/50">Your Doorstep</span>
            </h1>

            <p className="max-w-xl text-lg text-slate-700 dark:text-slate-300 font-medium italic">
              Experience divine convenience with our authentic, ready-to-use ritual kits curated for every spiritual
              occasion. No more running to multiple stores.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button className="rounded-none bg-primary px-10 py-4 font-bold uppercase tracking-widest text-white shadow-xl shadow-primary/20 hover:bg-accent-maroon transition-all transform hover:-translate-y-1">
                Order Now
              </button>
              <button className="rounded-none border-2 border-accent-gold px-10 py-4 font-bold uppercase tracking-widest text-accent-maroon hover:bg-accent-gold/10 transition-colors">
                View Details
              </button>
            </div>
          </div>

          <div className="relative group flex justify-center">
            <div className="absolute -inset-8 bg-accent-gold/10 blur-3xl rounded-full opacity-60" />
            <div className="relative h-80 w-80 overflow-hidden rounded-full border-[8px] border-accent-gold shadow-2xl md:h-[480px] md:w-[480px] bhakti-shadow">
              <img
                alt="Detailed Puja Saamagri Items"
                className="h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida/ADBb0uhodsM4HVygC6Kn42keFVDUYqN8oCu5FUfTh6ts_EWfTzea-1VnNslEwPfJ0vOLxpREMzbPYwTlfbwXRCvfqaBh8ihwCqYuND7-F656L2pimG64tmJ9jyIsTOp1D6d1VTEBbQy0dWaECDYPUkJWM_tWfBskRfQbd_ZTBhxpbLYZac1IRNJ5Fh1x0m9Ia66VkcoObJMop-OmaMnEikQekdpyF0_6sm1fpOjKzvys-1_E_ZGPwGtnYDSUIEKbu-spHPgkkz5Z3VtU-gI"
              />
            </div>

            {/* Decorative Kalash icon overlay */}
            <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-full border-4 border-accent-gold shadow-xl hidden md:block">
              <span className="material-symbols-outlined text-accent-maroon text-4xl">yard</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="px-6 py-20 bg-[#fffdfa] dark:bg-background-dark/50" id="categories">
        <div className="mx-auto max-w-7xl relative">
          <div className="text-center mb-16">
            <span className="text-accent-gold text-2xl mb-2 block">❃</span>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.2em] text-accent-maroon">
              Divine Collection
            </h2>
            <div className="mx-auto mt-4 h-1 w-24 bg-accent-gold" />
          </div>

          <div className="flex items-center justify-between mb-12">
            <button className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent-gold bg-white text-accent-gold hover:bg-accent-gold hover:text-white transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>

            <div className="grid flex-1 grid-cols-1 gap-12 sm:grid-cols-3 px-8">
              {/* Yantra */}
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <div className="mb-6 h-48 w-48 overflow-hidden rounded-full border-[6px] border-accent-gold/20 shadow-lg transition-transform group-hover:scale-105 group-hover:border-accent-gold">
                  <img
                    alt="Yantra"
                    className="h-full w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2l2Vy-1Dgu7iTTOP00DrgSOUb3GgBkKNMWJv9mfTgMleMOLmLvcCuMV3IKNjWy5W0tGepUfD4W_ZNiR6ahu5SzjZQBZVgUTzl_4U3ocUoxca2gzmamF50m2W6CQBPiYRAlaPgYIZ2e1j_8Wu5vQvCMPMznpK8wml1B0qyUbk9T3vd4FxAEyr5Dv_bd-ChGOu1DnPqdVU_zRDTHjjda-q2IUIv8w_g5C6SA6eMlJ6vhY00a3jv6wgzlSufJYmM189MLvBemK6y7MSs"
                  />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest text-accent-maroon dark:text-slate-100">
                  Yantra
                </h3>
                <p className="mt-1 text-slate-500 font-bold text-xs uppercase tracking-tighter italic border-t border-accent-gold/20 pt-2">
                  1 Sacred Object
                </p>
              </div>

              {/* Puja Mala */}
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <div className="mb-6 h-48 w-48 overflow-hidden rounded-full border-[6px] border-accent-gold/20 shadow-lg transition-transform group-hover:scale-105 group-hover:border-accent-gold">
                  <img
                    alt="Puja Mala"
                    className="h-full w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7maYAzW0nEkTaXkFAx-Bc9VfyUledYTBK3JX6wDc830VnKem6t4AgTuErA3FAGozzsrr5UfMvloIuIU3Uh99p0RgGiNhD02wljMn6A6SftZidsXEOP6yYYj9UGT2bcQZbZYO62_dDCw7DtGSpOblCqVRO49vtCvXmKOpXS2ZxPKhygSiRX0vU81jLF_duBTYDR6VQ-C1eobEfBWqo-iNLKKHPpfIjqjZX6Bq451mUA0m6kvZwTAhh0GG_x3bypa69RUS6Ay8f3iKa"
                  />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest text-accent-maroon dark:text-slate-100">
                  Puja Mala
                </h3>
                <p className="mt-1 text-slate-500 font-bold text-xs uppercase tracking-tighter italic border-t border-accent-gold/20 pt-2">
                  2 Sacred Beads
                </p>
              </div>

              {/* Puja Kits */}
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <div className="mb-6 h-48 w-48 overflow-hidden rounded-full border-[6px] border-accent-gold/20 shadow-lg transition-transform group-hover:scale-105 group-hover:border-accent-gold">
                  <img
                    alt="Puja Kits"
                    className="h-full w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYbr1Hr_L31bRs8O4rfhUt-dwDL_vokFmx6AlYY8s3r1MrTdJ1MjfA6Wwhyz5VRckwghLtFOnQ0l58cnDl9wGv2ggWJ3YKGtys5j0B9UqFyrPCE_NxSgsEgK4FKv1U0nPCYqYbXaXNYS-ZaWuQcn6xU7vxxvNj3Xm2KDz77SrxsVoDQsXmycDrCYH3733nAyoVy_k2yPIjOYolXrjBTETxWgc2siSPgMmpkc-0k6wTTB6d8tV_TcJUO-naeHFu9obdx4vhQ_FsOtEK"
                  />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest text-accent-maroon dark:text-slate-100">
                  Puja Kits
                </h3>
                <p className="mt-1 text-slate-500 font-bold text-xs uppercase tracking-tighter italic border-t border-accent-gold/20 pt-2">
                  3 Complete Kits
                </p>
              </div>
            </div>

            <button className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent-gold bg-white text-accent-gold hover:bg-accent-gold hover:text-white transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="px-6 py-20 bg-background-light" aria-label="Essential Saamagri">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1 bg-accent-gold/40" />
            <h2 className="font-display text-3xl font-black uppercase tracking-widest text-accent-maroon">
              Essential Saamagri
            </h2>
            <div className="h-px flex-1 bg-accent-gold/40" />
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="group overflow-hidden rounded-none ornate-border bg-white transition-all hover:-translate-y-2 bhakti-shadow dark:bg-slate-800">
              <div className="aspect-square overflow-hidden border-b-2 border-accent-gold/30">
                <img
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-alt="Handcrafted traditional brass oil lamp diya"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2l2Vy-1Dgu7iTTOP00DrgSOUb3GgBkKNMWJv9mfTgMleMOLmLvcCuMV3IKNjWy5W0tGepUfD4W_ZNiR6ahu5SzjZQBZVgUTzl_4U3ocUoxca2gzmamF50m2W6CQBPiYRAlaPgYIZ2e1j_8Wu5vQvCMPMznpK8wml1B0qyUbk9T3vd4FxAEyr5Dv_bd-ChGOu1DnPqdVU_zRDTHjjda-q2IUIv8w_g5C6SA6eMlJ6vhY00a3jv6wgzlSufJYmM189MLvBemK6y7MSs"
                  alt="Handcrafted traditional brass oil lamp diya"
                />
              </div>
              <div className="p-6 text-center">
                <h4 className="font-display font-bold text-xl mb-2 text-accent-maroon">Handcrafted Diya</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Traditional heavy brass oil lamp for eternal light.
                </p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-none ornate-border bg-white transition-all hover:-translate-y-2 bhakti-shadow dark:bg-slate-800">
              <div className="aspect-square overflow-hidden border-b-2 border-accent-gold/30">
                <img
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-alt="Fragrant sandalwood incense sticks bundle"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7maYAzW0nEkTaXkFAx-Bc9VfyUledYTBK3JX6wDc830VnKem6t4AgTuErA3FAGozzsrr5UfMvloIuIU3Uh99p0RgGiNhD02wljMn6A6SftZidsXEOP6yYYj9UGT2bcQZbZYO62_dDCw7DtGSpOblCqVRO49vtCvXmKOpXS2ZxPKhygSiRX0vU81jLF_duBTYDR6VQ-C1eobEfBWqo-iNLKKHPpfIjqjZX6Bq451mUA0m6kvZwTAhh0GG_x3bypa69RUS6Ay8f3iKa"
                  alt="Fragrant sandalwood incense sticks bundle"
                />
              </div>
              <div className="p-6 text-center">
                <h4 className="font-display font-bold text-xl mb-2 text-accent-maroon">Premium Agarbatti</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Natural sandalwood and floral scented pure incense.
                </p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-none ornate-border bg-white transition-all hover:-translate-y-2 bhakti-shadow dark:bg-slate-800">
              <div className="aspect-square overflow-hidden border-b-2 border-accent-gold/30">
                <img
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-alt="Bright red vermilion powder in a bowl"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdOlnFu_16CJ07jLrayTPxkYPwY-x4X6zj8b-SJs-Sekxxue9jn54BwiYlptaHv_uS8u3BGPHsIVGZCem77BiK17wfzRAfNKu5POy2b0GhdlK0AIltQb4q4ts3hNRt2bE7ijN5TtZNmhb4s6M2mTPLctGP-_54CJ6mBUxfKaA422ZXv_Aj7WrnyPgDr9o-SHv32K5F4ePJ4VJENR3846fikMSaC-1WgNRDRghrpK6G4zdDOwnMnkotn4YYmpaTA6hMnj4gtFVxbb3x"
                  alt="Bright red vermilion powder in a bowl"
                />
              </div>
              <div className="p-6 text-center">
                <h4 className="font-display font-bold text-xl mb-2 text-accent-maroon">Pure Kumkum</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Authentic ritual powder and sacred rice grains.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        className="bg-[#f5eeda] px-6 py-20 dark:bg-background-dark/80 relative overflow-hidden"
        id="pricing"
      >
        {/* Decorative background symbol */}
        <div className="absolute top-10 right-10 opacity-5 pointer-events-none">
          <svg fill="#800000" height="200" viewBox="0 0 100 100" width="200">
            <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" />
          </svg>
        </div>

        <div className="mx-auto max-w-7xl relative z-10">
          <div className="mb-16 text-center">
            <h2 className="font-display text-4xl font-black uppercase tracking-widest text-accent-maroon">
              Select Your Ritual Kit
            </h2>
            <p className="mt-4 text-slate-700 dark:text-slate-400 italic">
              Curated with devotion for every spiritual milestone
            </p>
            <div className="divine-divider mx-auto w-32" />
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Basic */}
            <div className="rounded-none ornate-border bg-white/80 backdrop-blur-sm p-8 shadow-lg dark:bg-slate-800/50">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Daily Ritual</h3>
              <div className="my-6 flex items-baseline">
                <span className="text-4xl font-black text-accent-maroon dark:text-white">₹499</span>
                <span className="ml-2 text-slate-500 font-bold">/kit</span>
              </div>
              <ul className="mb-8 space-y-4">
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> 10 Agarbattis
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Kumkum &amp; Akshat
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Cotton Wicks (30pcs)
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-slate-400 line-through decoration-red-400">
                  <span className="material-symbols-outlined text-lg">cancel</span> No Brass Diya
                </li>
              </ul>
              <button className="w-full rounded-none border-2 border-accent-maroon py-3 font-black uppercase tracking-widest text-accent-maroon hover:bg-accent-maroon hover:text-white transition-all">
                Order Basic
              </button>
            </div>

            {/* Standard */}
            <div className="relative rounded-none border-[4px] border-primary bg-white p-8 shadow-2xl transform md:-translate-y-4 dark:bg-slate-800">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-6 py-1 text-[10px] font-black text-white uppercase tracking-[0.3em]">
                Most Devout
              </div>
              <h3 className="text-sm font-black uppercase tracking-widest text-primary">Festive Bliss</h3>
              <div className="my-6 flex items-baseline">
                <span className="text-4xl font-black text-accent-maroon dark:text-white">₹1,299</span>
                <span className="ml-2 text-slate-500 font-bold">/kit</span>
              </div>
              <ul className="mb-8 space-y-4">
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> 50 Premium Agarbattis
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Large Kumkum &amp; Akshat
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Brass Diya (Medium)
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Pure Ghee (100g)
                </li>
              </ul>
              <button className="w-full rounded-none bg-primary py-4 font-black uppercase tracking-widest text-white hover:bg-accent-maroon transition-all shadow-lg shadow-primary/25">
                Get Standard
              </button>
            </div>

            {/* Premium */}
            <div className="rounded-none ornate-border bg-white/80 backdrop-blur-sm p-8 shadow-lg dark:bg-slate-800/50">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">Divine Shagun</h3>
              <div className="my-6 flex items-baseline">
                <span className="text-4xl font-black text-accent-maroon dark:text-white">₹2,499</span>
                <span className="ml-2 text-slate-500 font-bold">/kit</span>
              </div>
              <ul className="mb-8 space-y-4">
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Full 21-item Ritual Set
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Designer Brass Aarti Thali
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Pure Silver Coins
                </li>
                <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span> Personalized Mantra Book
                </li>
              </ul>
              <button className="w-full rounded-none border-2 border-accent-maroon py-3 font-black uppercase tracking-widest text-accent-maroon hover:bg-accent-maroon hover:text-white transition-all">
                Go Premium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20 bg-background-light">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold uppercase tracking-widest text-accent-maroon">
              Devotees' Voices
            </h2>
            <div className="flex justify-center mt-2 text-accent-gold">
              <span>❁</span>
              <span className="mx-2 text-xs font-bold self-center">Experience Bhakti</span>
              <span>❁</span>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-none border-t-4 border-accent-gold p-8 bg-white shadow-md dark:bg-slate-800">
              <div className="flex text-accent-gold mb-6">
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
              </div>
              <p className="italic text-slate-700 dark:text-slate-400 mb-8 font-serif leading-relaxed">
                &quot;The quality of the brass diya is exceptional. It made our Diwali puja truly special without the
                stress of last-minute shopping.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-none border border-accent-gold flex items-center justify-center font-black text-accent-maroon bg-accent-gold/10">
                  RK
                </div>
                <div>
                  <p className="font-black text-sm uppercase tracking-widest text-accent-maroon">Rajesh Kumar</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Mumbai, MH</p>
                </div>
              </div>
            </div>

            <div className="rounded-none border-t-4 border-accent-gold p-8 bg-white shadow-md dark:bg-slate-800">
              <div className="flex text-accent-gold mb-6">
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
              </div>
              <p className="italic text-slate-700 dark:text-slate-400 mb-8 font-serif leading-relaxed">
                &quot;Everything was packed so beautifully. The sandalwood incense smells absolutely divine. Highly
                recommend the Festive Bliss kit!&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-none border border-accent-gold flex items-center justify-center font-black text-accent-maroon bg-accent-gold/10">
                  PS
                </div>
                <div>
                  <p className="font-black text-sm uppercase tracking-widest text-accent-maroon">Priya Sharma</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">New Delhi, DL</p>
                </div>
              </div>
            </div>

            <div className="rounded-none border-t-4 border-accent-gold p-8 bg-white shadow-md dark:bg-slate-800">
              <div className="flex text-accent-gold mb-6">
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star</span>
                <span className="material-symbols-outlined text-xl">star_half</span>
              </div>
              <p className="italic text-slate-700 dark:text-slate-400 mb-8 font-serif leading-relaxed">
                &quot;Very convenient delivery. The items are clearly picked with a lot of care and devotion. Saved me
                hours of traffic.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-none border border-accent-gold flex items-center justify-center font-black text-accent-maroon bg-accent-gold/10">
                  AM
                </div>
                <div>
                  <p className="font-black text-sm uppercase tracking-widest text-accent-maroon">Amit Mishra</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Bangalore, KA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white px-6 py-20 dark:bg-background-dark/30" id="faq">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-accent-maroon text-2xl font-bold">ॐ</span>
            <h2 className="font-display text-3xl font-bold uppercase tracking-widest text-accent-maroon mt-2">
              Spiritual Guidance
            </h2>
          </div>
          <div className="space-y-6">
            <details className="group rounded-none border-l-4 border-accent-gold bg-background-light p-6 dark:bg-slate-800/50 bhakti-shadow">
              <summary className="flex cursor-pointer list-none items-center justify-between font-bold uppercase tracking-widest text-accent-maroon text-sm">
                What is the typical delivery time?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <p className="mt-4 text-sm text-slate-700 dark:text-slate-400 font-medium leading-relaxed">
                We deliver within 2-4 business days in major cities across India. Express delivery (24-hour) is
                available for selected pin codes to ensure your rituals are never delayed.
              </p>
            </details>

            <details className="group rounded-none border-l-4 border-accent-gold bg-background-light p-6 dark:bg-slate-800/50 bhakti-shadow">
              <summary className="flex cursor-pointer list-none items-center justify-between font-bold uppercase tracking-widest text-accent-maroon text-sm">
                Can I customize the items in my kit?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <p className="mt-4 text-sm text-slate-700 dark:text-slate-400 font-medium leading-relaxed">
                Yes! For orders above the Standard plan, you can reach out to our WhatsApp support to swap specific
                items based on your ritual needs and traditional preferences.
              </p>
            </details>

            <details className="group rounded-none border-l-4 border-accent-gold bg-background-light p-6 dark:bg-slate-800/50 bhakti-shadow">
              <summary className="flex cursor-pointer list-none items-center justify-between font-bold uppercase tracking-widest text-accent-maroon text-sm">
                Are the items 100% natural and pure?
                <span className="material-symbols-outlined transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <p className="mt-4 text-sm text-slate-700 dark:text-slate-400 font-medium leading-relaxed">
                Absolutely. We pride ourselves on sourcing chemical-free incense, natural vermilion, and unadulterated
                ritual items from verified heritage vendors who respect tradition.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 bg-background-light" id="contact">
        <div className="mx-auto max-w-5xl rounded-none border-[6px] border-accent-gold bg-accent-maroon px-8 py-20 text-center text-white shadow-2xl relative overflow-hidden">
          {/* Background decorative patterns */}
          <div className="absolute inset-0 opacity-10 pointer-events-none pattern-om" />
          <div className="absolute -top-10 -right-10 p-4 opacity-10">
            <span className="material-symbols-outlined text-[300px]">temple_hindu</span>
          </div>
          <div className="relative z-10">
            <span className="text-accent-gold text-4xl mb-4 block">ॐ</span>
            <h2 className="font-display text-4xl font-black uppercase tracking-widest mb-6">
              Make Your Puja Hassle-Free
            </h2>
            <p className="text-xl opacity-90 mb-12 max-w-2xl mx-auto italic font-serif">
              Join thousands of families who have simplified their spiritual practices with our curated divine kits.
            </p>
            <button className="rounded-none bg-primary px-12 py-5 font-black uppercase tracking-[0.2em] text-white shadow-2xl hover:scale-105 transition-transform border-2 border-white/20">
              Order Your Divine Kit Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-[4px] border-accent-gold bg-accent-maroon text-white py-16 dark:bg-background-dark">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-3xl">temple_hindu</span>
                <h2 className="font-display text-2xl font-black uppercase tracking-widest text-primary">Puja Kit</h2>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed font-medium">
                Bringing tradition, purity, and convenience to every Indian home with curated spiritual essentials and sacred offerings.
              </p>
              <div className="flex items-center gap-2 text-accent-gold">
                <span className="text-xl">ॐ</span>
                <span className="text-xs font-bold uppercase tracking-widest">Dharmo Rakshati Rakshitah</span>
              </div>
            </div>

            <div>
              <h4 className="mb-6 font-black uppercase tracking-widest text-accent-gold text-sm border-b border-accent-gold/20 pb-2 inline-block">
                Our Universe
              </h4>
              <ul className="space-y-4 text-sm font-bold text-slate-300">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    The Home Path
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Sacred Process
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Spiritual Subscriptions
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Temple Bulk Orders
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 font-black uppercase tracking-widest text-accent-gold text-sm border-b border-accent-gold/20 pb-2 inline-block">
                Niyamas
              </h4>
              <ul className="space-y-4 text-sm font-bold text-slate-300">
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Privacy Dharma
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Delivery Karma
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Terms of Seva
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary transition-colors" href="#">
                    Refund Policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 font-black uppercase tracking-widest text-accent-gold text-sm border-b border-accent-gold/20 pb-2 inline-block">
                Connect
              </h4>
              <div className="flex gap-4">
                <a className="h-10 w-10 border border-accent-gold/40 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                  <span className="material-symbols-outlined text-accent-gold">share</span>
                </a>
                <a className="h-10 w-10 border border-accent-gold/40 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                  <span className="material-symbols-outlined text-accent-gold">chat</span>
                </a>
                <a className="h-10 w-10 border border-accent-gold/40 flex items-center justify-center hover:bg-primary transition-colors" href="#">
                  <span className="material-symbols-outlined text-accent-gold">camera</span>
                </a>
              </div>
              <p className="mt-6 text-[10px] uppercase font-black tracking-widest text-accent-gold/60">
                Follow our spiritual journey
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-white/10 pt-8 text-center">
            <div className="divine-divider mx-auto w-24 mb-6 opacity-30" />
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">
              © 2024 Puja Saamagri Kit. Created with Devotion for the Global Hindu Community.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

