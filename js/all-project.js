async function muatHalamanAllProjects() {
  try {
    // Cuma tarik 3 file komponen project aja
    await Promise.all([
      fetch("components/projects/project-video.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("projects-video-container");
          if (el) el.innerHTML = d;
        }),
      fetch("components/projects/project-desain.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("projects-desain-container");
          if (el) el.innerHTML = d;
        }),
      fetch("components/projects/project-web.html")
        .then((r) => r.text())
        .then((d) => {
          const el = document.getElementById("projects-web-container");
          if (el) el.innerHTML = d;
        }),
    ]);

    // Beri jeda sedikit, lalu hidupkan fungsi filter & modal
    setTimeout(() => {
      bangunkanFungsiAllProjects();
    }, 100);
  } catch (error) {
    console.error("Gagal memuat komponen:", error);
  }
}

muatHalamanAllProjects();

function bangunkanFungsiAllProjects() {
  // --- FILTER PROJECT ---
  const filterButtons = document.querySelectorAll(".filter-buttons button");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.textContent.trim();
      projectCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        if (category === "All" || cardCategory === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // --- MODAL VIEW DETAILS ---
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
}
