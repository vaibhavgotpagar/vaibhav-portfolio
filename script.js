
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
  const roles = [
    "Software Developer",
    "Data Analyst",
    "MCA Student",
    "Programmer",
    "Tech Enthusiast"
  ];

  const roleElement = document.getElementById("role");

  if (roleElement) {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeRole() {
      const current = roles[roleIndex];

      roleElement.textContent = current.substring(0, charIndex);

      if (!deleting && charIndex < current.length) {
        charIndex++;
        setTimeout(typeRole, 100);
      } else if (!deleting) {
        deleting = true;
        setTimeout(typeRole, 1500);
      } else if (charIndex > 0) {
        charIndex--;
        setTimeout(typeRole, 50);
      } else {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, 400);
      }
    }

    typeRole();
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
