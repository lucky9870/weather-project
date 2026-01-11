console.info("welcome weather forecaster")
// document.querySelector(".searchbar").addEventListener("keyup", function() {
//   let input = this.value.toLowerCase();
//   let items = document.querySelectorAll(".list li");
//   items.forEach(item => {
//     item.style.display = item.textContent.toLowerCase().includes(input) ? "" : "none";
//     item.addEventListener("click", () => {
//         console.log("click")
//     // Put the clicked item's text into the search bar
//     document.querySelector(".searchbar").value = item.textContent;
//     document.querySelector(".searchbar").style.borderRadius = "30px"
//     // Optional: hide the list after selection
//     document.querySelector(".list").style.display = "none";
//   });

//   });

// });
// let searching = true;
// document.querySelector(".searchbar").addEventListener("click",()=>{
//     console.log("click")
//     if(searching){
//         document.querySelector(".list").style.display = "";
//         document.querySelector(".searchbar").style.borderRadius = "15px 15px 0px 0px"
//         searching=false;
//     }
//     else{
//         document.querySelector(".list").style.display = "none";
//         document.querySelector(".searchbar").style.borderRadius = "30px"
//         searching=true;
//     }
// })

const apiKey = "245a617be9333b3f254a12afd35090a7"
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

async function checkWeather(city){
    let response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    let data = await response.json();
    console.log(data)
    document.querySelector(".location").innerHTML = data.name;
    document.querySelector(".temperature").innerHTML = Math.round(data.main.temp) + "°";
    document.querySelector(".humidity .l-u").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind .l-u").innerHTML = data.wind.speed + "Km/h";
    document.querySelector(".middle img").src = data.weather[0].main + ".svg";
}
const searchbox = document.querySelector(".searchbar");
const searchbtn = document.querySelector(".search"); 


searchbtn.addEventListener("click",()=>{
    checkWeather(searchbox.value);
    searchbox.value = ""
})





