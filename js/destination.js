// destination.js
console.log("destination.js loaded");

const allDest = [
  { id:1, name:"Paris, France", image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=60", description:"Explore the romantic streets, museums and iconic Eiffel Tower.", itinerary:["Eiffel Tower & Seine cruise","Louvre & Montmartre","Versailles day trip"], price:1200 },
  { id:2, name:"Bali, Indonesia", image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=60", description:"Beaches, temples, rice terraces and vibrant culture.", itinerary:["Beach day & sunset","Ubud temples & rice terraces","Waterfalls & adventure"], price:900 },
  { id:3, name:"New York, USA", image:"https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1200&q=60", description:"Big city energy: Times Square, Broadway and Central Park.", itinerary:["Times Square & Broadway","Central Park & museums","Statue of Liberty"], price:1500 },
  { id:4, name:"Swiss Alps, Switzerland", image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=60", description:"Snow-capped mountains and world-class skiing.", itinerary:["Ski day","Mountain villages","Scenic train"], price:1700 },
  { id:5, name:"Goa, India", image:"https://images.unsplash.com/photo-1508264165352-258a6d9be204?auto=format&fit=crop&w=1200&q=60", description:"Sun, sand and parties.", itinerary:["Beach time","Local food & markets","Water sports"], price:700 },
  { id:6, name:"Kerala Backwaters, India", image:"https://images.unsplash.com/photo-1508110891048-1b3a967b25b8?auto=format&fit=crop&w=1200&q=60", description:"Relaxing houseboat stays and lush scenery.", itinerary:["Houseboat cruise","Local stops","Backwater walks"], price:1100 }
];

const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get('id'), 10);

// DOM
const wrapper = document.getElementById('detailWrapper');
document.getElementById('year2').innerText = new Date().getFullYear();

// find selection
const selected = allDest.find(d => d.id === id) || allDest[0]; // fallback first

// build detail HTML
wrapper.innerHTML = `
  <div class="detail-left">
    <img src="${selected.image}" alt="${selected.name}" />
  </div>
  <div class="detail-right">
    <h2>${selected.name}</h2>
    <p class="muted">${selected.description}</p>
    <h4>Itinerary</h4>
    <ul class="itinerary">
      ${selected.itinerary.map(i => `<li>${i}</li>`).join('')}
    </ul>
    <div class="book-row">
      <div class="price" style="font-size:20px">$${selected.price} / person</div>
      <button id="openBooking" class="btn-primary">Book Now</button>
    </div>
    <p style="margin-top:10px;color:var(--muted)">Secure booking — demo mode (no payment).</p>
  </div>
`;

// modal logic
const modal = document.getElementById('bookingModal');
const openBtn = document.getElementById('openBooking');
const closeBtn = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const bookingForm = document.getElementById('bookingForm');
const successBox = document.getElementById('bookSuccess');
const modalTitle = document.getElementById('modalTitle');

openBtn && openBtn.addEventListener('click', () => {
  modal.style.display = 'flex';
  modalTitle.innerText = `Book: ${selected.name}`;
  successBox.classList.add('hidden');
  bookingForm.classList.remove('hidden');
});

function closeModal(){
  modal.style.display = 'none';
}
closeBtn && closeBtn.addEventListener('click', closeModal);
cancelBtn && cancelBtn.addEventListener('click', closeModal);
window.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });

// handle booking submit
bookingForm && bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('b_name').value.trim();
  const email = document.getElementById('b_email').value.trim();
  const travelers = parseInt(document.getElementById('b_travelers').value,10);
  const date = document.getElementById('b_date').value;

  if(!name||!email||!date) {
    alert('Please fill all fields');
    return;
  }

  // Save booking to localStorage (demo)
  const bookings = JSON.parse(localStorage.getItem('bookings')||'[]');
  bookings.push({ id:selected.id, name, email, travelers, date, created: new Date().toISOString() });
  localStorage.setItem('bookings', JSON.stringify(bookings));

  bookingForm.classList.add('hidden');
  successBox.classList.remove('hidden');
  successBox.innerText = `Booking confirmed for ${name}! We sent a confirmation to ${email}.`;

  setTimeout(() => {
    closeModal();
  }, 1800);
});
