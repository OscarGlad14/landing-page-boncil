"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import { useState, type KeyboardEvent } from "react";
import { BONCIL_PROTOTYPE_URL } from "./boncil-prototype";
import styles from "./mobile-landing.module.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600"] });
const assets = "/assets/mobile";
const featureDescription =
  "Atur kenyamanan perjalananmu dan jadwalkan tebengan rutin sesuai jadwal kuliahmu.";

const guides = [
  {
    id: "penumpang-mobile",
    label: "Sebagai Penumpang",
    icon: "passenger-icon",
    steps: [
      ["Masuk dengan SSO UI", "Verifikasi status kemahasiswaanmu", "passenger-sign-in", 317, 313],
      ["Cari Rute & Jadwal", "Masukkan titik jemput, tujuan, dan jam berangkat", "find-ride", 386, 279],
      ["Berangkat Bareng", "Terhubung dengan teman dan nikmati perjalanan yang aman", "ride-match", 338, 309],
    ],
  },
  {
    id: "pengendara-mobile",
    label: "Sebagai Pengendara",
    icon: "driver-icon",
    steps: [
      ["Masuk dengan SSO UI", "Verifikasi status kemahasiswaanmu", "driver-sign-in", 325, 313],
      ["Pilih Penumpang Searah", "Terima permintaan tumpangan dari mahasiswa yang searah", "passenger-match", 273, 274],
      ["Bantu Teman & Hemat Bensin", "Dapatkan uang bensin dari teman yang kamu berikan tebengan", "completed-step", 349, 261],
    ],
  },
] as const;

function DownloadLabel() {
  return (
    <>
      Download Boncil
      <Image unoptimized className={styles.downloadIcon} src={`${assets}/download.svg`} alt="" width={24} height={24} />
    </>
  );
}

export default function MobileLanding() {
  const [activeGuide, setActiveGuide] = useState(0);

  function handleGuideKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % guides.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + guides.length) % guides.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = guides.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveGuide(nextIndex);
    document.getElementById(`${guides[nextIndex].id}-tab`)?.focus();
  }

  return (
    <div className={`${styles.mobile} desktop:hidden`}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="#beranda-mobile">
            <Image unoptimized className={styles.headerLogo} src={`${assets}/logo.webp`} alt="BonCil" width={94} height={26} />
          </a>
          <a className={styles.headerDownload} href={BONCIL_PROTOTYPE_URL}>Download Sekarang</a>
        </div>
      </header>

      <section className={styles.hero} id="beranda-mobile">
        <h1>Berangkat Ngampus Lebih <strong>Murah</strong> dengan <strong>Tebengan Searah</strong></h1>
        <p>Platform berbagi tumpangan motor antarmahasiswa UI. Bayar tarif hemat dan nikmati perjalanan aman yang terverifikasi SSO UI.</p>
        <a className={styles.download} href={BONCIL_PROTOTYPE_URL}><DownloadLabel /></a>
        <a className={styles.explore} href="#manfaat-mobile">Eksplor Lebih Lanjut</a>
        <Image
          unoptimized
          className={styles.heroMap}
          src={`${assets}/hero-map.webp`}
          alt="Dua mahasiswa berboncengan di rute Kukusan Teknik ke Fasilkom Gedung Baru"
          width={393}
          height={245}
        />
      </section>

      <section className={`${styles.inset} ${styles.benefits}`} id="manfaat-mobile">
        <h2 className={styles.sectionTitle}>Perjalanan ke Kampus yang Mudah dan Murah</h2>
        <p className={styles.intro}>Boncil menjawab kendala harian mahasiswa saat menuju kampus, mulai dari sulitnya mendapat ojol di jam sibuk, hingga biaya transportasi yang kurang bersahabat.</p>

        <div className={styles.benefitCards}>
          <article className={`${styles.benefit} ${styles.passengerBenefit}`}>
            <p className={styles.benefitLabel}>Untuk Penumpang</p>
            <div className={styles.benefitBody}>
              <h3>Hemat ongkos, jadwal tetap aman</h3>
              <p>Cari teman searah yang sudah terverifikasi SSO UI dan cukup patungan bensin Rp5.000-Rp15.000 per perjalanan*</p>
              <div className={styles.benefitArt}>
                <Image unoptimized className={styles.pickupNotice} src={`${assets}/pickup-notice.webp`} alt="Pemberitahuan waktu jemput" width={503} height={81} />
                <Image unoptimized className={styles.confirmedRide} src={`${assets}/confirmed-ride.webp`} alt="Contoh tebengan yang sudah terkonfirmasi" width={503} height={152} />
              </div>
            </div>
          </article>
          <p className={styles.priceNote}>*Harga berlaku untuk jarak tertentu</p>

          <article className={`${styles.benefit} ${styles.driverBenefit}`}>
            <p className={styles.benefitLabel}>Untuk Pengendara</p>
            <div className={styles.benefitBody}>
              <h3>Sambil jalan dapat uang tambahan</h3>
              <p>Dapatkan uang tambahan dengan menawarkan kursi kosong untuk teman yang searah menuju kampus.</p>
              <div className={styles.benefitArt}>
                <Image unoptimized className={styles.offerRide} src={`${assets}/offer-ride.webp`} alt="Tampilan tawarkan tebengan" width={397} height={282} />
                <Image unoptimized className={styles.completedBenefit} src={`${assets}/completed-benefit.webp`} alt="Ringkasan pendapatan perjalanan" width={285} height={209} />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className={`${styles.inset} ${styles.features}`}>
        <h2 className={styles.sectionTitle}>Fitur yang Bikin Perjalanan Makin Tenang</h2>
        <p className={styles.intro}>{featureDescription}</p>

        <div className={styles.featureCards}>
          <article className={`${styles.feature} ${styles.regularRoute}`}>
            <h3>Langganan Rute Rutin</h3>
            <Image unoptimized src={`${assets}/regular-route.webp`} alt="Contoh jadwal perjalanan rutin yang aktif" width={421} height={265} />
            <p>Sudah cocok dengan rute dan jadwal teman kampusmu? Kamu bisa langsung jadwalkan perjalanan secara rutin untuk hari-hari berikutnya</p>
          </article>

          <article className={`${styles.feature} ${styles.genderPreference}`}>
            <h3>Pilih Preferensi Gender Pengendara</h3>
            <Image unoptimized src={`${assets}/gender-preference.webp`} alt="Pilihan preferensi laki-laki, perempuan, atau bebas" width={476} height={280} />
            <p>Atur preferensi perjalanan sesuai kenyamananmu agar berangkat dan pulang kampus terasa lebih tenang.</p>
          </article>
        </div>
      </section>

      <section className={styles.howItWorks} id="cara-kerja-mobile">
        <h2 className={`${styles.inset} ${styles.sectionTitle}`}>Mulai Perjalanan dengan 3 Langkah</h2>
        <div className={styles.guidePicker}>
          <div className={`${styles.guideButtons} ${poppins.className}`} role="tablist" aria-label="Peran perjalanan">
            {guides.map((guide, index) => (
              <button
                key={guide.id}
                id={`${guide.id}-tab`}
                type="button"
                role="tab"
                aria-selected={activeGuide === index}
                aria-controls={guide.id}
                tabIndex={activeGuide === index ? 0 : -1}
                onClick={() => setActiveGuide(index)}
                onKeyDown={(event) => handleGuideKeyDown(event, index)}
              >
                <Image unoptimized src={`${assets}/${guide.icon}.webp`} alt="" width={16} height={16} />
                {guide.label}
              </button>
            ))}
          </div>
        </div>
        {guides.map((guide, index) => (
          <div
            className={styles.guideScroller}
            id={guide.id}
            key={guide.id}
            role="tabpanel"
            aria-labelledby={`${guide.id}-tab`}
            hidden={activeGuide !== index}
            tabIndex={0}
          >
            <ol className={styles.guideRow} data-guide={guide.icon}>
              {guide.steps.map(([title, description, image, width, height], index) => (
                <li className={styles.step} key={title}>
                  <div className={styles.stepHeading}>
                    <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <div className={styles.stepPreview}>
                    <Image unoptimized src={`${assets}/${image}.webp`} alt="" width={width} height={height} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className={styles.banner} id="cta-banner-mobile">
        <div className={styles.bannerBackground} aria-hidden="true" />
        <div className={styles.bannerArt}>
          <Image unoptimized className={styles.phone} src={`${assets}/phone.webp`} alt="Tampilan aplikasi BonCil dengan jadwal perjalanan rutin" width={465} height={635} />
          <Image unoptimized className={styles.completedBanner} src={`${assets}/completed-banner.webp`} alt="" width={267} height={200} />
        </div>
        <div className={styles.bannerCopy}>
          <h2>Siap Berangkat Ngampus dengan Lebih Murah?</h2>
          <p>{featureDescription}</p>
          <a className={styles.download} href={BONCIL_PROTOTYPE_URL}><DownloadLabel /></a>
        </div>
      </section>

      <footer className={`${styles.inset} ${styles.footer}`}>
        <a href="#beranda-mobile">
          <Image unoptimized className={styles.footerLogo} src={`${assets}/footer-logo.webp`} alt="BonCil" width={97} height={27} />
        </a>
        <nav aria-label="Tautan footer">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#contact">Contact</a>
        </nav>
        <p>© 2026 Boncil. All rights reserved.</p>
      </footer>
    </div>
  );
}
