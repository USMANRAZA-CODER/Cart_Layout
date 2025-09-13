
const halfcontainer = document.querySelector(".half-section")
const cartItems = document.querySelector(".cart-items");
// console.log(cartItems);


halfcontainer.addEventListener("click", (e) => {
  const currentElement = e.target


  if (currentElement.classList.contains("shop-item-button")) {
    const buttonmain = currentElement.parentElement.parentElement;

    const cartItemNameh1 =
      buttonmain.querySelector(".main-div-h1").innerHTML;
    const cartItemNamePrice =
      buttonmain.querySelector(".span-price").innerHTML;
    const cartItemNameimg =
      buttonmain.querySelector(".main-div-img").src;

    let isThisItemIsExist = false;

    const cartRows = document.querySelectorAll(".cart-items .cart-row");


    console.log(cartRows)
    cartRows.forEach((cartRow) => {
      const productNameCart =
        cartRow.querySelector(".cart-item-title").innerText;

      if (productNameCart === cartItemNameh1) {
        isThisItemIsExist = true;

        const cartQty = cartRow.querySelector(".cart-quantity-input");

        cartQty.value = parseInt(cartQty.value) + 1;
      }
    });

    // const divElement = document.createElement("div");
    // divElement.className = "cart-row";
    // divElement.innerHTML = `<div class="cart-item cart-column">
    //           <img
    //             class="cart-item-image"
    //             src="${cartItemNameimg}"

    //           />
    //           <span class="cart-item-title">${cartItemNameh1}</span>
    //         </div>
    //         <span class="cart-column">
    //           $ <span class="cart-price-item-item">${cartItemNamePrice}</span>
    //         </span>
    //         <div class="cart-quantity cart-column" style="flex-grow:1;">
    //           <input class="cart-quantity-input" type="number" value="1" />
    //           <button class="btn btn-danger btn-remove" type="button">
    //             REMOVE
    //           </button>
    //         </div>`;

    // cartItems.append(divElement);

    if (!isThisItemIsExist) {
      const divElement = document.createElement("div");
      divElement.className = "cart-row";
      divElement.innerHTML = `<div class="cart-item cart-column">
              <img
                class="cart-item-image"
                src="${cartItemNameimg}"
               
              />
              <span class="cart-item-title">${cartItemNameh1}</span>
            </div>
            <span class="cart-column">
              $ <span class="cart-price-item-item">${cartItemNamePrice}</span>
            </span>
            <div class="cart-quantity cart-column" style="flex-grow:1;">
              <input class="cart-quantity-input" type="number" value="1" />
              <button class="btn btn-danger btn-remove" type="button">
                REMOVE
              </button>
            </div>`;

      cartItems.append(divElement);
    }


    calculateTotal();

  }

})
function calculateTotal() {
  console.log("calculateTotal");

  const cartRows = document.querySelectorAll(".cart-items  .cart-row");

  let total = 0;
  cartRows.forEach((cartRow) => {
    const cartPrice = cartRow.querySelector(".cart-price-item-item").innerText;
    const Qty = cartRow.querySelector(".cart-quantity-input").value;
    total += parseFloat(cartPrice) * parseFloat(Qty);
  });
  const getTotal = document.querySelector(".cart-total-price")
  getTotal.innerText = `$${total.toFixed(2)}`;
}



cartItems.addEventListener("change", (e) => {
  const currentElement = e.target;


  if (currentElement.classList.contains("cart-quantity-input")) {
    if (currentElement.value <= 1) {
      currentElement.value = 1;
    }
  }
  calculateTotal();

});
cartItems.addEventListener("click", (e) => {
  const currentElement = e.target;

  if (currentElement.classList.contains("btn-remove")) {
    if (confirm("Are you sure you want to remove this item?")) {
      currentElement.parentElement.parentElement.remove();
      calculateTotal();
    }
  }
});