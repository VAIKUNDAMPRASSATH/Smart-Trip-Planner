const loginForm =
document.getElementById("loginForm");



loginForm.addEventListener(
"submit",
async(e)=>{


e.preventDefault();



const user={


email:
document.querySelector(
"input[type='email']"
).value,


password:
document.querySelector(
"input[type='password']"
).value


};




const response =
await fetch(

"https://smart-trip-planner-t3oh.onrender.com/login",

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




if(data.message==="Login Successful"){


localStorage.setItem(
"user",
JSON.stringify(data.user)
);



window.location.href =
"dashboard.html";


}



});