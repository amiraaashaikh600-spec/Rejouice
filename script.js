document.addEventListener("DOMContentLoaded", () => {

  function loader() {
    var tl = gsap.timeline();
    tl.from(".loader span", {
      x: 100,
      duration: 1.2,
      stagger: 0.03,
      delay: 0.1
    });
    tl.to(".loader span", {
      x: -100,
      duration: 0.6,
      opacity: 0,
      stagger: 0.03
    });
    tl.to(".loader", {
      duration: 0.5,
      opacity: 0,
      display: "none"
    });
    tl.from(".page1 .inner-content h1 span", {
      y: 60,
      duration: 0.5,
      delay: -0.3,
      stagger: 0.05
    });
  }

  function crsrAnim() {
    const cursor = document.querySelector(".cursor");
    const innerContent = document.querySelector(".inner-content");

    innerContent.addEventListener("mousemove", (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
      });
    });

    innerContent.addEventListener("mouseenter", () => {
      gsap.to(cursor, { scale: 1, opacity: 1 });
    });
    innerContent.addEventListener("mouseleave", () => {
      gsap.to(cursor, { scale: 0, opacity: 0 });
    });
  }

  function loco() {
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
      el: document.querySelector(".main"),
      smooth: true
    });

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(".main", {
      scrollTop(value) {
        return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
      pinType: document.querySelector(".main").style.transform ? "transform" : "fixed"
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();
  }

  function page2TopAnim() {
    gsap.from(".first-text h3, .second-text h3", {
      y: 60,
      scrollTrigger: {
        scroller: ".main",
        trigger: ".first-text h3,.second-text h3",
        start: "top 100%",
        end: "top 98%",
        scrub: 1
      }
    });
    gsap.to(".page2-top-border", {
      width: "94vw",
      scrollTrigger: {
        scroller: ".main",
        trigger: ".page2-top-border",
        start: "top 92%",
        end: "top 89%",
        scrub: 1
      }
    });
    gsap.from(".page2 .page2-bottom .btm-text h2 .up span", {
      y: 200,
      scrollTrigger: {
        scroller: ".main",
        trigger: ".page2 .page2-bottom .btm-text h2 .up span",
        start: "top 103%",
        end: "top 98%",
        scrub: 2,
        stagger: 0.1
      }
    });
  }

  function page4Anim() {
    const videos = document.querySelectorAll('.page4 .page4-video .item video');

    videos.forEach((video) => {
      video.addEventListener('mouseenter', () => video.play());
      video.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
      });
    });
  }

  function page5TopAnim() {
    gsap.from(".page5 .page5-top .top-text h3", {
      y: 60,
      scrollTrigger: {
        scroller: ".main",
        trigger: ".page5 .page5-top .top-text h3",
        start: "top 100%",
        end: "top 95%",
        scrub: 1
      }
    });
    gsap.to(".page5-top-border", {
      width: "94vw",
      scrollTrigger: {
        scroller: ".main",
        trigger: ".page5-top-border",
        start: "top 85%",
        end: "top 80%",
        scrub: 1
      }
    });
    gsap.from(".page5 .page5-bottom .btm-text h2 .up span", {
      y: 200,
      scrollTrigger: {
        scroller: ".main",
        trigger: ".page5 .page5-bottom .btm-text h2 .up span",
        start: "top 105%",
        end: "top 99%",
        scrub: 2,
        stagger: 0.1
      }
    });
  }

  function menuAnim() {
    const menuBtn = document.querySelector('.page1 .inner-content nav #menu');
    const menu = document.querySelector('.page1 .menu');
    const closeBtn = document.querySelector('.page1 .menu .menu-header #close');
    const video = document.querySelector('.page1 .menu .menu-sec .vid video');
    const playReel = document.querySelector('.page1 .menu .menu-sec .vid .play');
    const smallLinks = document.querySelector('.page1 .menu .small-links');
    const Links = document.querySelectorAll('.page1 .menu .menu-sec .links h3 , .page1 .menu .menu-sec .links button');
    const border = document.querySelector('.page1 .menu .menu-border');

    menuBtn.addEventListener('click', () => {
      menu.classList.add('active');
      gsap.from(video, { scale: 0.1, duration: 1 });
      gsap.from(playReel, { y: -100, duration: 1.1 });
      gsap.from(smallLinks, { x: 200, duration: 2 });
      gsap.from(Links, { y: 100, duration: 0.7, stagger: 0.1 });
      gsap.to(border, { width: "95vw", duration: 1.5 });
    });

    closeBtn.addEventListener('click', () => menu.classList.remove('active'));
  }

  // function swiperInit() {
  //   var swiper = new Swiper(".mySwiper", {
  //     slidesPerView: 5,
  //     spaceBetween: 10,
  //     loop: true,
  //     autoplay: {
  //       delay: 1000,
  //       disableOnInteraction: false,
  //     },
  //   });
  // }
 
  function swiperInit() {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    spaceBetween: 20,
    loop: true,
    freeMode: true,
    speed: 100,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
  });
}


  function page3TextAnim() {
    gsap.from('.page3 .page3-text h1', {
      y: 100,
      opacity: 0,
      scrollTrigger: {
        scroller: '.main',
        trigger: '.page3 .page3-text h1',
        start: 'top 80%',
        end: 'top 68%',
        scrub: 1
      }
    });
  }

  // Call all functions
  loader();
  crsrAnim();
  loco();
  page2TopAnim();
  page3TextAnim();
  page4Anim();
  page5TopAnim();
  menuAnim();
  swiperInit();

});



