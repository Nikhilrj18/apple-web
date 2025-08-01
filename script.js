gsap.from("nav", {
  opacity: 0,
  y: -50,
  duration: 1,
  stagger: 1,
});

gsap
  .timeline({
    scrollTrigger: {
      trigger: ".page1",
      start: "70% 50%",
      end: "100% 0%",
      scrub: 1,
      // markers : true,
    },
  })
  .to(".iphone-3d", {
    top: "100%",
    left: "700px",
    cameraOrbit: "160deg 90deg",
  });

gsap
  .timeline({
    scrollTrigger: {
      trigger: ".page2",
      start: "45% 50%",
      end: "100% 0%",
      scrub: 1,
      // markers : true,
    },
  })
  .to(".iphone-3d", {
    top: "230%",
    left: "30px",
    cameraOrbit: "370deg 90deg",
  });

gsap.from(".page2 p ", {
  y: 50,

  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".page2",
    scroller: "body",
    start: "top 40%",
    end: "top 20%",
    // markers: true,
    scrub: 1,
  },
});
gsap.from(".page2 button ", {
  y: 50,

  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".page2",
    scroller: "body",
    start: "top 40%",
    end: "top 20%",
    // markers: true,
    scrub: 1,
  },
});
gsap.from(".page3 p", {
  y: 50,

  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".page3",
    scroller: "body",
    start: "top 40%",
    end: "top 20%",
    // markers : true,
    scrub: 1,
  },
});

gsap.from(".page4 img", {
  x: 1600,
  x: -1500,
  duration: 10,
  yoyo: 1,
  delay: 0.5,
  repeat: -1,
  scrollTrigger: {
    trigger: ".page3",
    scroller: "body",
    // markers : true,
    start: "top 10%",

    // pin : true,
  },
});

gsap.from(".page4 .text", {
  x: -50,

stagger: 1,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".page4",
    scroller: "body",
    start: "top 40%",
    end: "top 20%",
    // markers : true,
    scrub: 1,
  },
});

const lenis = new Lenis();

lenis.on("scroll", (e) => {
  console.log(e);
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);
