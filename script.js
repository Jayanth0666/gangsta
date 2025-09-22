//the transition for hero section black to hero
Shery.imageEffect("#back", {
  style: 5,
  
  config: {
    uFrequencyX: { value: 100, range: [0, 100] },
    uFrequencyY: { value: 44.86, range: [0, 100] },
    uFrequencyZ: { value: 100, range: [0, 100] },
    uTime: { value: 37.14299999999965 },"a":{"value":0,"range":[0,30]},"b":{"value":-1,"range":[-1,1]},"zindex":{"value":-9996999,"range":[-9999999,9999999]},"aspect":{"value":1.6},"ignoreShapeAspect":{"value":true},"shapePosition":{"value":{"x":0,"y":0}},"shapeScale":{"value":{"x":0.5,"y":0.5}},"shapeEdgeSoftness":{"value":0,"range":[0,0.5]},"shapeRadius":{"value":0,"range":[0,2]},"currentScroll":{"value":0.0042944385737721785},"scrollLerp":{"value":0.07},"gooey":{"value":false},"infiniteGooey":{"value":false},"growSize":{"value":4,"range":[1,15]},"durationOut":{"value":1,"range":[0.1,5]},"durationIn":{"value":1.5,"range":[0.1,5]},"displaceAmount":{"value":0.5},"masker":{"value":false},"maskVal":{"value":1,"range":[1,5]},"scrollType":{"value":0},"geoVertex":{"range":[1,64],"value":1},"noEffectGooey":{"value":true},"onMouse":{"value":0},"noise_speed":{"value":0.2,"range":[0,10]},"metaball":{"value":0.2,"range":[0,2]},"discard_threshold":{"value":0.5,"range":[0,1]},"antialias_threshold":{"value":0.002,"range":[0,0.1]},"noise_height":{"value":0.5,"range":[0,2]},"noise_scale":{"value":10,"range":[0,100]},"uFrequencyX":{"value":100,"range":[0,100]},"uFrequencyY":{"value":44.86,"range":[0,100]},"uFrequencyZ":{"value":100,"range":[0,100]},"uTime":{"value":37.14299999999965}
  },
});

//hamburger menu

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("show");
});


  // Add hover animation with GSAP
  document.querySelectorAll(".word span").forEach(letter => {
    letter.style.display = "inline-block"; // allow transform
    letter.style.transition = "color 0.2s"; // optional color change

    letter.addEventListener("mouseenter", () => {
      gsap.to(letter, {
        scale: 1.6,
        duration: 0.3,
        ease: "back.out(2)"
      });
    });

    letter.addEventListener("mouseleave", () => {
      gsap.to(letter, {
        scale: 1,
        duration: 0.3,
        ease: "back.in(2)"
      });
    });
  });


window.addEventListener("load", () => {
    // Wait 2.5s loader animation
    setTimeout(() => {
        const loader = document.getElementById("loader");
        const main = document.getElementById("main");

        // Fade out loader
        loader.style.opacity = 0;
        loader.style.transition = "opacity 0.5s ease";

        // After fade out, hide loader completely
        setTimeout(() => {
            loader.style.display = "none";
            main.classList.add("show");

            // Animate hero text staggered
            const heroElems = document.querySelectorAll("#heroleft .elem h1");
            heroElems.forEach((el, i) => {
                el.style.opacity = "0";
                el.style.animation = `fadeIn 1s ease forwards ${i * 0.8}s`;
            });

            // Animate button after last heading
            const heroBtn = document.querySelector("#heroleft button");
            heroBtn.style.opacity = "0";
            heroBtn.style.animation = `fadeInUp 1s ease forwards ${(heroElems.length * 0.35) }s`;

            // Animate paragraphs staggered
            const paras = document.querySelectorAll("#heroright p");
            paras.forEach((p, i) => {
                p.style.opacity = "0";
                p.style.animation = `fadeInLeft 1s ease forwards ${(heroElems.length * 0.45) }s`;
            });

// Animate paragraphs staggered
            const para = document.querySelectorAll("#heroright p");
            para.forEach((p, i) => {
                p.style.opacity = "0";
                p.style.animation = `fadeInUp 1s ease forwards ${(heroElems.length * 0.45) }s`;
            });

        }, 500);

    }, 10); // loader visible for 2.5s


});

