document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);

  const leftHand = document.querySelector(".left");
  const rightHand = document.querySelector(".right");
  const mainText = document.querySelector(".main-text");

  gsap.set(mainText, {scale: 0})

  const initialTl = gsap.timeline({});

  initialTl.from(leftHand, {
    xPercent: -20,
    duration: 1,
    opacity: 0,
    ease: "circ",
  }).from(rightHand, {
    xPercent: 20,
    duration: 1,
    opacity: 0,
    ease: "circ",
  }, "<")

  const scrollTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".main-section",
        scrub: true,
        //start: "top 50%",
        //end: 'bottom 50%+=100px',
        pin: true
      }
  }).to(leftHand, {
    x: -400,
    y: 100,
  }).to(rightHand, {
    x: 400,
    y: -100,
    rotate: 5,
  },"<")
  .to(mainText, {
    scale: 1,
    duration: 0.2,
  }, "<")
});
