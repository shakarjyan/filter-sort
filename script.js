const products = [
  {
    id: 1,
    name: "MacBook Pro",
    price: 5500,
    category: "tech",
    image: "https://picsum.photos/200?random=1",
  },
  {
    id: 2,
    name: "ყავის აპარატი",
    price: 450,
    category: "home",
    image: "https://picsum.photos/200?random=2",
  },
  {
    id: 3,
    name: "iPhone 15",
    price: 3200,
    category: "tech",
    image: "https://picsum.photos/200?random=3",
  },
  {
    id: 4,
    name: "სასადილო მაგიდა",
    price: 800,
    category: "home",
    image: "https://picsum.photos/200?random=4",
  },
  {
    id: 5,
    name: "AirPods Max",
    price: 1800,
    category: "tech",
    image: "https://picsum.photos/200?random=5",
  },
  {
    id: 6,
    name: "მტვერსასრუტი",
    price: 600,
    category: "home",
    image: "https://picsum.photos/200?random=6",
  },
  {
    id: 7,
    name: "მონიტორი 4K",
    price: 1200,
    category: "tech",
    image: "https://picsum.photos/200?random=7",
  },
  {
    id: 8,
    name: "ტოსტერი",
    price: 120,
    category: "home",
    image: "https://picsum.photos/200?random=8",
  },
];


const container = document.getElementById("students-container");
const showAll = document.getElementById("show-all");
const showTech = document.getElementById("show-tech");
const sortPrice = document.getElementById("sort-price");

const productsView = (produqtebi) => {
  container.innerHTML = "";
  produqtebi.forEach((product) => {
    container.innerHTML += `<div class="card">
        <img src="${product.image}" alt="produqtis foto">
        <p>${product.name}</p>
        <p>${product.price}</p>
      </div>`;
  });
};

showAll.addEventListener("click", () => { productsView(products);
});

showTech.addEventListener("click", () => { const tech = products.filter(
    (product) => product.category === "tech");
  productsView(tech);
});

sortPrice.addEventListener("click", () => { const sortedProducts = [...products].sort((a, b) => a.price - b.price);
  productsView(sortedProducts);
});

// productsView(products);
