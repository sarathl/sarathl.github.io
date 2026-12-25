// Click a picture to see it large, over the page.
// Works for any picture that links to an image file: <a href="big.png"><img src="big.png"></a>
(() => {
  const links = [...document.querySelectorAll('main a[href]')].filter(
    (a) => a.querySelector('img') && /\.(png|jpe?g|gif|webp|svg)$/i.test(a.pathname)
  );
  if (!links.length || !window.HTMLDialogElement) return;

  const box = document.createElement('dialog');
  box.className = 'zoom';
  box.innerHTML = '<button type="button" aria-label="Close">×</button><div class="pan"><img></div>';
  document.body.append(box);
  const pan = box.querySelector('.pan');
  const img = box.querySelector('img');

  const reset = () => { box.classList.remove('big'); img.style.width = ''; };

  links.forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // still opens in a new tab
    e.preventDefault();
    reset();
    img.src = a.href;
    img.alt = a.querySelector('img').alt;
    box.showModal();
    document.documentElement.style.overflow = 'hidden';
  }));

  box.addEventListener('click', (e) => {
    if (e.target !== img) return box.close();
    if (box.classList.contains('big')) return reset();
    // Magnify, and keep the clicked point in view.
    const r = img.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    img.style.width = r.width * 2.5 + 'px';
    box.classList.add('big');
    pan.scrollTo(img.offsetLeft + img.offsetWidth * x - pan.clientWidth / 2, img.offsetTop + img.offsetHeight * y - pan.clientHeight / 2);
  });
  box.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
})();
