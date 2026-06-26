// =============================================
//  Save Our Wildlife — Video toggle script
// =============================================

(function () {
  "use strict";

  // --- Element references ---
  const video      = document.getElementById("wildlife-video");
  const toggleBtn  = document.getElementById("toggleBtn");
  const btnIcon    = document.getElementById("btnIcon");
  const btnText    = document.getElementById("btnText");
  const statusDot  = document.getElementById("statusDot");
  const statusText = document.getElementById("statusText");
  const placeholder = document.getElementById("placeholder");

  // Track whether the video has been hidden by the button
  let isHidden = false;

  // --- Helper: update button label & status indicator ---
  function setPlayingState(playing) {
    btnIcon.className   = playing ? "ti ti-eye-off" : "ti ti-player-play";
    btnText.textContent = playing ? "Hide video"    : "Play video";
    statusDot.classList.toggle("active", playing);
    statusText.textContent = playing ? "Now playing" : "Paused";
    toggleBtn.setAttribute("aria-label",
      playing ? "Hide the wildlife video" : "Play the wildlife video"
    );
  }

  // --- Main toggle logic ---
  function toggleVideo() {
    if (isHidden) {
      // Video is hidden — show it and start playing
      video.style.display       = "block";
      placeholder.style.display = "none";
      isHidden = false;
      video.play();
    } else if (video.paused) {
      // Video is visible but paused — play it
      video.play();
    } else {
      // Video is playing — pause and hide it
      video.pause();
      video.style.display       = "none";
      placeholder.style.display = "flex";
      isHidden = true;

      btnIcon.className          = "ti ti-player-play";
      btnText.textContent        = "Play video";
      statusDot.classList.remove("active");
      statusText.textContent     = "Video hidden";
      toggleBtn.setAttribute("aria-label", "Play the wildlife video");
    }
  }

  // --- Video event listeners ---
  video.addEventListener("play",  function () {
    setPlayingState(true);
    placeholder.style.display = "none";
  });

  video.addEventListener("pause", function () {
    if (!isHidden) setPlayingState(false);
  });

  video.addEventListener("ended", function () {
    setPlayingState(false);
    statusText.textContent = "Video ended";
  });

  // --- Button click ---
  toggleBtn.addEventListener("click", toggleVideo);

})();
