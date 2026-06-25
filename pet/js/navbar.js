document.addEventListener("DOMContentLoaded", () => {

    fetch("components/navbar.html")

    .then(response => response.text())

    .then(data => {

        document.getElementById("navbar").innerHTML = data;

        updateCartCount();

    });

});

function updateCartCount(){

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(item => {

        total += item.qty;

    });

    setTimeout(() => {

        let badge =
        document.getElementById("cart-count");

        if(!badge) return;

        badge.innerText = total;

        if(total <= 0){

            badge.style.display = "none";

        }else{

            badge.style.display = "flex";

        }

    },300);

}