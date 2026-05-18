/**
 * UTS Pemrograman Web 1 - Premium Interactive Script
 * Nama: Eni Martina Palindong
 * Karakteristik: Tanpa library eksternal, performa cepat, penuh modifikasi visual.
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. EFEK TEKS MENGETIK (AUTO TYPING EFFECT) DI HERO SECTION
    // ==========================================================================
    const kataKunci = ["Mahasiswa IT", "Web Developer", "UI/UX Enthusiast"];
    let indeksKata = 0;
    let indeksKarakter = 0;
    let sedangMenghapus = false;
    
    // Membuat elemen dinamis untuk efek mengetik di bawah nama Anda
    const subJudulHero = document.querySelector(".hero-text h2");
    if (subJudulHero) {
        subJudulHero.innerHTML = `Saya Seorang <span class="typing-text" style="color: #00cec9; border-right: 2px solid #6c5ce7; padding-right: 5px;"></span>`;
    }

    function jalankanEfekKetik() {
        const targetTeks = document.querySelector(".typing-text");
        if (!targetTeks) return;

        const kataSaatIni = kataKunci[indeksKata];
        
        if (sedangMenghapus) {
            targetTeks.textContent = kataSaatIni.substring(0, indeksKarakter - 1);
            indeksKarakter--;
        } else {
            targetTeks.textContent = kataSaatIni.substring(0, indeksKarakter + 1);
            indeksKarakter++;
        }

        let kecepatan = sedangMenghapus ? 50 : 100;

        if (!sedangMenghapus && indeksKarakter === kataSaatIni.length) {
            kecepatan = 2000; // Jeda saat kata selesai diketik
            sedangMenghapus = true;
        } else if (sedangMenghapus && indeksKarakter === 0) {
            sedangMenghapus = false;
            indeksKata = (indeksKata + 1) % kataKunci.length;
            kecepatan = 500; // Jeda sebelum mulai mengetik kata baru
        }

        setTimeout(jalankanEfekKetik, kecepatan);
    }
    
    // Mulai animasi mengetik
    jalankanEfekKetik();


    // ==========================================================================
    // 2. FITUR DARK / LIGHT MODE DENGAN TRANSISI HALUS
    // ==========================================================================
    const tombolTema = document.getElementById("theme-toggle");
    const ikonTema = tombolTema ? tombolTema.querySelector("i") : null;

    if (tombolTema && ikonTema) {
        // Cek preferensi tema yang disimpan sebelumnya
        if (localStorage.getItem("tema-web") === "dark") {
            document.body.classList.add("dark-theme");
            ikonTema.className = "fas fa-sun";
        }

        tombolTema.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");
            
            // Efek transisi berputar pada ikon saat diklik
            tombolTema.style.transform = "scale(0.8) rotate(360deg)";
            setTimeout(() => { tombolTema.style.transform = "scale(1) rotate(0deg)"; }, 300);

            if (document.body.classList.contains("dark-theme")) {
                ikonTema.className = "fas fa-sun";
                localStorage.setItem("tema-web", "dark");
            } else {
                ikonTema.className = "fas fa-moon";
                localStorage.setItem("tema-web", "light");
            }
        });
    }


    // ==========================================================================
    // 3. DETEKSI SCROLL UTK NAVBAR AKTIF & TOMBOL "BACK TO TOP"
    // ==========================================================================
    const semuaSection = document.querySelectorAll("header, section");
    const semuaLinkNav = document.querySelectorAll(".nav-links a");
    const tombolScrollAtas = document.querySelector(".scroll-top");

    window.addEventListener("scroll", () => {
        let posisiScroll = window.pageYOffset;

        // Tampilkan/Sembunyikan tombol Back To Top
        if (posisiScroll > 300) {
            tombolScrollAtas.style.display = "flex";
            tombolScrollAtas.style.opacity = "1";
        } else {
            tombolScrollAtas.style.opacity = "0";
            setTimeout(() => { if(posisiScroll <= 300) tombolScrollAtas.style.display = "none"; }, 300);
        }

        // Otomatis mengubah menu aktif di navbar sesuai posisi scroll layar
        semuaSection.forEach(section => {
            const tinggiSection = section.offsetHeight;
            const batasAtasSection = section.offsetTop - 150;
            const idSection = section.getAttribute("id");

            if (posisiScroll > batasAtasSection && posisiScroll <= batasAtasSection + tinggiSection) {
                semuaLinkNav.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${idSection}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    });


    // ==========================================================================
    // 4. ANIMASI INTERAKTIF KARTU KETIKA KURSOR MASUK (3D TILT EFFECT RINGAN)
    // ==========================================================================
    const semuaKartu = document.querySelectorAll(".card, .gallery-item");
    
    semuaKartu.forEach(kartu => {
        kartu.addEventListener("mouseenter", () => {
            kartu.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
        });
        
        kartu.addEventListener("mouseleave", () => {
            kartu.style.transform = "translateY(0) scale(1)";
        });
    });

    console.log("🔥 Modifikasi Script Portofolio Eni Martina Berhasil Diterapkan Sempurna!");
});