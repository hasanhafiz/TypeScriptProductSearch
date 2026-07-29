// Mock Product Dataset Object
type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  img: string
}


const products: Product[] = [
  { id: 1, name: "Wireless Noise-Canceling Headphones", category: "Electronics", price: 199.99, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=640&h=640&fit=crop" },
  { id: 2, name: "Minimalist Leather Watch", category: "Accessories", price: 125.00, img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=640&h=640&fit=crop" },
  { id: 3, name: "Premium Leather Running Shoes", category: "Footwear", price: 89.95, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=640&h=640&fit=crop" },
  { id: 4, name: "4K Ultra HD Action Camera", category: "Electronics", price: 249.00, img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=640&h=640&fit=crop" },
  { id: 5, name: "Ergonomic Mechanical Keyboard", category: "Electronics", price: 79.99, img: "https://images.unsplash.com/photo-1760656523257-4f89c1e41fb1?w=640&h=640&fit=crop" },
  { id: 6, name: "Waterproof Canvas Backpack", category: "Accessories", price: 55.00, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=640&h=640&fit=crop" },
  { id: 7, name: "Stainless Steel Water Bottle", category: "Accessories", price: 34.99, img: "https://images.unsplash.com/photo-1624469786827-13be4e09a992?w=640&h=640&fit=crop" },
  { id: 8, name: "Wireless Charging Pad", category: "Electronics", price: 29.99, img: "https://images.unsplash.com/photo-1633381638729-27f730955c23?w=640&h=640&fit=crop" },
  { id: 9, name: "Premium Yoga Mat", category: "Footwear", price: 49.95, img: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=640&h=640&fit=crop" },
  { id: 10, name: "Bluetooth Speaker Portable", category: "Electronics", price: 69.99, img: "https://images.unsplash.com/photo-1598034989845-48532781987e?w=640&h=640&fit=crop" },
  { id: 11, name: "Electric Mouse", category: "Electronics", price: 5.99, img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=640&h=640&fit=crop" }
];

const productGrid = document.getElementById('productGrid') as HTMLElement;
const noResults = document.getElementById('noResults') as HTMLElement;
const searchInput = document.getElementById('searchInput') as HTMLInputElement;
const resetBtn = document.getElementById('resetBtn') as HTMLButtonElement;

const categoryFilter = document.getElementById('categoryFilter') as HTMLInputElement;

// call displayProducts() method on document on load
document.addEventListener("DOMContentLoaded", () => {
  displayProducts(products);

  // add event listener
  searchInput.addEventListener('input', () => {
    filterProducts();
  });

  categoryFilter.addEventListener('change', () => {
    filterProducts();
  });

  resetBtn.addEventListener('click', () => {
    resetFilters();
  });

})

function resetFilters() {
  categoryFilter.value = 'all';
  searchInput.value = '';
  displayProducts(products);
  noResults.classList.add('hidden');
}

// filter products
function filterProducts() {
  const textQuery = searchInput.value.toLowerCase().trim();
  const activeCategory = categoryFilter.value;
  noResults.classList.add('hidden');  // Hide "no results" message
  // console.log(activeCategory);

  const filtered = products.filter((product) => {
    const matchesText = product.name.toLowerCase().includes(textQuery);
    const matchesCategory = (product.category === activeCategory) || (activeCategory === 'all');

    return matchesText && matchesCategory;
  })

  // console.log(filtered);
  displayProducts(filtered);
}

// load Products
function displayProducts(productsList: Product[]) {

  productGrid.innerHTML = "";
  // productGrid.replaceChildren();
  noResults.classList.add('hidden');  // Hide "no results" message

  // console.log(productGrid);
  // console.log(productsList);

  if (productsList.length === 0) {
    // console.log('no result: found');
    noResults.classList.remove('hidden'); // Show "no results" if empty
    return;
  }

  productsList.forEach((product: Product) => { // ✅ Fixed: use parameter, not global
    const cardHolder = document.createElement('div');
    cardHolder.className = 'col-sm-6 col-md-3 item wow fadeIn';
    cardHolder.innerHTML = `
          <div class="row m0 featured-img">
              <img width="263" height="263" src="${product.img}" alt="">
          </div>
          <h4 class="title">${product.name}</h4>
          <h5 class="category">${product.category}</h5>
          <h4 class="price">${product.price}</h4>
          <a href="#product-choose" class="btn">CHOOSE</a>
    `;
    productGrid.appendChild(cardHolder);
  });

}