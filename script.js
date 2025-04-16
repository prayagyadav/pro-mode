const place = "cern";
const apiURL = "https://www.prayagyadav.com/api/whereabouts?place=".concat(
  place,
);

fetch(apiURL)
  .then((response) => response.json())
  .then((data) => {
    document.getElementById("name").textContent = data.name;
    document.getElementById("date").textContent = data.date;
    document.getElementById("time").textContent = data.time;
    document.getElementById("temperature").textContent = data.temperature;
    document.getElementById("description").textContent = data.description;
  })
  .catch((error) => {
    console.error("Error fetching API:", error);
    document.getElementById("name").textContent = "Error loading data";
  });
