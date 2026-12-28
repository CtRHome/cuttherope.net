
function checkMusic() {
    var music1 = $("#ringtone_main_theme")[0];
    var music2 = $("#ringtone_level_theme")[1];
    var music3 = $("#ringtone_movie_theme")[2];

    if (music1 != null && music1 == "stop") {
        $("#play_main_theme").addClass('ringtone-pause');
        document.getElementById('ringtone_main_theme').pause();
    }
    if (music2 != null && music2 == "stop") {
        $("#play_main_theme").addClass('ringtone-pause');
        document.getElementById('ringtone_main_theme').pause();
    }
    if (music3 != null && music3 == "stop") {
        $("#play_main_theme").addClass('ringtone-pause');
        document.getElementById('ringtone_main_theme').pause();
    }
}

function doPlay(id, btnId){
    var e = document.getElementById(id);
    var paused = e.paused;
    $(".player").each(function (i,v) { v.pause(); });
    if (paused) e.play();
}

function setPause(elem){
    if (elem.hasClass('ringtone-play')){
        elem.removeClass('ringtone-play').addClass('ringtone-pause');
    }
}

function setPlay(elem){
    if (elem.hasClass('ringtone-pause')){
        elem.addClass('ringtone-play').removeClass('ringtone-pause');
    }
}

function bindCodeCheck() {
    var input = $('#code-text'),
        button = input.parent().find('button');
    button.on('click', doCodeCheck);
    input.on('keyup', function(e) {
        if (e.keyCode === 13) doCodeCheck();
    });
}

function doCodeCheck() {
    var text = $('#code-text').val();
    $('body').removeClass('incorrect').removeClass('correct');
    if (MD5(text.toLowerCase()) === '13583b155536098b98df417e469fcc53') {
        $('body').addClass('correct');
        setTimeout(function() {
            set_cookie('access', 1, 2020, 1, 1, '/');
            location.href = 'site.html';
        }, 500);
    } else {
        $('body').addClass('incorrect');
        setTimeout(function() {
            $('body').removeClass('incorrect');
        }, 3000);
    }
}

function set_cookie(name, value, exp_y, exp_m, exp_d, path, domain, secure) {
    var cookie_string = name + "=" + escape(value);
    if (exp_y) {
        var expires = new Date(exp_y, exp_m, exp_d);
        cookie_string += "; expires=" + expires.toGMTString();
    }
    if (path) cookie_string += "; path=" + escape(path);
    if (domain) cookie_string += "; domain=" + escape(domain);
    if (secure) cookie_string += "; secure";
    document.cookie = cookie_string;
}

function get_cookie(cookie_name) {
    var results = document.cookie.match('(^|;) ?' + cookie_name + '=([^;]*)(;|$)');
    if (results)
        return (unescape(results[2]));
    else
        return null;
}

function remove_cookie(name){
    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/';
}

function checkAccess() {
    if (!location.href.match(/site.html/i)) {
        if (get_cookie('access')) {
            location.href = 'site.html';
        }
    }
}

checkAccess();

$(function() {
    $('audio').each(function(){
        this.volume = 1;
    });

    checkMusic();
    $("#play_main_theme" ).click(function() { doPlay('ringtone_main_theme' );
    });
    $("#play_level_theme").click(function() { doPlay('ringtone_level_theme');
    });
    $("#play_movie_theme").click(function() { doPlay('ringtone_movie_theme');
    });

    var binders = {
        "#ringtone_main_theme" : "#play_main_theme",
        "#ringtone_level_theme": "#play_level_theme",
        "#ringtone_movie_theme": "#play_movie_theme"
    };

    for (key in binders) {
        if (binders.hasOwnProperty(key)) {
            (function(k) {
                $(k).bind('play', function() {
                    setPause($(binders[k]))
                });
                $(k).bind('ended pause', function(){
                    setPlay($(binders[k]));
                });
            })(key)
        }
    }
    
    bindCodeCheck();

    $('#select-wallpaper').bind('change', function() {
        var wp = parseInt(this.options[this.selectedIndex].value);
        switch (wp) {
            case 1:
                location.href = 'media/wallpapers/cuttherope_wallpaper_iphone.jpg';
                break;
            case 2:
                location.href = 'media/wallpapers/cuttherope_wallpaper_iPhone4.jpg';
                break;
            case 3:
                location.href = 'media/wallpapers/cuttherope_wallpaper_Retina_iphone.jpg';
                break;
            case 4:
                location.href = 'media/wallpapers/cuttherope_wallpaper_iPad.jpg';
                break;
            case 5:
                location.href = 'media/wallpapers/cuttherope_wallpaper_iPad_Retina.jpg';
                break;
            default:
                return false;
        }
    });

    // Device detection
    var device;
    if(navigator.userAgent.match(/Android/i)) {
        device = 'android';
        linkFree = 'https://web.archive.org/web/20130329031433if_/https://play.google.com/store/apps/details?id=com.zeptolab.monsters.paid.google';
    } else if(navigator.userAgent.match(/iPad/i)) {
        device = 'ipad';
        linkFree = 'https://web.archive.org/web/20130104194837if_/https://itunes.apple.com/app/id569186207';
    } else if(navigator.userAgent.match(/iPhone/i)) {
        device = 'iphone';
        linkFree = 'https://web.archive.org/web/20130104194812if_/https://itunes.apple.com/app/id569185650';
    } else {
        linkFree = 'http://puddingmonsters.com/';
        device = 'other-device';
    }
    //console.log(linkFree);
    $('#get-free-btn').attr('href', linkFree);
    $('body').addClass(device);

    //hide urlbar
    window.addEventListener("load", function() {
        setTimeout(hideURLbar, 0);
    }, false);

    function hideURLbar() {
        window.scrollTo(0, 1);
    };
});

// http://webdesignerwall.com/tutorials/iphone-safari-viewport-scaling-bug
//$(function() {
//    var addEvent = 'addEventListener',
//        type = 'gesturestart',
//        qsa = 'querySelectorAll',
//        scales = [1, 1],
//        meta = qsa in doc ? doc[qsa]('meta[name=viewport]') : [];
//
//    function fix() {
//        meta.content = 'width=device-width,minimum-scale=' + scales[0] + ',maximum-scale=' + scales[1];
//        doc.removeEventListener(type, fix, true);
//    }
//
//    if ((meta = meta[meta.length - 1]) && addEvent in doc) {
//        fix();
//        scales = [.25, 1.6];
//        doc[addEvent](type, fix, true);
//    }
//});

//var scroller = false;