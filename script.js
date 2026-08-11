// nav overlay toggle (works on all pages that include the same markup)
(function(){
  function initNav(btnId, closeId){
    var btn = document.getElementById(btnId);
    var closeBtn = document.getElementById(closeId);
    var overlay = document.getElementById('navOverlay');

    if(!btn || !overlay) return;

    btn.addEventListener('click', function(){
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      overlay.setAttribute('aria-hidden', String(expanded));
      if(!expanded) {
        // opened
        overlay.style.visibility = 'visible';
        setTimeout(function(){ overlay.focus && overlay.focus(); }, 150);
      }
    });

    // shared close anywhere
    overlay.addEventListener('click', function(e){
      if(e.target === overlay){ closeOverlay(); }
    });

    if(closeBtn){
      closeBtn.addEventListener('click', closeOverlay);
    }

    function closeOverlay(){
      var openBtn = document.querySelector('.menu-btn[aria-expanded="true"]');
      if(openBtn) openBtn.setAttribute('aria-expanded','false');
      overlay.setAttribute('aria-hidden','true');
    }
  }

  // initialize for multiple IDs used on different pages
  initNav('menuBtn','menuClose');
  initNav('menuBtn2','menuClose2');
  initNav('menuBtn3','menuClose3');
  initNav('menuBtn4','menuClose4');
  initNav('menuBtn5','menuClose5');

  // set current year(s) in footer(s)
  var year = new Date().getFullYear();
  // generic fallback: set any span with id starting with "year"
  document.querySelectorAll('span[id^="year"]').forEach(function(s){ s.textContent = year; });
})();