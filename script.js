
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE MENU
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // ANIMATED ROLE TEXT
  const roles = ["Developer", "Programmer", "Tech Enthusiast"];
  const roleElement = document.getElementById("typedRole");

  if (roleElement) {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeRole() {
      const current = roles[roleIndex];

      roleElement.textContent = current.substring(0, charIndex);

      if (!deleting && charIndex < current.length) {
        charIndex++;
        setTimeout(typeRole, 105);
      } else if (!deleting) {
        deleting = true;
        setTimeout(typeRole, 1200);
      } else if (charIndex > 0) {
        charIndex--;
        setTimeout(typeRole, 55);
      } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, 300);
      }
    }

    typeRole();
  }

  // SCROLL REVEAL
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(element => {
      observer.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(element => {
      element.classList.add("visible");
    });
  }

  // BACK TO TOP
  const backTop = document.getElementById("backTop");

  if (backTop) {
    const updateBackTop = () => {
      backTop.style.display = window.scrollY > 450 ? "grid" : "none";
    };

    window.addEventListener("scroll", updateBackTop);
    updateBackTop();

    backTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // FOOTER YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
