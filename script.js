document.addEventListener("DOMContentLoaded", function () {

    let slides = document.querySelectorAll(".slide");
    let currentSlide = Number(localStorage.getItem("lastSlide")) || 0;

    showSlide(currentSlide);

    const overlay = document.querySelector(".page-transition");

    if (overlay) {
    // start fully visible (black screen)
    overlay.classList.add("active");

    // fade IN after load
    requestAnimationFrame(() => {
        overlay.classList.remove("active");
    });
}

    // ✅ FORCE correct initial state (prevents first-click bug)
    if (overlay) {
        overlay.classList.add("active");

        requestAnimationFrame(() => {
            overlay.classList.remove("active");
        });
    }

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.display = (i === index) ? "block" : "none";
        });
    }

    function nextSlide() {

  if (currentSlide === slides.length - 1) {

    localStorage.setItem("lastSlide", currentSlide);

    if (overlay) overlay.classList.add("active");

    setTimeout(() => {
        window.location.href = "homepage.html";
    }, 600);


        return;
    }

    currentSlide++;
    localStorage.setItem("lastSlide", currentSlide);
    showSlide(currentSlide);
}

    function prevSlide() {
        if (currentSlide === 0) return;

        currentSlide--;
        localStorage.setItem("lastSlide", currentSlide);
        showSlide(currentSlide);
    }

    document.querySelectorAll(".Next").forEach(btn => {
        btn.addEventListener("click", nextSlide);
    });

    document.querySelectorAll(".Prev").forEach(btn => {
        btn.addEventListener("click", prevSlide);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight") nextSlide();
        else if (event.key === "ArrowLeft") prevSlide();
    });

    const yesBtn = document.getElementById("yessbtn");
    if (yesBtn) {
        yesBtn.addEventListener("click", function () {
            nextSlide();
        });
    }

    // 🌸 NAV BAR FIX (smooth EVERY click)
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        if (!href || href.startsWith("#")) return;

        e.preventDefault();

        if (overlay) overlay.classList.add("active");

        setTimeout(() => {
            window.location.href = href;
        }, 600);
    });
});
    showSlide(currentSlide);
});