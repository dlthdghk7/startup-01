/* =========================================================
   하루엔오 홍보 페이지 — script.js
   1) 모바일 메뉴  2) 헤더 그림자  3) 스크롤 등장
   4) 숫자 카운트업  5) FAQ 아코디언  6) 문의 폼 검증
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. 모바일 메뉴 ---------- */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');

  navToggle.addEventListener('click', function () {
    var isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // 메뉴 항목을 누르면 자동으로 닫기
  siteNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 2. 스크롤 시 헤더 그림자 ---------- */
  var header = document.getElementById('siteHeader');
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ---------- 3 & 4. 스크롤 등장 + 숫자 카운트업 ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function countUp(el) {
    var target = parseInt(el.dataset.count, 10);
    if (reduceMotion) { el.textContent = target; return; }
    var start = null;
    var duration = 1100;
    function step(time) {
      if (!start) start = time;
      var p = Math.min((time - start) / duration, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        var num = entry.target.querySelector('.stat-num');
        if (num && !num.dataset.done) {
          num.dataset.done = '1';
          countUp(num);
        }
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });

    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    // 구형 브라우저 대비
    revealItems.forEach(function (el) {
      el.classList.add('in');
      var num = el.querySelector('.stat-num');
      if (num) num.textContent = num.dataset.count;
    });
  }

  /* ---------- 5. FAQ 아코디언 ---------- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.nextElementSibling;
      var isOpen = btn.getAttribute('aria-expanded') === 'true';

      // 열려 있던 다른 항목 닫기 (하나씩만 열기)
      document.querySelectorAll('.faq-q').forEach(function (other) {
        other.setAttribute('aria-expanded', 'false');
        other.nextElementSibling.style.maxHeight = null;
      });

      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ---------- 6. 문의 폼 검증 ---------- */
  var submitBtn = document.getElementById('submitBtn');
  var formResult = document.getElementById('formResult');

  function setError(id, message) {
    var input = document.getElementById(id);
    var field = input.closest('.field');
    var box = document.querySelector('[data-error-for="' + id + '"]');
    field.classList.toggle('invalid', !!message);
    box.textContent = message || '';
    return !message;
  }

  submitBtn.addEventListener('click', function () {
    var name = document.getElementById('name').value.trim();
    var phone = document.getElementById('phone').value.trim();
    var topic = document.getElementById('topic').value;

    var okName = setError('name', name.length >= 2 ? '' : '성함을 두 글자 이상 입력해주세요.');
    var digits = phone.replace(/[^0-9]/g, '');
    var okPhone = setError('phone', digits.length >= 10 ? '' : '연락처를 정확히 입력해주세요.');
    var okTopic = setError('topic', topic ? '' : '문의 내용을 선택해주세요.');

    if (!(okName && okPhone && okTopic)) {
      formResult.textContent = '';
      return;
    }

    // ※ 지금은 화면에만 표시됩니다.
    //    실제 접수를 받으려면 아래에 구글폼 / 이메일 전송 / 서버 API 연결이 필요합니다.
    formResult.textContent = name + '님, 신청이 확인되었습니다. 곧 연락드리겠습니다.';
    document.getElementById('name').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('topic').value = '';
    document.getElementById('message').value = '';
  });

});
