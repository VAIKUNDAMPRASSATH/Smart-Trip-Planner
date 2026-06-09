// LOGIN CHECK

const loggedUser =
localStorage.getItem("user");


if(!loggedUser){

    window.location.href =
    "index.html";

}


const currentUser =
JSON.parse(loggedUser);


const userId =
currentUser._id;



// USER NAME DISPLAY

if(document.getElementById("userName")){


document.getElementById("userName")
.innerText =
`Hi, ${currentUser.name} 👋`;


}




const form =
document.getElementById("tripForm");


let tripCount = 0;

let totalBudget = 0;

let editId = null;





// DISPLAY TRIPS


function displayTrip(trip){


const tripList =
document.getElementById("tripList");


document.getElementById("emptyState")
.style.display="none";



tripList.innerHTML += `


<div class="trip-card">


<h3>📍 ${trip.destination}</h3>


<p>🏷 ${trip.category}</p>


<p class="status-badge">

🚦 ${trip.status}

</p>



<p class="budget">

💰 Budget: ₹${trip.budget}

</p>



<p>

📅 ${trip.startDate} → ${trip.endDate}

</p>



<p>

📝 ${trip.notes}

</p>




<button
class="edit-btn"
onclick='editTrip(${JSON.stringify(trip)})'
>

✏️ Edit

</button>



<button
class="delete-btn"
onclick="deleteTrip('${trip._id}')"
>

🗑 Delete

</button>



</div>


`;



tripCount++;

totalBudget += Number(trip.budget);



document.getElementById("totalTrips")
.innerText =
tripCount;



document.getElementById("totalBudget")
.innerText =
`₹${totalBudget}`;


}








// LOAD USER TRIPS


window.onload = async()=>{


const response =
await fetch(

`https://smart-trip-planner-t3oh.onrender.com/trips?userId=${userId}`

);



const trips =
await response.json();



trips.forEach((trip)=>{


displayTrip(trip);


});


};









// ADD + UPDATE TRIP


form.addEventListener("submit",async(e)=>{


e.preventDefault();



const trip={


destination:
document.getElementById("destination").value,


budget:
document.getElementById("budget").value,


category:
document.getElementById("category").value,


status:
document.getElementById("status").value,


startDate:
document.getElementById("startDate").value,


endDate:
document.getElementById("endDate").value,


notes:
document.getElementById("notes").value,


userId:
userId


};




let url =
"https://smart-trip-planner-t3oh.onrender.com/addTrip";


let method =
"POST";



if(editId){


url =
`https://smart-trip-planner-t3oh.onrender.com/updateTrip/${editId}`;


method =
"PUT";


}





const response =
await fetch(
url,
{

method:method,


headers:{

"Content-Type":"application/json"

},


body:
JSON.stringify(trip)


}

);



const data =
await response.json();



alert(data.message);



editId=null;



document
.querySelector("#tripForm button")
.innerText =
"Add Trip";



location.reload();


});









// EDIT


function editTrip(trip){


editId =
trip._id;



document.getElementById("destination").value =
trip.destination;


document.getElementById("budget").value =
trip.budget;


document.getElementById("category").value =
trip.category;


document.getElementById("status").value =
trip.status;


document.getElementById("startDate").value =
trip.startDate;


document.getElementById("endDate").value =
trip.endDate;


document.getElementById("notes").value =
trip.notes;




document
.querySelector("#tripForm button")
.innerText =
"Update Trip";


}









// DELETE


async function deleteTrip(id){


await fetch(

`https://smart-trip-planner-t3oh.onrender.com/deleteTrip/${id}`,

{

method:"DELETE"

}

);



alert(
"Trip Deleted Successfully"
);



location.reload();


}









// SEARCH


document
.getElementById("searchTrip")
.addEventListener("input",(e)=>{


const value =
e.target.value.toLowerCase();



document
.querySelectorAll(".trip-card")
.forEach((card)=>{


card.style.display =

card.innerText
.toLowerCase()
.includes(value)

?

"block"

:

"none";


});


});









// LOGOUT


document
.getElementById("logoutBtn")
.addEventListener("click",()=>{


localStorage.removeItem("user");


window.location.href =
"index.html";


});










// DARK MODE


const darkBtn =
document.getElementById("darkBtn");


darkBtn.addEventListener("click",()=>{


document.body.classList.toggle("dark");


if(document.body.classList.contains("dark")){


darkBtn.innerText="☀️";


}

else{


darkBtn.innerText="🌙";


}


});