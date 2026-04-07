const products = document.querySelector('ul');
const buttonProducts = document.querySelector('.all-products');



const buttonForEach = document.querySelector('button:nth-child(1)'); // ForEach
buttonForEach.addEventListener('click', () => {
    let myProducts = '';
    menuOptions.forEach((item) => {
        myProducts += `
            <li>
                <img src="${item.src}" alt="${item.name}">
                <p>${item.name}</p>
                <p class="item-price">R$ ${item.price},00</p>
            </li>
        `;
    });
    products.innerHTML = myProducts;
});


const buttonMap = document.querySelector('button:nth-child(2)'); // Map
buttonMap.addEventListener('click', () => {
    let myProducts = '';
    menuOptions.map((item) => {
        newPrice = item.price * 0.9; // Aplicando 10% de desconto
        myProducts += `
            <li>
                <img src="${item.src}" alt="${item.name}">
                <p>${item.name}</p>
                <p class="item-price">R$ ${newPrice.toFixed(2).replace('.', ',')}</p>
            </li>
        `;
    });
    products.innerHTML = myProducts;
});


const buttonReduce = document.querySelector('button:nth-child(3)'); // Reduce
buttonReduce.addEventListener('click', () => {
    let myProducts = '';
    let total = menuOptions.reduce((acc, item) => acc + item.price, 0);
    let totalNewPrice =  menuOptions.reduce((acc, item) => acc + item.price * 0.9, 0); // Total com desconto
    myProducts += `
        <li>
            <p>A Soma total de todos os produtos é: </p>
            <p class="item-price">R$ ${total.toFixed(2).replace('.', ',')}</p>
            <p>Preço dos produtos com 10% de desconto: </p>
            <p class="item-price">R$ ${totalNewPrice.toFixed(2).replace('.', ',')}</p>
        </li>
    `;
    products.innerHTML = myProducts;
});

const buttonFilter = document.querySelector('button:nth-child(4)'); // Filter
buttonFilter.addEventListener('click', () => {
    let myProducts = '';
    menuOptions.filter((item) => {
        if (item.vegan === true) {
            myProducts += `
                <li>
                    <img src="${item.src}" alt="${item.name}">
                    <p>${item.name}</p>
                    <p class="item-price">R$ ${item.price},00</p>
                </li>
            `;
        }
    });
    products.innerHTML = myProducts;
});