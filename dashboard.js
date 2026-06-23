// Initialize LocalStorage Data if not present
const defaultPets = [
  {
    id: "pet-1",
    name: "Cooper",
    breed: "Golden Retriever",
    age: "3 years",
    vaccineStatus: "Up to date",
    feedingSchedule: "2 cups dry kibble at 8:00 AM and 5:00 PM"
  },
  {
    id: "pet-2",
    name: "Luna",
    breed: "French Bulldog",
    age: "1.5 years",
    vaccineStatus: "Up to date",
    feedingSchedule: "1 cup wet food at 8:00 AM and 6:00 PM"
  }
];

const defaultReservations = [
  {
    id: "res-1",
    petName: "Cooper",
    service: "Daycare Session",
    date: "2026-06-25",
    addons: "Grooming Bath",
    status: "Confirmed"
  },
  {
    id: "res-2",
    petName: "Luna",
    service: "Overnight Boarding",
    date: "2026-06-28",
    addons: "None",
    status: "Confirmed"
  }
];

if (!localStorage.getItem('pets')) {
  localStorage.setItem('pets', JSON.stringify(defaultPets));
}
if (!localStorage.getItem('reservations')) {
  localStorage.setItem('reservations', JSON.stringify(defaultReservations));
}

// Global Variables
let currentPets = JSON.parse(localStorage.getItem('pets'));
let currentReservations = JSON.parse(localStorage.getItem('reservations'));

// Initialize DOM
document.addEventListener('DOMContentLoaded', () => {
  renderPets();
  renderReservations();
  populatePetSelectOptions();
  setupEventListeners();
  checkUrlParams();
});

// Check url parameters to pre-fill services
function checkUrlParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const serviceParam = urlParams.get('service');
  if (serviceParam) {
    const serviceSelect = document.getElementById('booking-service');
    if (serviceSelect) {
      if (serviceParam === 'daycare') serviceSelect.value = 'Daycare Session';
      else if (serviceParam === 'boarding') serviceSelect.value = 'Overnight Boarding';
      else if (serviceParam === 'grooming') serviceSelect.value = 'Luxury Spa Grooming';
      else if (serviceParam === 'training') serviceSelect.value = 'Positive Training Session';
    }
  }
}

// Render Pet Profiles
function renderPets() {
  const container = document.getElementById('pet-profiles-container');
  if (!container) return;
  container.innerHTML = '';

  currentPets.forEach(pet => {
    const card = document.createElement('div');
    card.className = 'pet-card';
    card.innerHTML = `
      <div class="pet-header">
        <div style="display:flex; align-items:center; gap:12px;">
          <div class="pet-avatar-placeholder">🐶</div>
          <div>
            <h3>${pet.name}</h3>
            <span style="color:var(--slate-text); font-size:0.9rem;">${pet.breed} • ${pet.age}</span>
          </div>
        </div>
        <button class="btn btn-outline" style="padding: 6px 12px; font-size: 0.85rem;" onclick="deletePet('${pet.id}')">Remove</button>
      </div>
      <div class="pet-details">
        <div class="pet-detail-item"><strong>Vaccines:</strong> <span class="badge-status vaccine">${pet.vaccineStatus}</span></div>
        <div class="pet-detail-item"><strong>Feeding:</strong> ${pet.feedingSchedule}</div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Render Bookings List
function renderReservations() {
  const container = document.getElementById('reservations-list');
  if (!container) return;
  container.innerHTML = '';

  if (currentReservations.length === 0) {
    container.innerHTML = `<p style="color:var(--slate-text); text-align:center; padding:20px;">No upcoming reservations found.</p>`;
    return;
  }

  currentReservations.forEach(res => {
    const row = document.createElement('div');
    row.className = 'reservation-item';
    row.innerHTML = `
      <div style="display:flex; align-items:center; gap:15px;">
        <span style="font-size:1.8rem;">📅</span>
        <div>
          <h4 style="font-family:var(--font-heading); color:var(--charcoal);">${res.service}</h4>
          <span style="color:var(--slate-text); font-size:0.9rem;">For: <strong>${res.petName}</strong> | Date: ${res.date}</span>
          ${res.addons !== 'None' && res.addons ? `<div style="font-size:0.85rem; color:var(--accent);">★ Add-on: ${res.addons}</div>` : ''}
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:15px;">
        <span class="badge-status status-${res.status.toLowerCase()}">${res.status}</span>
        <button class="btn btn-outline" style="padding: 6px 12px; font-size:0.85rem; border-color:var(--accent); color:var(--accent);" onclick="cancelReservation('${res.id}')">Cancel</button>
      </div>
    `;
    container.appendChild(row);
  });
}

// Populate Pet selection Dropdown inside Bookings Form
function populatePetSelectOptions() {
  const select = document.getElementById('booking-pet');
  if (!select) return;
  select.innerHTML = '';

  currentPets.forEach(pet => {
    const opt = document.createElement('option');
    opt.value = pet.name;
    opt.textContent = pet.name;
    select.appendChild(opt);
  });
}

// Delete Pet Profile
window.deletePet = function(petId) {
  currentPets = currentPets.filter(p => p.id !== petId);
  localStorage.setItem('pets', JSON.stringify(currentPets));
  renderPets();
  populatePetSelectOptions();
};

// Cancel Reservation
window.cancelReservation = function(resId) {
  currentReservations = currentReservations.filter(r => r.id !== resId);
  localStorage.setItem('reservations', JSON.stringify(currentReservations));
  renderReservations();
};

// Setup Listeners
function setupEventListeners() {
  // Add Pet Form Submit
  const petForm = document.getElementById('add-pet-form');
  if (petForm) {
    petForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('pet-name').value;
      const breed = document.getElementById('pet-breed').value;
      const age = document.getElementById('pet-age').value;
      const vaccine = document.getElementById('pet-vaccines').value;
      const feeding = document.getElementById('pet-feeding').value;

      const newPet = {
        id: 'pet-' + Date.now(),
        name,
        breed,
        age,
        vaccineStatus: vaccine,
        feedingSchedule: feeding
      };

      currentPets.push(newPet);
      localStorage.setItem('pets', JSON.stringify(currentPets));

      renderPets();
      populatePetSelectOptions();
      petForm.reset();
      alert(`Successfully added ${name}'s profile!`);
    });
  }

  // Book Reservation Form Submit
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const petName = document.getElementById('booking-pet').value;
      const service = document.getElementById('booking-service').value;
      const date = document.getElementById('booking-date').value;
      const addons = document.getElementById('booking-addons').value;

      if (!petName) {
        alert("Please add a pet profile first before booking!");
        return;
      }

      const newRes = {
        id: 'res-' + Date.now(),
        petName,
        service,
        date,
        addons,
        status: 'Confirmed'
      };

      currentReservations.push(newRes);
      localStorage.setItem('reservations', JSON.stringify(currentReservations));

      renderReservations();
      bookingForm.reset();
      alert("Reservation confirmed successfully!");
    });
  }

  // Live Webcam Selector Tab Logic
  const webcamButtons = document.querySelectorAll('.cam-tab');
  const webcamFrame = document.getElementById('webcam-view');
  const webcamTitle = document.getElementById('webcam-title-display');

  if (webcamButtons && webcamFrame && webcamTitle) {
    webcamButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        webcamButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const camName = btn.getAttribute('data-cam');
        webcamTitle.textContent = btn.textContent;
        
        // Change image background/content simulated live streams
        if (camName === 'playroom') {
          webcamFrame.style.backgroundImage = "url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800')";
        } else if (camName === 'garden') {
          webcamFrame.style.backgroundImage = "url('https://images.unsplash.com/photo-1477884213960-b131f76a6619?auto=format&fit=crop&q=80&w=800')";
        } else if (camName === 'suites') {
          webcamFrame.style.backgroundImage = "url('https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=800')";
        }
      });
    });
  }
}
