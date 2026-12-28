/* Mobile detection */

var normal_version = true,
    block = '';
/*
if(navigator.userAgent.match(/Android/i)) {
    normal_version = false;
    block = "<p>Android!</p>";
}

if(navigator.userAgent.match(/iPad/i)) {
    normal_version = false;
    block = "<p>iPad!</p>";
}
if(navigator.userAgent.match(/iPhone/i)) {
    normal_version = false;
    block = "<p>iPhone!</p>";
}

if(!normal_version) {
    var b = document.getElementById('game_top');
    b.insertAdjacentHTML("beforebegin", block);
    b.outerHTML = '';
    b = document.getElementById('newcartoon');
    b.outerHTML = '';
    b = document.getElementsByClassName('magasin')[0];
    b.outerHTML = '';
}
*/

var col_li = $("#slides>ul li").length;
var socialFixed = function () {
    $(function () {
        var offset = $(".hd #social").offset();
        if (offset != null) {
            $(window).scroll(function () {
                if ($(window).scrollTop() > offset.top) {
                    $(".hd #social").stop().animate({
                        top: $(window).scrollTop() - offset.top + 53
                    });
                } else {
                    $(".hd #social").stop().animate({top: 53});
                }
                ;
            });
        }
    });
    //$("#fixed").css("visibility","visible");
}

// hd, sd
var change = function (type, obj) {
    if ($(obj).hasClass('open')) {
        return false;
    } else if (type == 'sd') {
        //$('.loading').fadeIn(500);
        setTimeout(function () {
            $('body').removeClass('hd').addClass('sd');
            $('#game_content .hd').removeClass('open');
            $('#game_content .sd').addClass('open');
            $('#social').css({left: 585, top: 10});
            //$('.loading').fadeOut(1000);
        }, 500);
    } else if (type == 'hd') {
        //$('.loading').fadeIn(500);
        setTimeout(function () {
            $('body').removeClass('sd').addClass('hd');
            $('#game_content .sd').removeClass('open');
            $('#game_content .hd').addClass('open');
            $('#social').css({left: 5, top: 53});
            //$('.loading').fadeOut(1000);
            socialFixed();
        }, 500);
    }

    return false;
}

function checkMail() {
    var elem = $("#subscribed input");
    if (elem.val().length != 0) {
        var email = elem.val().replace(/^\s+|\s+$/g, '');
        if ((/^([a-z0-9_\-]+\.)*[a-z0-9_\-]+@([a-z0-9][a-z0-9\-]*[a-z0-9]\.)+[a-z]{2,4}$/i).test(email)) {
            $("#subscribed .result_on").css("display", "block");
            $("#subscribed .result_off").css("display", "none");
            elem.removeClass("error");
        }
        else {
            $("#subscribed .result_off").css("display", "block");
            elem.addClass("error")
        }
    } else {
        $("#subscribed .result_off").css("display", "none");
        elem.removeClass("error");
    }
}

function updateHTML(elmId, value) {
    document.getElementById(elmId).innerHTML = value;
}

// Loads the selected video into the player.
function loadVideo() {
    var selectBox = document.getElementById("videoSelection");
    var videoID = selectBox.options[selectBox.selectedIndex].value

    if (ytplayer) {
        ytplayer.loadVideoById(videoID);
    }
}

// This function is called when an error is thrown by the player
function onPlayerError(errorCode) {
    alert("An error occured of type:" + errorCode);
}

function onPlayerStateChange(newState) {
/* 
    newState:
   -1 (unstarted)
    0 (ended)
    1 (playing)
    2 (paused)
    3 (buffering)
    5 (video cued).
*/
    if (newState.data == 0) {
        window.videoIsPlaying = false;
        setLastPlayed();
        var sel  = $("#slides").find(".selected");
        setSeen(getLink(sel));
        var next = sel.next();
        if (next[0]) {
            window.tout = setTimeout(function () {
                maybeScrollToVid(sel.next());
                click_vid(sel.next().find("a"));
                play_video();
            }, 3000);
        } else {
            $("#replay_li").removeClass("hide_btn");
        }
        showBtns();
        $("#play_li").addClass("hide_btn");
        $("#replay_li").removeClass("hide_btn");
        $("#play").css("display", "block");
        $("#videoblock img").css("display", "block");
        clearTimeout(window.pauseGameTimeout);
    } else if (newState.data == 1) {
        window.videoIsPlaying = true;
        var gameTimeout = function () {
            if (ZeptoLab && ZeptoLab.ctr) {
                ZeptoLab.ctr.pauseGame();
            }
        };
        gameTimeout();
        window.pauseGameTimeout = setTimeout(gameTimeout, 500);
        clearTimeout(window.pauseGameTimeoutCartoon);

        var GArea = $('#gameArea');
        if (!GArea.data('binded')) {
            GArea.data('binded', true);
            GArea.on('click', pauseVideo);
        }
    } else if (newState.data > 1) {
        window.videoIsPlaying = false;
        clearTimeout(window.pauseGameTimeout);
    }
}

function fixReplay(){
    var sel  = $("#slides").find(".selected");
    var next = sel.next();

    if (next[0]) {
        $("#replay_btn").addClass("replay_btn_p")
        $("#replay_btn").removeClass("replay_btn")
    } else {
        $("#replay_btn").removeClass("replay_btn_p")
        $("#replay_btn").addClass("replay_btn")
    }
}

function hideBtns() {
    $(".control-btn-item").addClass("hide_btn");
}

function showBtns() {
    fixReplay();
    var next = $("#slides").find(".selected").next();
    var prev = $("#slides").find(".selected").prev();
    if (next[0]) $("#play_next_li").removeClass("hide_btn");
    if (prev[0]) $("#play_prev_li").removeClass("hide_btn");
    if (next[0]) $("#play_li").removeClass("hide_btn");
    if (!next[0]) $("#replay_li").removeClass("hide_btn");
}

function redrawBtns(){ hideBtns(); showBtns(); }

function playFirst() {
    click_vid($("#slides").find("a").first());
    play_video();
}

function replay() {
    if ($('#slides').find('.selected').next()[0]) {
        play_video();
    } else {
        var first = $("#slides li").first();
        $("#slides").mCustomScrollbar("scrollTo", "left");
        click_vid(first.find("a"));
        play_video();
    }
}

function playNext() {
    click_vid($('#slides').find('.selected').next().find("a"));
    $("#slides").mCustomScrollbar("scrollTo", "selected")
    play_video();
    return false;
}

function playPrev() {
    click_vid($('#slides').find('.selected').prev().find("a"));
    $("#slides").mCustomScrollbar("scrollTo", "selected")
    play_video();
    return false;
}

// 2. This code loads the IFrame Player API code asynchronously.
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// 3. This function creates an <iframe> (and YouTube player)
//    after the API code downloads.
var ytplayer;
function onYouTubeIframeAPIReady() {

    if (YT && YT.embed_template) {
        YT.embed_template = "\u003ciframe width=\"425\" height=\"344\" src=\"\" frameborder=\"0\" allowfullscreen webkitallowfullscreen mozallowfullscreen\u003e\u003c\/iframe\u003e";
    }

    var videoId = $("#slides .active").parent().attr("href");

    ytplayer = new YT.Player('videoDiv', {
        height: '353',
        width: '627',
        videoId: videoId,
        playerVars: { 'autoplay': 0, 'html5': 1, 'fs': 1 },
        events: { 'onStateChange': onPlayerStateChange }
    });
    window.tout = setTimeout(doplay_videofile, 3000);
}

function doplay_videofile() {
    if (ytplayer.loadVideoById) {
        if (getNewVideo().length && window.location.hash == "#newcartoon") {
            maybeScrollToVid(getNewVideo());
            click_vid(getNewVideo().find("a").first());
        } else {
            click_vid(getLastPlayed().find("a").first());
        }
        //play_video();
    } else {
        window.tout = setTimeout(doplay_videofile, 3000);
    }
}

function setVideoVolume() {
    var volume = parseInt(document.getElementById("volumeSetting").value);
    if (isNaN(volume) || volume < 0 || volume > 100) {
        alert("Please enter a valid volume between 0 and 100.");
    }
    else if (ytplayer) {
        ytplayer.setVolume(volume);
    }
}

function playVideo() {
    if (ytplayer) {
        // clearTimeout(window.tout);
        ytplayer.playVideo();
    }
}

function pauseVideo() {
    if (ytplayer) {
        ytplayer.pauseVideo();
    }
}

function muteVideo() {
    if (ytplayer) {
        ytplayer.mute();
    }
}

function unMuteVideo() {
    if (ytplayer) {
        ytplayer.unMute();
    }
}

function play_video(par) {
    // console.log(par);
    var videoID = $("#slides .active").parent().attr("href");
    clearTimeout(window.tout);
    if (videoID == "") return;
    hideBtns();
    par = par || "hide"
    if (ytplayer) {
        ytplayer.loadVideoById(videoID);
    }
    if (par == "hide") {
        $("#play").css("display", "none");
        $("#videoblock img").css("display", "none");
    }
    //return false;
}

function maybeScrollToVid(li){
    var lis = $(".slides").find("li");
    var ind = lis.index(li);
    $("#slides").mCustomScrollbar("scrollTo", "li:eq(" + ind + ")")
}

function click_vid(elem) {
//alert("click_vid_prev");
    if (elem.find(".active").lengtn != 0) {
        $("#slides .active").remove();
        $("#slides .selected").removeClass("selected");
        elem.append("<em class='active'>" + elem.parent().index() + "</em>");
        elem.parent().addClass("selected");
        appendImg(elem);
        pauseVideo();
        play_video("not_hide");
        pauseVideo();
        redrawBtns();


    }
}

function appendImg(elem) {
    $("#videoblock img").remove();
    if (elem.attr("href")) {
        var src = elem.find("img").eq(0).attr("src").replace("/gallery/", "/gallery/big_")
        $("#videoblock").append('<img src="' + src + '" width="128" height="65" alt="">');
        $("#play").css("display", "block");
        $(".videoDiv").show();
        $("#soclink_onvideo").css("z-index", "5");
    } else {
        $("#videoblock").append('<img src="images/gallery/soon.jpg" width="128" height="65" alt="">');
        $("#soclink_onvideo").css("z-index", "100");
        $("#play").css("display", "none");
        $(".videoDiv").hide();
    }
    $("#videoblock img").css("display", "block");
}

function getLastPlayed() {
    var c = getCookies("lastPlayed");
    if (c){
        return $("#slides").find("a[href=" + c + "]").first().parent().next();
    } else {
        return $("#slides li").first();
    }
    return c;
}

function getNewVideo() {
    return $("#slides li#newvideo").first();
}

function setLastPlayed() {
    var l = $("#slides").find(".selected a").attr('href');
    var c = getCookies();
    return setCookies("lastPlayed", l);
}

function getCookies(name) {
    var c  = {}
    if (!document.cookie) return c;
    document.cookie.split(';').map(function (e) {
        var t = e.split('=');
        c[t[0].trim()] = t[1].trim();
    });
    return c[name];
}

function setCookies(name, val) {
    document.cookie = name + "=" + val;
    return document.cookie;
}

function isin(el, arr) {
    var r = false;
    $.each(arr, function(i,e) {
        if (e === el) r = true
    });
    return r;
}

function updateSeen() {
    var s = getSeen();
    $("#slides li:not(:last)").each(function (i,e) {
        $(e).find("em:not(.active)").remove();
        if (!isin(getLink(e), s)) { setNew(e); }
        else                      { setInd(e); }
    });
}

function getSeen() {
    var s = getCookies('seen');
    if (s) { return s.trim().split(','); }
    else   { return []; }
}

function setSeen(e) {
    var c = getSeen();
    if (!isin(e,c)) {
        c.push(e)
        document.cookie = "seen=" + c.join(',');
    }
    updateSeen();
}

function getLink (e) { return $(e).find("a").attr("href"); }
function setNew (e) { $(e).children().append("<em class='new'></em>"); }
function setInd (e) {
    var i = $("#slides li").index($(e)) + 1;
    $(e).children().append("<em class='video-number'>" + i + "</em>");
}

/* Geotargeting */

function getIP() {
    $.getJSON('http://api.hostip.info/get_json.php', {
        type: 'JSON'
    }, function(result) {
        if (result && result.ip) {
            if (result.country_code && result.country_code.toUpperCase() === 'XX') {
                getLocation(result.ip);
            } else {
                manageBanners(result.country_code);
            }
        } else {
          // Error (getIP)
        }
    });
}

function getLocation(ip) {
    $.get('http://ipgeobase.ru:7020/geo', {
        ip: ip,
        type: 'xml'
    }, function(xml) {
        var c = $(xml).find('ip').children('country');
        if (c) {
            manageBanners($(c).text());
        } else {
            // Error (getLocation)
        }
    });
}

function manageBanners(cc) {
    if (cc === 'US') {
        /* USA */
        $('#puddingmonsters-banner').hide();
        $('#burgerking-banner').css({
            'display': 'block'
        })
        .attr('href', 'http://bkcrown.com/Design/CutTheRope.aspx')
        .addClass('usa');
    } else if (cc === 'CA') {
        /* Canada */
        $('#puddingmonsters-banner').hide();
        $('#burgerking-banner').css({
            'display': 'block'
        })
        .attr('href', 'http://www.burgerking.ca/en/ca/kids.html')
        .addClass('canada');
    }
}

$(document).ready(

    function () {
        $("#soclink_onvideo").css("visibility", "visible");
        if ($("body").hasClass("hd")) {
            socialFixed();
        }
        $("#game_top .width").css("visibility", "visible");

        $("#wallpapers").megamenu({"show_method": "slideDown", "hide_method": "slideUp"});
        $("#wallpapers .wallp").live("click", function () {
            return false
        })

        $("#subscribed input").val("");

        var $container = $(".container");


        $("#slides a").live("click", function (e) {
            e.preventDefault();
            click_vid($(this));
        });


        $("#subscribed .ok").live("click", function () {
            checkMail();
            return false
        });
        $("#subscribed input").live("keypress", function (A) {
            if (A.which == "13") {
                checkMail();
                return false;
            }
        });


        appendImg($("#slides a").eq(0));

        /*
         $container.wtScroller({
         num_display:4,
         slide_width:670,
         slide_height:98,
         slide_margin:1,
         button_width:17,
         ctrl_height:17,
         margin:5,
         auto_scroll:false,
         delay:4000,
         scroll_speed:1000,
         easing:"",
         auto_scale:false,
         move_one:false,
         ctrl_type:"scrollbar",
         display_buttons:true,
         mouseover_buttons:false,
         display_caption:true,
         mouseover_caption:false,
         caption_effect:"slide",
         caption_align:"bottom",
         caption_position:"inside",
         cont_nav:false,
         shuffle:false,
         mousewheel_scroll:true
         });

         */

        $('.menu-item.active').hover(
            function () {
                $(this).stop().animate({opacity: 1}, 500);
            },
            function () {
                $(this).stop().animate({opacity: 0}, 500);
            }
        );
        // $('#next-btn').on('click', scrollPlRight);

        // $('#prev-btn').on('click', scrollPlLeft);

        redrawBtns();
        $("#replay_li").addClass("hide_btn");

        $("#slides").mCustomScrollbar({
            horizontalScroll :true,
            autoDraggerLength: false,
            advanced:{ autoExpandHorizontalScroll:true }
        });

        maybeScrollToVid(getLastPlayed());
        updateSeen();

        if (window.location.hash == "#cartoons") {
            var gameTimeoutCartoon = function () {
                if (ZeptoLab && ZeptoLab.ctr) {
                    ZeptoLab.ctr.pauseGame();
                }
            };
            gameTimeoutCartoon();
            window.pauseGameTimeoutCartoon = setInterval(gameTimeoutCartoon, 300);
        }

        $(window).unbind('focus').focus(function (e) {
            if (window.videoIsPlaying) {
                pauseVideo();
                e.stopPropagation();
                return false;
            }
        });




        var eyes = $('.eye'),
            closeEyesDelay = 400,
            closeEyesInterval = 3000;
        setInterval(function () {
            eyes.each(function () {
                var eye = {
                    closed: $(this).children('.closed-eye'),
                    narrowed: $(this).children('.narrowed-eye')
                };
                eye.narrowed.removeClass('visuallyhidden');
                setTimeout(function () {
                    eye.closed.removeClass('visuallyhidden');
                }, closeEyesDelay / 4);
                setTimeout(function () {
                    eye.closed.addClass('visuallyhidden');
                }, closeEyesDelay * 3 / 4);
                setTimeout(function () {
                    eye.narrowed.addClass('visuallyhidden');
                }, closeEyesDelay);
            });
        }, closeEyesInterval);

        // getIP();

    });
