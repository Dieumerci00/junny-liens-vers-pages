// ===== Photo switcher: Previous / Next + automatic change every 5 seconds =====

// 1. The list of photos
const photos = [
  "images/photo1.jpg",
  "images/photo2.jpg"
];

// 2. Settings
const DELAY = 5000;      // 5000 ms = 5 seconds
let currentIndex = 0;    // 0 = first photo
let timer;

// 3. Get the elements from the page
const photoElement = document.getElementById("profilePhoto");
const counterElement = document.getElementById("photoCounter");
const prevButton = document.getElementById("prevBtn");
const nextButton = document.getElementById("nextBtn");

// 4. Show the current photo with a fade transition
function showPhoto() {
  photoElement.classList.add("fade-out");           // fade out
  setTimeout(function () {
    photoElement.src = photos[currentIndex];        // change the image
    counterElement.textContent =
      "Photo " + (currentIndex + 1) + " / " + photos.length;
    photoElement.classList.remove("fade-out");      // fade in
  }, 400);
}

// 5. Move forward (+1) or backward (-1), looping at the ends
function go(step) {
  currentIndex = (currentIndex + step + photos.length) % photos.length;
  showPhoto();
}

// 6. Automatic change every 5 seconds
function startTimer() {
  clearInterval(timer);                             // restart the countdown
  timer = setInterval(function () { go(1); }, DELAY);
}

// 7. Buttons
nextButton.addEventListener("click", function () { go(1); startTimer(); });
prevButton.addEventListener("click", function () { go(-1); startTimer(); });

// 8. Start
startTimer();
