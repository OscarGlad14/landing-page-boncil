"use client";

import { useEffect, useState } from "react";

const imgImage261 = "/assets/9e27bdfaba93deed.png";
const imgKartografiGradasiTransparan = "/assets/526d6593c232b28f.png";
const imgAvatar = "/assets/057dd0b102ca9035.png";
const imgAvatarImage = "/assets/5498cc417a5aabc8.png";
const imgRuteHalo = "/assets/e8ea641a22683ffc.svg";
const imgRutePerjalanan = "/assets/459e0e56e8976c19.svg";
const imgBayanganMotor = "/assets/31b5fb4456410c38.svg";
const imgRearWheel = "/assets/6e888d0db4be7c49.svg";
const imgFrontWheel = "/assets/c475bd25095e7950.svg";
const imgScooterChassis = "/assets/e0acba2853448b31.svg";
const imgSharedSeat = "/assets/0a048c3112c933d8.svg";
const imgControls = "/assets/da7dd46e4a51822e.svg";
const imgPassenger = "/assets/7deaa2042bc0db71.svg";
const imgDriver = "/assets/3ffba3e23b3d6196.svg";
const imgTitikJemput = "/assets/c2070597d4682c78.svg";
const imgPinTujuan = "/assets/b6c5f1c9615748ff.svg";
const imgKompas = "/assets/3435c60d531a1365.svg";
const imgAkarIconsDownload = "/assets/3426f24fd077c1e6.svg";
const imgGroup = "/assets/399e577e74a04350.svg";
const imgGroup1 = "/assets/11fbac1477eeaee0.svg";
const imgLucideArrowUpDown = "/assets/3d53204d0a78e961.svg";
const imgGroup2 = "/assets/9eabef46ccd08292.svg";
const imgLucideChevronRight = "/assets/7dbe22bfed1c1218.svg";
const imgLucideChevronDown = "/assets/928f91ecefaf774e.svg";
const imgGroup3 = "/assets/eedfb367da362b51.svg";
const imgGroup4 = "/assets/36fdbdb70327cdbe.svg";
const imgGroup5 = "/assets/5790a90eaa2138dc.svg";
const imgGroup6 = "/assets/d4ca2f5e10ef4728.svg";
const imgGroup7 = "/assets/5697c23eb3e7aab0.svg";
const imgGroup8 = "/assets/fba3db7d88964ce3.svg";
const imgGroup9 = "/assets/bc9fc6c754fb6fc3.svg";

const CARD_GRADIENT =
  "linear-gradient(180.1418519602235deg, rgb(252, 252, 252) 56.973%, rgb(150, 150, 150) 559.89%)";

type ButtonProps = {
  className?: string;
  label?: string;
  rightIcon?: string;
  type?: "Primary" | "Secondary";
};

function Button({
  className,
  label = "Button",
  rightIcon,
  type = "Primary",
}: ButtonProps) {
  const isPrimary = type === "Primary";

  return (
    <button
      type="button"
      className={
        className ||
        `cursor-pointer border-2 border-solid flex gap-[12px] items-center justify-center px-[24px] py-[12px] relative rounded-[40px] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 active:scale-[0.98] ${
          isPrimary
            ? "bg-[var(--blue-blue-500)] border-[var(--blue-blue-400)]"
            : "bg-[var(--blue-blue-50)] border-[var(--blue-blue-50)]"
        }`
      }
    >
      <span
        className={`font-semibold text-[14px] leading-none whitespace-nowrap ${
          isPrimary ? "text-white" : "text-[var(--blue-blue-500)]"
        }`}
      >
        {label}
      </span>
      {rightIcon && (
        <span className="relative shrink-0 size-[24px]">
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={rightIcon}
          />
        </span>
      )}
    </button>
  );
}

export default function PageFinal() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"penumpang" | "pengendara">(
    "penumpang"
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["beranda", "manfaat", "cara-kerja"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const syncSectionFromScroll = () => {
      const activationLine = window.scrollY + 120;
      let currentSection = "beranda";

      for (const section of sections) {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (sectionTop <= activationLine) {
          currentSection = section.id;
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", syncSectionFromScroll, { passive: true });
    window.addEventListener("hashchange", syncSectionFromScroll);
    syncSectionFromScroll();

    const handleNavClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      const sectionId = target?.getAttribute("href")?.slice(1);
      if (sectionId && sectionIds.includes(sectionId)) {
        setActiveSection(sectionId);
      }
    };

    document.addEventListener("click", handleNavClick);
    return () => {
      window.removeEventListener("scroll", syncSectionFromScroll);
      window.removeEventListener("hashchange", syncSectionFromScroll);
      document.removeEventListener("click", handleNavClick);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const triggers = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal-trigger], [data-reveal]"));
    const revealIds: Record<string, string[]> = {
      manfaat: ["32:1199", "32:1991", "32:2273", "32:2294", "32:1206", "32:1208", "32:1992"],
      fitur: ["61:369", "61:371", "61:372"],
    };
    const revealAtTrigger = (trigger: HTMLElement) => {
      trigger.classList.add("is-revealed");
      const group = trigger.dataset.revealTrigger;
      revealIds[group ?? ""]?.forEach((nodeId) => {
        document.querySelectorAll<HTMLElement>(`[data-node-id="${nodeId}"]`).forEach((node) => node.classList.add("is-revealed"));
      });
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealAtTrigger(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "-12% 0px -35% 0px" });
    triggers.forEach((trigger) => observer.observe(trigger));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-white min-h-screen lg:min-h-[3790px] w-full overflow-x-hidden">
      {/* Mobile Layout (< 1024px) */}
      <div className="block lg:hidden w-full bg-white">
        {/* Mobile Navbar */}
        <header
          className={`sticky top-0 z-50 transition-colors duration-200 ${
            isScrolled || isMobileMenuOpen
              ? "bg-[#f8f8f8]/95 backdrop-blur-sm border-b border-[#eeeef1]"
              : "bg-white"
          }`}
        >
          <div className="relative flex items-center justify-between px-[20px] py-[14px]">
            {/* Left: Hamburger */}
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="p-[6px] -ml-[6px] text-[#08092a] cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-[22px]">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-[22px]">
                  <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>

            {/* Center: Logo */}
            <a
              href="#beranda-mobile"
              className="absolute left-1/2 -translate-x-1/2 h-[26px] w-[93.6px]"
            >
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  alt="BonCil"
                  className="absolute h-[220%] left-[-8.73%] max-w-none top-[-60.81%] w-[117.56%]"
                  src={imgImage261}
                />
              </div>
            </a>

            {/* Right: Download Button */}
            <a
              href="#cta-banner-mobile"
              className="bg-[#131663] text-white px-[14px] py-[8px] rounded-full text-[12px] font-semibold"
            >
              Download
            </a>
          </div>

          {/* Mobile Dropdown Menu */}
          {isMobileMenuOpen && (
            <nav className="flex flex-col gap-[4px] px-[20px] pb-[16px] pt-[4px] border-t border-[#eeeef1] bg-[#f8f8f8]">
              <a
                href="#beranda-mobile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-[10px] text-[15px] font-medium text-[#3d3d3d] hover:text-[#08092a]"
              >
                Beranda
              </a>
              <a
                href="#manfaat-mobile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-[10px] text-[15px] font-medium text-[#3d3d3d] hover:text-[#08092a]"
              >
                Manfaat
              </a>
              <a
                href="#cara-kerja-mobile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-[10px] text-[15px] font-medium text-[#3d3d3d] hover:text-[#08092a]"
              >
                Cara Kerja
              </a>
            </nav>
          )}
        </header>

        {/* Mobile Hero */}
        <section id="beranda-mobile" className="px-[20px] pt-[28px] pb-[40px] flex flex-col items-center text-center">
          <h1 className="font-semibold text-[30px] leading-[1.2] tracking-[-1px] text-[#08092a]">
            Satu Kampus, Satu Rute, Satu Tujuan
          </h1>
          <p className="font-medium text-[15px] leading-[1.55] text-[#3d3d3d] mt-[14px]">
            Nebeng bareng sesama mahasiswa UI yang searah. Lebih hemat, jadwal jemput lebih pasti.
          </p>
          <div className="flex flex-col w-full gap-[10px] mt-[24px]">
            <a
              href="#cta-banner-mobile"
              className="w-full py-[12px] px-[20px] rounded-full bg-[#131663] text-white font-semibold text-[14px] flex items-center justify-center gap-[8px]"
            >
              <span>Unduh Aplikasi</span>
              <img alt="" className="size-[18px]" src={imgAkarIconsDownload} />
            </a>
            <a
              href="#manfaat-mobile"
              className="w-full py-[12px] px-[20px] rounded-full bg-[#e7e8ef] text-[#131663] font-semibold text-[14px] flex items-center justify-center"
            >
              Eksplor Lebih Lanjut
            </a>
          </div>
          <div className="w-full mt-[28px] rounded-[20px] overflow-hidden border border-[#eeeef1] bg-[#fafafa] p-[12px]">
            <img
              alt="Peta Rute BonCil"
              src={imgKartografiGradasiTransparan}
              className="w-full h-[180px] object-cover rounded-[12px]"
            />
          </div>
        </section>

        {/* Mobile Manfaat (Stacked Full Width) */}
        <section id="manfaat-mobile" data-reveal className="px-[20px] py-[32px] flex flex-col gap-[20px] scroll-mt-[72px]">
          <div className="text-center flex flex-col gap-[8px]">
            <h2 className="font-semibold text-[26px] leading-[1.25] tracking-[-0.8px] text-[#08092a]">
              Perjalanan Mudah dan Murah
            </h2>
            <p className="font-medium text-[15px] leading-[1.5] text-[#3d3d3d]">
              Nikmati perjalanan kampus yang lebih hemat dan fleksibel bersama sesama mahasiswa UI.
            </p>
          </div>

          {/* Card 1: Untuk Penumpang */}
          <div
            className="micro-card w-full rounded-[24px] p-[20px] flex flex-col gap-[12px] shadow-[0px_6px_12px_0px_#0000000f]"
            style={{ backgroundImage: CARD_GRADIENT }}
          >
            <p className="font-medium text-[14px] text-[#08092a] text-center">Untuk Penumpang</p>
            <h3 className="font-semibold text-[22px] leading-[1.25] tracking-[-0.6px] text-[#08092a] text-center">
              Hemat biaya perjalanan
            </h3>
            <p className="font-medium text-[14px] leading-[1.5] text-[#3d3d3d] text-center">
              Berangkat dan pulang kampus lebih terjangkau bersama teman searah.
            </p>
            <div className="bg-white rounded-[16px] p-[14px] shadow-[0px_4px_12px_0px_#00000014] flex items-center justify-between mt-[4px]">
              <div>
                <p className="font-semibold text-[13px] text-[#08092a]">Kukusan → Fasilkom UI</p>
                <p className="text-[11px] text-[#676767]">Tarif hemat mahasiswa</p>
              </div>
              <span className="font-bold text-[15px] text-[#131663]">Rp10.000</span>
            </div>
          </div>

          {/* Card 2: Untuk Pengendara */}
          <div
            className="micro-card w-full rounded-[24px] p-[20px] flex flex-col gap-[12px] shadow-[0px_6px_12px_0px_#0000000f]"
            style={{ backgroundImage: CARD_GRADIENT }}
          >
            <p className="font-medium text-[14px] text-[#08092a] text-center">Untuk Pengendara</p>
            <h3 className="font-semibold text-[22px] leading-[1.25] tracking-[-0.6px] text-[#08092a] text-center">
              Dapat uang tambahan
            </h3>
            <p className="font-medium text-[14px] leading-[1.5] text-[#3d3d3d] text-center">
              Dapatkan uang tambahan dengan menawarkan kursi kosongmu untuk teman yang searah menuju kampus.
            </p>
            <div className="bg-white rounded-[16px] p-[14px] shadow-[0px_4px_12px_0px_#00000014] flex items-center justify-between mt-[4px]">
              <div className="flex items-center gap-[10px]">
                <img alt="Dinda Ayu" src={imgAvatarImage} className="size-[32px] rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-[13px] text-[#08092a]">Perjalanan selesai!</p>
                  <p className="text-[11px] text-[#676767]">Dinda Ayu • Kukusan → Fasilkom</p>
                </div>
              </div>
              <span className="font-bold text-[14px] text-[#08092a]">Rp11.000</span>
            </div>
          </div>
        </section>

        {/* Mobile Fitur (Stacked Full Width) */}
        <section data-reveal className="px-[20px] py-[32px] flex flex-col gap-[20px]">
          <div className="flex flex-col gap-[8px]">
            <h2 className="font-semibold text-[26px] leading-[1.25] tracking-[-0.8px] text-[#08092a]">
              Fitur yang Bikin Perjalanan Makin Tenang
            </h2>
            <p className="font-medium text-[15px] leading-[1.5] text-[#3d3d3d]">
              Atur kenyamanan perjalananmu dan jadwalkan tebengan rutin sesuai jadwal kuliahmu.
            </p>
          </div>

          <div
            className="w-full rounded-[24px] p-[20px] flex flex-col gap-[14px]"
            style={{ backgroundImage: CARD_GRADIENT }}
          >
            <h3 className="font-semibold text-[22px] leading-[1.25] tracking-[-0.6px] text-[#08092a]">
              Langganan Rute Rutin
            </h3>
            <div className="bg-white rounded-[14px] p-[14px] shadow-[0px_4px_15px_0px_#00000014] flex flex-col gap-[8px]">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[13px] text-[#08092a]">Repeat order kamu</p>
                <span className="bg-[#e7e8ef] px-[8px] py-[2px] rounded-full text-[10px] font-semibold text-[#131663]">
                  Aktif
                </span>
              </div>
              <p className="text-[12px] font-semibold text-[#08092a]">Raka Pratama • 07.30</p>
              <p className="text-[11px] text-[#919191]">Kukusan Teknik → Fasilkom Gedung Lama</p>
              <div className="bg-[#ddd] h-[5px] rounded-full w-full overflow-hidden">
                <div className="bg-[#f6b300] h-full rounded-full w-[35%]" />
              </div>
            </div>
            <p className="font-medium text-[14px] leading-[1.5] text-[#3d3d3d]">
              Sudah cocok dengan rute dan jadwal teman kampusmu? Kamu bisa langsung jadwalkan perjalanan secara rutin untuk hari-hari berikutnya.
            </p>
          </div>

          <div
            className="w-full rounded-[24px] p-[20px] flex flex-col gap-[14px]"
            style={{ backgroundImage: CARD_GRADIENT }}
          >
            <h3 className="font-semibold text-[22px] leading-[1.25] tracking-[-0.6px] text-[#08092a]">
              Pilih Preferensi Gender Pengendara
            </h3>
            <div className="bg-white rounded-[14px] p-[14px] shadow-[0px_4px_15px_0px_#00000014] flex gap-[8px]">
              <div className="flex-1 border border-[#ddd] rounded-[10px] py-[10px] text-center text-[12px] font-semibold text-[#08092a]">
                Laki-laki
              </div>
              <div className="flex-1 bg-[#e7e8ef] border border-[#131663] rounded-[10px] py-[10px] text-center text-[12px] font-semibold text-[#08092a]">
                Perempuan
              </div>
              <div className="flex-1 border border-[#ddd] rounded-[10px] py-[10px] text-center text-[12px] font-semibold text-[#08092a]">
                Bebas
              </div>
            </div>
            <p className="font-medium text-[14px] leading-[1.5] text-[#3d3d3d]">
              Atur preferensi perjalanan sesuai kenyamananmu agar berangkat dan pulang kampus terasa lebih tenang.
            </p>
          </div>
        </section>

        {/* Mobile Cara Kerja (Horizontal Scroll Cards) */}
        <section id="cara-kerja-mobile" data-reveal className="px-[20px] py-[32px] scroll-mt-[72px]">
          <h2 className="font-semibold text-[26px] leading-[1.25] tracking-[-0.8px] text-[#08092a] mb-[16px]">
            Bagaimana BonCil bekerja?
          </h2>
          <div className="flex gap-[8px] mb-[20px]">
            <button
              type="button"
              onClick={() => setActiveTab("penumpang")}
              className={`flex-1 py-[10px] px-[12px] rounded-[10px] text-[14px] font-semibold transition-colors ${
                activeTab === "penumpang"
                  ? "bg-[#f4f4f4] border border-[#eeeef1] text-[#3d3d3d]"
                  : "bg-transparent text-[#676767]"
              }`}
            >
              Sebagai Penumpang
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("pengendara")}
              className={`flex-1 py-[10px] px-[12px] rounded-[10px] text-[14px] font-semibold transition-colors ${
                activeTab === "pengendara"
                  ? "bg-[#f4f4f4] border border-[#eeeef1] text-[#3d3d3d]"
                  : "bg-transparent text-[#676767]"
              }`}
            >
              Sebagai Pengendara
            </button>
          </div>

          <div className="overflow-x-auto -mx-[20px] px-[20px] pb-[8px]">
            {activeTab === "penumpang" ? (
              <div className="flex gap-[16px] w-max">
                <div className="micro-card relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                  <div className="absolute flex gap-[20px] items-start left-[19.51px] top-[20px] w-[272.195px]">
                    <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                      <p className="font-medium text-[16px] text-black leading-normal">1</p>
                    </div>
                    <div className="flex flex-col gap-[2px] items-start font-medium">
                      <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">Masuk dengan SSO UI</p>
                      <p className="text-[#3d3d3d] text-[14px] leading-normal whitespace-nowrap">Verifikasi status kemahasiswaanmu</p>
                    </div>
                  </div>
                  <div className="absolute h-[223px] left-[63.41px] overflow-clip top-[77px] w-[226.341px]">
                    <div className="absolute bg-white flex flex-col h-[264.124px] items-start left-0 overflow-clip rounded-[13.853px] shadow-[0px_0px_12.987px_-2.597px_#0000001a,0px_0px_5.195px_-3.463px_#0000001a] top-[3.63px] w-[231.913px]">
                      <div className="bg-white flex items-start px-[13.853px] py-[20.779px] rounded-[13.853px] shrink-0 w-full">
                        <div className="flex flex-col h-[45.022px] items-start shrink-0 w-[102.166px]">
                          <div className="px-[6.926px]">
                            <div className="h-[38.853px] relative w-[25.541px]">
                              <img alt="UI Logo" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="/assets/f4460fe3342f3125.png" />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center shrink-0 w-[102.166px]">
                          <p className="font-bold leading-[24.243px] text-[#fde047] text-[17.316px] text-center tracking-[-0.3889px]">SSO</p>
                          <p className="font-bold leading-[20.779px] text-[#1f2937] text-[13.853px] text-center tracking-[-0.2706px] whitespace-nowrap">Single Sign On</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-start p-[20.779px] shrink-0 w-full">
                        <div className="bg-[#e8f0fe] border-[#d1d5db] border-[0.577px] border-solid flex flex-col h-[32.324px] items-start justify-center px-[10.39px] py-[5.195px] rounded-[3.463px] w-[190.478px]">
                          <p className="font-normal text-[#9ca3af] text-[13.853px] tracking-[-0.2706px]">Username</p>
                        </div>
                        <div className="pt-[6.926px] w-full">
                          <div className="bg-[#e8f0fe] border-[#d1d5db] border-[0.577px] border-solid flex flex-col h-[32.324px] items-start justify-center px-[10.39px] py-[5.195px] rounded-[3.463px] w-full">
                            <p className="font-normal text-[#9ca3af] text-[13.853px] tracking-[-0.2706px]">Password</p>
                          </div>
                        </div>
                        <div className="pt-[6.926px] w-full">
                          <div className="relative bg-[#fde047] flex h-[37.518px] items-center justify-center px-[13.853px] py-[6.926px] rounded-[6.926px] w-[190.478px]">
                            <p className="font-medium leading-[17.316px] text-[#1f2937] text-[12.121px] text-center">Sign In</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                  <div className="absolute flex gap-[20px] items-start left-[19.51px] top-[20px] w-[237.073px]">
                    <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                      <p className="font-medium text-[16px] text-black leading-normal">2</p>
                    </div>
                    <div className="flex flex-col gap-[2px] items-start font-medium">
                      <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">Cari Rute &amp; Jadwal</p>
                      <p className="text-[#3d3d3d] text-[14px] leading-normal w-[198px]">Masukkan titik jemput, tujuan, dan jam berangkat</p>
                    </div>
                  </div>
                  <div className="absolute bg-white flex flex-col gap-[11.232px] items-start left-[41.05px] overflow-clip p-[11.232px] rounded-[14.04px] shadow-[0px_-2.808px_14.04px_0px_#080a291f] top-[99.63px] w-[247.241px]">
                    <div className="flex flex-col gap-[8.424px] items-start w-full">
                      <div className="flex gap-[7.02px] items-center px-[5.616px] w-full">
                        <p className="font-semibold text-[11.232px] text-[#3d3d3d] whitespace-nowrap">Cari Tebengan</p>
                        <div className="bg-[#ddd] flex-1 h-[0.702px]" />
                      </div>
                      <div className="relative bg-[#fafafa] border-[0.702px] border-[#ddd] border-solid flex flex-col items-start overflow-clip px-[9.828px] py-[4.212px] rounded-[8.424px] w-full">
                        <div className="flex gap-[8.424px] items-center pr-[33.696px] py-[7.02px] w-full">
                          <img alt="" className="size-[12.636px] shrink-0" src="/assets/03ffc3e74c629af4.svg" />
                          <div className="flex flex-col gap-[1.404px] min-w-0">
                            <p className="text-[7.02px] text-[#676767]">Lokasi kamu sekarang</p>
                            <p className="font-semibold text-[9.828px] text-[#08092a] truncate">Gerbang Kukusan Teknik UI</p>
                          </div>
                        </div>
                        <div className="bg-[#ddd] h-[0.702px] w-[176.202px]" />
                        <div className="flex gap-[8.424px] items-center pr-[33.696px] py-[7.02px] w-full">
                          <img alt="" className="size-[12.636px] shrink-0" src="/assets/8073cb7599099a37.svg" />
                          <div className="flex flex-col gap-[1.404px] min-w-0">
                            <p className="text-[7.02px] text-[#676767]">Tujuan</p>
                            <p className="font-semibold text-[9.828px] text-[#08092a] truncate">Fasilkom UI • Gedung Baru</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-[#131663] flex items-center justify-center px-[16.848px] py-[8.424px] rounded-[8.424px] w-full">
                      <p className="font-semibold text-[9.828px] text-white whitespace-nowrap">Mulai cari tebengan</p>
                    </div>
                  </div>
                </div>

                <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                  <div className="absolute flex gap-[20px] items-start left-[20.02px] top-[20px] w-[267.184px]">
                    <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                      <p className="font-medium text-[16px] text-black leading-normal">3</p>
                    </div>
                    <div className="flex flex-col gap-[2px] items-start font-medium">
                      <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">Berangkat Bareng</p>
                      <p className="text-[#3d3d3d] text-[14px] leading-normal w-[213px]">Terhubung dengan teman dan nikmati perjalanan yang aman</p>
                    </div>
                  </div>
                  <div className="absolute bg-white h-[192.361px] left-[53.85px] overflow-clip rounded-[13.068px] shadow-[0px_-2.831px_14.157px_0px_#0000001f] top-[94px] w-[212.742px]">
                    <div className="relative bg-[#f5f7f7] h-[82px] overflow-clip w-full">
                      <img alt="" className="-translate-x-1/2 absolute h-[320px] left-[calc(50%-12px)] top-[-86px] w-[217.521px] max-w-none" src="/assets/c466f9f016cc83a3.svg" />
                      <img alt="" className="absolute h-[42px] left-[36px] top-[18px] w-[125px] max-w-none" src="/assets/ec95a592c0a959d6.svg" />
                    </div>
                    <div className="p-[10px] flex flex-col gap-[4px]">
                      <p className="font-semibold text-[8.5px] text-[#08092a]">Dinda Ayu ★ 4,9</p>
                      <p className="text-[6px] text-[#131663]">Mahasiswa UI • SSO terverifikasi</p>
                      <div className="flex items-center justify-between pt-[4px]">
                        <span className="text-[6px] text-[#676767]">Tarif Pesanan</span>
                        <span className="font-bold text-[10px] text-[#08092a]">Rp10.000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex gap-[16px] w-max">
                <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                  <div className="absolute flex gap-[20px] items-start left-[19.51px] top-[20px] w-[272.195px]">
                    <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                      <p className="font-medium text-[16px] text-black leading-normal">1</p>
                    </div>
                    <div className="flex flex-col gap-[2px] items-start font-medium">
                      <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">Masuk dengan SSO UI</p>
                      <p className="text-[#3d3d3d] text-[14px] leading-normal whitespace-nowrap">Verifikasi status kemahasiswaanmu</p>
                    </div>
                  </div>
                  <div className="absolute h-[223px] left-[63.41px] overflow-clip top-[77px] w-[226.341px]">
                    <div className="absolute bg-white flex flex-col h-[264.124px] items-start left-0 overflow-clip rounded-[13.853px] shadow-[0px_0px_12.987px_-2.597px_#0000001a] top-[3.63px] w-[231.913px] p-[16px] gap-[8px]">
                      <p className="font-bold text-[14px] text-[#1f2937]">SSO Single Sign On</p>
                      <div className="bg-[#e8f0fe] h-[32px] rounded-[4px] w-full px-[10px] flex items-center text-[12px] text-[#9ca3af]">Username</div>
                      <div className="bg-[#e8f0fe] h-[32px] rounded-[4px] w-full px-[10px] flex items-center text-[12px] text-[#9ca3af]">Password</div>
                      <div className="bg-[#fde047] h-[36px] rounded-[6px] w-full flex items-center justify-center text-[12px] font-medium text-[#1f2937]">Sign In</div>
                    </div>
                  </div>
                </div>

                <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                  <div className="absolute flex gap-[20px] items-start left-[19.51px] top-[20px] w-[264px]">
                    <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                      <p className="font-medium text-[16px] text-black leading-normal">2</p>
                    </div>
                    <div className="flex flex-col gap-[2px] items-start font-medium">
                      <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">Pilih Penumpang Searah</p>
                      <p className="text-[#3d3d3d] text-[14px] leading-normal w-[225px]">Terima permintaan tumpangan dari mahasiswa yang searah</p>
                    </div>
                  </div>
                  <div className="absolute bg-white flex flex-col gap-[8px] items-start left-[53px] overflow-clip p-[12px] rounded-[13px] shadow-[0px_-2.8px_14px_0px_#0000001f] top-[98px] w-[214px]">
                    <p className="font-semibold text-[9.5px] text-[#08092a]">← Penumpang ditemukan</p>
                    <p className="font-semibold text-[8.5px] text-[#08092a]">Dinda Ayu ★ 4,9</p>
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[6.5px] text-[#676767]">Tarif pesanan:</span>
                      <span className="font-bold text-[10px] text-[#08092a]">Rp10.000</span>
                    </div>
                    <div className="bg-[#131663] rounded-[6px] py-[5px] w-full text-center text-[7.5px] font-semibold text-white">Jemput Sekarang</div>
                  </div>
                </div>

                <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                  <div className="absolute flex gap-[20px] items-start left-[20.02px] top-[20px] w-[267px]">
                    <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                      <p className="font-medium text-[16px] text-black leading-normal">3</p>
                    </div>
                    <div className="flex flex-col gap-[2px] items-start font-medium">
                      <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">Bantu Teman &amp; Hemat Bensin</p>
                      <p className="text-[#3d3d3d] text-[14px] leading-normal w-[225px]">Dapatkan uang bensin dari teman yang kamu berikan tebengan</p>
                    </div>
                  </div>
                  <div className="absolute bg-white flex flex-col gap-[8px] items-center left-[48px] overflow-clip p-[14px] rounded-[13px] shadow-[0px_-2.8px_14px_0px_#0000001f] top-[112px] w-[224px]">
                    <p className="font-bold text-[11px] text-[#08092a]">Perjalanan selesai!</p>
                    <p className="text-[7.5px] text-[#676767]">Gimana perjalananmu bareng Dinda?</p>
                    <div className="bg-[#f8f8f8] rounded-[8px] px-[10px] py-[8px] flex items-center justify-between w-full">
                      <span className="font-semibold text-[8px] text-[#08092a]">Dinda Ayu</span>
                      <span className="font-bold text-[9px] text-[#08092a]">Rp11.000</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Mobile CTA Banner */}
        <section id="cta-banner-mobile" data-reveal className="bg-[#e7e8ef] px-[20px] py-[40px] flex flex-col items-center text-center gap-[20px]">
          <h2 className="font-semibold text-[28px] leading-[1.2] tracking-[-0.8px] text-[#08092a]">
            Siap berangkat ngampus dengan lebih murah dan nyaman?
          </h2>
          <p className="font-medium text-[15px] leading-[1.5] text-[#3d3d3d]">
            Cari tebengan searah atau tawarkan kursi kosongmu sekarang.
          </p>
          <Button label="Download Boncil" rightIcon={imgAkarIconsDownload} type="Primary" />
          <div className="w-[220px] h-[340px] bg-[#141414] rounded-[32px] border-[3px] border-[#2b2b2b] p-[6px] overflow-hidden mt-[8px]">
            <img
              alt="BonCil App"
              src="/assets/7f3dabbcc14df78c.png"
              className="w-full h-full object-contain rounded-[24px] bg-white"
            />
          </div>
        </section>

        {/* Mobile Footer */}
        <footer className="bg-white px-[20px] py-[32px] flex flex-col gap-[16px]">
          <div className="flex items-center justify-between">
            <div className="h-[26px] relative w-[93.6px]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  alt="BonCil"
                  className="absolute h-[220%] left-[-8.73%] max-w-none top-[-60.81%] w-[117.56%]"
                  src={imgImage261}
                />
              </div>
            </div>
            <div className="flex gap-[20px] text-[14px] font-medium text-[#3d3d3d]">
              <a href="#privacy">Privacy</a>
              <a href="#terms">Terms</a>
              <a href="#contact">Contact</a>
            </div>
          </div>
          <p className="text-[12px] text-[#424582]">© 2026 Boncil. All rights reserved.</p>
        </footer>
      </div>

      {/* Desktop Layout (>= 1024px) */}
      <div
        className="hidden lg:block bg-white relative mx-auto h-[3790px] w-[1440px]"
        data-name="Page Final"
        data-node-id="30:203"
      >
        {/* Navbar */}
        <header
          className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 animate-fade-in-down ${
            isScrolled ? "bg-[#f8f8f8]" : "bg-transparent"
          }`}
          data-name="Navigasi"
          data-node-id="30:204"
        >
          <div className="mx-auto flex h-[72px] items-center justify-between px-[80px] py-[10px] w-[1440px]">
            <a
              href="#beranda"
              className="flex flex-col items-start justify-center relative shrink-0"
              data-name="Logo BonCil"
              data-node-id="30:205"
            >
              <div
                className="h-[32.643px] relative shrink-0 w-[117.513px]"
                data-name="image 2 (6) 1"
                data-node-id="I30:205;1:497"
              >
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img
                    alt="BonCil"
                    className="absolute h-[220%] left-[-8.73%] max-w-none top-[-60.81%] w-[117.56%]"
                    src={imgImage261}
                  />
                </div>
              </div>
            </a>

            <nav
              className="flex font-medium gap-[34px] items-center leading-normal relative shrink-0 text-[16px] whitespace-nowrap"
              data-name="Tautan navigasi"
              data-node-id="30:206"
            >
              <a
                href="#beranda"
                aria-current={activeSection === "beranda" ? "location" : undefined}
                className={`relative shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[6px] after:h-[2px] after:bg-[var(--blue-blue-500)] after:origin-center after:transition-transform after:duration-300 ${activeSection === "beranda" ? "text-[#0a0c36] after:scale-x-100" : "text-[#676767] after:scale-x-0 hover:text-[#0a0c36] hover:after:scale-x-100"}`}
                data-node-id="30:207"
              >
                Beranda
              </a>
              <a
                href="#manfaat"
                aria-current={activeSection === "manfaat" ? "location" : undefined}
                className={`relative shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[6px] after:h-[2px] after:bg-[var(--blue-blue-500)] after:origin-center after:transition-transform after:duration-300 ${activeSection === "manfaat" ? "text-[#0a0c36] after:scale-x-100" : "text-[#676767] after:scale-x-0 hover:text-[#0a0c36] hover:after:scale-x-100"}`}
                data-node-id="30:208"
              >
                Manfaat
              </a>
              <a
                href="#cara-kerja"
                aria-current={activeSection === "cara-kerja" ? "location" : undefined}
                className={`relative shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[6px] after:h-[2px] after:bg-[var(--blue-blue-500)] after:origin-center after:transition-transform after:duration-300 ${activeSection === "cara-kerja" ? "text-[#0a0c36] after:scale-x-100" : "text-[#676767] after:scale-x-0 hover:text-[#0a0c36] hover:after:scale-x-100"}`}
                data-node-id="30:209"
              >
                Cara kerja
              </a>
            </nav>

            <Button label="Download Sekarang" type="Secondary" />
          </div>
        </header>

        {/* Hero Section */}
        <section id="beranda">
          {/* Hero Heading */}
          <div
            className="-translate-x-1/2 absolute flex h-[116px] items-center justify-center left-[calc(50%+0.5px)] top-[156px] w-[1069px] animate-fade-in-up [animation-delay:200ms]"
            data-node-id="32:821"
          >
            <h1
              className="font-medium h-[116px] leading-[0] relative shrink-0 text-[#0a0c36] text-center tracking-[-1.3px] w-[1069px]"
              data-node-id="32:822"
            >
              <span className="block mb-0 text-[48px]">
                <span className="leading-[58px]">Berangkat Ngampus Lebih </span>
                <span className="font-semibold leading-[58px] text-[#f6b300]">
                  Murah
                </span>
              </span>
              <span className="block text-[48px]">
                <span className="leading-[58px]">dengan </span>
                <span className="font-semibold leading-[58px] text-[#f6b300]">
                  Tebengan Searah
                </span>
              </span>
            </h1>
          </div>

          {/* Hero Subtitle */}
          <p
            className="-translate-x-1/2 absolute font-normal h-[67px] leading-[28px] left-[calc(50%+0.5px)] text-[18px] text-black text-center top-[288px] w-[557px] animate-fade-in-up [animation-delay:450ms]"
            data-node-id="32:826"
          >
            Platform berbagi tumpangan motor antarmahasiswa UI. Bayar lebih murah dan nikmati perjalanan aman yang terverifikasi SSO UI.
          </p>

          {/* Hero CTA Buttons */}
          <div
            className="-translate-x-1/2 absolute flex gap-[40px] items-center left-[calc(50%+0.5px)] top-[375px] animate-fade-in-up [animation-delay:700ms]"
            data-node-id="32:823"
          >
            <Button
              label="Download Boncil"
              rightIcon={imgAkarIconsDownload}
              type="Primary"
            />
            <a
              href="#manfaat"
              className="flex gap-[8px] items-center justify-center p-[8px] relative rounded-[12px] shrink-0 font-semibold text-[14px] text-[var(--blue-blue-500)] hover:opacity-80 transition-opacity whitespace-nowrap"
              data-name="Button"
              data-node-id="32:825"
            >
              Eksplor Lebih Lanjut
            </a>
          </div>

          {/* Hero Map Illustration */}
          <div
            className="-translate-x-1/2 absolute h-[543.84px] left-[calc(50%-0.24px)] opacity-90 top-[444px] w-[883.52px] animate-fade-in-scale [animation-delay:900ms]"
            data-name="Ride hailing · Hero map"
            data-node-id="7:144"
          >
            <div
              className="absolute h-[524.733px] left-0 overflow-clip top-0 w-[852.692px]"
              data-name="Peta kota"
              data-node-id="7:145"
            >
              <div
                className="absolute h-[524.733px] left-0 top-0 w-[852.692px]"
                data-name="Kartografi · gradasi transparan"
                data-node-id="9:146"
              >
                <img
                  alt="Peta kota Jakarta Selatan dan sekitarnya"
                  className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                  src={imgKartografiGradasiTransparan}
                />
              </div>
              <div
                className="absolute h-[524.733px] left-0 top-0 w-[852.692px]"
                data-name="Rute · halo"
                data-node-id="7:14332"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgRuteHalo}
                />
              </div>
              <div
                className="absolute h-[524.733px] left-0 top-0 w-[852.692px]"
                data-name="Rute perjalanan"
                data-node-id="7:14334"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgRutePerjalanan}
                />
              </div>
              <div
                className="absolute h-[524.733px] left-0 top-0 w-[852.692px]"
                data-name="Bayangan motor"
                data-node-id="7:14336"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgBayanganMotor}
                />
              </div>
            </div>

            {/* Scooter & Riders */}
            <div
              className="absolute h-[254.168px] left-[264.01px] overflow-clip top-[116.43px] w-[327.958px] animate-scooter-glide [animation-delay:1050ms]"
              data-name="Motor berboncengan"
              data-node-id="7:146"
            >
              <div
                className="absolute h-[254.168px] left-0 top-0 w-[327.958px]"
                data-name="Ilustrasi · Pengemudi dan penumpang"
                data-node-id="7:150"
              >
                <div
                  className="absolute h-[254.168px] left-0 overflow-clip top-0 w-[327.958px]"
                  data-name="Frame"
                  data-node-id="7:14234"
                >
                  <div
                    className="absolute inset-[66.77%_70%_8.71%_12%]"
                    data-name="rear-wheel"
                    data-node-id="7:14235"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgRearWheel}
                    />
                  </div>
                  <div
                    className="absolute inset-[66.77%_8%_8.71%_74.25%]"
                    data-name="front-wheel"
                    data-node-id="7:14241"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgFrontWheel}
                    />
                  </div>
                  <div
                    className="absolute inset-[42.9%_5.96%_18.58%_5.96%]"
                    data-name="scooter-chassis"
                    data-node-id="7:14247"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgScooterChassis}
                    />
                  </div>
                  <div
                    className="absolute inset-[50.97%_51.09%_41.68%_9%]"
                    data-name="shared-seat"
                    data-node-id="7:14260"
                  >
                    <div className="absolute inset-[0_0_0_-1.57%]">
                      <img
                        alt=""
                        className="block max-w-none size-full"
                        src={imgSharedSeat}
                      />
                    </div>
                  </div>
                  <div
                    className="absolute inset-[25.59%_18.68%_53.49%_63.2%]"
                    data-name="controls"
                    data-node-id="7:14264"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgControls}
                    />
                  </div>
                  <div
                    className="absolute inset-[9.98%_56.2%_23.23%_16.25%]"
                    data-name="passenger"
                    data-node-id="7:14271"
                  >
                    <img
                      alt="Penumpang motor"
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgPassenger}
                    />
                  </div>
                  <div
                    className="absolute inset-[8.15%_29.75%_25.48%_35.91%]"
                    data-name="driver"
                    data-node-id="7:14286"
                  >
                    <img
                      alt="Pengemudi motor"
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgDriver}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Map Labels & Pins */}
            <div
              className="absolute h-[524.733px] left-0 overflow-clip top-0 w-[852.692px]"
              data-name="Label dan penanda"
              data-node-id="7:147"
            >
              <p className="absolute font-normal leading-normal left-[347.64px] text-[#5e716c] text-[10.659px] top-[47.55px] whitespace-nowrap">
                Jakarta Selatan
              </p>
              <p className="absolute font-normal leading-normal left-[662.48px] text-[#5e716c] text-[10.659px] top-[332.88px] whitespace-nowrap">
                Margonda
              </p>
              <p className="absolute font-normal leading-normal left-[282.86px] text-[#5e716c] text-[10.659px] top-[466.52px] whitespace-nowrap">
                Taman
              </p>
              <p className="absolute font-normal leading-normal left-[696.09px] text-[#426d52] text-[8.199px] top-[78.71px] whitespace-nowrap">
                Hutan
              </p>
              <p className="absolute font-normal leading-normal left-[213.17px] text-[#426d52] text-[8.199px] top-[200.05px] whitespace-nowrap">
                Taman
              </p>
              <div className="absolute flex h-[31.028px] items-center justify-center left-[49.58px] top-[249.25px] w-[27.926px]">
                <div className="flex-none rotate-52">
                  <p className="font-normal leading-normal relative text-[#416d87] text-[9.839px] whitespace-nowrap">
                    Danau
                  </p>
                </div>
              </div>
              <div
                className="absolute left-[195.62px] size-[30.844px] top-[370.95px] animate-pin-pop [animation-delay:1250ms]"
                data-name="Titik jemput"
                data-node-id="32:808"
              >
                <div className="absolute inset-[-18.42%_-28.95%_-39.47%_-28.95%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgTitikJemput}
                  />
                </div>
              </div>
              <div
                className="absolute h-[44.643px] left-[646.11px] top-[130.68px] w-[38.961px] animate-pin-pop [animation-delay:1400ms]"
                data-name="Pin tujuan"
                data-node-id="32:811"
              >
                <div className="absolute inset-[-11.82%_-17.71%_-24.55%_-17.71%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgPinTujuan}
                  />
                </div>
              </div>
              <div
                className="absolute left-[677.77px] size-[35.715px] top-[364.45px]"
                data-name="Kompas"
                data-node-id="32:814"
              >
                <div className="absolute inset-[-15.91%_-25%_-34.09%_-25%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgKompas}
                  />
                </div>
              </div>
              <div
                className="absolute bg-white flex flex-col font-normal gap-[2.727px] items-start leading-normal left-[55.6px] overflow-clip pl-[17.727px] pr-[19.091px] py-[10.909px] rounded-[17.727px] shadow-[0px_5.455px_16.364px_0px_#233b5f1c] top-[300.68px] whitespace-nowrap animate-float-slow"
                data-name="Jemput"
                data-node-id="32:818"
              >
                <p
                  className="relative shrink-0 text-[#255bb0] text-[13.637px] tracking-[0.8182px]"
                  data-node-id="32:819"
                >
                  Jemput
                </p>
                <p
                  className="relative shrink-0 text-[#273e4d] text-[17.727px]"
                  data-node-id="32:820"
                >
                  Kukusan Teknik
                </p>
              </div>
            </div>
          </div>

          {/* Floating Destination Card */}
          <div
            className="absolute bg-white flex flex-col font-normal gap-[2.504px] items-start leading-normal left-[calc(50%+253.16px)] overflow-clip pl-[16.279px] pr-[17.531px] py-[10.018px] rounded-[16.279px] shadow-[0px_5.009px_15.026px_0px_#233b5f1c] top-[576.72px] whitespace-nowrap animate-float-slow [animation-delay:1.2s]"
            data-name="TUJUAN"
            data-node-id="32:827"
          >
            <p
              className="relative shrink-0 text-[#255bb0] text-[12.522px] tracking-[0.7513px]"
              data-node-id="32:828"
            >
              Tujuan
            </p>
            <p
              className="relative shrink-0 text-[#273e4d] text-[16.279px]"
              data-node-id="32:829"
            >
              Fasilkom Gedung Baru
            </p>
          </div>
        </section>

        {/* Manfaat Section */}
        <section>
          <div
            id="manfaat"
            data-reveal-trigger="manfaat"
            className="absolute flex flex-col gap-[8px] items-center leading-[0] left-[80px] text-center top-[1032px] w-[1280px] scroll-mt-[96px]"
            data-node-id="32:1199"
          >
            <h2
              className="flex flex-col font-semibold h-[60px] justify-center min-w-full relative shrink-0 text-[#08092a] text-[36px] tracking-[-1.3px] w-[min-content]"
              data-node-id="32:839"
            >
              <span className="leading-[58px]">
                Perjalanan ke Kampus yang Mudah dan Murah
              </span>
            </h2>
            <div
              className="flex flex-col font-medium justify-center relative shrink-0 text-[#3d3d3d] text-[16px] w-[1124px]"
              data-node-id="32:841"
            >
              <p className="leading-[normal] mb-0">
                BonCil menjawab kendala harian mahasiswa saat menuju kampus,
                mulai dari sulitnya mendapat
              </p>
              <p className="leading-[normal]">
                ojek online di jam sibuk hingga biaya transportasi yang kurang
                bersahabat.
              </p>
            </div>
          </div>

          {/* Left Card: Untuk Penumpang */}
          <div
            className="absolute bg-[#e7e8ef] h-[456px] left-[80px] rounded-[32px] top-[1186px] w-[620px]"
            data-node-id="32:1204"
          />
          <div
            className="absolute h-[400px] left-[80px] rounded-[32px] shadow-[0px_6px_12px_0px_#0000000f] top-[1242px] w-[620px]"
            data-node-id="32:1194"
            style={{ backgroundImage: CARD_GRADIENT }}
          />
          <div
            className="-translate-y-1/2 absolute flex flex-col font-medium items-center justify-center leading-[0] left-[80px] w-[620px] text-center text-[#08092a] text-[16px] top-[1216px] whitespace-nowrap"
            data-node-id="32:1201"
          >
            <p className="leading-[normal]">Untuk Penumpang</p>
          </div>
          <div
            className="absolute flex flex-col gap-[8px] items-center left-[98px] text-center top-[1270px] w-[572px]"
            data-node-id="32:1991"
          >
            <h3
              className="font-semibold leading-[43px] min-w-full relative shrink-0 text-[#08092a] text-[28px] tracking-[-1.2px] w-[min-content]"
              data-node-id="32:1202"
            >
              Hemat ongkos, jadwal tetap aman
            </h3>
            <p
              className="font-medium leading-[normal] relative shrink-0 text-[#3d3d3d] text-[14px] w-[400px]"
              data-node-id="32:1279"
            >
              Cari teman searah yang sudah terverifikasi SSO UI dan cukup
              patungan bensin Rp5.000-Rp15.000 per perjalanan*
            </p>
          </div>

          {/* Rencana Tebengan Card */}
          <div
            className="absolute bg-[var(--blue-blue-50)] flex flex-col gap-[14.52px] items-start left-[120px] overflow-clip px-[19.36px] py-[14.52px] rounded-[14.52px] shadow-[0px_4px_8px_0px_#0000001a] top-[1394px] w-[427.13px]"
            data-name="Rencana tebengan"
            data-node-id="32:2273"
          >
            <div
              className="flex gap-[14.52px] items-center overflow-clip relative shrink-0 w-full"
              data-name="Frame"
              data-node-id="32:2274"
            >
              <div
                className="flex items-center justify-center overflow-clip relative rounded-[121px] shrink-0 size-[48.4px]"
                data-name="Avatar"
                data-node-id="32:2314"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[121px] size-full"
                  src={imgAvatar}
                />
                <div
                  className="relative rounded-[121px] shrink-0 size-[48.4px]"
                  data-name="Avatar Image"
                  data-node-id="32:2315"
                >
                  <img
                    alt="Dinda Ayu"
                    className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[121px] size-full"
                    src={imgAvatarImage}
                  />
                </div>
              </div>
              <div
                className="flex flex-[1_0_0] flex-col gap-[2.42px] items-start leading-normal min-w-px overflow-clip relative"
                data-name="Frame"
                data-node-id="32:2277"
              >
                <p
                  className="font-semibold relative shrink-0 text-[16.94px] text-[#08092a] w-full"
                  data-node-id="32:2278"
                >
                  Dinda Ayu
                </p>
                <p
                  className="font-normal relative shrink-0 text-[14.52px] text-[#676767] w-full"
                  data-node-id="32:2279"
                >
                  Spot order
                </p>
              </div>
              <div
                className="bg-white flex gap-[4.84px] items-center overflow-clip px-[9.68px] py-[4.84px] relative rounded-[1208.79px] shrink-0"
                data-name="Badge"
                data-node-id="32:2280"
              >
                <div
                  className="relative shrink-0 size-[14.52px]"
                  data-name="lucide:circle-check"
                  data-node-id="32:2281"
                >
                  <div className="absolute inset-[8.33%]">
                    <div className="absolute inset-[-10%]">
                      <img
                        alt=""
                        className="block max-w-none size-full"
                        src={imgGroup5}
                      />
                    </div>
                  </div>
                </div>
                <p
                  className="font-normal leading-normal relative shrink-0 text-[#198a05] text-[12.1px] whitespace-nowrap"
                  data-node-id="32:2282"
                >
                  Terkonfirmasi
                </p>
              </div>
            </div>

            <div className="flex flex-col h-[25.41px] items-start overflow-clip relative shrink-0 w-full">
              <div className="flex gap-[4.84px] items-start overflow-clip relative shrink-0 w-full">
                <div className="bg-white flex gap-[4.84px] items-center px-[9.68px] py-[4.84px] relative rounded-[4.84px] shrink-0">
                  <div className="relative shrink-0 size-[14.52px]">
                    <div className="absolute inset-[8.33%_12.5%_12.5%_12.5%]">
                      <div className="absolute inset-[-6.84%_-7.22%]">
                        <img
                          alt=""
                          className="block max-w-none size-full"
                          src={imgGroup6}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="font-normal leading-normal relative shrink-0 text-[12.1px] text-[#0a0c36] whitespace-pre">
                    {" Senin, 23 Nov  2026"}
                  </p>
                </div>

                <div className="bg-white flex gap-[4.84px] items-center px-[9.68px] py-[4.84px] relative rounded-[9.68px] shrink-0">
                  <div className="relative shrink-0 size-[14.52px]">
                    <div className="absolute inset-[8.33%]">
                      <div className="absolute inset-[-8%]">
                        <img
                          alt=""
                          className="block max-w-none size-full"
                          src={imgGroup7}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="font-normal leading-normal relative shrink-0 text-[12.1px] text-[#0a0c36] whitespace-nowrap">
                    {"07.30 → 07.40 "}
                  </p>
                </div>

                <div className="bg-white flex gap-[4.84px] items-center overflow-clip px-[9.68px] py-[4.84px] relative rounded-[9.68px] shrink-0">
                  <div className="relative shrink-0 size-[14.52px]">
                    <div className="absolute inset-[8.33%_16.67%]">
                      <div className="absolute inset-[-7%_-8.75%]">
                        <img
                          alt=""
                          className="block max-w-none size-full"
                          src={imgGroup8}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="font-normal leading-normal relative shrink-0 text-[12.1px] text-[#0a0c36] whitespace-nowrap">
                    Kukusan Teknik
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Info Toast */}
          <div
            className="absolute bg-[#fef7e6] flex gap-[9.68px] items-start left-[210px] overflow-clip px-[19.36px] py-[9.68px] rounded-[14.52px] shadow-[0px_4px_8px_0px_#0000001a] top-[1532px] w-[427.13px]"
            data-name="Frame"
            data-node-id="32:2294"
          >
            <div
              className="relative shrink-0 size-[19.36px]"
              data-name="lucide:circle-check"
              data-node-id="32:2295"
            >
              <div className="absolute inset-[8.33%]">
                <div className="absolute inset-[-7.5%]">
                  <img
                    alt=""
                    className="block max-w-none size-full"
                    src={imgGroup9}
                  />
                </div>
              </div>
            </div>
            <p
              className="flex-[1_0_0] font-normal leading-normal min-w-px relative text-[14.52px] text-[#08092a]"
              data-node-id="32:2296"
            >
              Waktu jemput aman: kamu tiba 20 menit sebelum kelas mulai.
            </p>
          </div>

          {/* Right Card: Untuk Pengendara */}
          <div
            className="absolute bg-[#fce7b0] h-[456px] left-[740px] rounded-[32px] top-[1186px] w-[620px]"
            data-node-id="32:1206"
          />
          <div
            className="-translate-y-1/2 absolute flex flex-col font-medium items-center justify-center leading-[0] left-[740px] w-[620px] text-center text-[#08092a] text-[16px] top-[1216px] whitespace-nowrap"
            data-node-id="32:1208"
          >
            <p className="leading-[normal]">Untuk Pengendara</p>
          </div>

          <div
            className="absolute h-[400px] left-[740px] top-[1242px] w-[620px]"
            data-node-id="32:1992"
          >
            <div
              className="absolute h-[400px] left-0 rounded-[32px] shadow-[0px_6px_12px_0px_#0000000f] top-0 w-[620px]"
              data-node-id="32:1196"
              style={{ backgroundImage: CARD_GRADIENT }}
            />

            {/* Panel Beranda Mockup */}
            <div
              className="absolute bg-white flex flex-col gap-[10.733px] h-[221px] items-start left-[45px] overflow-clip p-[10.733px] rounded-tl-[12px] rounded-tr-[12px] shadow-[0px_-2.683px_13.416px_0px_#080a291f] top-[179px] w-[351px]"
              data-name="Panel Beranda"
              data-node-id="32:2123"
            >
              <div className="flex flex-col gap-[10.733px] items-start relative shrink-0 w-full">
                <div className="flex gap-[6.708px] items-center px-[5.367px] relative shrink-0 w-full">
                  <p className="font-semibold leading-normal relative shrink-0 text-[10.733px] text-[#3d3d3d] whitespace-nowrap">
                    Tawarkan Tebengan
                  </p>
                  <div className="bg-[#ddd] flex-[1_0_0] h-[0.671px] min-w-px relative" />
                </div>

                <div className="bg-[#fafafa] border-[0.671px] border-[#ddd] border-solid flex flex-col items-start overflow-clip px-[9.392px] py-[4.025px] relative rounded-[8.05px] shrink-0 w-full">
                  <div className="flex gap-[8.05px] items-center overflow-clip pr-[32.2px] py-[6.708px] relative shrink-0 w-full">
                    <div className="relative shrink-0 size-[12.075px]">
                      <div className="absolute inset-[8.33%_8.33%_8.33%_16.67%]">
                        <div className="absolute inset-[-6.67%_-7.41%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            src={imgGroup}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-[1_0_0] flex-col gap-[1.342px] items-start leading-normal min-w-px overflow-clip relative">
                      <p className="font-normal relative shrink-0 text-[6.708px] text-[#676767] w-full">
                        Lokasi kamu sekarang
                      </p>
                      <p className="font-semibold relative shrink-0 text-[9.392px] text-[#08092a] w-full">
                        Gerbang Kukusan Teknik UI
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#ddd] h-[0.671px] relative shrink-0 w-[168.377px]" />

                  <div className="flex gap-[8.05px] items-center overflow-clip pr-[32.2px] py-[6.708px] relative shrink-0 w-full">
                    <div className="relative shrink-0 size-[12.075px]">
                      <div className="absolute inset-[8.33%_16.67%]">
                        <div className="absolute inset-[-6.67%_-8.33%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            src={imgGroup1}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-[1_0_0] flex-col gap-[1.342px] items-start leading-normal min-w-px overflow-clip relative">
                      <p className="font-normal relative shrink-0 text-[6.708px] text-[#676767] w-full">
                        Tujuan
                      </p>
                      <p className="font-semibold relative shrink-0 text-[9.392px] text-[#08092a] w-full">
                        Fasilkom UI • Gedung Baru
                      </p>
                    </div>
                  </div>

                  <div className="absolute bg-[#fafafa] border-[0.671px] border-[#ddd] border-solid flex gap-[8.05px] items-center justify-center left-[185.82px] p-[5.367px] rounded-full size-[26.833px] top-[26.5px]">
                    <div className="relative shrink-0 size-[16.1px]">
                      <img
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src={imgLucideArrowUpDown}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[var(--blue-blue-500)] border-[1.342px] border-[var(--blue-blue-400)] border-solid flex gap-[8.05px] items-center justify-center px-[16.1px] py-[8.05px] relative rounded-[8.05px] shrink-0 w-full">
                <p className="font-semibold leading-normal text-[9.392px] text-white whitespace-nowrap">
                  Cari Penumpang
                </p>
              </div>

              <div className="bg-white border-[0.671px] border-[#ddd] border-solid flex gap-[8.05px] items-center overflow-clip px-[9.392px] py-[5.367px] relative rounded-[8.05px] shrink-0 w-full">
                <div className="flex flex-[1_0_0] gap-[8.05px] items-center min-w-px relative">
                  <div className="bg-[#fef7e6] flex items-center justify-center overflow-clip relative rounded-[13.416px] shrink-0 size-[26.833px]">
                    <div className="relative shrink-0 size-[13.416px]">
                      <div className="absolute inset-[8.33%_12.5%]">
                        <div className="absolute inset-[-6%_-6.67%]">
                          <img
                            alt=""
                            className="block max-w-none size-full"
                            src={imgGroup2}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="font-semibold leading-normal relative shrink-0 text-[9.392px] text-[#08092a]">
                    Ambil Repeat Order
                  </p>
                </div>
                <div className="relative shrink-0 size-[16.1px]">
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgLucideChevronRight}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[10.733px] h-[16.1px] items-start overflow-clip relative shrink-0 w-full">
                <div className="flex flex-col gap-[5.367px] items-start px-[2.683px] relative shrink-0 w-full">
                  <div className="flex items-start justify-between relative shrink-0 w-full">
                    <p className="font-semibold leading-normal relative shrink-0 text-[9.392px] text-[#08092a] whitespace-nowrap">
                      Sudah bertemu penumpang?
                    </p>
                    <div className="relative shrink-0 size-[16.1px]">
                      <img
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src={imgLucideChevronDown}
                      />
                    </div>
                  </div>
                  <p className="font-normal leading-normal relative shrink-0 text-[8.05px] text-[#08092a] w-full">
                    Pilih metode untuk melihat identitas pemesanan.
                  </p>
                </div>
                <div className="bg-[var(--blue-blue-50)] border-[1.342px] border-[var(--blue-blue-50)] border-solid flex gap-[8.05px] h-[30.858px] items-center justify-center px-[16.1px] py-[8.05px] relative rounded-[8.05px] shrink-0 w-full">
                  <div className="relative shrink-0 size-[16.1px]">
                    <div className="absolute inset-[12.5%_12.5%_12.46%_12.5%]">
                      <div className="absolute inset-[-5.55%_-5.56%]">
                        <img
                          alt=""
                          className="block max-w-none size-full"
                          src={imgGroup3}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="font-semibold leading-normal text-[9.392px] text-[var(--blue-blue-500)] whitespace-nowrap">
                    Terima spot order
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="absolute flex flex-col gap-[8px] items-center left-[770.5px] text-center top-[1266px] w-[559px]"
            data-node-id="32:1990"
          >
            <h3
              className="font-semibold leading-[43px] relative shrink-0 text-[#08092a] text-[28px] tracking-[-1.2px] w-full"
              data-node-id="32:1278"
            >
              Sambil jalan dapat uang tambahan
            </h3>
            <p
              className="font-medium leading-normal relative shrink-0 text-[#3d3d3d] text-[14px] w-[400px]"
              data-node-id="32:1281"
            >
              Dapatkan uang tambahan dengan menawarkan kursi kosongmu untuk
              teman yang searah menuju kampus.
            </p>
          </div>

          {/* Perjalanan Selesai Card */}
          <div
            className="absolute bg-white h-[172.2px] left-[calc(75%-11px)] overflow-clip rounded-[24px] shadow-[0px_4px_8px_0px_#0000001a] top-[1385px] w-[235.8px]"
            data-name="Tawarkan Tebengan - Perjalanan Selesai"
            data-node-id="32:1858"
          >
            <div className="absolute flex flex-col h-[162.6px] items-center justify-between left-0 overflow-clip px-[12px] py-[9.6px] top-[6px] w-[235.8px]">
              <div className="flex flex-col gap-[9.6px] items-center relative shrink-0 w-full">
                <div className="bg-[var(--blue-blue-50)] flex items-center justify-center overflow-clip relative rounded-[21.6px] shrink-0 size-[43.2px]">
                  <div className="relative shrink-0 size-[21.6px]">
                    <div className="absolute inset-[8.32%_8.32%_8.35%_8.34%]">
                      <div className="absolute inset-[-6.67%]">
                        <img
                          alt=""
                          className="block max-w-none size-full"
                          src={imgGroup4}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-[2.4px] items-center leading-normal overflow-clip relative shrink-0 text-center w-full whitespace-nowrap">
                  <p className="font-bold relative shrink-0 text-[12px] text-[#08092a]">
                    Perjalanan selesai!
                  </p>
                  <p className="font-normal relative shrink-0 text-[8.4px] text-[#676767]">
                    Gimana perjalananmu bareng Dinda?
                  </p>
                </div>
                <div className="bg-[#fafafa] flex flex-col items-start overflow-clip p-[8.4px] relative rounded-[7.2px] shrink-0 w-full">
                  <div className="flex gap-[7.2px] items-center overflow-clip relative shrink-0 w-full">
                    <div className="flex items-center justify-center overflow-clip relative rounded-[13.2px] shrink-0 size-[26.4px]">
                      <img
                        alt=""
                        className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[13.2px] size-full"
                        src={imgAvatar}
                      />
                      <div className="h-[26px] relative rounded-[8px] shrink-0 w-[27px]">
                        <img
                          alt="Dinda Ayu"
                          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
                          src={imgAvatarImage}
                        />
                      </div>
                    </div>
                    <div className="flex flex-[1_0_0] flex-col gap-[1.2px] items-start leading-normal min-w-px overflow-clip relative">
                      <p className="font-semibold relative shrink-0 text-[8.4px] text-[#08092a] whitespace-nowrap">
                        Dinda Ayu
                      </p>
                      <p className="font-normal min-w-full relative shrink-0 text-[7.2px] text-[#676767] w-[min-content]">
                        Kukusan Teknik → Fasilkom UI
                      </p>
                    </div>
                    <p className="font-semibold leading-normal relative shrink-0 text-[8.4px] text-[#08092a] whitespace-nowrap">
                      Rp11.000
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p
            className="absolute font-normal text-[14px] text-[#676767] left-[90px] top-[1658px]"
            data-node-id="40:2317"
          >
            *Harga berlaku untuk jarak tertentu
          </p>
        </section>

        {/* Fitur Section */}
        <section id="fitur" className="contents">
          <div
            className="absolute flex flex-col gap-[8px] items-start left-[80px] top-[1833px] w-[660px]"
            data-reveal-trigger="fitur"
            data-node-id="61:369"
          >
            <h2 className="font-semibold text-[32px] leading-[39px] tracking-[-1.3px] text-[#08092a] w-full">
              Fitur yang Bikin Perjalanan Makin Tenang
            </h2>
            <p className="font-medium text-[16px] leading-normal text-[#3d3d3d] w-full">
              Atur kenyamanan perjalananmu dan jadwalkan tebengan rutin sesuai jadwal kuliahmu.
            </p>
          </div>

          {/* Left Card: Langganan Rute Rutin */}
          <div
            className="absolute h-[400px] left-[80px] rounded-[32px] top-[1940px] w-[620px]"
            style={{ backgroundImage: CARD_GRADIENT }}
            data-node-id="61:371"
          >
            <h3 className="absolute font-semibold leading-[43px] left-[28px] text-[#08092a] text-[28px] top-[28px] tracking-[-1.2px] w-[572px]">
              Langganan Rute Rutin
            </h3>

            {/* Repeat order kamu (J3d) */}
            <div className="absolute bg-white flex flex-col gap-[7.725px] items-start left-[124.66px] overflow-clip px-[20.9px] py-[16.72px] rounded-[12.54px] shadow-[0px_4px_15px_0px_#00000014] top-[89.54px] w-[340.85px]">
              <p className="font-semibold text-[15.449px] text-[#08092a] whitespace-nowrap">
                Repeat order kamu
              </p>
              <div className="bg-white border-[0.966px] border-[#ccc] border-solid flex flex-col gap-[9.656px] items-start p-[11.587px] rounded-[11.587px] w-full">
                <div className="flex gap-[9.656px] items-center w-full">
                  <div className="bg-[#fef7e6] flex items-center justify-center rounded-[17.38px] shrink-0 size-[34.761px]">
                    <p className="font-semibold text-[11.587px] text-[#876200]">RP</p>
                  </div>
                  <div className="flex flex-1 flex-col gap-[1.931px] min-w-0">
                    <p className="font-semibold text-[13.518px] text-[#08092a] whitespace-nowrap">
                      Raka Pratama
                    </p>
                    <p className="text-[10.621px] text-[#919191] truncate">
                      Kukusan Teknik → Fasilkom Gedung Lama
                    </p>
                  </div>
                  <div className="bg-[#e7e8ef] px-[7.725px] py-[2.897px] rounded-full shrink-0">
                    <p className="font-semibold text-[9.656px] text-[#131663]">Aktif</p>
                  </div>
                </div>
                <div className="flex gap-[3.862px] items-center w-full">
                  <div className="bg-[#131663] flex items-center justify-center rounded-[12.553px] size-[25.105px]">
                    <p className="font-semibold text-[8.69px] text-white">Sen</p>
                  </div>
                  <div className="bg-[#131663] flex items-center justify-center rounded-[12.553px] size-[25.105px]">
                    <p className="font-semibold text-[8.69px] text-white">Sel</p>
                  </div>
                  <div className="bg-[#ddd] flex items-center justify-center rounded-[12.553px] size-[25.105px]">
                    <p className="font-semibold text-[8.69px] text-[#919191]">Rab</p>
                  </div>
                  <div className="bg-[#ddd] flex items-center justify-center rounded-[12.553px] size-[25.105px]">
                    <p className="font-semibold text-[8.69px] text-[#919191]">Kam</p>
                  </div>
                  <div className="bg-[#ddd] flex items-center justify-center rounded-[12.553px] size-[25.105px]">
                    <p className="font-semibold text-[8.69px] text-[#919191]">Jum</p>
                  </div>
                  <div className="flex-1" />
                  <p className="font-semibold text-[13.518px] text-[#08092a]">07.30</p>
                </div>
                <div className="bg-[#ddd] h-[5.793px] overflow-clip rounded-full w-full relative">
                  <div className="bg-[#f6b300] h-[5.793px] rounded-full w-[79.178px]" />
                </div>
                <div className="flex items-center justify-between text-[10.621px] text-[#919191] w-full">
                  <p>1 dari 4 perjalanan selesai</p>
                  <p>s.d. 1 Des 2026</p>
                </div>
              </div>
            </div>

            <p className="absolute font-medium leading-normal left-[28px] text-[#3d3d3d] text-[14px] top-[312px] w-[559px]">
              Sudah cocok dengan rute dan jadwal teman kampusmu? Kamu bisa langsung jadwalkan perjalanan secara rutin untuk hari-hari berikutnya
            </p>
          </div>

          {/* Right Card: Pilih Preferensi Gender Pengendara */}
          <div
            className="absolute h-[400px] left-[740px] rounded-[32px] top-[1940px] w-[620px]"
            style={{ backgroundImage: CARD_GRADIENT }}
            data-node-id="61:372"
          >
            <h3 className="absolute font-semibold leading-[43px] left-[28px] text-[#08092a] text-[28px] top-[28px] tracking-[-1.2px] w-[572px]">
              Pilih Preferensi Gender Pengendara
            </h3>

            {/* Nebeng • Spot Order (preferensi gender) */}
            <div className="absolute bg-white flex flex-col gap-[13.86px] h-[216.81px] items-start left-[113.31px] overflow-clip px-[19.8px] py-[15.84px] rounded-[13.2px] shadow-[0px_4px_15px_0px_#00000014] top-[88.15px] w-[389.07px]">
              <p className="font-semibold text-[13.86px] text-[#08092a] whitespace-nowrap">
                Preferensi Gender Pengendara
              </p>
              <p className="text-[11.88px] text-[#676767] leading-normal">
                Hanya dipakai untuk pencocokan, tidak ditampilkan ke pengguna lain.
              </p>
              <div className="flex gap-[9.9px] items-start w-full">
                <div className="bg-white border-[0.99px] border-[#ddd] border-solid flex flex-1 flex-col gap-[7.92px] items-center px-[7.92px] py-[13.86px] rounded-[11.88px]">
                  <div className="h-[52.54px] relative w-[46.332px] overflow-hidden">
                    <img
                      alt="Laki-laki"
                      className="absolute h-[149.66%] left-0 max-w-none top-[-23.29%] w-[198.83%]"
                      src="/assets/3f2d8371d97c3c8f.png"
                    />
                  </div>
                  <p className="font-semibold text-[13.86px] text-[#08092a] whitespace-nowrap">
                    Laki-laki
                  </p>
                </div>
                <div className="bg-[#e7e8ef] border-[1.485px] border-[#131663] border-solid flex flex-1 flex-col gap-[7.92px] items-center px-[7.92px] py-[13.86px] rounded-[11.88px]">
                  <div className="h-[52.54px] relative w-[46.332px] overflow-hidden -scale-y-100 rotate-180">
                    <img
                      alt="Perempuan"
                      className="absolute h-[149.66%] left-[-100.58%] max-w-none top-[-24%] w-[198.83%]"
                      src="/assets/3f2d8371d97c3c8f.png"
                    />
                  </div>
                  <p className="font-semibold text-[13.86px] text-[#08092a] whitespace-nowrap">
                    Perempuan
                  </p>
                </div>
                <div className="bg-white border-[0.99px] border-[#ddd] border-solid flex flex-1 flex-col gap-[7.92px] items-center px-[7.92px] py-[13.86px] rounded-[11.88px]">
                  <div className="flex h-[52.47px] items-center justify-center w-[46.53px]">
                    <img alt="Bebas" className="size-[29.7px]" src="/assets/ea91ca699877c5e4.svg" />
                  </div>
                  <p className="font-semibold text-[13.86px] text-[#08092a] whitespace-nowrap">
                    Bebas
                  </p>
                </div>
              </div>
            </div>

            <p className="absolute font-medium leading-normal left-[28px] text-[#3d3d3d] text-[14px] top-[324px] w-[559px]">
              Atur preferensi perjalanan sesuai kenyamananmu agar berangkat dan pulang kampus terasa lebih tenang.
            </p>
          </div>
        </section>

        {/* Cara Kerja Section */}
        <section
          id="cara-kerja"
          data-reveal
          className="absolute left-[80px] right-[80px] top-[2460px] scroll-mt-[96px]"
        >
          <div className="flex items-center gap-[10px] mb-[32px]">
            <h2 className="font-semibold text-[36px] tracking-[-1.3px] text-[#08092a] leading-[48px] flex items-center gap-[10px]">
              <span>Mulai Perjalanan dengan 3 Langkah</span>
            </h2>
          </div>

          <div className="flex items-start gap-[24px]">
            {/* Left Tabs */}
            <div className="flex flex-col w-[277px] shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab("penumpang")}
                className={`cursor-pointer flex items-center gap-[10px] px-[16px] py-[12px] rounded-[12px] text-[16px] leading-normal transition-colors ${
                  activeTab === "penumpang"
                    ? "bg-[#f4f4f4] border-2 border-[#eeeef1] font-semibold text-[#3d3d3d]"
                    : "bg-transparent border-2 border-transparent font-normal text-[#676767] hover:bg-[#f8f8f8] hover:text-[#3d3d3d]"
                }`}
              >
                <span className="size-[16px] flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-[18px]"
                  >
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </span>
                <span className="whitespace-nowrap">Sebagai Penumpang</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("pengendara")}
                className={`cursor-pointer flex items-center gap-[10px] px-[16px] py-[12px] rounded-[12px] text-[16px] leading-normal transition-colors ${
                  activeTab === "pengendara"
                    ? "bg-[#f4f4f4] border-2 border-[#eeeef1] font-semibold text-[#3d3d3d]"
                    : "bg-transparent border-2 border-transparent font-normal text-[#676767] hover:bg-[#f8f8f8] hover:text-[#3d3d3d]"
                }`}
              >
                <span className="size-[16px] flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-[18px]"
                  >
                    <circle cx="18.5" cy="17.5" r="3.5" />
                    <circle cx="5.5" cy="17.5" r="3.5" />
                    <circle cx="15" cy="5" r="1" />
                    <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
                  </svg>
                </span>
                <span className="whitespace-nowrap">Sebagai Pengendara</span>
              </button>
            </div>

            {/* Right Detail Panel */}
            <div className="flex-1 min-w-0 overflow-x-auto pb-[8px]">
              {activeTab === "penumpang" ? (
                <div className="flex gap-[24px] w-max">
                  {/* Step 1 */}
                  <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                    <div className="absolute flex gap-[20px] items-start left-[19.51px] top-[20px] w-[272.195px]">
                      <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                        <p className="font-medium text-[16px] text-black leading-normal">1</p>
                      </div>
                      <div className="flex flex-col gap-[2px] items-start font-medium">
                        <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">
                          Masuk dengan SSO UI
                        </p>
                        <p className="text-[#3d3d3d] text-[14px] leading-normal whitespace-nowrap">
                          Verifikasi status kemahasiswaanmu
                        </p>
                      </div>
                    </div>
                    <div className="absolute h-[223px] left-[63.41px] overflow-clip top-[77px] w-[226.341px]">
                      <div className="absolute bg-white flex flex-col h-[264.124px] items-start left-0 overflow-clip rounded-[13.853px] shadow-[0px_0px_12.987px_-2.597px_#0000001a,0px_0px_5.195px_-3.463px_#0000001a] top-[3.63px] w-[231.913px]">
                        <div className="bg-white flex items-start px-[13.853px] py-[20.779px] rounded-[13.853px] shrink-0 w-full">
                          <div className="flex flex-col h-[45.022px] items-start shrink-0 w-[102.166px]">
                            <div className="px-[6.926px]">
                              <div className="h-[38.853px] relative w-[25.541px]">
                                <img
                                  alt="UI Logo"
                                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                                  src="/assets/f4460fe3342f3125.png"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-center shrink-0 w-[102.166px]">
                            <p className="font-bold leading-[24.243px] text-[#fde047] text-[17.316px] text-center tracking-[-0.3889px]">
                              SSO
                            </p>
                            <p className="font-bold leading-[20.779px] text-[#1f2937] text-[13.853px] text-center tracking-[-0.2706px] whitespace-nowrap">
                              Single Sign On
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start p-[20.779px] shrink-0 w-full">
                          <div className="flex flex-col items-start shrink-0 w-full">
                            <div className="bg-[#e8f0fe] border-[#d1d5db] border-[0.577px] border-solid flex flex-col h-[32.324px] items-start justify-center px-[10.39px] py-[5.195px] rounded-[3.463px] w-[190.478px]">
                              <p className="font-normal text-[#9ca3af] text-[13.853px] tracking-[-0.2706px]">
                                Username
                              </p>
                            </div>
                            <div className="pt-[6.926px] w-full">
                              <div className="bg-[#e8f0fe] border-[#d1d5db] border-[0.577px] border-solid flex flex-col h-[32.324px] items-start justify-center px-[10.39px] py-[5.195px] rounded-[3.463px] w-full">
                                <p className="font-normal text-[#9ca3af] text-[13.853px] tracking-[-0.2706px]">
                                  Password
                                </p>
                              </div>
                            </div>
                            <div className="pt-[6.926px] w-full">
                              <div className="relative bg-[#fde047] flex h-[37.518px] items-center justify-center px-[13.853px] py-[6.926px] rounded-[6.926px] w-[190.478px]">
                                <div className="absolute flex h-[31.169px] items-center left-0 pl-[10.39px] top-0">
                                  <img
                                    alt=""
                                    className="size-[17.316px]"
                                    src="/assets/7d967084c51419ff.svg"
                                  />
                                </div>
                                <p className="font-medium leading-[17.316px] text-[#1f2937] text-[12.121px] text-center tracking-[-0.1302px]">
                                  Sign In
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-center pt-[6.926px] w-full">
                            <p className="font-normal leading-normal text-[8.658px] text-[#676767] text-center">
                              Dengan masuk, kamu setuju dengan Syarat Layanan &amp; Kebijakan Privasi BonCil.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                    <div className="absolute flex gap-[20px] items-start left-[19.51px] top-[20px] w-[237.073px]">
                      <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                        <p className="font-medium text-[16px] text-black leading-normal">2</p>
                      </div>
                      <div className="flex flex-col gap-[2px] items-start font-medium">
                        <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">
                          Cari Rute &amp; Jadwal
                        </p>
                        <p className="text-[#3d3d3d] text-[14px] leading-normal w-[198px]">
                          Masukkan titik jemput, tujuan, dan jam berangkat
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white flex flex-col gap-[11.232px] items-start left-[41.05px] overflow-clip p-[11.232px] rounded-[14.04px] shadow-[0px_-2.808px_14.04px_0px_#080a291f] top-[99.63px] w-[247.241px]">
                      <div className="flex flex-col gap-[8.424px] items-start w-full">
                        <div className="flex gap-[7.02px] items-center px-[5.616px] w-full">
                          <p className="font-semibold text-[11.232px] text-[#3d3d3d] whitespace-nowrap">
                            Cari Tebengan
                          </p>
                          <div className="bg-[#ddd] flex-1 h-[0.702px]" />
                        </div>
                        <div className="relative bg-[#fafafa] border-[0.702px] border-[#ddd] border-solid flex flex-col items-start overflow-clip px-[9.828px] py-[4.212px] rounded-[8.424px] w-full">
                          <div className="flex gap-[8.424px] items-center pr-[33.696px] py-[7.02px] w-full">
                            <img alt="" className="size-[12.636px] shrink-0" src="/assets/03ffc3e74c629af4.svg" />
                            <div className="flex flex-col gap-[1.404px] min-w-0">
                              <p className="text-[7.02px] text-[#676767]">Lokasi kamu sekarang</p>
                              <p className="font-semibold text-[9.828px] text-[#08092a] truncate">
                                Gerbang Kukusan Teknik UI
                              </p>
                            </div>
                          </div>
                          <div className="bg-[#ddd] h-[0.702px] w-[176.202px]" />
                          <div className="flex gap-[8.424px] items-center pr-[33.696px] py-[7.02px] w-full">
                            <img alt="" className="size-[12.636px] shrink-0" src="/assets/8073cb7599099a37.svg" />
                            <div className="flex flex-col gap-[1.404px] min-w-0">
                              <p className="text-[7.02px] text-[#676767]">Tujuan</p>
                              <p className="font-semibold text-[9.828px] text-[#08092a] truncate">
                                Fasilkom UI • Gedung Baru
                              </p>
                            </div>
                          </div>
                          <div className="absolute bg-[#fafafa] border-[0.702px] border-[#ddd] border-solid flex items-center justify-center left-[194.45px] p-[5.616px] rounded-full size-[28.08px] top-[27.73px]">
                            <img alt="" className="size-[16.848px]" src="/assets/c5386d784b69bad1.svg" />
                          </div>
                        </div>
                      </div>
                      <div className="bg-[#131663] border-[1.404px] border-[#424582] border-solid flex items-center justify-center px-[16.848px] py-[8.424px] rounded-[8.424px] w-full">
                        <p className="font-semibold text-[9.828px] text-white whitespace-nowrap">
                          Mulai cari tebengan
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                    <div className="absolute flex gap-[20px] items-start left-[20.02px] top-[20px] w-[267.184px]">
                      <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                        <p className="font-medium text-[16px] text-black leading-normal">3</p>
                      </div>
                      <div className="flex flex-col gap-[2px] items-start font-medium">
                        <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">
                          Berangkat Bareng
                        </p>
                        <p className="text-[#3d3d3d] text-[14px] leading-normal w-[213px]">
                          Terhubung dengan teman dan nikmati perjalanan yang aman
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white h-[192.361px] left-[53.85px] overflow-clip rounded-[13.068px] shadow-[0px_-2.831px_14.157px_0px_#0000001f] top-[94px] w-[212.742px]">
                      <div className="flex flex-col gap-[6px] items-start pb-[8px] w-full">
                        <div className="relative bg-[#f5f7f7] h-[82px] overflow-clip w-full">
                          <img
                            alt=""
                            className="-translate-x-1/2 absolute h-[320px] left-[calc(50%-12px)] top-[-86px] w-[217.521px] max-w-none"
                            src="/assets/c466f9f016cc83a3.svg"
                          />
                          <img
                            alt=""
                            className="absolute h-[42px] left-[36px] top-[18px] w-[125px] max-w-none"
                            src="/assets/ec95a592c0a959d6.svg"
                          />
                          <div className="absolute bg-[#f6b300] flex items-center justify-center left-[27px] rounded-[8.364px] size-[16px] top-[50px]">
                            <img alt="" className="size-[9px]" src="/assets/7397475acc7191b4.svg" />
                          </div>
                          <div className="absolute bg-[#131663] flex items-center justify-center left-[150px] rounded-[9.409px] size-[18px] top-[10px]">
                            <img alt="" className="size-[10px]" src="/assets/7a6d01cb502102d3.svg" />
                          </div>
                        </div>
                        <div className="flex flex-col gap-[6px] items-start px-[10px] w-full">
                          <div className="flex gap-[6px] items-center w-full">
                            <div className="bg-[#fce7b0] rounded-full shrink-0 size-[28px] overflow-hidden relative">
                              <img
                                alt="Dinda Ayu"
                                className="absolute h-[100.31%] left-[-15.86%] max-w-none top-[-0.76%] w-[130.41%]"
                                src="/assets/5498cc417a5aabc8.png"
                              />
                            </div>
                            <div className="flex flex-col gap-[2px] min-w-0">
                              <div className="flex gap-[4px] items-center">
                                <p className="font-semibold text-[8.5px] text-[#08092a] whitespace-nowrap">
                                  Dinda Ayu
                                </p>
                                <span className="bg-[#fef7e6] px-[4px] py-[1px] rounded-full text-[5.5px] text-[#876200]">
                                  ★ 4,9
                                </span>
                              </div>
                              <div className="flex gap-[2px] items-center">
                                <img alt="" className="size-[7px]" src="/assets/da8b2dc58aced3cc.svg" />
                                <p className="text-[6px] text-[#131663] whitespace-nowrap">
                                  Mahasiswa UI • SSO terverifikasi
                                </p>
                              </div>
                              <p className="text-[5.5px] text-[#676767] whitespace-nowrap">
                                Perempuan • Fasilkom 2023 • 86 perjalanan
                              </p>
                            </div>
                          </div>
                          <div className="bg-[#f8f8f8] rounded-[6px] px-[8px] py-[5px] flex items-center gap-[5px] w-full">
                            <span className="text-[7px] font-medium text-[#08092a] whitespace-nowrap">
                              🏍️ Honda Beat • Putih • B 4521 KJT
                            </span>
                          </div>
                          <div className="flex items-center justify-between w-full pt-[2px]">
                            <span className="text-[6px] text-[#676767]">Tarif Pesanan</span>
                            <span className="font-bold text-[10px] text-[#08092a]">Rp10.000</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex gap-[24px] w-max">
                  {/* Pengendara Step 1 */}
                  <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                    <div className="absolute flex gap-[20px] items-start left-[19.51px] top-[20px] w-[272.195px]">
                      <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                        <p className="font-medium text-[16px] text-black leading-normal">1</p>
                      </div>
                      <div className="flex flex-col gap-[2px] items-start font-medium">
                        <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">
                          Masuk dengan SSO UI
                        </p>
                        <p className="text-[#3d3d3d] text-[14px] leading-normal whitespace-nowrap">
                          Verifikasi status kemahasiswaanmu
                        </p>
                      </div>
                    </div>
                    <div className="absolute h-[223px] left-[63.41px] overflow-clip top-[77px] w-[226.341px]">
                      <div className="absolute bg-white flex flex-col h-[264.124px] items-start left-0 overflow-clip rounded-[13.853px] shadow-[0px_0px_12.987px_-2.597px_#0000001a,0px_0px_5.195px_-3.463px_#0000001a] top-[3.63px] w-[231.913px]">
                        <div className="bg-white flex items-start px-[13.853px] py-[20.779px] rounded-[13.853px] shrink-0 w-full">
                          <div className="flex flex-col h-[45.022px] items-start shrink-0 w-[102.166px]">
                            <div className="px-[6.926px]">
                              <div className="h-[38.853px] relative w-[25.541px]">
                                <img
                                  alt="UI Logo"
                                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                                  src="/assets/f4460fe3342f3125.png"
                                />
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-center shrink-0 w-[102.166px]">
                            <p className="font-bold leading-[24.243px] text-[#fde047] text-[17.316px] text-center tracking-[-0.3889px]">
                              SSO
                            </p>
                            <p className="font-bold leading-[20.779px] text-[#1f2937] text-[13.853px] text-center tracking-[-0.2706px] whitespace-nowrap">
                              Single Sign On
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-start p-[20.779px] shrink-0 w-full">
                          <div className="flex flex-col items-start shrink-0 w-full">
                            <div className="bg-[#e8f0fe] border-[#d1d5db] border-[0.577px] border-solid flex flex-col h-[32.324px] items-start justify-center px-[10.39px] py-[5.195px] rounded-[3.463px] w-[190.478px]">
                              <p className="font-normal text-[#9ca3af] text-[13.853px] tracking-[-0.2706px]">
                                Username
                              </p>
                            </div>
                            <div className="pt-[6.926px] w-full">
                              <div className="bg-[#e8f0fe] border-[#d1d5db] border-[0.577px] border-solid flex flex-col h-[32.324px] items-start justify-center px-[10.39px] py-[5.195px] rounded-[3.463px] w-full">
                                <p className="font-normal text-[#9ca3af] text-[13.853px] tracking-[-0.2706px]">
                                  Password
                                </p>
                              </div>
                            </div>
                            <div className="pt-[6.926px] w-full">
                              <div className="relative bg-[#fde047] flex h-[37.518px] items-center justify-center px-[13.853px] py-[6.926px] rounded-[6.926px] w-[190.478px]">
                                <div className="absolute flex h-[31.169px] items-center left-0 pl-[10.39px] top-0">
                                  <img
                                    alt=""
                                    className="size-[17.316px]"
                                    src="/assets/7d967084c51419ff.svg"
                                  />
                                </div>
                                <p className="font-medium leading-[17.316px] text-[#1f2937] text-[12.121px] text-center tracking-[-0.1302px]">
                                  Sign In
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-center pt-[6.926px] w-full">
                            <p className="font-normal leading-normal text-[8.658px] text-[#676767] text-center">
                              Dengan masuk, kamu setuju dengan Syarat Layanan &amp; Kebijakan Privasi BonCil.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pengendara Step 2 */}
                  <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                    <div className="absolute flex gap-[20px] items-start left-[19.51px] top-[20px] w-[264px]">
                      <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                        <p className="font-medium text-[16px] text-black leading-normal">2</p>
                      </div>
                      <div className="flex flex-col gap-[2px] items-start font-medium">
                        <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">
                          Pilih Penumpang Searah
                        </p>
                        <p className="text-[#3d3d3d] text-[14px] leading-normal w-[225px]">
                          Terima permintaan tumpangan dari mahasiswa yang searah
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white flex flex-col gap-[8px] items-start left-[53px] overflow-clip p-[12px] rounded-[13px] shadow-[0px_-2.8px_14px_0px_#0000001f] top-[98px] w-[214px]">
                      <div className="flex items-center gap-[6px] w-full">
                        <span className="text-[10px] text-[#08092a]">←</span>
                        <p className="font-semibold text-[9.5px] text-[#08092a]">Penumpang ditemukan</p>
                      </div>
                      <div className="flex gap-[6px] items-center w-full">
                        <div className="bg-[#fce7b0] rounded-full shrink-0 size-[26px] overflow-hidden relative">
                          <img
                            alt="Dinda Ayu"
                            className="absolute h-[100.31%] left-[-15.86%] max-w-none top-[-0.76%] w-[130.41%]"
                            src="/assets/5498cc417a5aabc8.png"
                          />
                        </div>
                        <div className="flex flex-col gap-[1.5px] min-w-0">
                          <div className="flex gap-[4px] items-center">
                            <p className="font-semibold text-[8.5px] text-[#08092a]">Dinda Ayu</p>
                            <span className="bg-[#fef7e6] px-[4px] py-[1px] rounded-full text-[5.5px] text-[#876200]">
                              ★ 4,9
                            </span>
                          </div>
                          <div className="flex gap-[2px] items-center">
                            <img alt="" className="size-[7px]" src="/assets/da8b2dc58aced3cc.svg" />
                            <p className="text-[6px] text-[#131663]">Mahasiswa UI • SSO terverifikasi</p>
                          </div>
                          <p className="text-[5.5px] text-[#676767]">Perempuan • Fasilkom 2023 • 86 perjalanan</p>
                        </div>
                      </div>
                      <div className="border border-[#eeeef1] rounded-[8px] p-[7px] w-full flex flex-col gap-[5px]">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-[5px]">
                            <img alt="" className="size-[9px]" src="/assets/03ffc3e74c629af4.svg" />
                            <div>
                              <p className="text-[5.5px] text-[#676767]">Jemput</p>
                              <p className="font-semibold text-[7.5px] text-[#08092a]">Gerbang Kukusan Teknik UI</p>
                            </div>
                          </div>
                          <span className="font-semibold text-[7.5px] text-[#08092a]">07.25</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-[5px]">
                            <img alt="" className="size-[9px]" src="/assets/8073cb7599099a37.svg" />
                            <div>
                              <p className="text-[5.5px] text-[#676767]">Tiba</p>
                              <p className="font-semibold text-[7.5px] text-[#08092a]">Fasilkom UI • Gedung Baru</p>
                            </div>
                          </div>
                          <span className="font-semibold text-[7.5px] text-[#08092a]">07.40</span>
                        </div>
                        <div className="flex items-center gap-[4px] pt-[2px]">
                          <span className="bg-[#eef0ff] text-[#131663] text-[6px] font-medium px-[5px] py-[2px] rounded-full">
                            Searah 95%
                          </span>
                          <span className="bg-[#f4f4f4] text-[#676767] text-[6px] font-medium px-[5px] py-[2px] rounded-full">
                            Detour +2 menit
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[6.5px] text-[#676767]">Tarif pesanan:</span>
                        <span className="font-bold text-[10px] text-[#08092a]">Rp10.000</span>
                      </div>
                      <div className="flex gap-[6px] w-full">
                        <div className="border border-[#131663] rounded-[6px] py-[5px] px-[10px] flex items-center justify-center text-[7.5px] font-semibold text-[#131663]">
                          Chat
                        </div>
                        <div className="flex-1 bg-[#131663] rounded-[6px] py-[5px] px-[10px] flex items-center justify-center text-[7.5px] font-semibold text-white">
                          Jemput Sekarang
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pengendara Step 3 */}
                  <div className="relative rounded-[20px] bg-[#fafafa] w-[320px] h-[300px] shrink-0 overflow-hidden">
                    <div className="absolute flex gap-[20px] items-start left-[20.02px] top-[20px] w-[267px]">
                      <div className="bg-white flex flex-col items-center justify-center px-[12px] py-[4px] rounded-[100px] shrink-0 w-[25px]">
                        <p className="font-medium text-[16px] text-black leading-normal">3</p>
                      </div>
                      <div className="flex flex-col gap-[2px] items-start font-medium">
                        <p className="text-[#08092a] text-[16px] leading-normal whitespace-nowrap">
                          Bantu Teman &amp; Hemat Bensin
                        </p>
                        <p className="text-[#3d3d3d] text-[14px] leading-normal w-[225px]">
                          Dapatkan uang bensin dari teman yang kamu berikan tebengan
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white flex flex-col gap-[8px] items-center left-[48px] overflow-clip p-[14px] rounded-[13px] shadow-[0px_-2.8px_14px_0px_#0000001f] top-[112px] w-[224px]">
                      <div className="size-[34px] rounded-full bg-[#e8f0fe] flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" className="size-[18px]">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M8.5 12.5l2.5 2.5 4.5-5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-[11px] text-[#08092a]">Perjalanan selesai!</p>
                        <p className="text-[7.5px] text-[#676767]">Gimana perjalananmu bareng Dinda?</p>
                      </div>
                      <div className="bg-[#f8f8f8] rounded-[8px] px-[10px] py-[8px] flex items-center justify-between w-full">
                        <div className="flex items-center gap-[6px]">
                          <div className="bg-[#fce7b0] rounded-full shrink-0 size-[22px] overflow-hidden relative">
                            <img
                              alt="Dinda Ayu"
                              className="absolute h-[100.31%] left-[-15.86%] max-w-none top-[-0.76%] w-[130.41%]"
                              src="/assets/5498cc417a5aabc8.png"
                            />
                          </div>
                          <div>
                            <p className="font-semibold text-[8px] text-[#08092a]">Dinda Ayu</p>
                            <p className="text-[6px] text-[#676767]">Kukusan Teknik → Fasilkom UI</p>
                          </div>
                        </div>
                        <span className="font-bold text-[9px] text-[#08092a]">Rp11.000</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section
          id="cta-banner"
          data-reveal
          className="absolute left-1/2 -translate-x-1/2 top-[3030px] w-screen h-[547px] bg-[#e7e8ef] overflow-hidden"
          data-node-id="65:1882"
        >
          <div className="relative mx-auto w-[1440px] h-full">
          {/* Glow / Ellipse */}
          <div className="absolute flex h-[746.347px] items-center justify-center left-[584px] top-[138px] w-[988.372px] pointer-events-none">
            <div className="flex-none rotate-[-9.99deg]">
              <div className="h-[599.682px] relative w-[897.967px]">
                <img alt="" className="block max-w-none size-full" src="/assets/3ca15b88dab44c17.svg" />
              </div>
            </div>
          </div>

          {/* Left Copy & Button */}
          <div className="absolute left-[80px] top-[100px] flex flex-col items-start">
            <h2 className="font-semibold text-[40px] leading-[1.2] tracking-[-1.5px] text-[#08092a] w-[521px]">
              Siap berangkat ngampus dengan lebih murah dan nyaman?
            </h2>
            <p className="font-medium text-[20px] leading-[1.6] text-[#3d3d3d] w-[460px] mt-[20px]">
              Cari tebengan searah atau tawarkan kursi kosongmu sekarang.
            </p>
            <div className="mt-[32px]">
              <Button label="Download Boncil" rightIcon={imgAkarIconsDownload} type="Primary" />
            </div>
          </div>

          {/* iPhone Mockup */}
          <div
            className="-translate-x-1/2 -translate-y-1/2 absolute drop-shadow-[0px_6px_16px_#00000033] h-[647.447px] left-[calc(50%+325.11px)] top-[calc(50%+113.22px)] w-[314.215px]"
            data-node-id="65:1883"
          >
            <div className="absolute inset-[0_1.22%_0.68%_1.32%] bg-[#141414] rounded-[46px] border-[3px] border-[#2b2b2b] shadow-inner" />
            <div className="absolute inset-[1.79%_4.9%_3.11%_5.19%] rounded-[34px] overflow-hidden bg-white">
              <img
                alt="BonCil App"
                className="w-full h-full object-contain pointer-events-none"
                src="/assets/7f3dabbcc14df78c.png"
              />
            </div>
          </div>

          {/* Floating Card: Perjalanan Selesai */}
          <div
            className="absolute bg-white h-[172.2px] left-[735px] overflow-clip rounded-[24px] shadow-[0px_4px_12px_0px_#0000001a] top-[155px] w-[235.8px]"
            data-name="Tawarkan Tebengan - Perjalanan Selesai"
          >
            <div className="w-[235.8px] h-[172.2px] relative">
              <div className="absolute flex flex-col h-[162.6px] items-center justify-between left-0 overflow-clip px-[12px] py-[9.6px] top-[6px] w-[235.8px]">
                <div className="flex flex-col gap-[9.6px] items-center relative shrink-0 w-full">
                  <div className="bg-[var(--blue-blue-50)] flex items-center justify-center overflow-clip relative rounded-[21.6px] shrink-0 size-[43.2px]">
                    <div className="relative shrink-0 size-[21.6px]">
                      <div className="absolute inset-[8.32%_8.32%_8.35%_8.34%]">
                        <div className="absolute inset-[-6.67%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup4} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-[2.4px] items-center leading-normal overflow-clip relative shrink-0 text-center w-full whitespace-nowrap">
                    <p className="font-bold relative shrink-0 text-[12px] text-[#08092a]">
                      Perjalanan selesai!
                    </p>
                    <p className="font-normal relative shrink-0 text-[8.4px] text-[#676767]">
                      Gimana perjalananmu bareng Dinda?
                    </p>
                  </div>
                  <div className="bg-[#fafafa] flex flex-col items-start overflow-clip p-[8.4px] relative rounded-[7.2px] shrink-0 w-full">
                    <div className="flex gap-[7.2px] items-center overflow-clip relative shrink-0 w-full">
                      <div className="flex items-center justify-center overflow-clip relative rounded-[13.2px] shrink-0 size-[26.4px]">
                        <img
                          alt=""
                          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[13.2px] size-full"
                          src={imgAvatar}
                        />
                        <div className="h-[26px] relative rounded-[8px] shrink-0 w-[27px]">
                          <img
                            alt="Dinda Ayu"
                            className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
                            src={imgAvatarImage}
                          />
                        </div>
                      </div>
                      <div className="flex flex-[1_0_0] flex-col gap-[1.2px] items-start leading-normal min-w-px overflow-clip relative">
                        <p className="font-semibold relative shrink-0 text-[8.4px] text-[#08092a] whitespace-nowrap">
                          Dinda Ayu
                        </p>
                        <p className="font-normal min-w-full relative shrink-0 text-[7.2px] text-[#676767] w-[min-content]">
                          Kukusan Teknik → Fasilkom UI
                        </p>
                      </div>
                      <p className="font-semibold leading-normal relative shrink-0 text-[8.4px] text-[#08092a] whitespace-nowrap">
                        Rp11.000
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Card: Repeat Order */}
          <div className="absolute bg-white flex flex-col gap-[8px] left-[1095px] p-[16px] rounded-[16px] shadow-[0px_4px_15px_0px_#00000014] top-[325px] w-[260px]">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-[12px] text-[#08092a]">Repeat order kamu</p>
              <span className="bg-[#e7e8ef] px-[8px] py-[2.5px] rounded-full text-[8.5px] font-semibold text-[#131663]">
                Aktif
              </span>
            </div>
            <div className="flex items-center gap-[5px]">
              <span className="bg-[#131663] text-white text-[7.5px] font-semibold size-[20px] rounded-full flex items-center justify-center">
                Sen
              </span>
              <span className="bg-[#131663] text-white text-[7.5px] font-semibold size-[20px] rounded-full flex items-center justify-center">
                Sel
              </span>
              <span className="bg-[#ddd] text-[#919191] text-[7.5px] font-semibold size-[20px] rounded-full flex items-center justify-center">
                Rab
              </span>
              <span className="bg-[#ddd] text-[#919191] text-[7.5px] font-semibold size-[20px] rounded-full flex items-center justify-center">
                Kam
              </span>
              <span className="bg-[#ddd] text-[#919191] text-[7.5px] font-semibold size-[20px] rounded-full flex items-center justify-center">
                Jum
              </span>
              <span className="flex-1" />
              <span className="font-semibold text-[10.5px] text-[#08092a]">07.30</span>
            </div>
            <div className="bg-[#ddd] h-[4.5px] rounded-full w-full overflow-hidden">
              <div className="bg-[#f6b300] h-full rounded-full w-[64px]" />
            </div>
            <div className="flex items-center justify-between text-[8px] text-[#919191]">
              <span>1 dari 4 perjalanan selesai</span>
              <span>s.d. 1 Des 2026</span>
            </div>
          </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          className="absolute bottom-0 left-0 right-0 bg-white flex flex-col gap-[20px] items-center justify-center px-[80px] py-[40px]"
          data-node-id="40:2329"
        >
          <div className="flex items-center justify-between w-full">
            <div className="h-[33.127px] relative shrink-0 w-[119.258px]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  alt="BonCil"
                  className="absolute h-[220%] left-[-8.73%] max-w-none top-[-60.81%] w-[117.56%]"
                  src={imgImage261}
                />
              </div>
            </div>
            <div className="flex font-medium gap-[32px] items-center justify-center leading-normal text-[#3d3d3d] text-[16px] text-center whitespace-nowrap">
              <a
                href="#privacy"
                className="hover:text-[#08092a] transition-colors"
              >
                Privacy
              </a>
              <a
                href="#terms"
                className="hover:text-[#08092a] transition-colors"
              >
                Terms
              </a>
              <a
                href="#contact"
                className="hover:text-[#08092a] transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
          <p className="font-normal leading-normal text-[#424582] text-[14px] w-full text-left">
            © 2026 Boncil. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
