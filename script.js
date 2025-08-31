const buttonEl = document.getElementById("btn");
const videoContainer = document.querySelector(".video-container");
const closeIcon = document.querySelector('.close-icon');
const videoEl = document.querySelector("video");

buttonEl.addEventListener("click", ()=>{

    videoContainer.classList.remove("active");

})

closeIcon.addEventListener("click",()=>{

    videoContainer.classList.add("active");
    videoEl.pause();
    videoEl.currentTime = 0;


})
