"use strict";

jQuery(function ($) {
  // この中であればWordpressでも「$」が使用可能になる
  $('.js-hamburger').on('click', function () {
    if ($('.js-hamburger').hasClass('is-open')) {
      $('.js-hamburger').removeClass('is-open');
      // $('.js-sp-nav').fadeOut(300);
      $('.js-sp-nav').removeClass('is-open');
      // $('.js-header').removeClass('is-active');
    } else {
      $('.js-hamburger').addClass('is-open');
      // $('.js-sp-nav').fadeIn(300);
      $('.js-sp-nav').addClass('is-open');
      // $('.js-header').addClass('is-active');
    }
  });

  // アコーディオン
  $('.qa-item__head').click(function () {
    $(this).next().slideToggle();
    // $(this).toggleClass('is-active');
  });
});

function markMultiline() {
  document.querySelectorAll('.worry__item').forEach(function (li) {
    li.classList.remove('is-multiline');
    var el = li; // ← ここを li に
    var cs = getComputedStyle(el);
    var lh = parseFloat(cs.lineHeight); // px
    var h = el.getBoundingClientRect().height; // px

    if (h > lh * 1.2) {
      // 1行より明らかに高ければ複数行
      li.classList.add('is-multiline');
    }
  });
}
window.addEventListener('load', markMultiline);
window.addEventListener('resize', function () {
  return requestAnimationFrame(markMultiline);
});

// フォント読み込み後にも再計測（数値が変わることがあるため）
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(markMultiline);
}

//ドロワー時背景固定
$(function () {
  // ハンバーガーメニューボタンがクリックされたときのイベントハンドラを設定
  $(".js-hamburger").click(function () {
    // 現在のbodyタグのoverflowスタイルを確認
    if ($("body").css("overflow") === "hidden") {
      // もしoverflowがhiddenなら、bodyのスタイルを元に戻す
      $("body").css({
        height: "",
        overflow: ""
      });
    } else {
      // そうでなければ、bodyにheight: 100%とoverflow: hiddenを設定し、スクロールを無効にする
      $("body").css({
        height: "100%",
        overflow: "hidden"
      });
    }
  });
});