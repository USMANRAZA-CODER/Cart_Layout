const customShopContainer = document.querySelector(".custom-shop-container");
const cartItems = document.querySelector(".cart-items");

customShopContainer.addEventListener("click", (e) => {
  const currentElement = e.target;

  if (currentElement.classList.contains("shop-item-button")) {
    const mainShopItemDiv = currentElement.parentElement.parentElement;
    const cartItemName =
      mainShopItemDiv.querySelector(".shop-item-title").innerText;
    const cartItemPrice =
      mainShopItemDiv.querySelector(".shop-item-price").innerText;

    const cartItemImage = mainShopItemDiv.querySelector(".shop-item-image").src;

    const divElement = document.createElement("div");
    divElement.className = "cart-row";
    divElement.innerHTML = `<div class="cart-item cart-column">
      <img
        class="cart-item-image"
        src="${cartItemImage}"
        width="100"
        height="100"
      />
      <span class="cart-item-title">${cartItemName}</span>
    </div>
    <span class="cart-column">
      $ <span class="cart-price-item-item">${cartItemPrice}</span>
    </span>
    <div class="cart-quantity cart-column" style="flex-grow:1;">
      <input class="cart-quantity-input" type="number" value="1" />
      <button class="btn btn-danger btn-remove" type="button">
        REMOVE
      </button>
    </div>`;

    cartItems.append(divElement);

    console.log(divElement, "divElement");

    // console.log(cartItemName, "cartItemName");
    // console.log(cartItemPrice, "cartItemPrice");
    // console.log(cartItemImage, "cartItemImage");
  }
});
function calculateTotal() {

  const cartrow = document.querySelectorAll("cart-items")


  let total = 0;
  cartrow.forEach((cartrow) => {
    const cartprice = cartrow.querySelector(".cart-price-item-item").innerText
    const cartqty = cartrow.querySelector(".cart-quantity-input").innerText
  })


}
console.log(calculateTotal, "ca");