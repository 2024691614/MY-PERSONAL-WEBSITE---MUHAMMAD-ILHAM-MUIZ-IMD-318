(function () {
  const audio = document.getElementById('backgroundMusic');
  const status = document.getElementById('musicStatus');
  const screen = document.getElementById('welcomeScreen');
  if (!audio || !status) return;
  const key = 'ilham-nona-player';
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(key) || '{}') || {}; } catch (_) {}
  let entered = !!saved.entered;
  let wanted = !!saved.playing;
  let leaving = false;
  let lastSaved = 0;
  audio.volume = Number.isFinite(saved.volume) ? Math.max(0, Math.min(1, saved.volume)) : 0.45;
  function save() {
    if (leaving) return;
    try { sessionStorage.setItem(key, JSON.stringify({
      entered, playing:wanted, time:audio.readyState ? audio.currentTime : (saved.time || 0), volume:audio.volume
    })); } catch (_) {}
  }
  function restorePosition() {
    if (Number.isFinite(saved.time) && saved.time >= 0 && saved.time < audio.duration) audio.currentTime = saved.time;
  }
  if (audio.readyState >= 1) restorePosition();
  else audio.addEventListener('loadedmetadata', restorePosition, {once:true});
  function startMusic() {
    wanted = true;
    save();
    audio.play().catch(function () {
      status.textContent = 'Press play to continue music.';
    });
  }
  if (screen && !entered && typeof screen.showModal === 'function') {
    screen.showModal();
    document.getElementById('enterWebsite').addEventListener('click', function () {
      entered = true;
      // Play immediately inside this click; this is the browser user gesture.
      startMusic();
      screen.close();
    });
    document.getElementById('enterSilent').addEventListener('click', function () {
      entered = true; wanted = false; save(); screen.close();
    });
    screen.addEventListener('cancel', function () { entered = true; wanted = false; save(); });
  } else if (wanted) {
    startMusic();
  }
  audio.addEventListener('play', function () {entered=true; wanted=true; status.textContent='Now playing'; save();});
  audio.addEventListener('pause', function () {if (!leaving) {wanted=false; status.textContent='Music paused'; save();}});
  audio.addEventListener('volumechange', save);
  audio.addEventListener('seeked', save);
  audio.addEventListener('timeupdate', function () {
    if (Date.now()-lastSaved > 1000) {lastSaved=Date.now();save();}
  });
  window.addEventListener('pagehide', function () {save(); leaving=true;});
  window.addEventListener('pageshow', function () {leaving=false;});
  audio.addEventListener('error', function () {status.textContent='Music file unavailable.';});
  audio.querySelector('source').addEventListener('error', function () {status.textContent='Check the nona .mp3 file.';});
})();
