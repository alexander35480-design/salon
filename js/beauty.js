 const toTopBtn = document.getElementById("toTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      toTopBtn.classList.add("show");
    } else {
      toTopBtn.classList.remove("show");
    }
  });

  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
const fadeEls = document.querySelectorAll(".fade-in");

function handleFadeIn() {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight - 100) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", handleFadeIn);
window.addEventListener("load", handleFadeIn);
// header
(function () {
  const header = document.querySelector('.header');
  if (!header) return;

  function setBodyTopPadding() {
    const h = header.getBoundingClientRect().height;
    document.body.style.paddingTop = h + 'px';
  }


  setBodyTopPadding();

  window.addEventListener('resize', setBodyTopPadding, { passive: true });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }, { passive: true });

  if (window.scrollY > 30) header.classList.add('header--scrolled');
})();
