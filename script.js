const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnim() {
    var tl = gsap.timeline();

    tl.from("#nav", {
        y: '-10',
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut
    })

        .to(".boundingelem", {
            y: '0',
            duration: 2,
            delay: -1,
            ease: Expo.easeInOut,
            stagger: 0.2
        })
        .from("#herofooter", {
            y: 0,
            opacity: 0,
            duration: 1.5,
            delay: -1,
            ease: Expo.easeInOut
        })
}

var timeout;

function circleChaptakaro() {

    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;


    window.addEventListener("mousemove", function (dets) {

        xscale = gsap.utils.clamp(0.8, 1.2, dets.clientX - xprev);
        yscale = gsap.utils.clamp(0.8, 1.2, dets.clientY - yprev);

        xprev = dets.clientX;
        yprev = dets.clientY;

        circleMousefollower(xscale, yscale);

        timeout = setTimeout(function () {
            document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1,1)`;
        }, 100);

    });
}

function circleMousefollower(xscale, yscale) {
    window.addEventListener("mousemove", function (dets) {

        let scrollTop = scroll.scroll.instance.scroll.y;
        document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale} , ${yscale})`

    })
}

circleMousefollower();
firstPageAnim();
circleChaptakaro();


document.querySelectorAll(".elem").forEach(function (elem) {
    let img = elem.querySelector("img");

    elem.addEventListener("mousemove", function (details) {
        let rect = elem.getBoundingClientRect();

        gsap.to(img, {
            opacity: 1,
            x: details.clientX - rect.left,
            y: details.clientY - rect.top,
            ease: "power1.out",
            duration: 0.2
        });
    });

    elem.addEventListener("mouseleave", function () {
        gsap.to(img, {
            opacity: 0,
            duration: 0.3
        });
    });
});

