const fishData = [
  {
    name: "Largemouth Bass",
    habitat: "Warm lakes, ponds, weeds, docks",
    bait: "Soft plastics, spinnerbaits, topwater frogs",
    season: "Spring–Fall",
    difficulty: "Beginner friendly",
    image: "https://images.unsplash.com/photo-1627895450998-4c0c756eeef9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Walleye",
    habitat: "Deep lakes, rocky points, river channels",
    bait: "Jigs, minnows, crankbaits, nightcrawlers",
    season: "Spring and early summer",
    difficulty: "Medium",
    image: "https://images.unsplash.com/photo-1517016006573-2eefaa2f5b63?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Rainbow Trout",
    habitat: "Cold streams, creeks, stocked lakes",
    bait: "Spinners, flies, PowerBait, worms",
    season: "Spring",
    difficulty: "Easy to medium",
    image: "https://images.unsplash.com/photo-1605303566388-a20a675cba1f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Northern Pike",
    habitat: "Weedy bays, shallow lakes, backwaters",
    bait: "Spoons, swimbaits, jerkbaits, live bait",
    season: "Spring–Fall",
    difficulty: "Aggressive fighter",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1517016006573-2eefaa2f5b63?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1470165511815-34e78ff7a111?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=1400&q=80",
];

const lureOptions = {
  Clear: {
    Sunny: "Natural colors: green pumpkin, silver, shad, brown, or clear-water jerkbaits.",
    Cloudy: "Moving baits: white spinnerbaits, silver crankbaits, or subtle topwater.",
    Windy: "Louder baits: chatterbaits, spinnerbaits, and lipless cranks near wind-blown banks.",
    Rainy: "Dark topwater, black buzzbaits, or slow soft plastics around cover.",
  },
  Stained: {
    Sunny: "Chartreuse accents, black/blue jigs, brighter crankbaits, and paddle tails.",
    Cloudy: "White/chartreuse spinnerbait, chatterbait, or squarebill near cover.",
    Windy: "Use vibration: spinnerbaits, bladed jigs, and rattling crankbaits.",
    Rainy: "Black/blue jig, dark worm, or noisy topwater around shallow cover.",
  },
  Muddy: {
    Sunny: "Big profile baits: black/blue jig, chartreuse crankbait, or spinnerbait.",
    Cloudy: "Dark colors and vibration: black buzzbait, chatterbait, or Colorado blade spinnerbait.",
    Windy: "Go loud and slow: rattles, vibration, and big silhouettes close to cover.",
    Rainy: "Fish tight to structure with dark jigs, worms, and noisy shallow baits.",
  },
};

const fishGrid = document.getElementById("fishGrid");
const fishSearch = document.getElementById("fishSearch");
const featuredFishImage = document.getElementById("featuredFishImage");
const featuredFishName = document.getElementById("featuredFishName");
const featuredFishHabitat = document.getElementById("featuredFishHabitat");

function renderFish(list) {
  fishGrid.innerHTML = "";

  list.forEach((fish) => {
    const card = document.createElement("div");
    card.className = "fish-card";
    card.innerHTML = `
      <img src="${fish.image}" alt="${fish.name}">
      <div class="fish-card-content">
        <h3>${fish.name}</h3>
        <p>${fish.bait}</p>
        <p><strong>${fish.difficulty}</strong></p>
      </div>
    `;

    card.addEventListener("click", () => {
      featuredFishImage.src = fish.image;
      featuredFishName.textContent = fish.name;
      featuredFishHabitat.textContent = fish.habitat;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    fishGrid.appendChild(card);
  });
}

fishSearch.addEventListener("input", () => {
  const query = fishSearch.value.toLowerCase();
  const filtered = fishData.filter((fish) =>
    `${fish.name} ${fish.habitat} ${fish.bait} ${fish.season}`.toLowerCase().includes(query)
  );
  renderFish(filtered);
});

function updatePlan() {
  const tripType = document.getElementById("tripType").value;
  const weather = document.getElementById("weather").value;
  const skill = document.getElementById("skill").value;
  const planResult = document.getElementById("planResult");

  let recommendation;

  if (tripType === "Creek") {
    recommendation = "Try trout with small spinners, worms, or flies near shaded pools.";
  } else if (tripType === "River") {
    recommendation = "Work current breaks, bridges, and rocky edges with jigs or crankbaits.";
  } else if (weather === "Cloudy") {
    recommendation = "Cloud cover is great for moving baits like spinnerbaits, chatterbaits, and crankbaits.";
  } else if (skill === "Beginner") {
    recommendation = "Start with worms, bobbers, or soft plastics around docks and weed edges.";
  } else {
    recommendation = "Target points, drop-offs, and structure with a mix of finesse and reaction baits.";
  }

  planResult.textContent = recommendation;
}

document.getElementById("tripType").addEventListener("change", updatePlan);
document.getElementById("weather").addEventListener("change", updatePlan);
document.getElementById("skill").addEventListener("change", updatePlan);

const galleryImage = document.getElementById("galleryImage");
const galleryThumbs = document.getElementById("galleryThumbs");

gallery.forEach((image, index) => {
  const thumb = document.createElement("img");
  thumb.src = image;
  thumb.alt = "Fishing thumbnail";

  if (index === 0) {
    thumb.classList.add("active");
  }

  thumb.addEventListener("click", () => {
    galleryImage.src = image;
    document.querySelectorAll(".thumb-grid img").forEach((img) => img.classList.remove("active"));
    thumb.classList.add("active");
  });

  galleryThumbs.appendChild(thumb);
});

function updateLure() {
  const clarity = document.getElementById("waterClarity").value;
  const weather = document.getElementById("lureWeather").value;
  document.getElementById("lureResult").textContent = lureOptions[clarity][weather];
}

document.getElementById("waterClarity").addEventListener("change", updateLure);
document.getElementById("lureWeather").addEventListener("change", updateLure);

const catchList = document.getElementById("catchList");
const catchName = document.getElementById("catchName");
const catchSize = document.getElementById("catchSize");
const addCatch = document.getElementById("addCatch");

addCatch.addEventListener("click", () => {
  if (catchName.value.trim() === "") return;

  const empty = catchList.querySelector(".empty");
  if (empty) empty.remove();

  const item = document.createElement("div");
  item.className = "catch-item";
  item.innerHTML = `
    <div>
      <strong>${catchName.value}</strong>
      <p>${catchSize.value || "Unknown size"}</p>
    </div>
    <span>${new Date().toLocaleDateString()}</span>
  `;

  catchList.prepend(item);
  catchName.value = "";
  catchSize.value = "";
});

renderFish(fishData);
updatePlan();
updateLure();
