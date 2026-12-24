/ハンバーガーメニュー/;
const ham = document.querySelector('.hamburger');
const menu =document.querySelector('.nav-item')
ham.addEventListener("click", () => {
    ham.classList.toggle('active');
    menu.classList.toggle('open')
});

// Worksをクリックしたらメニューを閉じる
const worksLink = document.querySelector('a[href="#works"]');

if (worksLink) {
    worksLink.addEventListener("click", () => {
        ham.classList.remove('active');
        menu.classList.remove('open');
    });
}
// フェードイン
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

fadeElements.forEach(element => {
  observer.observe(element);
});

// ABOUTページスライドショー

(() => {
  const area = document.querySelector(".memory-window");
  const track = document.querySelector(".memory-track");
  if (!area || !track) return;

  const original = track.innerHTML;
  track.innerHTML += original;

  let offset = 0, width = 0, last = 0;
  const speed = 25;

  function resize() {
    width = track.scrollWidth / 2;
  }

  function animate(time) {
    const dt = last ? Math.min((time-last)/1000, .05) : 0;
    last = time;
    offset = (offset + speed*dt) % (width || 1);
    track.style.transform = `translateX(${-offset}px)`;

    const center = area.getBoundingClientRect().left + area.clientWidth/2;

    track.querySelectorAll("img").forEach(img => {
      const r = img.getBoundingClientRect();
      const d = Math.abs(center - (r.left+r.width/2));
      const p = Math.min(d/(area.clientWidth*.55), 1);
      img.style.transform = `scale(${1.2-p*.4})`;
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(animate);
})();

