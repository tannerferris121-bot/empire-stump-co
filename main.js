(function(){
  const navBtn = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');
  if(navBtn && navMenu){
    navBtn.addEventListener('click', ()=>{
      const isOpen = navMenu.getAttribute('data-open') === 'true';
      navMenu.setAttribute('data-open', String(!isOpen));
      navMenu.classList.toggle('open', !isOpen);
    });
  }

  // Form: enrich with basic UTM + timestamp
  const form = document.querySelector('form[data-lead-form]');
  if(form){
    const params = new URLSearchParams(window.location.search);
    const utmKeys = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid'];
    utmKeys.forEach(k=>{
      const v = params.get(k);
      if(v){
        let input = form.querySelector(`input[name="${k}"]`);
        if(!input){
          input = document.createElement('input');
          input.type = 'hidden';
          input.name = k;
          form.appendChild(input);
        }
        input.value = v;
      }
    });

    let ts = form.querySelector('input[name="submitted_at"]');
    if(!ts){
      ts = document.createElement('input');
      ts.type = 'hidden';
      ts.name = 'submitted_at';
      form.appendChild(ts);
    }
    ts.value = new Date().toISOString();

    // Nice UX: disable submit + show message
    form.addEventListener('submit', ()=>{
      const btn = form.querySelector('button[type="submit"]');
      if(btn){
        btn.disabled = true;
        btn.textContent = 'Sending…';
      }
    });
  }
})();
