function addToCart(name, price, image) {

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    let existing =
    cart.find(item => item.name === name);

    if(existing){

        existing.qty += 1;

    }else{

        cart.push({

            name: name,
            price: price,
            image: image,
            qty: 1

        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Produk berhasil ditambahkan ke keranjang!");

    if(typeof updateCartCount === "function"){
        updateCartCount();
    }

}

function buyNow(name, price, image){

    let cart = [

        {
            name: name,
            price: price,
            image: image,
            qty: 1
        }

    ];

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    window.location.href =
    "checkout.html";

}

function updateCartCount(){

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(item => {

        total += item.qty;

    });

    let badge =
    document.getElementById("cart-count");

    if(!badge) return;

    badge.innerText = total;

    if(total <= 0){

        badge.style.display = "none";

    }else{

        badge.style.display = "flex";

    }

}