// Pozná, jestli je aplikace otevřená na mobilu, tabletu nebo počítači.
// Výsledek dá do <html data-zarizeni="mobil|tablet|pocitac"> (a data-dotyk na dotykových zařízeních),
// takže se podle něj může řídit vzhled, a do window.ZARIZENI pro skripty.
// Načítá se v <head>, aby bylo zařízení známé dřív, než se stránka vykreslí.
(function () {
  const ua = navigator.userAgent;
  const dotyk = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  // má zařízení i myš nebo touchpad? (dotykový notebook je pořád počítač)
  const mys = window.matchMedia('(any-pointer: fine)').matches;
  const kratsiStrana = Math.min(screen.width, screen.height);

  let zarizeni;
  if (navigator.userAgentData && navigator.userAgentData.mobile === true) {
    zarizeni = 'mobil';
  } else if (
    /iPad|Tablet|PlayBook|Silk|Kindle/i.test(ua) ||
    (/Android/i.test(ua) && !/Mobile/i.test(ua)) ||
    // iPad se v Safari tváří jako Mac, ale na rozdíl od Macu má dotykovou obrazovku
    (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
  ) {
    zarizeni = 'tablet';
  } else if (/Mobi|iPhone|iPod|Windows Phone/i.test(ua)) {
    zarizeni = 'mobil';
  } else if (dotyk && !mys) {
    zarizeni = kratsiStrana < 600 ? 'mobil' : 'tablet';
  } else {
    zarizeni = 'pocitac';
  }

  document.documentElement.dataset.zarizeni = zarizeni;
  if (dotyk) document.documentElement.dataset.dotyk = '';
  window.ZARIZENI = zarizeni;
})();
