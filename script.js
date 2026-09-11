function openQR() {
  document.getElementById("qrModal").classList.add("show");
}
function closeQR(event) {
  if (
    !event ||
    event.target.id === "qrModal" ||
    event.target.classList.contains("close")
  ) {
    document.getElementById("qrModal").classList.remove("show");
  }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeQR();
});
