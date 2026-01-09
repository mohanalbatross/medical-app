const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
// logoutConfirm function
function logoutConfirm(){
  const confirmLogout = confirm("Are you sure you want to logout?");

  if(confirmLogout){
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
  }
}
