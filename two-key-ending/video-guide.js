"use strict";
const video = document.getElementById("guide-video");
document.querySelectorAll("[data-seek]").forEach(button => {
  button.addEventListener("click", () => {
    const seek = () => { video.currentTime = Number(button.dataset.seek); video.focus(); };
    if (video.readyState >= 1) seek();
    else { video.addEventListener("loadedmetadata", seek, {once:true}); video.load(); }
  });
});

// 두 안내 영상의 내레이션이 겹치지 않게 합니다.
const preparation = document.getElementById("prep-video");
if (preparation && video) {
  preparation.addEventListener("play", () => video.pause());
  video.addEventListener("play", () => preparation.pause());
}
