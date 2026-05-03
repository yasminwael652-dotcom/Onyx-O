/* ============================================================
   CURSOR
   ============================================================ */
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top  = e.clientY + "px";
  createParticle(e.clientX, e.clientY);
});

let particleThrottle = 0;
function createParticle(x, y) {
  particleThrottle++;
  if (particleThrottle % 2 !== 0) return;
  const p = document.createElement("div");
  p.className = "particle";
  const size = Math.random() * 3 + 1;
  p.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
  document.body.appendChild(p);
  requestAnimationFrame(() => {
    p.style.transform = `translate(${(Math.random() - 0.5) * 40}px,${(Math.random() - 0.5) * 40}px)`;
    p.style.opacity = "0";
  });
  setTimeout(() => p.remove(), 900);
}

/* ============================================================
   MOVIES DATA
   ============================================================ */
const movies = [
  {
    title: "Ad Astra",
    year: "2019",
    desc: "As he journeys through space—from the Moon to Mars and beyond—he faces isolation, emotional struggles, and the truth about his father's mission. The story focuses more on inner emotions and human connection than action.",
    img: "image/WhatsApp Image 2026-04-28 at 4.32.35 PM.jpeg",
    rating: "★★★★★",
    link: "",
  },
  {
    title: "Solitary",
    year: "2020",
    desc: "Solitary is a sci-fi drama about a man who wakes up inside a small pod in space, realizing he is part of a mission designed to transport prisoners to a distant planet.",
    img: "image/WhatsApp Image 2026-04-28 at 5.58.23 PM.jpeg",
    rating: "★★★★☆",
    link: "",
  },
  {
    title: "First Man",
    year: "2018",
    desc: "The story follows his personal and professional journey leading up to the Apollo 11 Moon Landing, where he became the first human to walk on the Moon.",
    img: "image/WhatsApp Image 2026-04-28 at 4.29.48 PM.jpeg",
    rating: "★★★★★",
    link: "",
  },
  {
    title: "The Martian",
    year: "2015",
    desc: "The story follows astronaut Mark Watney, who is accidentally left behind on Mars after his crew believes he has died during a storm.",
    img: "image/WhatsApp Image 2026-04-28 at 4.43.48 PM.jpeg",
    rating: "★★★★★",
    link: "",
  },
  {
    title: "Gravity",
    year: "2013",
    desc: "Dr. Ryan Stone and veteran astronaut Matt Kowalski must fight to survive in the dangerous environment of space with limited oxygen and no contact with Earth.",
    img: "image/WhatsApp Image 2026-04-28 at 4.32.34 PM.jpeg",
    rating: "★★★★☆",
    link: "",
  },
  {
    title: "Interstellar",
    year: "2014",
    desc: "The story follows a group of astronauts who travel through a wormhole in search of a new habitable planet as Earth becomes increasingly unlivable.",
    img: "image/WhatsApp Image 2026-04-28 at 4.40.42 PM.jpeg",
    rating: "★★★★★",
    link: "",
  },
  {
    title: "The Moon",
    year: "2023",
    desc: "A South Korean sci-fi drama about an astronaut who goes on a mission to the Moon, but a serious accident leaves him stranded in space.",
    img: "image/WhatsApp Image 2026-04-28 at 5.42.33 PM.jpeg",
    rating: "★★★★☆",
    link: "",
  },
  {
    title: "2001: A Space Odyssey",
    year: "1968",
    desc: "The story follows a mysterious space mission to investigate a strange signal coming from Jupiter, assisted by the advanced AI HAL 9000.",
    img: "image/WhatsApp Image 2026-04-28 at 5.02.33 PM.jpeg",
    rating: "★★★☆☆",
    link: "",
  },
  {
    title: "WALL-E",
    year: "2008",
    desc: "A small waste-collecting robot named WALL-E is left alone on a deserted Earth. His lonely life changes when he meets a sleek robot named EVE.",
    img: "image/WhatsApp Image 2026-04-28 at 5.14.00 PM.jpeg",
    rating: "★★★★☆",
    link: "",
  },
];

const PLACEHOLDER_SLOTS = 9;

/* ============================================================
   THREE.JS — Stars Background
   ============================================================ */
const bgCanvas  = document.querySelector("#bg");
const scene     = new THREE.Scene();
scene.background = new THREE.Color(0x000005);

const camera   = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: bgCanvas, antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
camera.position.z = 30;

function addStar() {
  const geo  = new THREE.SphereGeometry(0.08, 8, 8);
  const mat  = new THREE.MeshBasicMaterial({ color: Math.random() > 0.9 ? 0xbc13fe : 0xffffff });
  const star = new THREE.Mesh(geo, mat);
  const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread(300));
  star.position.set(x, y, z);
  scene.add(star);
}
Array(2500).fill().forEach(addStar);

const nebulaGeo = new THREE.BufferGeometry();
const nebulaPos = new Float32Array(300 * 3);
for (let i = 0; i < 900; i++) nebulaPos[i] = THREE.MathUtils.randFloatSpread(150);
nebulaGeo.setAttribute("position", new THREE.BufferAttribute(nebulaPos, 3));
scene.add(new THREE.Points(nebulaGeo, new THREE.PointsMaterial({ color: 0xbc13fe, size: 0.15, transparent: true, opacity: 0.25 })));

scene.add(new THREE.AmbientLight(0x222244));
const sun = new THREE.DirectionalLight(0xfff5e0, 1.2);
sun.position.set(8, 4, 6);
scene.add(sun);
const purpleLight = new THREE.PointLight(0xbc13fe, 0.5, 80);
purpleLight.position.set(-20, 10, 15);
scene.add(purpleLight);

/* ============================================================
   THREE.JS — Earth
   ============================================================ */
const earthCanvas   = document.getElementById("earth-canvas-fixed");
const earthScene    = new THREE.Scene();
const earthCamera   = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
const earthRenderer = new THREE.WebGLRenderer({ canvas: earthCanvas, antialias: true, alpha: true });
earthRenderer.setPixelRatio(Math.min(devicePixelRatio, 2));
earthCamera.position.z = 2.8;

const texLoader = new THREE.TextureLoader();
const eTex = texLoader.load("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg");
const eNorm = texLoader.load("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg");
const eSpec = texLoader.load("https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg");

const earthMesh = new THREE.Mesh(
  new THREE.SphereGeometry(1, 64, 64),
  new THREE.MeshPhongMaterial({ map: eTex, normalMap: eNorm, specularMap: eSpec, specular: new THREE.Color(0x4488bb), shininess: 12 })
);
earthScene.add(earthMesh);

const atmGlow = new THREE.Mesh(
  new THREE.SphereGeometry(1.02, 64, 64),
  new THREE.MeshBasicMaterial({ color: 0x0088ff, transparent: true, opacity: 0.06, side: THREE.BackSide })
);
earthScene.add(atmGlow);

const eSun = new THREE.DirectionalLight(0xfff8e8, 1.4);
eSun.position.set(5, 3, 5);
earthScene.add(eSun);
earthScene.add(new THREE.AmbientLight(0x112244, 0.6));

function resizeEarthRenderer() {
  earthRenderer.setSize(420, 420, false);
  earthCamera.aspect = 1;
  earthCamera.updateProjectionMatrix();
}
resizeEarthRenderer();

/* ============================================================
   PORTAL ANIMATION — ring glow only, fully transparent fill
   ============================================================ */
const letterO    = document.getElementById("letter-o");
const heroRest   = document.getElementById("hero-rest");
const portalOverlay = document.getElementById("portal-overlay");

function updatePortal(s, vh) {
  const p = Math.min(1, s / (vh * 0.8));

  if (p <= 0) {
    letterO.style.transform  = "scale(1)";
    letterO.style.opacity    = "1";
    letterO.style.textShadow = "";
    heroRest.style.opacity   = "1";
    heroRest.style.transform = "translateX(0)";
    portalOverlay.style.width   = "0px";
    portalOverlay.style.height  = "0px";
    portalOverlay.style.opacity = "0";
    portalOverlay.classList.remove("active");
    return;
  }

  // Phase 1: O grows (0–50%)
  const phase1 = Math.min(1, p / 0.5);
  const oScale  = 1 + phase1 * 10;

  letterO.style.transform  = `scale(${oScale})`;
  letterO.style.transformOrigin = "center center";
  letterO.style.textShadow = `0 0 ${60 * phase1}px var(--purple), 0 0 ${120 * phase1}px rgba(188,19,254,0.6)`;

  // Fade out the letter O itself as it expands (becomes the portal ring)
  const oOpacity = Math.max(0, 1 - phase1 * 1.2);
  letterO.style.opacity = oOpacity.toString();

  heroRest.style.opacity   = Math.max(0, 1 - phase1 * 3).toString();
  heroRest.style.transform = `translateX(${phase1 * 20}px)`;

  // Phase 3: portal ring expands with transparent center (55–100%)
  const phase3 = Math.max(0, Math.min(1, (p - 0.55) / 0.45));
  if (phase3 > 0) {
    const maxDim = Math.sqrt(innerWidth * innerWidth + innerHeight * innerHeight) * 2.4;
    const size   = phase3 * maxDim;
    const ringW  = Math.max(2, size * 0.02); // ring thickness scales with size

    portalOverlay.style.width   = size + "px";
    portalOverlay.style.height  = size + "px";
    portalOverlay.style.opacity = Math.min(1, phase3 * 1.6).toString();
    // Transparent fill, glowing ring border only
    portalOverlay.style.background = "transparent";
    portalOverlay.style.border     = `${ringW}px solid rgba(188,19,254,${0.6 * phase3})`;
    portalOverlay.style.boxShadow  = `0 0 ${40 * phase3}px ${20 * phase3}px rgba(188,19,254,${0.3 * phase3}), inset 0 0 ${30 * phase3}px rgba(188,19,254,${0.15 * phase3})`;
    portalOverlay.classList.add("active");
  } else {
    portalOverlay.style.width   = "0px";
    portalOverlay.style.height  = "0px";
    portalOverlay.style.opacity = "0";
    portalOverlay.classList.remove("active");
  }
}

/* ============================================================
   PAGE NAVIGATION
   ============================================================ */
let currentPage = "home";

function transitionTo(fn) {
  const overlay = document.getElementById("page-transition");
  overlay.classList.add("fade-in");
  setTimeout(() => {
    fn();
    overlay.classList.remove("fade-in");
    overlay.classList.add("fade-out");
    setTimeout(() => overlay.classList.remove("fade-out"), 500);
  }, 400);
}

function goHome() {
  transitionTo(() => {
    currentPage = "home";
    document.body.className = "page-home";
    document.getElementById("movies-page").classList.remove("active");
    document.getElementById("contact-page").classList.remove("active");
    document.getElementById("section-counter").style.display = "flex";
    document.getElementById("nav-logo").style.display = "block";
    window.scrollTo(0, 0);
  });
}

function goMovies() {
  transitionTo(() => {
    currentPage = "movies";
    document.body.className = "page-movies";
    document.getElementById("movies-page").classList.add("active");
    document.getElementById("contact-page").classList.remove("active");
    document.getElementById("section-counter").style.display = "none";
    document.getElementById("nav-logo").style.display = "none";
    buildMoviesPage();
  });
}

function goContact() {
  transitionTo(() => {
    currentPage = "contact";
    document.body.className = "page-contact";
    document.getElementById("contact-page").classList.add("active");
    document.getElementById("movies-page").classList.remove("active");
    document.getElementById("section-counter").style.display = "none";
    document.getElementById("nav-logo").style.display = "none";
  });
}

/* ============================================================
   BUILD MOVIES PAGE
   ============================================================ */
function buildMoviesPage() {
  const grid = document.getElementById("movies-page-grid");
  if (grid.children.length > 0) return;
  movies.forEach((m) => {
    const card = document.createElement("div");
    card.className = "movie-grid-card";
    card.innerHTML = `
      <img src="${m.img}" alt="${m.title}">
      <div class="movie-grid-overlay"><div class="movie-grid-play"></div></div>
      <div class="movie-grid-info">
        <span class="movie-grid-title">${m.title}</span>
        <span class="movie-grid-year">${m.year} · ${m.rating}</span>
      </div>`;
    card.onclick = () => openMovie(m);
    grid.appendChild(card);
  });
  for (let i = 0; i < PLACEHOLDER_SLOTS; i++) {
    const slot = document.createElement("div");
    slot.className = "movie-slot-empty";
    slot.innerHTML = `<div class="slot-plus">+</div><span class="slot-label">Coming Soon</span>`;
    grid.appendChild(slot);
  }
}

/* ============================================================
   GALLERY CARDS (home orbit)
   ============================================================ */
const galleryContainer = document.getElementById("gallery-container");
const cards = [];
movies.forEach((m) => {
  const card = document.createElement("div");
  card.className = "movie-card";
  card.innerHTML = `<img src="${m.img}" alt="${m.title}"><span class="movie-card-label">${m.title}</span>`;
  card.onclick = () => openMovie(m);
  galleryContainer.appendChild(card);
  cards.push(card);
});

/* ============================================================
   CHARACTERS
   ============================================================ */
const characterImgs = [
  "image/Interstellar 🛸.jpg",
  "image/Gravity.jpg",
  "image/The Martian Film Movie Poster.jpg",
  "image/download (3).jpg",
  "image/WALL·E (2008)_.jpg",
  "image/download (2).jpg",
  "image/Ad Astra.jpg",
  "image/First Man.jpg",
];
const charNames  = ["Cooper","Ryan Stone","Mark Watney","Sul Kyung-gu","Wall-E","Dave Bowman","Roy McBride","Neil Armstrong"];
const charMovies = ["Interstellar","Gravity","The Martian","The moon","Wall-E & Eva","2001 Odyssey","Ad Astra","First Man"];

const charsGrid = document.getElementById("characters-grid");
charNames.forEach((name, i) => {
  const card = document.createElement("div");
  card.className = "char-card";
  card.innerHTML = `
    <div class="char-img-wrap">
      <img src="${characterImgs[i]}" alt="${name}" loading="lazy">
      <div class="char-glow-bar"></div>
    </div>
    <div class="char-name">${name}</div>
    <div class="char-movie">${charMovies[i]}</div>`;
  charsGrid.appendChild(card);
});

/* ============================================================
   QUOTES TICKER
   ============================================================ */
const quotesData = [
  { text: "We used to look up at the sky and wonder at our place in the stars.", author: "Cooper · Interstellar" },
  { text: "Every human being has a basic instinct: to help each other out.", author: "Mark Watney · The Martian" },
  { text: "You have to own your past mistakes, or they own you.", author: "Roy McBride · Ad Astra" },
  { text: "Language is the foundation of civilization. It is the glue that holds a people together.", author: "Louise Banks · Arrival" },
  { text: "The important achievement of Apollo was demonstrating that humanity is not forever chained to this planet.", author: "Neil Armstrong · First Man" },
  { text: "I need to make it to the Hermes. I need to go to the Hermes right now.", author: "Ryan Stone · Gravity" },
];

const rollingTrack = document.getElementById("rolling-track");
[...quotesData, ...quotesData].forEach((q) => {
  const item = document.createElement("span");
  item.className = "rolling-quote-item";
  item.innerHTML = `<span class="rolling-quote-text">${q.text}</span><span class="rolling-quote-attr">— ${q.author}</span><span class="rolling-sep"></span>`;
  rollingTrack.appendChild(item);
});

/* ============================================================
   SCROLL LOGIC
   ============================================================ */
let rotation = 0, lerpRotation = 0;
const dots         = document.querySelectorAll(".counter-dot");
const progressBar  = document.getElementById("scroll-progress");
const footer       = document.getElementById("footer");
const quotesRolling = document.getElementById("quotes-rolling");
const charsSection = document.getElementById("characters-section");

function updateDot(index) {
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
}

let wasNasaActive = false;
let isEarthVisible = false;

window.addEventListener("scroll", () => {
  if (currentPage !== "home") return;

  const s = scrollY;
  const vh = innerHeight;
  const totalScroll = document.body.scrollHeight - innerHeight;
  progressBar.style.width = (s / totalScroll) * 100 + "%";

  const hero       = document.getElementById("hero");
  const about      = document.getElementById("about-section");
  const gallery    = document.getElementById("gallery-container");
  const exploreView = document.getElementById("explore-viewport");

  hero.style.opacity = Math.max(0, 1 - s / (vh * 0.7));
  updatePortal(s, vh);

  if (s >= vh * 0.8 && s < vh * 2.5) {
    about.style.opacity = "1";
    about.style.pointerEvents = "all";
    updateDot(1);
  } else {
    about.style.opacity = "0";
    about.style.pointerEvents = "none";
    if (s < vh * 0.8) updateDot(0);
  }

  if (s >= vh * 2.5 && s < vh * 5.5) {
    gallery.style.display = "flex";
    gallery.style.opacity = "1";
    rotation = Math.min((s - vh * 2.5) * 0.5, 700);
    updateDot(2);
  } else {
    gallery.style.display = "none";
  }

  if (s >= vh * 5.5 && s < vh * 7.5) {
    charsSection.style.display = "flex";
    setTimeout(() => (charsSection.style.opacity = "1"), 10);
    charsSection.classList.add("visible");
    updateDot(3);
  } else {
    charsSection.style.opacity = "0";
    charsSection.classList.remove("visible");
    if (s < vh * 5.5 || s >= vh * 7.5) charsSection.style.display = "none";
  }

  if (s >= vh * 7.5 && s < vh * 11.5) {
    exploreView.style.display = "block";
    const rel    = s - vh * 7.5;
    const slides = document.querySelectorAll(".explore-slide");

    const nasaActive = rel >= 0 && rel < vh * 2;
    if (nasaActive && !wasNasaActive) {
      slides[0].classList.remove("slide-active");
      requestAnimationFrame(() => slides[0].classList.add("slide-active"));
      wasNasaActive = true;
    } else if (!nasaActive) {
      wasNasaActive = false;
      slides[0].classList.remove("slide-active");
    }

    const earthActive = rel >= vh * 2 && rel < vh * 4;
    if (earthActive) {
      slides[1].classList.add("slide-active");
      earthCanvas.style.display = "block";
      isEarthVisible = true;
      updateDot(5);
    } else {
      if (!nasaActive) slides[1].classList.remove("slide-active");
      earthCanvas.style.display = "none";
      isEarthVisible = false;
      if (nasaActive) updateDot(4);
    }
  } else {
    exploreView.style.display = "none";
    earthCanvas.style.display = "none";
    isEarthVisible = false;
    wasNasaActive  = false;
    document.querySelectorAll(".explore-slide").forEach((sl) => sl.classList.remove("slide-active"));
  }

  if (s >= vh * 11.5) {
    quotesRolling.classList.add("visible");
    footer.classList.add("visible");
    updateDot(6);
  } else {
    quotesRolling.classList.remove("visible");
    footer.classList.remove("visible");
  }
});

/* ============================================================
   MAIN ANIMATION LOOP
   ============================================================ */
function animate() {
  requestAnimationFrame(animate);

  scene.rotation.y += 0.00025;
  renderer.render(scene, camera);

  lerpRotation += (rotation - lerpRotation) * 0.08;
  cards.forEach((card, i) => {
    const angle  = (i / cards.length) * Math.PI * 2 + lerpRotation * 0.02;
    const radius = Math.min(520, innerWidth * 0.42);
    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius;
    const nZ = (z + radius) / (radius * 2);
    card.style.transform = `translateX(${x}px) translateZ(${z}px) scale(${nZ * 1.4})`;
    card.style.opacity   = Math.pow(nZ, 2.5);
  });

  if (isEarthVisible) {
    earthMesh.rotation.y += 0.003;
    atmGlow.rotation.y   += 0.003;
    earthRenderer.render(earthScene, earthCamera);
  }
}
animate();

/* ============================================================
   MOVIE MODAL
   ============================================================ */
let currentMovieLink = "";

function openMovie(m) {
  document.getElementById("modalTitle").innerText = m.title;
  document.getElementById("modalDesc").innerText  = m.desc;
  document.getElementById("modalImg").src         = m.img;
  document.getElementById("modalYear").innerText  = m.year + " · ONYX COLLECTION";
  document.getElementById("modalStars").innerText = m.rating;
  currentMovieLink = m.link || "";
  const playBtn = document.getElementById("modalPlayBtn");
  if (currentMovieLink) {
    playBtn.href = currentMovieLink;
    playBtn.style.opacity = "1";
    playBtn.style.pointerEvents = "all";
  } else {
    playBtn.href = "#";
    playBtn.style.opacity = "0.45";
    playBtn.style.pointerEvents = "none";
  }
  const modal = document.getElementById("movie-modal");
  modal.style.display = "flex";
  setTimeout(() => (modal.style.opacity = "1"), 10);
  modal.classList.add("active");
}

function handlePlay(e) {
  if (!currentMovieLink) { e.preventDefault(); return false; }
  return true;
}

function closeModal() {
  const modal = document.getElementById("movie-modal");
  modal.style.opacity = "0";
  modal.classList.remove("active");
  setTimeout(() => (modal.style.display = "none"), 500);
}

document.getElementById("movie-modal").addEventListener("click", function (e) {
  if (e.target === this) closeModal();
});

/* ============================================================
   CONTACT / MUSIC
   ============================================================ */
function sendContactPage() {
  alert("Message transmitted to the stars! ✦");
  goHome();
}

let playing = false;
function toggleMusic() {
  const audio = document.getElementById("space-audio");
  const btn   = document.getElementById("music-btn");
  if (playing) {
    audio.pause();
    btn.textContent = "🔈 تشغيل الموسيقى";
  } else {
    audio.play().catch(() => {});
    btn.textContent = "🔊 كتم الصوت";
  }
  playing = !playing;
}

/* ============================================================
   RESIZE
   ============================================================ */
window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  resizeEarthRenderer();
});
