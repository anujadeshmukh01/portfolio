const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-links a");

function showSection(id) {
  sections.forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  navLinks.forEach(link => link.classList.remove("active"));
  navLinks.forEach(link => {
    if (link.textContent.toLowerCase() === id) {
      link.classList.add("active");
    }
  });

  window.scrollTo(0, 0);
}

function goHomeFromFooter() {
  const homeActive = document.getElementById("home").classList.contains("active");
  if (!homeActive) {
    showSection("home");
  }
}
