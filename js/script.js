async function muatHalaman() {
  try {
    // Kita cek apakah kita sedang di halaman all-projects atau index
    const isAllProjects =
      window.location.pathname.includes("all-projects.html");

    // Kalau di all-projects, jalurnya mundur sedikit atau langsung ke components/projects/
    // Tergantung posisi file. Kita pakai jalur absolut dari root:
    const prefix = isAllProjects
      ? "components/projects/"
      : "components/projects/";

    await Promise.all([
      fetch("components/navbar.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("navbar-container");
          if (el) el.innerHTML = d;
        }),
      fetch("components/hero.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("hero-container");
          if (el) el.innerHTML = d;
        }),
      fetch("components/about.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("about-container");
          if (el) el.innerHTML = d;
        }),
      fetch(prefix + "projects.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("projects-container");
          if (el) el.innerHTML = d;
        }),
      fetch(prefix + "project-video.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("projects-video-container");
          if (el) el.innerHTML = d;
        }),
      fetch(prefix + "project-desain.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("projects-desain-container");
          if (el) el.innerHTML = d;
        }),
      fetch(prefix + "project-web.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("projects-web-container");
          if (el) el.innerHTML = d;
        }),
      fetch("components/skills.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("skills-container");
          if (el) el.innerHTML = d;
        }),
      fetch("components/footer.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("footer-container");
          if (el) el.innerHTML = d;
        }),
    ]);

    setTimeout(() => {
      // Pangkas hanya jika elemen navbar ada (artinya di index.html)
      if (document.getElementById("navbar-container")) {
        pangkasProject("projects-video-container", 1);
        pangkasProject("projects-desain-container", 1);
        pangkasProject("projects-web-container", 1);
      }
      bangunkanAnimasi();
    }, 100);
  } catch (error) {
    console.error("Gagal memuat komponen:", error);
  }
}

// Fungsi Pemangkas yang Aman
function pangkasProject(idWadah, jumlahMax) {
  const wadah = document.getElementById(idWadah);
  if (!wadah) return;
  const kartu = wadah.querySelectorAll(".project-card");
  kartu.forEach((item, index) => {
    if (index >= jumlahMax) {
      item.style.display = "none";
    }
  });
}

muatHalaman();

function bangunkanAnimasi() {
  // Efek mengetik otomatis
  const typingText = document.getElementById("typing-text");
  const fullText = "Hello, I'm";
  let charIndex = 0;

  function typeEffect() {
    if (charIndex < fullText.length) {
      typingText.textContent += fullText.charAt(charIndex);
      charIndex++;
      setTimeout(typeEffect, 150); // kecepatan ketik: 150ms per huruf
    }
  }

  typeEffect(); // langsung jalan begitu halaman dimuat

  // FILTER PROJECT
  const filterButtons = document.querySelectorAll(".filter-buttons button");
  const projectCards = document.querySelectorAll(".project-card");
  const MAX_PREVIEW = 4; // batas tampil di halaman utama

  // Cek apakah ini index.html (ada navbar-container) atau bukan
  const isIndexPage = document.getElementById("navbar-container") !== null;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.textContent.trim();
      const matchedCards = [];
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      // Langkah 1: kumpulkan kartu yang cocok kategori, sembunyikan yang tidak cocok
      projectCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        if (category === "All" || cardCategory === category) {
          matchedCards.push(card);
        } else {
          card.style.display = "none";
        }
      });

      // Langkah 2: dari yang cocok, batasi tampil cuma 2 pertama (khusus index.html)
      matchedCards.forEach((card, index) => {
        if (isIndexPage && index >= MAX_PREVIEW) {
          card.style.display = "none";
        } else {
          card.style.display = "block";
        }
      });
    });
  });

  // SKILL BAR
  const skillBars = document.querySelectorAll(".progress");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const targetWidth = entry.target.dataset.width;

        setTimeout(() => {
          entry.target.style.width = targetWidth;
        }, 300); // jeda 300 milidetik sebelum animasi mulai

        observer.unobserve(entry.target);
      }
    });
  });

  skillBars.forEach((bar) => observer.observe(bar));
  // Scroll reveal — animasi muncul saat elemen terlihat
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          revealObserver.unobserve(entry.target); // cukup sekali
        }
      });
    },
    {
      threshold: 0.15, // muncul begitu 15% elemen kelihatan di layar
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Modal View Details dengan navigasi
  const modalOverlay = document.getElementById("modalOverlay");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalCategory = document.getElementById("modalCategory");
  const modalDate = document.getElementById("modalDate");
  const modalTags = document.getElementById("modalTags");
  const modalCounter = document.getElementById("modalCounter");
  const modalClose = document.getElementById("modalClose");
  const modalPrev = document.getElementById("modalPrev");
  const modalNext = document.getElementById("modalNext");
  const detailButtons = document.querySelectorAll(".btn-details");

  let currentIndex = 0;

  function openModal(index) {
    const button = detailButtons[index];
    currentIndex = index;

    const videoSrc = button.dataset.video;

    const modalVideo = document.getElementById("modalVideo");

    if (videoSrc) {
      // Tampilkan video via iframe Google Drive, sembunyikan gambar
      modalVideo.innerHTML = `<iframe src="https://drive.google.com/file/d/${videoSrc}/preview" allow="autoplay"></iframe>`;
      modalVideo.style.display = "block";
      modalImg.style.display = "none";
    } else {
      // Tampilkan gambar, sembunyikan video
      modalVideo.innerHTML = "";
      modalVideo.style.display = "none";
      modalImg.src = button.dataset.img;
      modalImg.style.display = "block";
    }

    modalTitle.textContent = button.dataset.title;
    modalDesc.textContent = button.dataset.desc;
    modalCategory.textContent = button.dataset.category;
    modalDate.textContent = button.dataset.date;

    modalTags.innerHTML = "";
    const tags = button.dataset.tags.split(",");
    tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag.trim();
      modalTags.appendChild(span);
    });

    modalCounter.textContent = `${index + 1} / ${detailButtons.length}`;
    modalOverlay.classList.add("active");
  }

  detailButtons.forEach((button, index) => {
    button.addEventListener("click", () => openModal(index));
  });

  modalPrev.addEventListener("click", () => {
    const newIndex =
      (currentIndex - 1 + detailButtons.length) % detailButtons.length;
    openModal(newIndex);
  });

  modalNext.addEventListener("click", () => {
    const newIndex = (currentIndex + 1) % detailButtons.length;
    openModal(newIndex);
  });

  modalClose.addEventListener("click", () => {
    modalOverlay.classList.remove("active");
    modalVideo.innerHTML = "";
  });

  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove("active");
      modalVideo.pause();
    }
  });
  // Tombol Share
  const shareButtons = document.querySelectorAll(".btn-share");

  shareButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const shareData = {
        title: button.dataset.title,
        text: button.dataset.text,
        url: button.dataset.url,
      };

      if (navigator.share) {
        // Browser/HP mendukung share asli
        try {
          await navigator.share(shareData);
        } catch (err) {
          console.log("Share dibatalkan"); // kalau user tutup menu share tanpa pilih
        }
      } else {
        // Browser tidak mendukung -> fallback copy ke clipboard
        navigator.clipboard.writeText(shareData.url).then(() => {
          alert("Link sudah disalin ke clipboard!");
        });
      }
    });
  });
}
