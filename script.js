const links = document.querySelectorAll(".social-list a");
const videos = document.querySelectorAll(".video-card");
const title = document.getElementById("sectionTitle");

videos.forEach(video => video.style.display = "none");

links.forEach(link => {
  link.addEventListener("click", () => {
    const filter = link.dataset.filter;

    title.textContent =
      filter.charAt(0).toUpperCase() + filter.slice(1) + " Videos";

    videos.forEach(video => {
      video.style.display =
        video.dataset.category === filter ? "block" : "none";
    });
  });
});
