
/* =========================================
   AQUA DREAM
   jQuery INTERACTION
========================================= */

$(document).ready(function(){


    /* =====================================
       01. ELEMENTS
    ===================================== */

    var $menu = $(".menu");
    var $nav = $("#mainNav");
    var $tabs = $(".list");
    var $contents = $(".content");


    /* =====================================
       02. RESPONSIVE NAVIGATION
    ===================================== */

    function checkWindow(){

        var windowWidth = window.innerWidth;

        if(windowWidth > 768){

            // 桌機：顯示導覽列
            $nav.stop(true, true).show();

            $menu.attr("aria-expanded", "true");

        }else{

            // 手機：預設收起
            $nav.stop(true, true).hide();

            $menu.attr("aria-expanded", "false");

        }

    }


    // 初始執行
    checkWindow();


    // 視窗縮放時重新判斷
    $(window).on("resize", function(){

        checkWindow();

    });


    /* =====================================
       03. HAMBURGER MENU
    ===================================== */

    function toggleMenu(){

        $nav.stop(true, true).slideToggle(300, function(){

            var isOpen = $nav.is(":visible");

            $menu.attr(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

        });

    }


    // 點擊與鍵盤操作
    $menu.on("click keydown", function(e){

        if(
            e.type === "click" ||
            e.key === "Enter" ||
            e.key === " "
        ){

            e.preventDefault();

            toggleMenu();

        }

    });


    /* =====================================
       04. MOBILE NAV LINK
    ===================================== */

    $nav.find("a").on("click", function(){

        if(window.innerWidth <= 768){

            $nav.stop(true, true).slideUp(300);

            $menu.attr("aria-expanded", "false");

        }

    });


    /* =====================================
       05. TAB INITIALIZATION
    ===================================== */

    // 預設第一個頁籤
    $tabs.removeClass("ch_bg");

    $tabs.eq(0)
        .addClass("ch_bg")
        .attr("aria-selected", "true");


    // 預設只顯示第一段內容
    $contents.hide();

    $contents.eq(0).show();


    /* =====================================
       06. TAB SWITCHING
    ===================================== */

    function changeTab(index){

        // 避免無效索引
        if(index < 0 || index >= $contents.length){
            return;
        }


        // 切換按鈕樣式
        $tabs
            .removeClass("ch_bg")
            .attr("aria-selected", "false");


        $tabs.eq(index)
            .addClass("ch_bg")
            .attr("aria-selected", "true");


        // 切換內容
        $contents
            .stop(true, true)
            .hide()
            .eq(index)
            .fadeIn(600);

    }


    // 滑鼠點擊頁籤
    $tabs.on("click", function(){

        var index = $(this).index();

        changeTab(index);

    });


    // 鍵盤操作頁籤
    $tabs.on("keydown", function(e){

        if(
            e.key === "Enter" ||
            e.key === " "
        ){

            e.preventDefault();

            var index = $(this).index();

            changeTab(index);

        }

    });


    /* =====================================
       07. SWIPER
    ===================================== */

    if(
        $(".mySwiper").length &&
        typeof Swiper !== "undefined"
    ){

        var swiper = new Swiper(".mySwiper", {

            // Slide 間距
            spaceBetween: 30,

            // 置中
            centeredSlides: true,

            // 自動輪播
            autoplay: {

                delay: 2500,

                disableOnInteraction: false,

                pauseOnMouseEnter: true

            },

            // 分頁點
            pagination: {

                el: ".swiper-pagination",

                clickable: true

            },

            // 左右箭頭
            navigation: {

                nextEl: ".swiper-button-next",

                prevEl: ".swiper-button-prev"

            },

            // 動畫速度
            speed: 800,

            // 循環播放
            loop: true,

            // 響應式
            observer: true,

            observeParents: true

        });

    }


    /* =====================================
       08. MOUSE BUBBLE TRAIL
    ===================================== */

    // 只在具有滑鼠的裝置啟用
    if(
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches
    ){

        var lastTime = 0;


        $(document).on("mousemove", function(e){

            var now = Date.now();


            // 節流：每 60ms 最多產生一顆泡泡
            if(now - lastTime < 60){

                return;

            }


            lastTime = now;


            // 隨機泡泡大小
            var size = 8 + Math.random() * 14;


            // 建立泡泡
            var $bubble = $("<span class='bubble-trail'></span>");


            $bubble.css({

                left: e.clientX - size / 2,

                top: e.clientY - size / 2,

                width: size,

                height: size,

                "--dx":
                    (Math.random() * 40 - 20) + "px"

            });


            // 加入頁面
            $("body").append($bubble);


            // 動畫結束後移除
            setTimeout(function(){

                $bubble.remove();

            }, 900);

        });

    }


});
