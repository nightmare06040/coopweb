// Branch data for Philippine locations
const branches = [
  {
    name: "Main Branch(Magsingal)",
    address: "072 Gomez St, Magsingal, Ilocos Sur",
    phone: "(02) 8123-4567",
    hours: "9:00 AM - 5:00 PM",
    lat: 17.687703,
    lng: 120.426664,
  },
  {
    name: "Bantay Branch",
    address: "Bantay, Ilocos Sur",
    phone: "(032) 254-1234",
    hours: "9:00 AM - 5:00 PM",
    lat: 17.579122,
    lng: 120.391326,
  },
  {
    name: "Narvacan Branch",
    address: "Narvacan, Ilocos Sur",
    phone: "(082) 221-5678",
    hours: "9:00 AM - 5:00 PM",
    lat: 17.438650,
    lng: 120.469435,
  },
  {
    name: "Candon Branch",
    address: "2 Foronda ST, Candon City",
    phone: "(02) 8765-4321",
    hours: "9:00 AM - 5:00 PM",
    lat: 17.190681,
    lng: 120.448937,
  },
  {
    name: "San Juan Branch",
    address: "Bannuar, San Juan",
    phone: "(02) 8876-5432",
    hours: "9:00 AM - 5:00 PM",
    lat: 17.744633,
    lng: 120.458637,
  },
  {
    name: "Batac Branch",
    address: "City of Batac, Ilocos Norte",
    phone: "(033) 335-7890",
    hours: "9:00 AM - 5:00 PM",
    lat: 18.055438,
    lng: 120.557554,
  },
  {
    name: "San Nicolas Branch",
    address: "San Nicolas, San Nicolas",
    phone: "(034) 444-2468",
    hours: "9:00 AM - 5:00 PM",
    lat: 18.171056,
    lng: 120.600478,
  },
  {
    name: "Laoag City",
    address: "Brgy.7-A,Nstra.Sra.de Natividad, Laoag City",
    phone: "(088) 857-1357",
    hours: "9:00 AM - 5:00 PM",
    lat: 18.196945,
    lng: 120.590479,
  },
]

// Initialize map
let map
const markers = []
const L = window.L // Declare the L variable

function initMap() {
  map = L.map("map").setView([12.8797, 121.774], 6)

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map)

  // Add markers for each branch
  branches.forEach((branch, index) => {
    const marker = L.marker([branch.lat, branch.lng]).addTo(map)
    marker.bindPopup(`
            <strong>${branch.name}</strong><br>
            ${branch.address}<br>
            📞 ${branch.phone}<br>
            🕐 ${branch.hours}
        `)
    markers.push(marker)

    // Add click listener to branch list
    document.getElementById(`branch-${index}`)?.addEventListener("click", () => {
      marker.openPopup()
      map.setView([branch.lat, branch.lng], 12)
    })
  })

  populateBranchList()
}

// Populate branch list sidebar
function populateBranchList() {
  const branchInfo = document.getElementById("branchInfo")
  branchInfo.innerHTML = branches
    .map(
      (branch, index) => `
        <div class="branch-item" id="branch-${index}">
            <h4>${branch.name}</h4>
            <p><strong>📍</strong> ${branch.address}</p>
            <p><strong>📞</strong> ${branch.phone}</p>
            <p><strong>🕐</strong> ${branch.hours}</p>
        </div>
    `,
    )
    .join("")

  // Add click listeners
  branches.forEach((branch, index) => {
    document.getElementById(`branch-${index}`)?.addEventListener("click", () => {
      const marker = markers[index]
      marker.openPopup()
      map.setView([branch.lat, branch.lng], 12)
    })
  })
}

// Mobile hamburger menu
const hamburger = document.querySelector(".hamburger")
const navMenu = document.querySelector(".nav-menu")

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex"
  })
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
      navMenu.style.display = "none"
    }
  })
})

// Contact form submission
const contactForm = document.querySelector(".contact-form")
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    alert("Thank you for your message! We will get back to you soon.")
    contactForm.reset()
  })
}

// Initialize map when page loads
document.addEventListener("DOMContentLoaded", initMap)

