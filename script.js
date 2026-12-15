const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Buka/tutup menu pada layar kecil
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Tutup menu setelah salah satu menu dipilih
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Tahun otomatis pada footer
document.getElementById("year").textContent = new Date().getFullYear();

// Form demo: belum mengirim pesan ke email/server
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  document.getElementById("formNote").textContent =
    `Terima kasih, ${name}! Form demo berhasil divalidasi, tetapi pesan belum dikirim ke server.`;
});
