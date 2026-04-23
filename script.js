document.addEventListener("DOMContentLoaded", () => {
  const applyBtn = document.querySelector("#applyButton");
  const submitButton = document.querySelector("#submitForm");
  const videoButtons = document.querySelectorAll(".video-btn");
  const mainVideo = document.querySelector("#mainVideo");
  const videoTitle = document.querySelector("#videoTitle");
  const videoStatus = document.querySelector("#videoStatus");

  if (submitButton) {
    submitButton.addEventListener("click", () => {
      alert("Your message has been sent. We will contact you soon.");
    });
  }

  videoButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const videoSrc = button.dataset.video;
      const titleText = button.dataset.title;

      if (mainVideo && videoSrc) {
        videoStatus.textContent = "Loading video...";
        mainVideo.pause();
        mainVideo.querySelector("source").src = videoSrc;
        mainVideo.load();
        mainVideo.play().catch(() => {
          videoStatus.textContent = "Tap play to start the video.";
        });
      }

      if (videoTitle) {
        videoTitle.textContent = titleText;
      }

      videoButtons.forEach((item) => item.classList.remove("border-cgaGreen", "bg-cgaGreen/10"));
      button.classList.add("border-cgaGreen", "bg-cgaGreen/10");
    });
  });
});