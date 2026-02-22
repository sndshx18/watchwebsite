document.getElementById("searchInput").addEventListener("input", function () {
  const input = this.value.toUpperCase();
  const productGrid = document.getElementById("productGrid");
  const productCards = productGrid.getElementsByClassName("product-card");

  for (let i = 0; i < productCards.length; i++) {
    const productName = productCards[i].getAttribute("data-name").toUpperCase();
    if (productName.indexOf(input) > -1) {
      productCards[i].style.display = "";
    } else {
      productCards[i].style.display = "none";
    }
  }
});

function addToCart(productName) {
  alert(`${productName} added to cart!`);
  // Add logic to handle cart functionality here
}
