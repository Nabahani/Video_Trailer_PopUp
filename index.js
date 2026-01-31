const openEl = document.getElementById("watch");
const closeEl = document.getElementById("close");
const videoSection = document.querySelector(".non-active");
const video = document.querySelector("video");

closeEl.addEventListener("click", () => {
    videoSection.classList.remove("sub-section");
    video.pause();
    video.currentTime = 0;
})

openEl.addEventListener("click", () => {
    videoSection.classList.add("sub-section");
})