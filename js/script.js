const products = [
  {
    name: "Shoes",
    price: 80,
  },
  {
    name: "Shirt",
    price: 30,
  },
  {
    name: "Watch",
    price: 100,
  },

  {
    name: "Bag",
    price: 50,
  },

  {
    name: "Jacket",
    price: 120,
  },
];

const showBtn = document.querySelector(".show-btn");
const filterBtn = document.querySelector(".filter-btn");
const sortBtn = document.querySelector(".sort-btn");
const totalBtn = document.querySelector(".total-btn");
const result = document.querySelector("#result");
const total = document.querySelector("#total");

showBtn.addEventListener("click", () => {
  const showProducts = products.map((product) => {
    return {
      name: product.name,
      price: product.price,
    };
  });
  const displayProducts = showProducts.map((product) => {
    return `<p>${product.name} - $${product.price}</p>`;
  });
  const displayedProducts = displayProducts.join("");
  result.innerHTML = displayedProducts;
});

filterBtn.addEventListener("click", () => {
  const filteredProducts = products.filter((product) => {
    return product.price < 80;
  });
  const filteredProductsArray = filteredProducts.map((product) => {
    return `<p>${product.name} - $${product.price}</p>`;
  });
  const finalProducts = filteredProductsArray.join("");
  result.innerHTML = finalProducts;
});

sortBtn.addEventListener("click", () => {
  const copiedProducts = [...products];
  const sortedProducts = copiedProducts.sort((a, b) => {
    return a.price - b.price;
  });
  const newArray = sortedProducts.map((product) => {
    return `<p>${product.name} - $${product.price}</p>`;
  });
  const finalArray = newArray.join("");
  result.innerHTML = finalArray;
});

totalBtn.addEventListener("click", () => {
  const totalProducts = products.reduce((total, product) => {
    return total + product.price;
  }, 0);
  total.innerHTML = `Total: $${totalProducts}`;
});
