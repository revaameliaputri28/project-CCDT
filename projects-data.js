const PROJECTS = {
  brew: {
    title: "Brew Haven Coffee",
    thumbnail: "images/tampilan.jpeg",
    shortDescription:
      "Website kafe kopi dengan desain modern dan antarmuka yang ramah pengguna.",
    description:
      "Brew Haven Coffee adalah website landing page untuk sebuah kedai kopi. Website ini menampilkan halaman utama yang hangat dan mengundang, halaman tentang kedai, daftar menu minuman dan makanan, promo yang sedang berlangsung, serta informasi kontak dan lokasi.",
    tech: ["HTML", "CSS", "Tailwind CSS"],
    images: [
      { src: "images/tampilan.jpeg", alt: "Tampilan Home Brew Haven Coffee" },
      { src: "images/about.jpeg", alt: "Halaman About Brew Haven Coffee" },
      { src: "images/menu.jpeg", alt: "Halaman Menu Brew Haven Coffee" },
      { src: "images/promo.jpeg", alt: "Halaman Promo Brew Haven Coffee" },
      { src: "images/contact.jpeg", alt: "Halaman Contact Brew Haven Coffee" },
    ],
  },
  green: {
    title: "EcoTravel",
    thumbnail: "images/ecoTravel beranda.jpeg",
    shortDescription:
      "Website promosi wisata ramah lingkungan dengan tampilan modern.",
    description:
      "EcoTravel adalah website kampanye wisata ramah lingkungan yang mengajak masyarakat menikmati keindahan alam Indonesia tanpa merusak ekosistem maupun budaya lokal. Website ini menampilkan halaman utama, informasi tentang kampanye, daftar destinasi favorit, dan halaman kontak.",
    tech: ["HTML", "CSS", "Tailwind CSS"],
    images: [
      { src: "images/ecoTravel beranda.jpeg", alt: "Halaman Beranda EcoTravel" },
      { src: "images/ecoTravel tentang.jpeg", alt: "Halaman Tentang EcoTravel" },
      { src: "images/ecoTravel destinasi.jpeg", alt: "Halaman Destinasi EcoTravel" },
      { src: "images/ecoTravel kontak.jpeg", alt: "Halaman Kontak EcoTravel" },
    ],
  },
  portfolio: {
    title: "Bloom Paradise",
    thumbnail: "images/bungan home.jpeg",
    shortDescription:
      "Website toko bunga dengan tampilan modern, hangat, dan elegan.",
    description:
      "Bloom Paradise adalah website toko bunga yang menyediakan berbagai bunga segar berkualitas tinggi untuk hadiah ulang tahun, wisuda, anniversary, wedding, hingga dekorasi acara spesial. Website ini menampilkan halaman utama, informasi tentang toko, galeri koleksi bunga, dan halaman kontak.",
    tech: ["HTML", "CSS", "Tailwind CSS"],
    images: [
      { src: "images/bungan home.jpeg", alt: "Halaman Home Bloom Paradise" },
      { src: "images/bunga about.jpeg", alt: "Halaman About Bloom Paradise" },
      { src: "images/bunga flowers.jpeg", alt: "Halaman Flowers Bloom Paradise" },
      { src: "images/bunga gallery.jpeg", alt: "Halaman Gallery Bloom Paradise" },
      { src: "images/bunga contact.jpeg", alt: "Halaman Contact Bloom Paradise" },
    ],
  },
};

/* Renders the project cards grid on projects.html */
function renderProjectGrid() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  grid.innerHTML = Object.entries(PROJECTS)
    .map(
      ([id, p]) => `
      <div class="project-card bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-cyan-500 transition" data-aos="zoom-in">
        <img src="${p.thumbnail}" alt="${p.title}" class="w-full h-48 object-cover">
        <div class="p-6">
          <h3 class="text-xl font-semibold mb-2">${p.title}</h3>
          <p class="text-slate-400 mb-5">${p.shortDescription}</p>
          <a href="project-detail.html?id=${id}" class="btn-project inline-block bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2.5 rounded-full font-medium transition">
            View Detail →
          </a>
        </div>
      </div>`
    )
    .join("");
}

/* Renders the project detail page based on ?id= query param */
function renderProjectDetail() {
  const container = document.getElementById("projectDetail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const project = PROJECTS[id];

  if (!project) {
    container.innerHTML = `
      <div class="text-center py-24">
        <h2 class="text-2xl font-semibold mb-4">Project tidak ditemukan</h2>
        <a href="projects.html" class="text-cyan-400 hover:underline">← Kembali ke My Projects</a>
      </div>`;
    return;
  }

  document.title = project.title + " | Project Detail";

  container.innerHTML = `
    <a href="projects.html" class="text-cyan-400 hover:underline inline-block mb-8">← Kembali ke My Projects</a>
    <h1 class="text-3xl md:text-4xl font-bold mb-3">${project.title}</h1>
    <p class="text-slate-400 max-w-2xl mb-4">${project.description}</p>
    <div class="flex flex-wrap gap-2 mb-10">
      ${project.tech
        .map(
          (t) =>
            `<span class="px-3 py-1 text-sm rounded-full border border-cyan-500 text-cyan-400">${t}</span>`
        )
        .join("")}
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      ${project.images
        .map(
          (img) =>
            `<img src="${img.src}" alt="${img.alt}" class="w-full rounded-2xl border border-slate-800">`
        )
        .join("")}
    </div>`;
}
