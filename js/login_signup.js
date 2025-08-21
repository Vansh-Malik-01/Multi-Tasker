// signup form coding start

var signup_frm = document.getElementById("signup_frm");

signup_frm.onsubmit =function () {
	var user = btoa(document.getElementById("username").value);
	var email = btoa(document.getElementById("email").value);
	var password = btoa(document.getElementById("password").value);
	var phone = btoa(document.getElementById("phone").value);

	var user_object_data = {username:user,email:email,phone:phone,password:password};
	var user_text_data = JSON.stringify(user_object_data);

	if (user!= "" && email !="" &&phone != "" && password != "" ) {
		localStorage.setItem(email,user_text_data);

		var signbtn = document.getElementById("signup_btn");
		signbtn.style.background = "#14b129";
		signbtn.innerHTML = "<i class='fa-solid fa-circle-check'></i>  Sign up Successful!"
		setTimeout(function () {
			signbtn.style.background = "linear-gradient(to right, #E100FF, #7F00FF)";
			signbtn.innerHTML = "Sign up";
			signup_frm.reset();
			var check = document.getElementById("check");
			check.style.display = "none";
		},3000);
		return false;
	}
}

var email_input = document.getElementById("email");
email_input.onchange = function () 
{

	var email = btoa(document.getElementById("email").value);
	var warning = document.getElementById("small");
	var signbtn = document.getElementById("signup_btn");

	if (localStorage.getItem(email) != null	) {
		warning.style.display = "block";
		email_input.style.borderBottomColor = "red";
		signbtn.disabled = true;
		signbtn.style.background = "#ccc";


	email_input.onclick = function () 
	{
		warning.style.display = "none";
		email_input.value = "";
		email_input.style.borderBottomColor = "#ccc";
		signbtn.disabled = false;
	signbtn.style.background = "linear-gradient(to right, #E100FF, #7F00FF)";
	}
	}
}



// signup form coding end



// login form coding start

var login_frm = document.getElementById("login_frm");
login_frm.onsubmit = function () {
	var email = document.getElementById("login_email");
	var password = document.getElementById("login_password");
	var login_email_warning = document.getElementById("l_small_e");
	var login_password_warning = document.getElementById("l_small_p");

	if (localStorage.getItem(btoa(email.value)) == null) {
		 login_email_warning.style.display = "block";
		 email.style.borderBottomColor = "red";

		 email.onclick = function () {
		 	email.value = "";
		 	login_email_warning.style.display = "none";
		 	email.style.borderBottomColor = "#ccc";
		 }
	}

	else{
		var text_data = localStorage.getItem(btoa(email.value));
		var obj_data = JSON.parse(text_data);
		var correct_email = obj_data.email;
		var correct_password = obj_data.password;

		if (btoa(email.value) == correct_email) {
			if (btoa(password.value) == correct_password) 
			{
				sessionStorage.setItem("user",btoa(email.value));
				window.location.replace("profile/profile.html");

			}
			else{
			login_password_warning.style.display = "block";
		 	password.style.borderBottomColor = "red";

			password.onclick = function () {
		 	password.value = "";
		 	login_password_warning.style.display = "none";
		 	password.style.borderBottomColor = "#ccc";
		 }
			}
		}
		
	}
return false;
}


// password coding

var pass = document.getElementById("password");
var password_line = document.getElementById("password_line");
pass.onclick = function () {
	var box = document.getElementById("password_box");
	box.style.display = "block";
	password_line.style.display = "block";

	pass.oninput = function () {

		var loader = document.getElementById("loader");
		var check = document.getElementById("check");

		var upper_line = document.getElementById("upper");
		var upper_loader = document.getElementById("u_loader");
		var upper_check = document.getElementById("u_check");

		var lower_line = document.getElementById("lower");
		var lower_loader = document.getElementById("l_loader");
		var lower_check = document.getElementById("l_check");

		var number_line = document.getElementById("number");
		var number_loader = document.getElementById("n_loader");
		var number_check = document.getElementById("n_check");

		var symbol_line = document.getElementById("symbol");
		var symbol_loader = document.getElementById("s_loader");
		var symbol_check = document.getElementById("s_check");


		var password = document.getElementById("password").value;
		var length = password.length;

		var upr = /[A-Z]/g;
		var lwr = /[a-z]/g;
		var numb = /[0-9]/g;
		var symbo = /[\!\@\#\$\%\&\*\(\)\-\+\=\?\[\]\{\}\:\;\'\"\,\.\<\>\/\|\^\_`]/g;


		password.match(upr)?upper_line.style.color ="green":upper_line.style.color ="red";
		password.match(upr)?upper_loader.style.display ="none":upper_loader.style.display ="block";
		password.match(upr)?upper_check.style.display ="block":upper_check.style.display ="none";


		password.match(lwr)?lower_line.style.color ="green":lower_line.style.color ="red";
		password.match(lwr)?lower_loader.style.display ="none":lower_loader.style.display ="block";
		password.match(lwr)?lower_check.style.display ="block":lower_check.style.display ="none";

		password.match(numb)?number_line.style.color ="green":number_line.style.color ="red";
		password.match(numb)?number_loader.style.display ="none":number_loader.style.display ="block";
		password.match(numb)?number_check.style.display ="block":number_check.style.display ="none";

		password.match(symbo)?symbol_line.style.color ="green":symbol_line.style.color ="red";
		password.match(symbo)?symbol_loader.style.display ="none":symbol_loader.style.display ="block";
		password.match(symbo)?symbol_check.style.display ="block":symbol_check.style.display ="none";

		password.match(upr)&&password.match(lwr)&&password.match(numb)&&password.match(symbo)?box.style.display= "none":box.style.display= "block";

		loader.style.display = "block";
		var second_box = document.getElementById("second");


			if (length>=8) {
				loader.style.display = "none";
				check.style.display = "block";
				password_line.style.display = "none";
				second_box.style.marginTop = "20px";
			}

			else{
				loader.style.display = "block";
				check.style.display = "none";
				password_line.style.display = "block";
				second_box.style.marginTop = "-20px";
			}

			pass.onclick = function () {
				
			}

			

	}

	pass.onblur= function demo() {
		var second_box = document.getElementById("second");
		password_line.style.display = "none";
		second_box.style.display = "none";

		pass.onclick = function(){
			password_line.style.display = "block";
			second_box.style.display = "block";

		}
	}



}

// login form coding end
