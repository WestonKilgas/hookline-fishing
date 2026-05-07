// script.js

const fishData = [
  {
    name:"Largemouth Bass",
    habitat:"Warm lakes, ponds, weeds, docks",
    bait:"Soft plastics, spinnerbaits, frogs",
    image:"https://images.unsplash.com/photo-1627895450998-4c0c756eeef9?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name:"Walleye",
    habitat:"Deep lakes and rocky points",
    bait:"Jigs, minnows, crankbaits",
    image:"https://images.unsplash.com/photo-1517016006573-2eefaa2f5b63?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name:"Rainbow Trout",
    habitat:"Cold streams and creeks",
    bait:"Spinners, flies, worms",
    image:"https://images.unsplash.com/photo-1605303566388-a20a675cba1f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    name:"Northern Pike",
    habitat:"Weedy bays and shallow lakes",
    bait:"Spoons, swimbaits, jerkbaits",
    image:"https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80"
  }
];

const fishGrid = document.getElementById("fishGrid");
const fishSearch = document.getElementById("fishSearch");

const featuredFishImage = document.getElementById("featuredFishImage");
const featuredFishName = document.getElementById("featuredFishName");
const featuredFishHabitat = document.getElementById("featuredFishHabitat");

function renderFish(list){

  fishGrid.innerHTML = "";

  list.forEach((fish)=>{

    const card = document.createElement("div");

    card.className = "fish-card";

    card.innerHTML = `
      <img src="${fish.image}">
      <div class="fish-card-content">
        <h3>${fish.name}</h3>
        <p>${fish.bait}</p>
      </div>
    `;

    card.addEventListener("click",()=>{

      featuredFishImage.src = fish.image;
      featuredFishName.textContent = fish.name;
      featuredFishHabitat.textContent = fish.habitat;

      window.scrollTo({
        top:0,
        behavior:"smooth"
      });

    });

    fishGrid.appendChild(card);

  });

}

fishSearch.addEventListener("input",()=>{

  const query = fishSearch.value.toLowerCase();

  const filtered = fishData.filter((fish)=>
    fish.name.toLowerCase().includes(query)
  );

  renderFish(filtered);

});

function updatePlan(){

  const tripType = document.getElementById("tripType").value;

  const weather = document.getElementById("weather").value;

  const skill = document.getElementById("skill").value;

  const result = document.getElementById("planResult");

  if(tripType === "Creek"){
    result.textContent =
    "Try trout with small spinners and worms near shaded pools.";
  }

  else if(weather === "Cloudy"){
    result.textContent =
    "Cloudy weather is great for moving baits like spinnerbaits.";
  }

  else if(skill === "Beginner"){
    result.textContent =
    "Use worms, bobbers, or soft plastics around docks.";
  }

  else{
    result.textContent =
    "Target drop-offs and structure with crankbaits and jigs.";
  }

}

document.getElementById("tripType")
.addEventListener("change",updatePlan);

document.getElementById("weather")
.addEventListener("change",updatePlan);

document.getElementById("skill")
.addEventListener("change",updatePlan);

const lureOptions = {

  Clear:{
    Sunny:"Natural colors like green pumpkin and silver work best.",
    Cloudy:"White spinnerbaits and subtle topwater work well.",
    Windy:"Use chatterbaits and loud crankbaits.",
    Rainy:"Dark topwater and soft plastics."
  },

  Stained:{
    Sunny:"Chartreuse and black-blue baits.",
    Cloudy:"Spinnerbaits and squarebills.",
    Windy:"Use vibrating lures.",
    Rainy:"Dark worms and jigs."
  },

  Muddy:{
    Sunny:"Big profile crankbaits and spinnerbaits.",
    Cloudy:"Dark noisy lures.",
    Windy:"Loud rattling baits.",
    Rainy:"Fish tight to cover."
  }

};

function updateLure(){

  const clarity =
  document.getElementById("waterClarity").value;

  const weather =
  document.getElementById("lureWeather").value;

  document.getElementById("lureResult")
  .textContent = lureOptions[clarity][weather];

}

document.getElementById("waterClarity")
.addEventListener("change",updateLure);

document.getElementById("lureWeather")
.addEventListener("change",updateLure);

const catchList =
document.getElementById("catchList");

document.getElementById("addCatch")
.addEventListener("click",()=>{

  const catchName =
  document.getElementById("catchName");

  const catchSize =
  document.getElementById("catchSize");

  if(catchName.value.trim()===""){
    return;
  }

  const empty =
  catchList.querySelector(".empty");

  if(empty){
    empty.remove();
  }

  const item =
  document.createElement("div");

  item.className = "catch-item";

  item.innerHTML = `
    <strong>${catchName.value}</strong>
    <p>${catchSize.value}</p>
  `;

  catchList.prepend(item);

  catchName.value = "";
  catchSize.value = "";

});

const homeFishInfo = {

  "Largemouth Bass":{
    text:"Bass like weeds, docks, shade, and warm shallow areas.",
    meter:"45%"
  },

  "Rainbow Trout":{
    text:"Trout like cold streams and shaded pools.",
    meter:"35%"
  },

  "Walleye":{
    text:"Walleye hold near rocks and deeper water.",
    meter:"70%"
  },

  "Northern Pike":{
    text:"Pike hide around weeds and ambush baitfish.",
    meter:"60%"
  }

};

const homeFishName =
document.getElementById("homeFishName");

const homeFishText =
document.getElementById("homeFishText");

const homeFishMeter =
document.getElementById("homeFishMeter");

function selectHomeFish(name){

  homeFishName.textContent = name;

  homeFishText.textContent =
  homeFishInfo[name].text;

  homeFishMeter.style.width =
  homeFishInfo[name].meter;

}

document.querySelectorAll(".lake-fish")
.forEach((fish)=>{

  fish.addEventListener("click",()=>{

    selectHomeFish(fish.dataset.fish);

  });

});

document.getElementById("randomFishBtn")
.addEventListener("click",()=>{

  const names =
  Object.keys(homeFishInfo);

  const random =
  names[Math.floor(Math.random()*names.length)];

  selectHomeFish(random);

});

renderFish(fishData);

updatePlan();

updateLure();