if (document.title == "WaterLife - Carrinho"){
    const finish_purchase = document.getElementsByClassName("total-cost")[0].children[1].addEventListener("click", finishPurchase)
    updateShopcart()
}

const remove_items = document.getElementsByClassName("remove-item")
for (var i = 0; i < remove_items.length; i++){
    remove_items[i].children[0].addEventListener("click", removeItem)
}

const update_values = document.getElementsByClassName("shopcart-item-quantity")
for (var i = 0; i < update_values.length; i++){
    update_values[i].children[1].addEventListener("change", updateValues)
}

const add_cart = document.getElementsByClassName("prod-details-prices")
for (var i = 0; i < add_cart.length; i++){
    add_cart[i].children[1].addEventListener("click", add2cart)
}

function removeItem(event){
    event.target.parentElement.parentElement.parentElement.remove()
    updateValues()
}

function updateValues(){
    var total_items_value = 0.0;
    const total_items = document.getElementsByClassName("shopcart-item-info")
    for (var i = 0; i < total_items.length; i++){
        const quantity_item = total_items[i].getElementsByClassName("shopcart-item-quantity")[0].children[1].value
        const value_item = parseFloat(total_items[i].getElementsByClassName("item-price")[0].children[1].innerText.replace("R$", "").replace(",", "."))
        total_items_value += value_item * quantity_item
    }
    document.getElementById("items-totalcost").innerText = "R$" + String(total_items_value.toFixed(2)).replace(".", ",")

    const total_taxes = parseFloat(document.getElementById("taxes-totalcost").innerText.replace("R$", "").replace(",", "."))
    const total_value = total_items_value + total_taxes

    document.getElementById("value-totalcost").innerText = "R$" + String(total_value.toFixed(2)).replace(".", ",")
}

function add2cart(event){
    const item_name = event.target.parentElement.parentElement.children[0].innerText
    const item_value = event.target.parentElement.children[0].innerText.replace("Preço: ", "")
    const item_image = event.target.parentElement.parentElement.parentElement.getElementsByClassName("prod-img")[0].src

    const shopcart = JSON.parse(localStorage.getItem("shopcart")) || [];
    shopcart.push(item_name, item_value, item_image)
    localStorage.setItem("shopcart", JSON.stringify(shopcart))
}

function updateShopcart(){
    const total_items_cart = JSON.parse(localStorage.getItem("shopcart")) || []

    for (var i = 0; i < total_items_cart.length - 2; i += 3){
        const new_item = document.createElement("div")
        new_item.classList.add("shopcart-item")

        new_item.innerHTML = `
                    <img src="${total_items_cart[i + 2]}" alt="${total_items_cart[i]}">

                    <div class="shopcart-item-info">
                        <h1>${total_items_cart[i]}</h1>

                        <div class="shopcart-item-quantity">
                            <p>Quantidade: </p>

                            <input type="number" min="1" value="1" id="item-quantity-input">
                        </div>
                        
                        <div class="item-price">
                            <h2>Preço: </h2>

                            <h2>${total_items_cart[i + 1]}</h2>
                        </div>

                        <div class="remove-item">
                            <button id="btn-remove-item">Remover</button>
                        </div>
                    </div>
        `
    
        document.getElementsByClassName("shopcart-section")[0].append(new_item)
    }

    updateValues()
}

function finishPurchase(){
    localStorage.removeItem("shopcart")
    location.reload();

    alert("A compra foi realizada com sucesso!")
}