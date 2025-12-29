
const productList = document.getElementById("productList");
const paginationDiv = document.getElementById("pagination");

const perPageProducts = 5;
let allProducts = [];

const loadProducts = async () => {
    const res = await fetch('https://fakestoreapi.com/products');
    const data = await res.json();
    allProducts = data;
    showPage(1);
    setupPagination();
}


const showPage = (pageNumber) => {

    productList.innerHTML = "";

    const start = (pageNumber - 1) * perPageProducts;
    const end = start + perPageProducts;
    pageItems = allProducts.slice(start, end);


    pageItems.forEach(product => {
        const div = document.createElement("div");
        Object.assign(div.style, {
            border: "2px solid red",
            backgroundColor: "white"
        })
        div.innerHTML = `
        <h2>${product.title} </h2>
        <p>${product.price} </p>
        <p>${product.description} </p>
        
        `;
        productList.appendChild(div);
    });
}


const setupPagination = () => {
    const totalPages = Math.ceil(allProducts.length / perPageProducts);

    paginationDiv.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.innerText = i;
        btn.addEventListener("click", () => showPage(i));
        paginationDiv.appendChild(btn);
    }
}



loadProducts();