'use strict';

const cropsProprieties = [
    { name: 'Potato', baseCost: 12, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/potato-0hgNNUbr.png' },
    { name: 'Cotton', baseCost: 73, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Wheat', baseCost: 36, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Corn', baseCost: 75, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Apple', baseCost: 164, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Carrot(10)', baseCost: 28, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Grape(15)', baseCost: 72, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Blueberry(17)', baseCost: 18, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Cabbage(20)', baseCost: 72, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Orange(22)', baseCost: 333, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Cherry(21)', baseCost: 233, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Pepper(21)', baseCost: 90, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Onion(25)', baseCost: 75, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'StrawBerry(27)', baseCost: 32, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Beans(30)', baseCost: 47, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Banana(32)', baseCost: 300, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Pumpkin(35)', baseCost: 300, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Watermelon(37)', baseCost: 360, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Pea(40)', baseCost: 60, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Moonberry(42)', baseCost: 132, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Garlic(45)', baseCost: 67, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Acorn(47)', baseCost: 533, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Brocoli(50)', baseCost: 125, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
    { name: 'Sunberry(52)', baseCost: 180, currentPrice: 0, profit24h: 0, imgLink: 'https://cdn-api.ravendawn.online/assets/cotton-aGaepUc5.png' },
];

function renderTable() {
    const tableBody = document.querySelector('.data-table tbody');
    let htmlContent = '';

    // loop em toda tabela e cria itens na tela
    cropsProprieties.forEach(function (value) {
        const addNewItem = ` <tr>

                        <td>${value.baseCost}</td>
                        <td>     <img src="${value.imgLink}" alt="" class="items-img">${value.name}</td>
                        <td class="cell-input"><input type="text" value="${value.currentPrice}"></td>
                        <td>20:44</td>
                        <td class="cell-profit">${value.profit24h}</td>
                    </tr>
                    `;
        htmlContent += addNewItem;
    });

    tableBody.innerHTML = htmlContent;
}

renderTable();
