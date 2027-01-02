(() => {
    const THRESHOLD = 100;

    let initialX = null;
    let initialY = null;

    function onTouchStart(e) {
        // propagate up, outside elements won't catch post
        const element = e.target.closest?.("[data-swipe]");
        console.log(element);
        initialX = e.touches[0].clientX;
        initialY = e.touches[0].clientY;
        console.log('touchStart', initialX, initialY);
    }

    function onTouchEnd(e) {
        const clientX = e.changedTouches?.[0].clientX;
        const direction = initialX < clientX // true = ltr
        const diffX = Math.abs(clientX - initialX)

        if (diffX >= THRESHOLD) {
            console.log('opening')
            open(direction ? '.next-post' : '.previous-post')
        }

    }

    function open(selector) {
        const link = document.querySelector(`${selector} a.view-mode`);
        if (link?.checkVisibility()) link.click();
    }

    window.addEventListener("touchstart", onTouchStart);
    window.addEventListener("touchend", onTouchEnd);
})();
