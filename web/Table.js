
// Sabhi Add to Cart buttons ko select karo
const cartBtns = document.querySelectorAll("button");

cartBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Item Added to Cart!");
    });
});
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.05)";
        card.style.transition = ".3s";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
}); const readMoreBtns = document.querySelectorAll(".readMore");

readMoreBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const text = btn.previousElementSibling;
        text.style.maxHeight = "none";
        btn.style.display = "none";
    });
});// ---------- PRODUCTS ----------
const products = [
    {
        img: "img1.jpg",
        title: "Trending Girl Tops",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        img: "img2.jpg",
        title: "Trending Girl Tops",
        rating: "⭐⭐⭐⭐⭐"
    },
    {
        img: "img3.jpg",
        title: "Trending Girl Tops",
        rating: "⭐⭐⭐⭐⭐"
    }
];

let productHTML = "";
products.forEach(p => {
    productHTML += `
        <div class="card">
            <img src="${p.img}" alt="product">
            <h3>${p.title}</h3>
            <p>${p.rating}</p>
            <button>Add To Cart</button>
        </div>
    `;
});

document.getElementById("products").innerHTML = productHTML;


// ---------- FOOTER ----------
const footerData = {
    Trends: ["Service", "Customer", "Satisfaction"],
    "About Us": ["Address : Lorem ipsum dolor", "Service", "Customer"],
    Contact: ["9989003229", "Customer", "Coming up.."],
    Trending: ["Service", "Customer", "Shops"]
};

let footerHTML = "";
for (let title in footerData) {
    footerHTML += `
        <div class="footer-col">
            <h3>${title}</h3>
            ${footerData[title].map(item => `<p>${item}</p>`).join("")}
        </div>
    `;
}

document.getElementById("footer").innerHTML = footerHTML;
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html, body {
    height: 100%;
}

body {
    font-family: "Helvetica Neue", Arial, sans-serif;
    background: #fafafa;
    color: #222;
    line-height: 1.4;
}

/* Outer container to center page and add horizontal padding */
.container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 18px 24px;
}

/* NAVBAR */
nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 0;
}

/* Logo */
.logo h1 {
    font-size: 28px;
    font-weight: 700;
    color: #111;
    letter-spacing: -0.5px;
}

/* navigation list - horizontal */
nav ul {
    list-style: none;
    display: flex;
    align-items: center;
    gap: 22px;
}

/* If your HTML has <li> then multiple <a> in single li, this still targets anchors */
nav a {
    text-decoration: none;
    color: #222;
    font-size: 15px;
    padding: 6px 8px;
    transition: color .18s ease, transform .12s ease;
}

/* mark the active/home link if it has id="Home" */
nav a#Home {
    color: #47b7a3;
    /* mint/teal like screenshot */
    font-weight: 600;
}
.card{
    display: flex;
    justify-content: center;
}
.card .crd{
    width: 300px;
    height: 500px;
    background-color: #fff;
    margin-inline: 11px;
}
.crd img{
    width: 55%;
}
/* hover state */
nav a:hover {
    color: #47b7a3;
    transform: translateY(-1px);
}

/* cart icon (fontawesome) - ensure horizontal alignment */
nav i.fa-cart-shopping {
    font-size: 18px;
    color: #222;
    margin-left: 6px;
}

/* MAIN HERO SECTION */
.main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 48px 0 32px;
    gap: 24px;
}

/* Left text block */
.maintext {
    flex: 1 1 55%;
    max-width: 720px;
}

/* small lead text */
.maintext h2 {
    font-size: 18px;
    color: #6f6f6f;
    font-weight: 500;
    margin-bottom: 8px;
}

/* big green heading (Super Value Deals) */
h1.top {
    font-size: 56px;
    /* desktop size */
    margin: 8px 0 6px;
    line-height: 1.02;
    color: #2fb6a0;
    /* teal/green */
    font-weight: 700;
    letter-spacing: -1px;
}

.maintext h1:not(.top) {
    font-size: 48px;
    color: #111;
    margin-bottom: 18px;
    font-weight: 700;
    line-height: 1.02;
}

/* paragraph under headings */
.maintext p {
    color: #7b7b7b;
    font-size: 16px;
    max-width: 560px;
    margin-bottom: 22px;
}

/* CTA button */
.maintext button {
    background: #2fb6a0;
    color: #fff;
    border: none;
    padding: 12px 22px;
    font-size: 16px;
    border-radius: 4px;
    cursor: pointer;
    box-shadow: 0 6px 18px rgba(47, 182, 160, 0.12);
    transition: transform .14s ease, box-shadow .14s ease, opacity .12s;
}

/* button hover/focus */
.maintext button:hover,
.maintext button:focus {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(47, 182, 160, 0.14);
    opacity: 0.98;
}

/* Right image */
.main img {
    flex: 0 0 40%;
    max-width: 420px;
    width: 40%;
    height: auto;
    display: block;
    object-fit: cover;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
    border-radius: 4px;
}

.main img[alt=""] {
    background: transparent;
}
/* ====== Section Heading ====== */
.Trends{
    width: 100%;
    padding: 40px 0;
    text-align: center;
}

.Trends .head h1{
    font-size: 32px;
    margin-bottom: 30px;
}

.Trends .head h1 span{
    color: #1abc9c;
    font-weight: bold;
}

/* ====== Cards Container ====== */
.card{
    width: 100%;
    display: flex;
    justify-content: center;
    gap: 30px;
    flex-wrap: wrap;
    padding: 10px 20px;
}

/* ====== Single Card Box ====== */
.crd{
    width: 280px;
    background: #ffffff;
    padding: 20px;
    border-radius: 15px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    text-align: center;
    transition: 0.3s ease-in-out;
}

.crd:hover{
    transform: scale(1.04);
}

/* ====== Images ====== */
.crd img{
    width: 100%;
    height: 330px;
    object-fit: cover;
    border-radius: 10px;
}

/* ====== Title ====== */
.crd h2{
    margin: 15px 0;
    font-size: 18px;
    font-weight: bold;
}

.letter {
    width: 100%;
    background: #08203e;
    padding: 40px 20px;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
}

.letterText h1 {
    font-size: 28px;
    margin-bottom: 10px;
}

.letterText p {
    max-width: 500px;
    line-height: 22px;
}

.inp {
    display: flex;
    gap: 10px;
    margin-top: 10px;
}

.inp input {
    padding: 10px;
    width: 250px;
    border: none;
    border-radius: 4px;
}

.inp button {
    background: #00b8b8;
    border: none;
    padding: 10px 20px;
    border-radius: 4px;
    color: white;
    cursor: pointer;
}

.inp button:hover {
    background: #019999;
}.card {
    width: 220px;
    padding: 15px;
    text-align: center;
    background: white;
    border-radius: 6px;
    box-shadow: 0 0 5px #ccc;
    margin: 20px;
}

.card img {
    width: 100%;
}

.card h3 {
    margin: 10px 0;
}

.card button {
    background: #00b8b8;
    color: white;
    padding: 8px 15px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.card button:hover {
    background: #019999;
}

/* RESPONSIVE - stack on smaller screens */
@media (max-width: 900px) {
    .main {
        gap: 14px;
        padding: 32px 0;
    }

    h1.top {
        font-size: 44px;
    }

    .maintext h1:not(.top) {
        font-size: 36px;
    }

    .main img {
        width: 45%;
        max-width: 300px;
        flex: 0 0 45%;
    }
}

@media (max-width: 700px) {
    nav ul {
        gap: 12px;
        font-size: 14px;
    }

    .container {
        padding: 12px;
    }

    .main {
        flex-direction: column-reverse;
        align-items: flex-start;
    }

    .maintext {
        width: 100%;
        max-width: 100%;
        padding-right: 0;
    }

    h1.top {
        font-size: 34px;
    }

    .maintext h1:not(.top) {
        font-size: 28px;
        margin-bottom: 12px;
    }

    .main img {
        width: 70%;
        max-width: 360px;
        margin-bottom: 18px;
        align-self: center;
    }

    .maintext p {
        margin-bottom: 14px;
    }
}

/* small touchscreen adjustments for the button */
@media (hover: none) {
    .maintext button {
        transform: none;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
    }
}<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Project</title>
    <link rel="stylesheet" href="./project.css">
</head>

<body>
    <div class="container">
        <nav>
            <div class="logo">
                <h1>Trends</h1>
            </div>
            <ul>
                <li>
                    <a id="Home">Home</a>
                    <a>Shops</a>
                    <a>Blog</a>
                    <a>About</a>
                    <a>content</a>
                    <i class="fa-solid fa-cart-shopping"></i>
                </li>
            </ul>
        </nav>

        <!--main page-->

        <div class="main">
            <div class="maintext">
                <h2>Trends</h2>
                <h1 class="top">Super Value Deals</h1>
                <h1>On All products</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa ducimus, maiores ipsum ipsam quia qui
                    vel at possimus doloribus quidem suscipit eum nam velit? Iste recusandae aliquam omnis cum vel!</p>
                <button>Explore</button>
            </div>
            <img src="../21.jpg" alt="">
        </div>

        <!--cards-->
        <div class="Trend">
            <div class="head">
                <h1>Trends <span>Woman Wear</span></h1>
            </div>
        </div>
        <div class="card">
            <div class="crd">
                <img src="../4.jpg" alt="">
                <div class="crdText">
                    <h2>Milkmaid Mini Dress</h2>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i> <br>
                    <button>Add to Card</button>
                </div>
            </div>
        <div class="card">
        </div>
        <div class="crd">
            <img src="../10.jpg" alt="">
            <div class="crdText">
                <h2>Fit and Flare Dress</h2>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star-half-stroke"></i> <br>
                <button>Add to Card</button>
            </div>
        </div>
        <div class="card">
            <div class="crd">
                <div class="crdtText">
                    <img src="../11.jpg" alt="">
                    <div class="crdText">
                        <h2>Ruched Mini Dress</h2>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star-half-stroke"></i> <br>
                        <button>Add to Card</button>
                    </div>
                </div>
                <!---- woman Dress --->
                <div class="Trends">
                    <div class="head">
                        <h1>Trends <span>Woman Wear</span></h1>
                    </div>

                    <div class="crd">
                        <img src="../9.jpg" alt="">
                        <h2>Halter Maxi Dress</h2>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star-half-stroke"></i> <br>
                        <button>Add to Card</button>
                    </div>
                </div>
                <div class="crd">
                    <img src="../20.jpg" alt="">
                    <h2>Pleated Mini Shirtdress</h2>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i> <br>
                    <button>Add to Card</button>
                </div>
                <div class="card">
                    <div class="crd">
                        <img src="../7.jpg" alt="">
                        <h2>Voluminous Mini Dress</h2>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star-half-stroke"></i> <br>
                        <button>Add to Card</button>
                    </div>


                    <!---- Blogs--->


                    <div class="Trends">
                        <div class="head">
                            <h1>Trends <span>Woman Tops</span></h1>
                        </div>
                        <div class="Card">
                            <div class="Blog">
                                <img src="../12.jpg" alt="">
                                <div class="BlogText">
                                    <h2>Halter Cowl Midi Dress</h2>
                                    <p>Lorem ipsum dolor sit amet
                                        consectetur adipisicing
                                        elit. Enim tenetur commodi
                                        recusandae. Dignissimos
                                        aperiam voluptates quo id
                                        doloremque neque quaerat
                                        totam iure porro.
                                        Cupiditate.</p>
                                    <a href="">Read More</a>
                                </div>
                            </div>
                            <div class="Blog">
                                <img src="../13.jpg" alt="">
                                <div class="BlogText">
                                    <h2>Cottagecore High</h2>
                                    <p>Lorem ipsum dolor sit amet
                                        consectetur adipisicing
                                        elit. Enim tenetur commodi
                                        recusandae. Dignissimos
                                        aperiam voluptates quo id
                                        doloremque neque quaerat
                                        totam iure porro.
                                        Cupiditate.</p>
                                    <a href="">Read More</a>
                                </div>
                            </div>
                            <div class="Blog">
                                <img src="../14.avif" alt="">
                                <div class="BlogText">
                                    <h2>Floral Mini Sundress</h2>
                                    <p>Lorem ipsum dolor sit amet
                                        consectetur adipisicing
                                        elit. Enim tenetur commodi
                                        recusandae. Dignissimos
                                        aperiam voluptates quo id
                                        doloremque neque quaerat
                                        totam iure porro.
                                        Cupiditate.</p>
                                    <a href="">Read More</a>
                                </div>
                            </div>
                        </div>
                        <!---- letter --->
                        <div class="letter">
                            <div class="letterText">
                                <h1>Sign Up For News Letter</h1>
                                <p>Lorem ipsum dolor sit amet
                                    consectetur, adipisicing
                                    elit. Dignissimos dolorem
                                    nobis excepturi tenetur
                                    reiciendis. Temporibus
                                    facere beatae assumenda ab
                                    consequuntur porro autem, a
                                    sed veritatis! Aliquid
                                    mollitia minus ipsam
                                    dolorem?</p>
                            </div>
                            <div class="inp">
                                <input type="text" placeholder="Enter Email">
                                <button>Sign Up</button>
                            </div>
                        </div>
                        <!--Foooter-->

                        <div class="footer">
                            <div class="footerText">
                                <h2>Trends</h2>
                                <p>Serive</p>
                                <p>Customer</p>
                                <p>Satisfaction</p>

                            </div>
                        </div>
                        <div class="footer">
                            <div class="footerText">
                                <h2>About Us</h2>
                                <p>address: Lorem ipsum
                                    dolor,<br>
                                    sit amet consecteturbr <br>
                                    adipisicing elit. Eaque eumb
                                    <br>
                                    consectetur magnam nemo vel?
                                </p>
                                <p>Serive</p>
                                <p>Customer</p>

                            </div>
                        </div>

                        <div class="footer">
                            <div class="footerText">
                                <h2>content</h2>
                                <p>0272652442</p>
                                <p>Customer</p>
                                <p>ComingUp</p>
                                <p>New Arrival</p>

                            </div>
                        </div>

                        <div class="footer">
                            <div class="footerText">
                                <h2>Treanding</h2>
                                <p>Serive</p>
                                <p>Customer</p>
                                <p>Shops</p>


                            </div>
                        </div>

                        <script src="./project.js"></script>
</body>

</html><!-----featured products---->
    <div class="small-container">
        <h2 class="title">Featured Products</h2>
        <div class="row">
            <div class="col-4">
                <img src="../13.jpg">
                <h4>Off-shoulder ruffled maxi.</h4>
                <p>$90.00</p>
            </div>
        </div>
    </div>
    <div class="small-container">
        <div class="row">

            <div class="col-4">
                <img src="../9.jpg">
                <h4>white maxi dress.</h4>
                <p>$70.00</p>
            </div>
        </div>
    </div>
    <div class="small-container">
        <div class="row">
            <div class="col-4">
                <img src="../3.jpeg">
                <h4>Puff-sleeve white mini
                </h4>
                <p>$60.00</p>
            </div>
        </div>
    </div>
    <div class="small-container">
        <div class="row">
            <div class="col-4">
                <img src="../15.avif">
                <h4>Maxi dress
                </h4>
                <p>$20.00</p>
            </div>
        </div>
    </div>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Project</title>
    <link rel="stylesheet" href="./project.css">
    <link rel="stylesheet"
        href="@import url('https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,100..900;1,100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');">
    <link rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.6.0/css/fontawesome.min.css">
</head>

<body>

    <div class="header">
        <div class="container">
            <div class="navbar">
                <div class="logo">
                    <img src="../24 (2).png" width="190px">
                </div>
                <nav>
                    <ul>
                        <li><a href="">Home</a></li>
                        <li><a href="">Products</a></li>
                        <li><a href="">About</a></li>
                        <li><a href="">Contact</a></li>
                        <li><a href="">Account</a></li>
                    </ul>
                </nav>
                <img src="../shopping-bag.png" width="25px">
            </div>
            <div class="row">
                <div class="col-2">
                    <h1>Give Your Workout <br> A New Style!</h1>
                    <p>Give ipsum dolor sit amet consectetur adipisicing elit. Ex dolores optio doloremque dolorem est
                        doloribus. <br> Officiis facilis ab repellendus dolorem deleniti, ex quibusdam, sapiente totam
                        beatae
                        odio .</p>
                    <a href="" class="btn">Explore Now &#8594;</a>

                </div>
                <div class="col-2">
                    <img src="../reddress.png" width="400px">
                </div>
            </div>
        </div>
    </div>

    <!-----featured categories----->
    <div class="categories">
        <div class="small-container">
            <div class="row">
                <div class="col-3">
                    <img src="../4.jpg" width="330px">
                </div>
                <div class="col-3">
                    <img src="../20.jpg" width="330px">
                </div>
                <div class="col-3">
                    <img src="../14.avif" width="330px">
                </div>

                <div class="samllcontainer">

                </div>
                <h2 class="title">Featured Products</h2>
                
                <div class="col-3">
                    
                    <img src="../13.jpg" width="290px">
                </div>
                <div class="col-3">
                    <img src="../9.jpg" width="290px">
                </div>
                <div class="col-3">
                    <img src="../3.jpeg" width="290px">
                </div>
                <div class="col-3">
                    <img src="../15.avif" width="290px">
                </div>
            </div>
        </div>
    </div>
    


</body>

</html>* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'poppins', sans-serif;
}

.navbar {
    display: flex;
    align-items: center;
    padding: 20px;
}

nav {
    flex: 1;
    text-align: right;
}

nav ul {
    display: inline-block;
    list-style-type: none;
}

nav ul li {
    display: inline-block;
    margin-right: 20px;
}

a {
    text-decoration: none;
    color: #555;
}

p {
    color: #555;
}

.container {
    max-width: 1300px;
    margin: auto;
    padding-left: 25px;
    padding-right: 25px;
}

.row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: space-around;
}

.col-2 h1 {
    font-size: 50px;
    line-height: 60px;
    margin: 25px 0;
}

.btn {
    display: inline-block;
    background: #ff523b;
    color: #fff;
    padding: 8px 30px;
    margin: 30px 0;
    border-radius: 30px;
    transition: background 0.5s;
}

.btn:hover {
    background: #563434;
}

.header {
    background: radial-gradient(#fff, #ffd6d6);
}

.header .row {
    margin-top: 70px;
}

.categories {
    margin: 70px 0;
}

.col-3 {
    flex-basis: 30%;
    min-width: 250px;
    margin-bottom: 30px;

}

.col-3 img {
    width: 100%;
}

.title {
    text-align: center;
    margin: 0 auto 80px;
    position: relative;
    line-height: 60px;
    color: #555;
}

.title::after {
    content: '';
    background: #ff523b;
    width: 80px;
    height: 5px;
    border-radius: 5px;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
}
h4{
    color: #555;
    font-weight: normal;
}
.col-4 p{
    font-size: 14px;
}
.col-4:hover{
    transform: translateY(-5px);
}



for (let i = 2; i <= 10; i++) {
    for (let j = 2; j <= 10; j++) {
        console.log(i + " x " + j + " = " + i * j)
    }
}