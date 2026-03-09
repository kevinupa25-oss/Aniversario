const SECRET_DATE = "2025-03-09";

const videos = [
  {
    title: "Nuestro video especial",
    note: "Un recuerdo que resume todo este primer ano juntos.",
    src: "assets/videos/lv.mp4"
  }
];

const photos = [
  { src: "assets/photos/l12.jpeg", caption: "Foto L12" },
  { src: "assets/photos/l14.jpeg", caption: "Foto L14" },
  { src: "assets/photos/l7.jpeg", caption: "Foto L7" },
  { src: "assets/photos/l13.jpeg", caption: "Foto L13" },
  { src: "assets/photos/l3.jpeg", caption: "Foto L3" },
  { src: "assets/photos/l1.jpeg", caption: "Foto L1" },
  { src: "assets/photos/l2.jpeg", caption: "Foto L2" },
  { src: "assets/photos/l6.jpeg", caption: "Foto L6" },
  { src: "assets/photos/l10.jpeg", caption: "Foto L10" },
  { src: "assets/photos/l11.jpeg", caption: "Foto L11" },
  { src: "assets/photos/l8.jpeg", caption: "Foto L8" },
  { src: "assets/photos/l4.jpeg", caption: "Foto L4" },
  { src: "assets/photos/l5.jpeg", caption: "Foto L5" },
  { src: "assets/photos/l9.jpeg", caption: "Foto L9" },
  { src: "assets/photos/l15.jpeg", caption: "Foto L15" }
];

const recapPhrases = [
  "Marzo 2025: comenzo nuestra historia y desde ese dia cambio mi vida.",
  "Cada salida, llamada y abrazo hizo este ano inolvidable.",
  "Aprendimos a cuidarnos, apoyarnos y reir juntos en todo momento.",
  "Tu sonrisa fue mi energia en los dias faciles y en los dias dificiles.",
  "Eres mi todo, mi calma, mi inspiracion y mi persona favorita.",
  "Feliz aniversario mi amor. Aniversario 1 Kevin y Liz."
];

const gate = document.getElementById("gate");
const gateCard = document.getElementById("gateCard");
const dateForm = document.getElementById("dateForm");
const dateInput = document.getElementById("anniversaryDate");
const gateMessage = document.getElementById("gateMessage");
const wrongBurst = document.getElementById("wrongBurst");
const mainContent = document.getElementById("mainContent");
const videoGrid = document.getElementById("videoGrid");
const photoGrid = document.getElementById("photoGrid");
const recapGrid = document.getElementById("recapGrid");

const daysTogether = document.getElementById("daysTogether");
const hoursTogether = document.getElementById("hoursTogether");
const minutesTogether = document.getElementById("minutesTogether");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");
const prevPhoto = document.getElementById("prevPhoto");
const nextPhoto = document.getElementById("nextPhoto");

let currentPhoto = 0;

function forceLoginFirstView() {
  gate.hidden = false;
  gate.classList.remove("hidden");
  mainContent.hidden = true;
  lightbox.hidden = true;
  document.body.classList.add("locked");
}

function showMessage(text, kind) {
  gateMessage.textContent = text;
  gateMessage.classList.remove("ok", "error");
  gateMessage.classList.add(kind);
}

function makeWrongBurst() {
  wrongBurst.innerHTML = "";
  const tags = ["Esa no es la fecha", "No coincide con nuestra historia", "Pista: 09/03/2025"];

  tags.forEach((text) => {
    const chip = document.createElement("span");
    chip.className = "wrong-chip";
    chip.textContent = text;

    const top = 30 + Math.random() * 45;
    const left = 8 + Math.random() * 80;

    chip.style.top = `${top}%`;
    chip.style.left = `${left}%`;
    wrongBurst.appendChild(chip);
  });
}

function unlockExperience() {
  showMessage("Login correcto. Bienvenida, mi amor.", "ok");
  gate.classList.add("hidden");
  document.body.classList.remove("locked");

  setTimeout(() => {
    gate.setAttribute("hidden", "true");
    mainContent.hidden = false;
    mainContent.focus?.();
  }, 800);

  startCounter();
  revealOnScroll();
}

function wrongDateFeedback() {
  gateCard.classList.remove("shake");
  void gateCard.offsetWidth;
  gateCard.classList.add("shake");

  showMessage("Esa no es la fecha correcta de Kevin y Liz.", "error");
  makeWrongBurst();
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCounter() {
  const start = new Date(`${SECRET_DATE}T00:00:00`);
  const now = new Date();
  const diff = Math.max(0, now.getTime() - start.getTime());

  const totalMinutes = Math.floor(diff / (1000 * 60));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  daysTogether.textContent = String(days);
  hoursTogether.textContent = pad(hours);
  minutesTogether.textContent = pad(minutes);
}

function startCounter() {
  updateCounter();
  setInterval(updateCounter, 1000 * 30);
}

function placeholderImage(text) {
  const safeText = encodeURIComponent(text);
  return `data:image/svg+xml;utf8,${
    `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='800'>` +
    `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='%23211318'/><stop offset='1' stop-color='%235b2d38'/></linearGradient></defs>` +
    `<rect width='100%' height='100%' fill='url(%23g)'/>` +
    `<text x='50%' y='50%' fill='%23ffd9c8' font-size='30' text-anchor='middle' dominant-baseline='middle' font-family='Sora,sans-serif'>${safeText}</text>` +
    `</svg>`
  }`;
}

function renderVideos() {
  videos.forEach((item) => {
    const card = document.createElement("article");
    card.className = "video-card";

    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.autoplay = true;
    video.loop = true;
    video.muted = true;

    const source = document.createElement("source");
    source.src = item.src;
    source.type = "video/mp4";
    video.appendChild(source);

    video.addEventListener("error", () => {
      if (!card.querySelector(".video-unavailable")) {
        const warning = document.createElement("p");
        warning.className = "video-unavailable";
        warning.textContent = `No se encontro ${item.src}.`;
        card.querySelector(".video-card-body").appendChild(warning);
      }
    });

    video.addEventListener("canplay", () => {
      video.play().catch(() => {
        // Some browsers can block autoplay until user interaction.
      });
    });

    const body = document.createElement("div");
    body.className = "video-card-body";
    body.innerHTML = `<h3>${item.title}</h3><p>${item.note}</p>`;

    card.append(video, body);
    videoGrid.appendChild(card);
  });
}

function renderRecap() {
  recapPhrases.forEach((phrase, index) => {
    const card = document.createElement("article");
    card.className = "recap-card";

    const label = document.createElement("p");
    label.className = "recap-index";
    label.textContent = `Recuerdo ${String(index + 1).padStart(2, "0")}`;

    const text = document.createElement("p");
    text.className = "recap-phrase";
    text.textContent = phrase;

    card.append(label, text);
    recapGrid.appendChild(card);
  });
}

function openLightbox(index) {
  currentPhoto = index;
  const item = photos[currentPhoto];
  const images = photoGrid.querySelectorAll("img");
  const previewImage = images[currentPhoto];
  const displaySrc = previewImage ? previewImage.currentSrc || previewImage.src : item.src;

  lightboxImage.src = displaySrc;
  lightboxImage.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  lightbox.hidden = false;
}

function closeLightboxView() {
  lightbox.hidden = true;
}

function nextPhotoView(step) {
  currentPhoto = (currentPhoto + step + photos.length) % photos.length;
  openLightbox(currentPhoto);
}

function renderPhotos() {
  photos.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-item";
    button.style.order = String(index + 1);

    const image = document.createElement("img");
    image.loading = "lazy";
    image.src = item.src;
    image.alt = item.caption;
    image.addEventListener("error", () => {
      image.src = placeholderImage(`Agrega ${item.src.split("/").pop()}`);
    });

    const caption = document.createElement("p");
    caption.className = "photo-caption";
    caption.textContent = item.caption;

    button.append(image, caption);
    button.addEventListener("click", () => openLightbox(index));
    photoGrid.appendChild(button);
  });
}

function revealOnScroll() {
  const elements = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  elements.forEach((element, i) => {
    element.style.transitionDelay = `${i * 120}ms`;
    observer.observe(element);
  });
}

function setupEvents() {
  dateForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (dateInput.value === SECRET_DATE) {
      unlockExperience();
      return;
    }

    wrongDateFeedback();
  });

  closeLightbox.addEventListener("click", closeLightboxView);
  prevPhoto.addEventListener("click", () => nextPhotoView(-1));
  nextPhoto.addEventListener("click", () => nextPhotoView(1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightboxView();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) {
      return;
    }

    if (event.key === "Escape") {
      closeLightboxView();
    } else if (event.key === "ArrowLeft") {
      nextPhotoView(-1);
    } else if (event.key === "ArrowRight") {
      nextPhotoView(1);
    }
  });
}

function init() {
  forceLoginFirstView();
  renderRecap();
  renderVideos();
  renderPhotos();
  setupEvents();
}

init();
