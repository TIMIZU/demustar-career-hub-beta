const companies = [
    {
        name: "Berlian Laju Tanker",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsBwWnB_6lg5NewB8Duuc5naohD_Fw5g4LTA&s",
        desc: "Perusahaan tanker internasional pengangkutan minyak dan gas.",
        profile: "Berlian Laju Tanker adalah perusahaan pelayaran tanker yang beroperasi di rute internasional dengan standar keselamatan dan kepatuhan tinggi.",
        focus: "Oil & Chemical Tanker",
        suitable: "Nautika, Teknika",
        preparation: [
            "Pelajari dasar tanker operation & ISGOTT",
            "Kuasai COLREG & basic cargo handling",
            "Siapkan mental wawancara bahasa Inggris"
        ],
        flow: ["Administrasi", "Tes Akademik", "Wawancara HR", "Wawancara User", "MCU"]
    },
    {
        name: "Pertamina International Shipping",
        logo: "https://pertamina-pmsol.com/file/files/2024/09/pertamina-pis-2.webp",
        desc: "Subholding Pertamina di bidang marine & shipping.",
        profile: "PIS mengelola armada tanker Pertamina untuk distribusi energi nasional dan internasional.",
        focus: "Crude Oil, Product & LNG Tanker",
        suitable: "Nautika, Teknika",
        preparation: [
            "Pahami bisnis logistik energi",
            "Siapkan studi kasus keselamatan kerja",
            "Latihan psikotes & wawancara kompetensi"
        ],
        flow: ["Seleksi CV", "Psikotes", "Wawancara", "Tes Kesehatan"]
    },
    {
        name: "Equinox Bahari Utama",
        logo: "https://cruise.equinoxshipping.co.id/public/img/logo/logo2.jpeg",
        desc: "Perusahaan offshore & marine support.",
        profile: "Equinox bergerak di bidang offshore support vessel untuk industri migas.",
        focus: "AHTS, PSV, Offshore Vessel",
        suitable: "Nautika, Teknika",
        preparation: [
            "Pahami operasi offshore",
            "Pelajari DP basic",
            "Mental kuat kerja sistem rotasi"
        ],
        flow: ["Administrasi", "Wawancara", "MCU"]
    },
    {
        name: "Waruna",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR59dybJNh_S09g9cUNbk9AnGKrTOPKlWIl8w&s",
        desc: "Perusahaan pelayaran nasional tanker & LNG.",
        profile: "Waruna adalah perusahaan pelayaran nasional dengan armada LNG dan tanker.",
        focus: "LNG & Product Tanker",
        suitable: "Nautika, Teknika",
        preparation: [
            "Dasar LNG operation",
            "Safety awareness tinggi",
            "Wawancara sikap & disiplin"
        ],
        flow: ["Seleksi Berkas", "Interview", "MCU"]
    }
];

const container = document.getElementById("cards");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

/* RENDER CARD */
companies.forEach((c, i) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.animationDelay = `${i * 0.15}s`;

    card.innerHTML = `
        <div class="logo-wrap">
            <img src="${c.logo}" alt="${c.name}" loading="lazy">
        </div>
        <h3>${c.name}</h3>
        <p class="desc">${c.desc}</p>
    `;

    card.addEventListener("click", (e) => {
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${e.offsetX}px`;
    ripple.style.top = `${e.offsetY}px`;
    ripple.style.width = ripple.style.height = "20px";

    card.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);

    card.classList.add("clicked");
    setTimeout(() => {
        card.classList.remove("clicked");
        openModal(c);
    }, 180);
});

    container.appendChild(card);
});

/* OPEN MODAL */
function openModal(company) {
    modalBody.innerHTML = `
        <h2>${company.name}</h2>
        <p>${company.profile}</p>

        <h4>⚓ Fokus Operasi</h4>
        <p>${company.focus}</p>

        <h4>🎓 Cocok untuk Jurusan</h4>
        <p>${company.suitable}</p>

        <h4>🧠 Tips Persiapan Tes</h4>
        <ul>
            ${company.preparation.map(p => `<li>✔️ ${p}</li>`).join("")}
        </ul>

        <h4>🧪 Tahapan Seleksi</h4>
        <ul>
            ${company.flow.map(f => `<li>➡️ ${f}</li>`).join("")}
        </ul>
    `;
    modal.classList.add("active");
}

/* CLOSE MODAL */
closeModal.onclick = () => modal.classList.remove("active");
modal.onclick = e => e.target === modal && modal.classList.remove("active");

/* SCROLL BLUR NAV */
window.addEventListener("scroll", () => {
    document.getElementById("navbar")
        .classList.toggle("scrolled", window.scrollY > 20);
});




