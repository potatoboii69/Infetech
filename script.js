document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const backToTopBtn = document.getElementById("backToTop");

  // Toggle mobile nav
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  // Show/hide back to top button
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  // Scroll to top smoothly
  backToTopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});

const swiper = new Swiper(".mySwiper", {
    slidesPerView: 4,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 3000,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      1024: {
        slidesPerView: 4,
      },
      768: {
        slidesPerView: 2,
      },
      480: {
        slidesPerView: 1,
      },
      320: {
        slidesPerView: 1
      }
    },
  });

    const testimonialSwiper = new Swiper(".testimonialSwiper", {
      slidesPerView: 2,
      spaceBetween: 20,
      loop: true,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        600: { slidesPerView: 2 },
        0: { slidesPerView: 1 }
      },
    });

window.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  const loadingText = document.getElementById("loadingText");
  const content = document.getElementById("pageContent");

  const text = "Loading...";
  let index = 0;

  function typeEffect() {
    if (index < text.length) {
      loadingText.textContent += text.charAt(index);
      index++;
      setTimeout(typeEffect, 100); // typing speed
    } else {
      // After typing completes, wait 1s and fade out
      setTimeout(() => {
        loader.classList.add("fade-out");
        setTimeout(() => {
          loader.style.display = "none";
          content.style.display = "block";
          content.style.opacity = "1";
        }, 500); // match CSS transition duration
      }, 1000);
    }
  }

  typeEffect();
});


 