const halfcontainer = document.querySelector(".half-section")
const cartItems = document.querySelector(".cart-items");
// console.log(halfcontainer);

halfcontainer.addEventListener("click", (e) => {
    const currentElement = e.target


    if (currentElement.classlist.contains(".main-button")) {
        const buttonmain = currentElement.parentElement.parentElement;
        const title =
            buttonmain.querySelector(".main-div-h1").innertext;
        const price =
            buttonmain.querySelector(".span-price").innertext;
        const img =
            buttonmain.querySelector(".main-div-img").src;
    }
    const divElement = document.createElement("div")
    divElement.className = ".second-section-main"
    divElement.innerHTML

    console.log(currentElement);
})

