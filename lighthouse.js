/*
 * Lighthouse score panel.
 *
 * Each case-study page carries its scores in:
 *   <script type="application/json" id="lighthouse-data"> ... </script>
 * and an empty <section data-lh hidden> where the gauges are drawn.
 *
 * The section stays hidden until at least one strategy has all four
 * category scores filled in, so a page never ships blank gauges.
 */
(function () {
    var section = document.querySelector("[data-lh]");
    var source = document.getElementById("lighthouse-data");
    if (!section || !source) return;

    var data;
    try {
        data = JSON.parse(source.textContent);
    } catch (e) {
        return;
    }

    var CATEGORIES = [
        ["performance", "Performance"],
        ["accessibility", "Accessibility"],
        ["bestPractices", "Best Practices"],
        ["seo", "SEO"]
    ];
    var VITALS = [
        ["fcp", "First Contentful Paint"],
        ["lcp", "Largest Contentful Paint"],
        ["tbt", "Total Blocking Time"],
        ["cls", "Cumulative Layout Shift"],
        ["si", "Speed Index"]
    ];
    var CIRCUMFERENCE = 2 * Math.PI * 45;

    function isComplete(run) {
        return run && CATEGORIES.every(function (c) {
            return typeof run[c[0]] === "number";
        });
    }

    function band(score) {
        if (score >= 90) return "good";
        if (score >= 50) return "average";
        return "poor";
    }

    function gauge(score, label) {
        var offset = CIRCUMFERENCE * (1 - score / 100);
        return '<div class="lh-gauge lh-' + band(score) + '" role="img" aria-label="' + label + ': ' + score + ' out of 100">' +
            '<svg viewBox="0 0 100 100" aria-hidden="true">' +
            '<circle class="lh-track" cx="50" cy="50" r="45"></circle>' +
            '<circle class="lh-fill" cx="50" cy="50" r="45" ' +
            'stroke-dasharray="' + CIRCUMFERENCE.toFixed(2) + '" ' +
            'stroke-dashoffset="' + CIRCUMFERENCE.toFixed(2) + '" ' +
            'data-offset="' + offset.toFixed(2) + '"></circle>' +
            '</svg>' +
            '<strong>' + score + '</strong>' +
            '<span>' + label + '</span>' +
            '</div>';
    }

    function panel(run) {
        var html = '<div class="lh-gauges">';
        CATEGORIES.forEach(function (c) { html += gauge(run[c[0]], c[1]); });
        html += '</div>';

        var vitals = VITALS.filter(function (v) { return run[v[0]]; });
        if (vitals.length) {
            html += '<dl class="lh-vitals">';
            vitals.forEach(function (v) {
                html += '<div><dt>' + v[1] + '</dt><dd>' + run[v[0]] + '</dd></div>';
            });
            html += '</dl>';
        }
        return html;
    }

    var strategies = ["mobile", "desktop"].filter(function (s) { return isComplete(data[s]); });
    if (!strategies.length) return;

    var body = section.querySelector(".lh-body");
    var tabs = section.querySelector(".lh-tabs");
    var dateEl = section.querySelector("[data-lh-date]");
    var dateLine = section.querySelector(".lh-date");
    if (dateEl && data.tested) {
        dateEl.textContent = data.tested;
    } else if (dateLine) {
        dateLine.hidden = true;
    }

    function animate() {
        body.querySelectorAll(".lh-fill").forEach(function (c) {
            // next frame so the transition runs from empty to the score
            requestAnimationFrame(function () {
                c.style.strokeDashoffset = c.getAttribute("data-offset");
            });
        });
    }

    function show(strategy) {
        body.innerHTML = panel(data[strategy]);
        tabs.querySelectorAll("button").forEach(function (b) {
            var on = b.getAttribute("data-strategy") === strategy;
            b.classList.toggle("active", on);
            b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        if (section.classList.contains("lh-visible")) animate();
    }

    tabs.querySelectorAll("button").forEach(function (b) {
        var s = b.getAttribute("data-strategy");
        if (strategies.indexOf(s) === -1) {
            b.hidden = true;
        } else {
            b.addEventListener("click", function () { show(s); });
        }
    });
    if (strategies.length < 2) tabs.hidden = true;

    section.hidden = false;
    show(strategies[0]);

    if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) {
                section.classList.add("lh-visible");
                animate();
                io.disconnect();
            }
        }, { threshold: 0.3 });
        io.observe(section);
    } else {
        section.classList.add("lh-visible");
        animate();
    }
})();
