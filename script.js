/* =====================================
   导航栏滚动效果
===================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =====================================
   滚动出现动画
===================================== */

const elements = document.querySelectorAll(
    ".section-title, " +
    ".feature-card, " +
    ".category-card, " +
    ".landscape-card, " +
    ".timeline-item, " +
    ".featured-container, " +
    ".about-section"
);


elements.forEach(element => {

    element.classList.add("reveal");

});


const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }
);


elements.forEach(element => {

    observer.observe(element);

});


/* =====================================
   手机端菜单
===================================== */

const menuButton =
    document.querySelector(".menu-btn");

const nav =
    document.querySelector("nav");


menuButton.addEventListener("click", () => {

    if (nav.style.display === "flex") {

        nav.style.display = "none";

    } else {

        nav.style.display = "flex";

        nav.style.flexDirection = "column";

        nav.style.position = "absolute";

        nav.style.top = "72px";

        nav.style.left = "0";

        nav.style.width = "100%";

        nav.style.padding = "30px";

        nav.style.background =
            "rgba(42,34,27,0.97)";

        nav.style.gap = "20px";

    }

});


/* =====================================
   精选按钮
===================================== */

const featuredButton =
    document.querySelector(".featured-text button");


featuredButton.addEventListener("click", () => {

    alert(
        "陕西文化专题正在建设中，敬请期待。"
    );

});