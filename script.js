
// // ———————————————————
// // Google Maps + Live Location
// // ———————————————————

// // Declare map globally so other functions can access it
// let map;
// let userMarker = null;

// // This function is called by Google Maps API when script is ready
// function initMap() {
//   // Default fallback center (Delhi)
//   const defaultLocation = { lat: 28.6139, lng: 77.2090 };

//   // Create the map object
//   map = new google.maps.Map(document.getElementById("map"), {
//     zoom: 14,
//     center: defaultLocation,
//     mapTypeId: "roadmap", // 'roadmap', 'satellite', etc.
//   });

//   // Hide map loading message
//   document.getElementById("mapLoading").style.display = "none";
//   document.querySelector(".map-container").classList.add("map-loaded");

//   // Try to use user’s live location if possible
//   if (navigator.geolocation) {
//     // Show loading text again until location is found
//     document.getElementById("mapLoading").style.display = "flex";

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const userLatLng = {
//           lat: position.coords.latitude,
//           lng: position.coords.longitude,
//         };

//         // Center map on user's location
//         map.setCenter(userLatLng);

//         // Add a marker for user
//         if (userMarker) {
//           userMarker.setMap(null); // remove old marker
//         }
//         userMarker = new google.maps.Marker({
//           position: userLatLng,
//           map: map,
//           title: "Your Location",
//           // Optional: use custom icon
//           // icon: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png"
//         });

//         // Optional: show location in text
//         const userLocationEl = document.getElementById("userLocation");
//         const lat = userLatLng.lat.toFixed(4);
//         const lng = userLatLng.lng.toFixed(4);
//         if (userLocationEl) {
//           userLocationEl.innerHTML = `
//             📍 Your location:
//             <strong>${lat}, ${lng}</strong>
//           `;
//         }

//         // Hide map loading once location is shown
//         document.getElementById("mapLoading").style.display = "none";
//       },
//       (error) => {
//         console.error("Geolocation error:", error);

//         // If location fails, still show map at default location
//         document.getElementById("mapLoading").style.display = "none";
//         // marker and location show remain as fallback (default center)
//       },
//       { timeout: 10000, maximumAge: 60000, enableHighAccuracy: true }
//     );
//   } else {
//     // If browser doesn't support geolocation, just show map
//     document.getElementById("mapLoading").style.display = "none";
//   }
// }



// SafarSaathi – Smart Bus Tracking System (with real-time location)

// DOM elements
const findBusesBtn = document.getElementById('findBusesBtn');
const busList = document.getElementById('busList');
const loader = document.getElementById('loader');


// Optional: add element for showing user location (you can add this in HTML if wanted)
// If you want to show location, uncomment the line below and add a <div id="userLocation"></div>
  const userLocationEl = document.getElementById('userLocation');

// Sample nearby buses data (dummy)
const sampleBuses = [
  {
    route: "Dehradun City Loop",
    busNumber: "BUS-101",
    direction: "Clockwise",
    eta: "3 min",
    status: "On time"
  },
  {
    route: "ISBT Inter‑City",
    busNumber: "BUS-205",
    direction: "To ISBT",
    eta: "5 min",
    status: "On time"
  },
  {
    route: "Mussoorie Express",
    busNumber: "BUS-308",
    direction: "To Mussoorie",
    eta: "8 min",
    status: "Slight delay"
  }
];

// Helper: show loading state
function startLoading() {
  findBusesBtn.disabled = true;
  findBusesBtn.classList.add('loading');
  busList.innerHTML = '<p class="loading-text">Finding buses near you...</p>';
}

// Helper: stop loading state
function stopLoading() {
  findBusesBtn.disabled = false;
  findBusesBtn.classList.remove('loading');
}



// Helper: format coords nicely (2 decimal places)
function formatCoords(lat, lon) {
  return {
    lat: lat.toFixed(4),
    lon: lon.toFixed(4)
  };
}

// Show location (for UI – you can custom‑style this in CSS)
function displayUserLocation(lat, lon)
{
  const coords = formatCoords(lat, lon);
  // Example: add location text above the buses
  const locationText = document.createElement('p');
  locationText.className = 'user-location-text';
  locationText.innerHTML = `📍 Your location: <strong>${coords.lat}, ${coords.lon}</strong>`;
 if (userLocationEl) 
  {
       userLocationEl.innerHTML = locationText.innerHTML;
  }

}

// Show friendly error message
function showError(message) {
  busList.innerHTML = `<p class="error-message">${message}</p>`;
  stopLoading();
}

// Main function: fetch location and then show buses
function fetchLocationAndBuses() {
   console.log("Button clicked");
  startLoading();

  // Check if Geolocation is supported
  if (!navigator.geolocation) {
    console.log("Geolocation NOT supported");
    showError("Your browser doesn't support location services.");
    return;
  }

  // Request current position
  navigator.geolocation.getCurrentPosition(
    (position) => {
      // Success: got user location
      const { latitude, longitude } = position.coords;

      // Optionally display user location
      displayUserLocation(latitude, longitude);

      // Simulate API delay (2–3 seconds) before showing buses
      setTimeout(() => {
        busList.innerHTML = ''; // clear loading text

        // Show user location again so it stays on top
        displayUserLocation(latitude, longitude);

        // Add each bus
        sampleBuses.forEach(bus => {
          const busItem = document.createElement('div');
          busItem.className = 'bus-item';

          busItem.innerHTML = `
            <div class="bus-icon">🚌</div>
            <div class="bus-info">
              <h3>${bus.route}</h3>
              <p>${bus.busNumber} • ${bus.direction}</p>
            </div>
            <div class="bus-eta">
              <div class="time">${bus.eta}</div>
              <div class="status">${bus.status}</div>
            </div>
          `;

          busList.appendChild(busItem);
        });

        stopLoading();
      }, 2000); // 2 seconds delay
    },
    (error) => {
      // Error handling: user denied, unavailable, etc.
      let msg;
      switch (error.code) {
        case error.PERMISSION_DENIED:
          msg = "Please allow location access to find nearby buses.";
          break;
        case error.POSITION_UNAVAILABLE:
          msg = "Location information is unavailable. Please try again.";
          break;
        case error.TIMEOUT:
          msg = "Location request timed out. Please check your connection.";
          break;
        default:
          msg = "An unknown error occurred while fetching your location.";
          break;
      }
      showError(msg);
    },
    // Optional options (timeout, accuracy)
    { timeout: 10000 }
  );
}

// Event listener for button
findBusesBtn.addEventListener('click', fetchLocationAndBuses);
  

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

function closeMenu() {
  navMenu.classList.remove('open');
  navToggle.classList.remove('active');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
}

function openMenu() {
  navMenu.classList.add('open');
  navToggle.classList.add('active');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Close menu');
}

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.contains('open');
  isOpen ? closeMenu() : openMenu();
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');

    if (window.innerWidth <= 860) {
      closeMenu();
    }
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 860) {
    closeMenu();
  }
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});

const langBtn = document.getElementById("langBtn");
const langMenu = document.getElementById("langMenu");

langBtn.addEventListener("click", () => {
  langMenu.classList.toggle("show");
});

document.addEventListener("DOMContentLoaded", () => {
  const findBusesBtn = document.getElementById("findBusesBtn");
  const mapSection = document.getElementById("mapSection");
  const routeSearchSection = document.getElementById("routeSearchSection");
  const fromInput = document.getElementById("fromInput");
  const toInput = document.getElementById("toInput");
  const searchRouteBtn = document.getElementById("searchRouteBtn");
  const busList = document.getElementById("busList");

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  // Dummy routes and buses
  const routes = [
    {
      from: "meerut",
      to: "delhi",
      buses: [
        {
          name: "SafarSaathi Express",
          time: "10:15 AM",
          type: "government",
          id: "gov1"
        },
        {
          name: "City Star",
          time: "11:30 AM",
          type: "private",
          id: "pri1"
        },
        {
          name: "Delhi College Bus",
          time: "02:00 PM",
          type: "college",
          id: "col1"
        }
      ]
    },
    {
      from: "meerut",
      to: "noida",
      buses: [
        { name: "Noida Shuttle", time: "09:00 AM", type: "government", id: "gov2" },
        { name: "Metro Plus", time: "10:45 AM", type: "private", id: "pri2" }
      ]
    },
    {
      from: "meerut",
      to: "ghaziabad",
      buses: [
        { name: "Ghaziabad Express", time: "08:30 AM", type: "government", id: "gov3" },
        { name: "City College Bus", time: "12:15 PM", type: "college", id: "col2" }
      ]
    },
    {
      from: "delhi",
      to: "noida",
      buses: [
        { name: "Metro Connect", time: "07:00 AM", type: "government", id: "gov4" },
        { name: "Swift Noida", time: "09:20 AM", type: "private", id: "pri3" }
      ]
    }
  ];

  // Show / hide sections
  function showAppSections() {
    mapSection.classList.remove("hidden");
    routeSearchSection.classList.remove("hidden");
  }

  function hideAppSections() {
    mapSection.classList.add("hidden");
    routeSearchSection.classList.add("hidden");
  }

  // Reset when page loads
  hideAppSections();

  // Check login state each time button is clicked
  findBusesBtn.addEventListener("click", () => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (!loggedIn) {
      findBusesBtn.disabled = true;
      findBusesBtn.querySelector(".btn-text").textContent = "Redirecting...";
      window.location.href = "login.html";
      return;
    }

    showAppSections();
  });

  // Search buses by route
  function searchBuses(from, to) {
    from = from.trim().toLowerCase();
    to = to.trim().toLowerCase();

    for (const route of routes) {
      if (route.from === from && route.to === to) {
        return route.buses;
      }
    }

    return [];
  }

  // Render bus list with Track Bus button
  function renderBusList(buses) {
    busList.innerHTML = "";

    if (buses.length === 0) {
      busList.innerHTML = `
        <div class="bus-no-result">
          No buses found for this route. Please try another route.
        </div>
      `;
      return;
    }

    buses.forEach((bus) => {
      const busTypeClass = `bus-type-${bus.type}`;

      const busItem = document.createElement("div");
      busItem.className = "bus-item";
      busItem.dataset.busId = bus.id; // track by id

      busItem.innerHTML = `
        <div class="bus-info">
          <div class="bus-name">${bus.name}</div>
          <div class="bus-time">${bus.time}</div>
        </div>
        <div class="bus-type ${busTypeClass}">${bus.type.toUpperCase()}</div>
        <button class="track-bus-btn" data-bus-id="${bus.id}">
          Track Bus
        </button>
      `;

      busList.appendChild(busItem);

      // Inject Track details container after the bus card
      const detailsEl = document.createElement("div");
      detailsEl.className = "bus-track-details";
      detailsEl.id = `track-${bus.id}`;
      detailsEl.innerHTML = `
        <p><strong>Current Location:</strong> ${bus.name} Baithapur Chowk, Meerut</p>
        <p><strong>ETA (from start):</strong> ${bus.time}</p>
      `;
      busList.appendChild(detailsEl);
    });

    // Add click listeners to Track Bus buttons
    const trackBtns = document.querySelectorAll(".track-bus-btn");
    trackBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const busId = e.target.dataset.busId;
        const details = document.getElementById(`track-${busId}`);

        if (details.style.display === "block") {
          details.style.display = "none";
        } else {
          details.style.display = "block";
        }
      });
    });
  }

  // Search button click
  searchRouteBtn.addEventListener("click", () => {
    const from = fromInput.value;
    const to = toInput.value;

    if (!from || !to) {
      busList.innerHTML = `
        <div class="bus-no-result">
          Please enter both From and To locations.
        </div>
      `;
      return;
    }

    const buses = searchBuses(from, to);
    renderBusList(buses);
  });

  // Optional: pressing Enter in inputs also triggers search
  fromInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchRouteBtn.click();
  });

  toInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchRouteBtn.click();
  });

  // Filters: All / Government / Private / College
  const filterAll = document.getElementById("filterAll");
  const filterGovernment = document.getElementById("filterGovernment");
  const filterPrivate = document.getElementById("filterPrivate");
  const filterCollege = document.getElementById("filterCollege");

  function showFilter(category) {
    const buses = document.querySelectorAll(".bus-item");
    buses.forEach((bus) => {
      const busType = bus.querySelector(".bus-type").textContent.toLowerCase();

      if (category === "all") {
        bus.style.display = "grid";
      } else if (category === "government" && busType === "GOVERNMENT") {
        bus.style.display = "grid";
      } else if (category === "private" && busType === "PRIVATE") {
        bus.style.display = "grid";
      } else if (category === "college" && busType === "COLLEGE") {
        bus.style.display = "grid";
      } else {
        bus.style.display = "none";
      }
    });
  }

  if (filterAll) filterAll.addEventListener("click", () => showFilter("all"));
  if (filterGovernment) filterGovernment.addEventListener("click", () => showFilter("government"));
  if (filterPrivate) filterPrivate.addEventListener("click", () => showFilter("private"));
  if (filterCollege) filterCollege.addEventListener("click", () => showFilter("college"));
});