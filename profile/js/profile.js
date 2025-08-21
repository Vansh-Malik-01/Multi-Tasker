// after login page photo upoload coding start


	if (sessionStorage.getItem("user") == null) {
		window.location.replace("../index.html");
	}
	else{

		// logout coding

		var logout = document.getElementById("logout");
		logout.onclick = function(){
			sessionStorage.clear();
			var logout_text = document.getElementById("logout_text");
			logout_text.innerHTML = "Please Wait...";
			setTimeout(function () {
				window.location= "../index.html";
			},2000);
		}


		// profile name coding
		var user_email = sessionStorage.getItem("user");
		var json_text = localStorage.getItem(user_email);
		var obj_data = JSON.parse(json_text);
		var profile_name = document.getElementById("profile_name");
		profile_name.innerHTML = atob(obj_data.username);

		// second profile name coding
		document.getElementById("profile_username").innerHTML=atob(obj_data.username);


		// second profile photo coding

			var img_url = localStorage.getItem(user_email+"image")
			var profile_picture = document.getElementById("profile_picture");
			profile_picture.style.backgroundImage = "url("+img_url+")";
			profile_picture.style.backgroundSize = "cover";
			profile_picture.style.backgroundPosition = "center";

			// page redirect coding

		if (localStorage.getItem(user_email+"image") != null) {
			var page_cover = document.getElementById("container");
			page_cover.style.display = "none";
		}



		// profile photo upload coding
		var input = document.getElementById("profile_upload");
		input.onchange = function () {

			var reader = new FileReader();
			reader.readAsDataURL(input.files[0]);
			reader.onload= function () {				
			var res = reader.result;
			var pic = document.getElementById("profile_pic");
			var profile_icons = document.getElementById("profile_icon");
			pic.style.backgroundImage = "url("+res+")";
			pic.style.backgroundSize = "cover";
			pic.style.backgroundPosition = "center";
			profile_icons.style.display="none";

			var next_btn = document.getElementById("next");
			next_btn.style.display = "block";

			next_btn.onclick=function () {
				localStorage.setItem(user_email+"image",res);
				var page_cover = document.getElementById("container");
				page_cover.style.display = "none";
				window.location = location.href;
			}	
		}
		}





	}



// after login page photo upoload coding end
