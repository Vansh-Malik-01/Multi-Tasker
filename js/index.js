// This java script page is only for the designing

var login_heading = document.getElementById("login_heading");//This is for the login heading selection
var signup_heading = document.getElementById("signup_heading");//This is for the signup heading selection
var login_page = document.getElementById("login");// This is for the login box selection
var signup_page = document.getElementById("signup");//This is for the signup box selection

//login & signup coding for the animation start

login_heading.onclick= function () {
	signup_page.style.display = "none";
	login_page.style.display = "block";
}

signup_heading.onclick= function () {
	signup_page.style.display = "block";
	login_page.style.display = "none";
}


//login & signup coding for the animation end