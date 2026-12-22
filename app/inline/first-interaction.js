// Inlined into <head> by nuxt.config.ts.
//
// Runs callbacks once the visitor does something for the first time (tap, scroll, key, mouse move).
// Third-party tracking and the home page video wait for this, so they never compete with the first paint.
(function () {
    var EVENTS = ['pointerdown', 'touchstart', 'keydown', 'pointermove', 'wheel', 'scroll'];
    var callbacks = [];
    var done = false;

    function fire() {
        if (done) return;
        done = true;
        EVENTS.forEach(function (name) {
            window.removeEventListener(name, fire, true);
        });
        callbacks.splice(0).forEach(function (callback) {
            callback();
        });
    }

    EVENTS.forEach(function (name) {
        window.addEventListener(name, fire, { capture: true, passive: true });
    });

    window.__onFirstInteraction = function (callback) {
        if (done) callback();
        else callbacks.push(callback);
    };
})();
