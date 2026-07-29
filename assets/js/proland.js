(function ($) {

    "use strict";


    /*Scroll Spy*/
    $('body').scrollspy({
        target: '#main-navbar',
        offset: 100
    });

    /* ================================================
       Scroll Functions
       ================================================ */


    $('nav a[href^="#"]:not([href="#"]), .back_to_top, .explore').on('click', function (event) {
        var $anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top - 70
        }, 1500);
        event.preventDefault();
    });



    /* ---------- Nav BG ON Scroll---------- */

    $(window).scroll(function () {
        var scroll = $(window).scrollTop();

        if (scroll >= 99) {
            $(".navbar-default").addClass("is-scrolling");
        } else {
            $(".navbar-default").removeClass("is-scrolling");
        }
    });


    /* ---------- Back to Top ---------- */

    $(window).scroll(function () {
        if ($(window).scrollTop() > 1000) {
            $('.back_to_top').fadeIn('slow');
        } else {
            $('.back_to_top').fadeOut('slow');
        }
    });
})(jQuery);
