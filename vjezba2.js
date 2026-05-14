let cars = [
    {
        name: "Porsche 911",
        price: 55911,
        manufacture: 1964,
        image: "https://images.pexels.com/photos/1082655/pexels-photo-1082655.jpeg"
    },
    {
        name: "Ford Mustang",
        price: 69990,
        manufacture: 1964,
        image: "https://images.pexels.com/photos/15359749/pexels-photo-15359749.jpeg"
    },
    {
        name: "Renault Megane",
        price: 7990,
        manufacture: 2015,
        image: "https://images.pexels.com/photos/20286882/pexels-photo-20286882.jpeg"
    },
    {
        name: "Jaguar XJ 4.0 Sport reg",
        price: 10500,
        manufacture: 1986,
        image: "https://images.pexels.com/photos/17431297/pexels-photo-17431297.jpeg"
    },
    {
        name: "Jaguar XF R-Sport 2,0 D",
        price: 12490,
        manufacture: 2024,
        image: "https://images.pexels.com/photos/7744375/pexels-photo-7744375.jpeg"
    },
    {
        name: "Fiat 500 1.2 SPORT",
        price: 9790,
        manufacture: 2007,
        image: "https://images.pexels.com/photos/7459482/pexels-photo-7459482.jpeg"
    },
    {
        name: "Jaguar XE 2.0D 180PS R-Sport AUT PANO AKT TEMPO GRET SED",
        price: 11990,
        manufacture: 2015.,
        image: "https://images.pexels.com/photos/7744375/pexels-photo-7744375.jpeg"
    },
    {
        name: "Renault Megane dCi",
        price: 15700,
        manufacture: 2015,
        image: "https://images.pexels.com/photos/32462526/pexels-photo-32462526.jpeg"
    },
    {
        name: "Alfa Romeo Tonale 1.3 T MultiAir AWD Aut. 280 KS",
        price: 38500,
        manufacture: 2026,
        image: "https://images.pexels.com/photos/36856879/pexels-photo-36856879.jpeg"
    },
    {
        name: "Peugeot 5008 5008 1,5 BlueHDI 130 Allure Business Aut.",
        price: 31900,
        manufacture: 2024,
        image: "https://images.pexels.com/photos/29036735/pexels-photo-29036735.jpeg"
    }

];


let product_1 = document.querySelector("#product1");

for (let i = 0; i < cars.length; i++) {
    product_1.innerHTML = `<div>${cars[0].image}
    <br>${cars[0].name}<br>${cars[0].price}<br>${cars[0].manufacture}</div><br>`;
}

let product_2 = document.querySelector("#product2");

for (let i = 0; i < cars.length; i++) {
    product_2.innerHTML = `<div>${cars[1].image}
    <br>${cars[1].name}<br>${cars[1].price}<br>${cars[1].manufacture}</div><br>`;

}

let product_3 = document.querySelector("#product3");

for(let i = 0; i < cars.length; i++) {
    product_3.innerHTML = `<div>${cars[2].image}
    <br>${cars[2].name}<br>${cars[2].price}<br>${cars[2].manufacture}</div><br>`;
}

let product_4 = document.querySelector("#product4");

for(let i = 0; i < cars.length; i++) {
    product_4.innerHTML = `<div>${cars[3].image}
    <br>${cars[3].name}<br>${cars[3].price}<br>${cars[3].manufacture}</div><br>`;
}

let product_5 = document.querySelector("#product5");

for(let i = 0; i < cars.length; i++) {
    product_5.innerHTML = `<div>${cars[4].image}
    <br>${cars[4].name}<br>${cars[4].price}<br>${cars[4].manufacture}</div><br>`;
}

let product_6 = document.querySelector("#product6");

for(let i = 0; i < cars.length; i++) {
    product_6.innerHTML = `<div>${cars[5].image}
    <br>${cars[5].name}<br>${cars[5].price}<br>${cars[5].manufacture}</div><br>`;
}

let product_7 = document.querySelector("#product7");

for(let i = 0; i < cars.length; i++) {
    product_7.innerHTML = `<div>${cars[6].image}
    <br>${cars[6].name}<br>${cars[6].price}<br>${cars[6].manufacture}</div><br>`;
}

let product_8 = document.querySelector("#product8");

for(let i = 0; i < cars.length; i++) {
    product_8.innerHTML = `<div>${cars[7].image}
    <br>${cars[7].name}<br>${cars[7].price}<br>${cars[7].manufacture}</div><br>`;
}

/*
let product_1 = document.querySelector("#products");

for (let i = 0; i < cars.length; i++) {
    product_1.innerHTML = `<div>${cars[0].image}
    <br>${cars[0].name}<br>${cars[0].price}<br>${cars[0].manufacture}</div><br>
    ${cars[1].image}<br>${cars[1].name}<br>${cars[1].price}<br>
    ${cars[1].manufacture}<br>`;
} // Ukolko se radi u jednom div-u
 */