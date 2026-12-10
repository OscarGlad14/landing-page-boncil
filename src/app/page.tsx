const imgGroup = "/assets/1610381cafa2e42d.svg";
const imgGroup1 = "/assets/c1d4ae634345f9d1.svg";
const imgKartografiGradasiTransparan = "/assets/526d6593c232b28f.png";
const imgImage261 = "/assets/9e27bdfaba93deed.png";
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

type ButtonProps = {
  className?: string;
  label?: string;
  leftIcon?: boolean;
  rightIcon?: boolean;
  type?: "Primary" | "Secondary";
};

function MotorbikeIcon({ src }: { src: string }) {
  return (
    <span className="relative shrink-0 size-[24px]">
      <span className="absolute inset-[20.83%_8.33%_16.67%_8.33%]">
        <span className="absolute inset-[-6.67%_-5%]">
          <img alt="" className="block max-w-none size-full" src={src} />
        </span>
      </span>
    </span>
  );
}

function Button({
  className,
  label = "Button",
  leftIcon = true,
  rightIcon = true,
  type = "Primary",
}: ButtonProps) {
  const isPrimary = type === "Primary";
  const iconSrc = isPrimary ? imgGroup1 : imgGroup;

  return (
    <button
      type="button"
      className={
        className ||
        `cursor-pointer border-2 border-solid flex gap-[12px] items-center justify-center px-[24px] py-[12px] relative rounded-[40px] transition-opacity hover:opacity-90 ${
          isPrimary
            ? "bg-[var(--blue-blue-500)] border-[var(--blue-blue-400)]"
            : "bg-[var(--blue-blue-50)] border-[var(--blue-blue-50)]"
        }`
      }
    >
      {leftIcon && <MotorbikeIcon src={iconSrc} />}
      <span
        className={`font-semibold text-[14px] leading-none whitespace-nowrap ${
          isPrimary ? "text-white" : "text-[var(--blue-blue-500)]"
        }`}
      >
        {label}
      </span>
      {rightIcon && <MotorbikeIcon src={iconSrc} />}
    </button>
  );
}

export default function Page() {
  return (
    <main className="bg-white min-h-[1024px] w-full overflow-x-hidden">
      <div
        className="bg-white relative mx-auto h-[1024px] w-[1440px]"
        data-name="Page"
        data-node-id="1:2"
      >
        {/* Hero Map Illustration */}
        <div
          className="-translate-x-1/2 absolute h-[543.84px] left-[calc(50%-0.24px)] opacity-90 top-[444px] w-[883.52px]"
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
            className="absolute h-[254.168px] left-[264.01px] overflow-clip top-[116.43px] w-[327.958px]"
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
            <p
              className="absolute font-normal leading-normal left-[347.64px] text-[#5e716c] text-[10.659px] top-[47.55px] whitespace-nowrap"
              data-node-id="7:14338"
            >
              Jakarta Selatan
            </p>
            <p
              className="absolute font-normal leading-normal left-[662.48px] text-[#5e716c] text-[10.659px] top-[332.88px] whitespace-nowrap"
              data-node-id="7:14339"
            >
              Margonda
            </p>
            <p
              className="absolute font-normal leading-normal left-[282.86px] text-[#5e716c] text-[10.659px] top-[466.52px] whitespace-nowrap"
              data-node-id="7:14340"
            >
              Taman
            </p>
            <p
              className="absolute font-normal leading-normal left-[696.09px] text-[#426d52] text-[8.199px] top-[78.71px] whitespace-nowrap"
              data-node-id="7:14341"
            >
              Hutan
            </p>
            <p
              className="absolute font-normal leading-normal left-[213.17px] text-[#426d52] text-[8.199px] top-[200.05px] whitespace-nowrap"
              data-node-id="7:14342"
            >
              Taman
            </p>
            <div
              className="absolute flex h-[31.028px] items-center justify-center left-[49.58px] top-[249.25px] w-[27.926px]"
              data-node-id="7:14343"
            >
              <div className="flex-none rotate-52">
                <p className="font-normal leading-normal relative text-[#416d87] text-[9.839px] whitespace-nowrap">
                  Danau
                </p>
              </div>
            </div>
            <div
              className="absolute left-[197.59px] size-[31.156px] top-[374.69px]"
              data-name="Titik jemput"
              data-node-id="7:14350"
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
              className="absolute h-[45.094px] left-[652.64px] top-[132px] w-[39.355px]"
              data-name="Pin tujuan"
              data-node-id="7:14353"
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
              className="absolute left-[684.61px] size-[36.075px] top-[368.13px]"
              data-name="Kompas"
              data-node-id="7:14356"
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
              className="absolute bg-white flex flex-col font-normal gap-[2.755px] items-start leading-normal left-[56.16px] overflow-clip pl-[17.907px] pr-[19.284px] py-[11.019px] rounded-[17.907px] shadow-[0px_5.51px_16.529px_0px_#233b5f1c] top-[303.72px] whitespace-nowrap"
              data-name="Jemput"
              data-node-id="1:872"
            >
              <p
                className="relative shrink-0 text-[#255bb0] text-[13.774px] tracking-[0.8265px]"
                data-node-id="1:873"
              >
                Jemput
              </p>
              <p
                className="relative shrink-0 text-[#273e4d] text-[17.907px]"
                data-node-id="1:874"
              >
                Kukusan Teknik
              </p>
            </div>
          </div>
        </div>

        {/* Navbar */}
        <header
          className="-translate-x-1/2 absolute flex items-center justify-between left-1/2 px-[100px] py-[20px] top-0 w-[1440px]"
          data-node-id="1:803"
        >
          <a
            href="#home"
            className="flex flex-col items-start justify-center relative shrink-0"
            data-name="Logo BonCil"
            data-node-id="1:550"
          >
            <div
              className="h-[40.803px] relative shrink-0 w-[146.892px]"
              data-name="image 2 (6) 1"
              data-node-id="I1:550;1:497"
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
            className="flex gap-[60px] items-center leading-normal relative shrink-0 text-[16px] text-center whitespace-nowrap"
            data-node-id="1:870"
          >
            <a
              href="#home"
              className="font-bold relative shrink-0 text-black"
              data-node-id="1:866"
            >
              Home
            </a>
            <a
              href="#about-us"
              className="font-medium relative shrink-0 text-[var(--white-white-800)] hover:text-black transition-colors"
              data-node-id="1:868"
            >
              About Us
            </a>
            <a
              href="#why-should-us"
              className="font-medium relative shrink-0 text-[var(--white-white-800)] hover:text-black transition-colors"
              data-node-id="1:869"
            >
              Why Should Us
            </a>
          </nav>

          <Button leftIcon={false} type="Secondary" />
        </header>

        {/* Hero Heading */}
        <div
          className="-translate-x-1/2 absolute flex items-center justify-center left-[calc(50%+0.5px)] top-[156px]"
          data-node-id="1:871"
        >
          <h1
            className="flex flex-col font-semibold h-[116px] justify-center leading-[0] relative shrink-0 text-[var(--grey-grey-900)] text-center tracking-[-1.7px] w-[1069px]"
            data-node-id="1:850"
          >
            <span className="block mb-0 text-[#0a0c36] text-[48px]">
              <span className="font-medium leading-[58px]">Mempertemukan</span>
              <span className="leading-[58px]"> </span>
              <span className="font-semibold leading-[58px]">penumpang </span>
              <span className="font-medium leading-[58px]">dan</span>
              <span className="font-semibold leading-[58px]"> pengendara</span>
            </span>
            <span className="block text-[#e0a300] text-[43px] tracking-[-1.3px]">
              <span className="font-medium leading-[58px]">dengan </span>
              <span className="font-semibold leading-[58px]">mudah</span>
              <span className="font-medium leading-[58px]"> dan </span>
              <span className="font-semibold leading-[58px]">murah</span>
            </span>
          </h1>
        </div>

        {/* Hero Subtitle */}
        <div
          className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-normal h-[37px] justify-center leading-[0] left-[calc(50%-6px)] text-[24px] text-black text-center top-[306.5px] w-[522px]"
          data-node-id="1:876"
        >
          <p className="leading-[58px]">
            Lorem ipsum dolor sit amet constectetur lalala
          </p>
        </div>

        {/* Primary CTA Button */}
        <div className="-translate-x-1/2 absolute left-[calc(50%+0.5px)] top-[349px]">
          <Button label="Call To Action" leftIcon={false} type="Primary" />
        </div>

        {/* Floating Destination Card */}
        <div
          className="absolute bg-white flex flex-col font-normal gap-[2.504px] items-start leading-normal left-[calc(50%+253.16px)] overflow-clip pl-[16.279px] pr-[17.531px] py-[10.018px] rounded-[16.279px] shadow-[0px_5.009px_15.026px_0px_#233b5f1c] top-[576.72px] whitespace-nowrap"
          data-name="TUJUAN"
          data-node-id="1:878"
        >
          <p
            className="relative shrink-0 text-[#255bb0] text-[12.522px] tracking-[0.7513px]"
            data-node-id="1:879"
          >
            Tujuan
          </p>
          <p
            className="relative shrink-0 text-[#273e4d] text-[16.279px]"
            data-node-id="1:880"
          >
            Fasilkom Gedung Baru
          </p>
        </div>
      </div>
    </main>
  );
}
