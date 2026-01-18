// main.js
console.log("main.js loaded");

const destinations = [
  { id:1, name:"Paris, France", category:"city", price:1200, image:"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=60", desc:"Romantic city, Eiffel Tower and museums." },
  { id:2, name:"Bali, Indonesia", category:"beach", price:900, image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60", desc:"Tropical beaches, temples & surf." },
  { id:3, name:"New York, USA", category:"city", price:1500, image:"https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=60", desc:"Skyscrapers, Broadway and nightlife." },
  { id:4, name:"Swiss Alps, Switzerland", category:"mountain", price:1700, image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60", desc:"Snowy peaks and alpine villages." },
  { id:5, name:"Goa, India", category:"beach", price:700, image:"https://images.unsplash.com/photo-1508264165352-258a6d9be204?auto=format&fit=crop&w=800&q=60", desc:"Vibrant beaches and seafood." },
  { id:6, name:"Kerala Backwaters, India", category:"adventure", price:1100, image:"https://images.unsplash.com/photo-1508110891048-1b3a967b25b8?auto=format&fit=crop&w=800&q=60", desc:"Houseboats, calm waters and nature." }
];

const container = document.getElementById('destinationList');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const budgetFilter = document.getElementById('budgetFilter');
const resetBtn = document.getElementById('resetBtn');
document.getElementById('year').innerText = new Date().getFullYear();

function render(list){
  container.innerHTML = list.map(d => `
    <div class="card" data-id="${d.id}">
      <img src="${d.image}" alt="${d.name}">
      <div class="card-body">
        <h3>${d.name}</h3>
        <p>${d.desc}</p>
        <div class="card-meta">
          <div class="price">$${d.price}</div>
          <button onclick="viewDetails(${d.id})">View Details</button>
        </div>
      </div>
    </div>
  `).join('');
}

function viewDetails(id){
  // navigate to destination page
  window.location.href = `destination.html?id=${id}`;
}

function applyFilters(){
  let q = searchInput.value.trim().toLowerCase();
  let cat = categoryFilter.value;
  let bud = budgetFilter.value;

  let filtered = destinations.filter(d => {
    if(q && !d.name.toLowerCase().includes(q) && !d.desc.toLowerCase().includes(q)) return false;
    if(cat && d.category !== cat) return false;
    if(bud){
      if(bud === 'low' && d.price >= 1000) return false;
      if(bud === 'mid' && (d.price < 1000 || d.price > 1400)) return false;
      if(bud === 'high' && d.price <= 1400) return false;
    }
    return true;
  });

  render(filtered);
}

// initial render
render(destinations);

// events
searchInput.addEventListener('input', applyFilters);
categoryFilter.addEventListener('change', applyFilters);
budgetFilter.addEventListener('change', applyFilters);
resetBtn.addEventListener('click', () => {
  searchInput.value = '';
  categoryFilter.value = '';
  budgetFilter.value = '';
  render(destinations);
});
