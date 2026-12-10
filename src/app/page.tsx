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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-white min-h-[2403px] w-full overflow-x-hidden">
      <div
        className="bg-white relative mx-auto h-[2403px] w-[1440px]"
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
                className="relative shrink-0 text-[#0a0c36] transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[6px] after:h-[2px] after:bg-[var(--blue-blue-500)] after:scale-x-0 after:origin-center after:transition-transform after:duration-300 hover:after:scale-x-100"
                data-node-id="30:207"
              >
                Beranda
              </a>
              <a
                href="#manfaat"
                className="relative shrink-0 text-[#676767] hover:text-[#0a0c36] transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[6px] after:h-[2px] after:bg-[var(--blue-blue-500)] after:scale-x-0 after:origin-center after:transition-transform after:duration-300 hover:after:scale-x-100"
                data-node-id="30:208"
              >
                Manfaat
              </a>
              <a
                href="#cara-kerja"
                className="relative shrink-0 text-[#676767] hover:text-[#0a0c36] transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[6px] after:h-[2px] after:bg-[var(--blue-blue-500)] after:scale-x-0 after:origin-center after:transition-transform after:duration-300 hover:after:scale-x-100"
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
            className="-translate-x-1/2 absolute font-normal h-[67px] leading-[28px] left-[calc(50%+0.5px)] text-[16px] text-black text-center top-[288px] w-[557px] animate-fade-in-up [animation-delay:450ms]"
            data-node-id="32:826"
          >
            Platform berbagi tumpangan motor antarmahasiswa UI. Patungan bensin
            hemat dan nikmati perjalanan aman yang terverifikasi SSO UI.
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
        <section id="manfaat">
          <div
            className="absolute flex flex-col gap-[8px] items-center leading-[0] left-[80px] text-center top-[1038px] w-[1280px]"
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
            className="absolute bg-[#e7e8ef] border-4 border-[#eeeef1] border-solid h-[456px] left-[70px] rounded-[32px] top-[1186px] w-[630px]"
            data-node-id="32:1204"
          />
          <div
            className="absolute h-[400px] left-[70px] rounded-[32px] shadow-[0px_6px_12px_0px_#0000000f] top-[1242px] w-[630px]"
            data-node-id="32:1194"
            style={{ backgroundImage: CARD_GRADIENT }}
          />
          <div
            className="-translate-y-1/2 absolute flex flex-col font-medium justify-center leading-[0] left-[98px] text-[#08092a] text-[16px] top-[1216px] whitespace-nowrap"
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
              className="font-medium leading-[normal] relative shrink-0 text-[#3d3d3d] text-[14px] w-[559px]"
              data-node-id="32:1279"
            >
              Cari teman searah yang sudah terverifikasi SSO UI dan cukup
              patungan bensin Rp5.000-Rp15.000 per perjalanan*
            </p>
          </div>

          {/* Rencana Tebengan Card */}
          <div
            className="absolute bg-[var(--blue-blue-50)] flex flex-col gap-[14.52px] items-start left-[98px] overflow-clip px-[19.36px] py-[14.52px] rounded-[14.52px] shadow-[0px_4px_8px_0px_#0000001a] top-[1394px] w-[427.13px]"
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
            className="absolute bg-[#fef7e6] flex gap-[9.68px] items-start left-[250px] overflow-clip px-[19.36px] py-[9.68px] rounded-[14.52px] shadow-[0px_4px_8px_0px_#0000001a] top-[1532px] w-[427.13px]"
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
            className="absolute bg-[#fce7b0] border-4 border-[#eeeef1] border-solid h-[456px] left-1/2 rounded-[32px] top-[1186px] w-[630px]"
            data-node-id="32:1206"
          />
          <div
            className="-translate-y-1/2 absolute flex flex-col font-medium justify-center leading-[0] left-[calc(50%+28px)] text-[#08092a] text-[16px] top-[1216px] whitespace-nowrap"
            data-node-id="32:1208"
          >
            <p className="leading-[normal]">Untuk Pengendara</p>
          </div>

          <div
            className="absolute h-[400px] left-1/2 top-[1242px] w-[630px]"
            data-node-id="32:1992"
          >
            <div
              className="absolute h-[400px] left-0 rounded-[32px] shadow-[0px_6px_12px_0px_#0000000f] top-0 w-[630px]"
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
            className="absolute flex flex-col gap-[8px] items-center left-[calc(50%+28px)] text-center top-[1266px] w-[559px]"
            data-node-id="32:1990"
          >
            <h3
              className="font-semibold leading-[43px] relative shrink-0 text-[#08092a] text-[28px] tracking-[-1.2px] w-full"
              data-node-id="32:1278"
            >
              Dapat uang tambahan
            </h3>
            <p
              className="font-medium leading-normal relative shrink-0 text-[#3d3d3d] text-[14px] w-full"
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
        </section>

        {/* Footer */}
        <footer className="absolute bottom-0 left-0 right-0 border-t border-[#eeeef1] px-[80px] py-[28px] flex items-center justify-between bg-white">
          <div className="flex items-center gap-[24px]">
            <div className="h-[28px] relative shrink-0 w-[100.8px]">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img
                  alt="BonCil"
                  className="absolute h-[220%] left-[-8.73%] max-w-none top-[-60.81%] w-[117.56%]"
                  src={imgImage261}
                />
              </div>
            </div>
            <p className="text-[14px] text-[#676767]">
              Platform tebengan untuk mahasiswa Universitas Indonesia.
            </p>
          </div>
          <p className="text-[14px] text-[#676767]">
            Universitas Indonesia - Depok
          </p>
        </footer>
      </div>
    </main>
  );
}
