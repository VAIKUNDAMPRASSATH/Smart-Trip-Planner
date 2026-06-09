const registerForm =
document.getElementById("registerForm");


registerForm.addEventListener(
"submit",
async(e)=>{


e.preventDefault();



const user={


name:
document.getElementById("name").value,


email:
document.getElementById("email").value,


password:
document.getElementById("password").value


};



const confirmPassword =
document.getElementById("confirmPassword").value;



if(user.password !== confirmPassword){


alert("Passwords do not match");

return;


}




const response =
await fetch(

"http://localhost:5000/register",

{

method:"POST",


headers:{

"Content-Type":"application/json"

},


body:
JSON.stringify(user)


}

);



const data =
await response.json();



alert(data.message);



if(data.message === "Registration Successful"){


window.location.href =
"index.html";


}



});