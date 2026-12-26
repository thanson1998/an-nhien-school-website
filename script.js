const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const floatingTop = document.querySelector(".floating-top");
const toast = document.querySelector(".toast");
const searchDialog = document.querySelector(".search-dialog");
const searchInput = document.querySelector("#search-query");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function closeMenu() {
  if (!menuToggle || !primaryNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.querySelector("b").textContent = "Mở menu";
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.querySelector("b").textContent = isOpen ? "Mở menu" : "Đóng menu";
  primaryNav.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

function updateFloatingTop() {
  floatingTop?.classList.toggle("is-visible", window.scrollY > 420);
}

window.addEventListener("scroll", updateFloatingTop, { passive: true });
updateFloatingTop();

document.querySelector(".search-toggle")?.addEventListener("click", () => {
  searchDialog?.showModal();
  window.setTimeout(() => searchInput?.focus(), 20);
});

document.querySelector(".search-close")?.addEventListener("click", () => searchDialog?.close());
searchDialog?.addEventListener("click", (event) => {
  if (event.target === searchDialog) searchDialog.close();
});

document.querySelector("#site-search")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = searchInput.value.trim().toLocaleLowerCase("vi");
  if (!query) {
    searchInput.focus();
    return;
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const match = sections.find((section) => section.textContent.toLocaleLowerCase("vi").includes(query));
  searchDialog.close();
  if (match) {
    match.scrollIntoView({ behavior: "smooth", block: "start" });
    match.setAttribute("tabindex", "-1");
    match.focus({ preventScroll: true });
  } else {
    showToast("Chưa tìm thấy nội dung phù hợp. Hãy thử một từ khóa khác.");
  }
});

document.querySelectorAll(".video-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    showToast("Video giới thiệu sẽ được cập nhật khi nhà trường bổ sung nội dung.");
  });
});
