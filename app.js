const phrases = ["software engineer", "editor video & foto multimedia", "Desainer Grafis", "cyber security", "UI & UX website designer"];
const typedText = document.getElementById("typedText");
let phraseIndex = 0, charIndex = phrases[0].length, deleting = true;
function typeLoop(){
  const phrase = phrases[phraseIndex];
  if(deleting){ charIndex--; } else { charIndex++; }
  typedText.textContent = phrase.slice(0,charIndex);
  let delay = deleting ? 48 : 85;
  if(!deleting && charIndex === phrase.length){ deleting=true; delay=1450; }
  else if(deleting && charIndex === 0){ deleting=false; phraseIndex=(phraseIndex+1)%phrases.length; delay=350; }
  setTimeout(typeLoop,delay);
}
setTimeout(typeLoop,1700);

/* HEADER CONTROLS: INTERAKSI DIPERKUAT */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.type = "button";

  menuToggle.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const open = !mainNav.classList.contains("open");
    mainNav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka navigasi");
    });
  });

  document.addEventListener("click", event => {
    if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Buka navigasi");
    }
  });
}

/* SYSTEM ONLY: tema selalu mengikuti perangkat */
(() => {
  const themeMedia = window.matchMedia("(prefers-color-scheme: light)");

  function applySystemTheme() {
    const light = themeMedia.matches;
    const root = document.documentElement;

    root.dataset.theme = "system";
    root.style.colorScheme = light ? "light" : "dark";
    root.classList.toggle("theme-light", light);
    root.classList.toggle("theme-dark", !light);

    document.body.classList.toggle("light-mode", light);
    document.body.classList.toggle("dark-mode", !light);

    const meta = document.querySelectorAll('meta[name="theme-color"]');
    meta.forEach(item => {
      if (item.media.includes("light") && !item.media.includes("dark")) {
        item.content = "#f1f6ff";
      } else if (item.media.includes("dark")) {
        item.content = "#071126";
      }
    });
  }

  applySystemTheme();

  if (themeMedia.addEventListener) {
    themeMedia.addEventListener("change", applySystemTheme);
  } else {
    themeMedia.addListener(applySystemTheme);
  }
})();

document.getElementById("year").textContent=new Date().getFullYear();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });

  document.querySelectorAll(".section,.achievement-card,.project-feature,.project-mini,.contact-card").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
} else {
  document.querySelectorAll(".section,.achievement-card,.project-feature,.project-mini,.contact-card").forEach(el => {
    el.classList.add("visible");
  });
}





/* PREMIUM INTERACTION EFFECTS JS V1 */
(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    // Back to top
    let backTop = document.getElementById("backToTop");

    if (!backTop) {
        backTop = document.createElement("button");
        backTop.id = "backToTop";
        backTop.type = "button";
        backTop.setAttribute("aria-label", "Kembali ke atas");
        backTop.title = "Kembali ke atas";
        backTop.innerHTML = "↑";
        document.body.appendChild(backTop);
    }

    backTop.addEventListener("click", () => {
        if (window.lenis) {
            window.lenis.scrollTo(0, { duration: 1.2 });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });

    // Sticky header scroll state
    const headers = document.querySelectorAll(".site-header, header");

    const updateHeader = () => {
        headers.forEach(header => {
            header.classList.toggle("scrolled", window.scrollY > 30);
        });

        backTop.classList.toggle("visible", window.scrollY > 350);
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    // Select cards and buttons
    const cards = document.querySelectorAll(
        ".project-card, .achievement-card, .social-grid a, .beranda-nav-card, .card"
    );

    cards.forEach(card => {
        card.classList.add("spotlight-card", "tilt-card");

        // Spotlight follows cursor
        card.addEventListener("pointermove", event => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
            card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
        });

        // Gentle 3D tilt
        if (finePointer && !reduceMotion) {
            card.addEventListener("pointermove", event => {
                const rect = card.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;
                const rotateY = (x - .5) * 7;
                const rotateX = (.5 - y) * 7;

                card.style.transform =
                    `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
            });

            card.addEventListener("pointerleave", () => {
                card.style.transform = "";
            });
        }
    });

    // Magnetic buttons
    if (finePointer && !reduceMotion) {
        document.querySelectorAll(
            ".btn, .button, button:not(#backToTop), .hero-buttons a"
        ).forEach(button => {
            button.classList.add("magnetic-button");

            button.addEventListener("pointermove", event => {
                const rect = button.getBoundingClientRect();
                const dx = event.clientX - rect.left - rect.width / 2;
                const dy = event.clientY - rect.top - rect.height / 2;

                button.style.transform =
                    `translate(${dx * .12}px, ${dy * .12}px)`;
            });

            button.addEventListener("pointerleave", () => {
                button.style.transform = "";
            });
        });
    }

    // Scroll reveal fallback / additional reveal
    const revealTargets = document.querySelectorAll(
        ".section-kicker, .about-content, .contact-section, .project-card, .achievement-card"
    );

    if ("IntersectionObserver" in window && !reduceMotion) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) { entry.target.classList.add("revealed"); } else { entry.target.classList.remove("revealed"); }
            });
        }, { threshold: .12 });

        revealTargets.forEach((element, index) => {
            if (element.dataset.revealReady) return;
            element.dataset.revealReady = "1";
            element.classList.add("reveal-element");
            element.dataset.revealDelay = String(index % 4);
            observer.observe(element);
        });
    } else {
        revealTargets.forEach(element => element.classList.add("revealed"));
    }

    // Lenis integration, if already available
    if (window.lenis && window.ScrollTrigger) {
        window.lenis.on("scroll", () => window.ScrollTrigger.update());
    }
})();


/* ACTIVE NAVIGATION BERDASARKAN POSISI SCROLL */
(() => {
  const navLinks = [...document.querySelectorAll(
    '.site-header a[href^="#"]'
  )].filter(a => a.hash && a.hash.length > 1);

  const sections = navLinks
    .map(a => document.querySelector(a.hash))
    .filter(Boolean);

  if (!sections.length) return;

  function updateActiveSection() {
    let current = sections[0];

    for (const section of sections) {
      if (section.getBoundingClientRect().top <=
          window.innerHeight * 0.38) {
        current = section;
      }
    }

    navLinks.forEach(link => {
      const active = link.hash === '#' + current.id;
      link.classList.toggle('active-scroll-section', active);

      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener('scroll', updateActiveSection, {
    passive: true
  });

  window.addEventListener('resize', updateActiveSection);
  window.addEventListener('load', updateActiveSection);
  updateActiveSection();
})();



/* =====================================================
   NAV SCROLLSPY - MENU AKTIF SESUAI SECTION
   ===================================================== */
(() => {
  const nav = document.getElementById("mainNav");
  if (!nav) return;

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links
    .map(link => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if (!sections.length) return;

  function setActive(id) {
    links.forEach(link => {
      const active = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", active);
      link.classList.toggle("active-scroll-section", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length) setActive(visible[0].target.id);
    }, {
      rootMargin: "-18% 0px -58% 0px",
      threshold: [0, .1, .25, .5, .75]
    });

    sections.forEach(section => observer.observe(section));
  }

  links.forEach(link => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href").slice(1);
      setActive(id);
    });
  });

  const initial = location.hash.slice(1);
  setActive(sections.some(section => section.id === initial) ? initial : "beranda");
})();

