if (location.href.match(/cuttherope/i)) {
    /* Google Analytics */
    var googleAnalyticsAccount;
    if (location.href.match(/cuttherope.ie/i)) {
        googleAnalyticsAccount = 'UA-28200064-1';
    } else {
        googleAnalyticsAccount = 'UA-26679617-8';
    }
    var _gaq=[['_setAccount',googleAnalyticsAccount],['_trackPageview']];
    (function(d,t){var g=d.createElement(t),s=d.getElementsByTagName(t)[0];
    g.src=('https:'==location.protocol?'//ssl':'//www')+'.google-analytics.com/ga.js';
    s.parentNode.insertBefore(g,s)}(document,'script'));
    /* Google Analytics */

    /* Yandex.Metrika */
    function yandexMetrikaGo() {
        if (location.href.match(/cuttherope.ie/i)) {
            w.yaCounter20276995 = new Ya.Metrika({id:20276995,
                    webvisor:true,
                    clickmap:true,
                    trackLinks:true,
                    accurateTrackBounce:true});
        } else {
            w.yaCounter20276953 = new Ya.Metrika({id:20276953,
                    webvisor:true,
                    clickmap:true,
                    trackLinks:true});
        }
    }

    (function (d, w, c) {
        (w[c] = w[c] || []).push(function() {
            try {
                yandexMetrikaGo();
            } catch(e) { }
        });

        var n = d.getElementsByTagName("script")[0],
            s = d.createElement("script"),
            f = function () { n.parentNode.insertBefore(s, n); };
        s.type = "text/javascript";
        s.async = true;
        s.src = (d.location.protocol == "https:" ? "https:" : "http:") + "//mc.yandex.ru/metrika/watch.js";

        if (w.opera == "[object Opera]") {
            d.addEventListener("DOMContentLoaded", f, false);
        } else { f(); }
    })(document, window, "yandex_metrika_callbacks");
    /* Yandex.Metrika */
}
