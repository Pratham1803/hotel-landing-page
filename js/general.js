function showMenu() {
  var navbar = document.getElementById("navbar");
  var logout_btn = document.getElementById("logout-btn");

  if (navbar.style.display == "block"){
    navbar.style.display = "none";
    logout_btn.style.display = "none";
  }else{
    navbar.style.display = "block";
    logout_btn.style.display = "block";
  }
}