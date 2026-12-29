products = [
    {id:"1",title:"Mobile",price:12345,quantity:10, category:"Electronics"},
    {id:"2",title:"Headphone",price:345,quantity:15, category:"Electronics"},
    {id:"3",title:"T-Shirt",price:945,quantity:20, category:"Clothing"},
]
cart = []
shipping_charges = 100
discount = 5
editID = null

const renderProductsElmt = document.querySelector("#renderProducts")
const titleElmt = document.querySelector("#title")
const categoryElmt = document.querySelector("#category")
const priceElmt = document.querySelector("#price")
const quantityElmt = document.querySelector("#quantity")
const addUpdateBTN  = document.getElementById("add-and-update")
const cartRenderElmt = document.querySelector("#cartList")
const amtDetailsElmt = document.querySelector("#amtDetails")
const productFormElmt = document.querySelector("#productForm")
const contactFormElmt = document.querySelector("#contactForm")

function saveToLocal(prodList = products){
    localStorage.setItem("B104-6", JSON.stringify(prodList))
}
function getFromLocal(){
    return JSON.parse(localStorage.getItem("B104-6"))
}
function saveCartToLocal(cartList = cart){
    localStorage.setItem("cart_B104-6",JSON.stringify(cartList))
}
function getCArtFromLocal(){
    return JSON.parse(localStorage.getItem("cart_B104-6")) || []
}

function resetFormState(){
    editID = null;
    if(addUpdateBTN){
        addUpdateBTN.textContent = "Add New Product";
    }
}

function renderProducts(){
    prods = getFromLocal() || []
    renderProductsElmt.innerHTML = prods.map((prod, index)=>`
            <div class="col-sm-12 col-md-6 col-lg-3 mb-3 mb-sm-0">
                <div class="card text-bg-secondary mb-3">
                    <div class="card-body">
                    <h5 class="card-title">${prod.title}
                        <span>(${prod.quantity})</span>
                    </h5>
                    <span class="badge text-bg-warning">${prod.category}</span>
                    <p class="card-text">Price : ₹ <i>${prod.price}</i></p>
                    <button class="btn btn-success" onclick="EditProduct('${prod.id}')">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProd('${prod.id}')">Delete</button>
                    <button class="btn btn-primary" onclick="addToCart('${prod.id}')">Add To Cart</button>
                </div>
            </div>
  </div>
`).join("")
}

function EditProduct(ID){
    prods = getFromLocal()
    prodForUpdate = prods.find((p)=>p.id == ID)
    titleElmt.value = prodForUpdate.title
    categoryElmt.value = prodForUpdate.category
    priceElmt.value = prodForUpdate.price
    quantityElmt.value = prodForUpdate.quantity

    editID = ID;
    document.getElementById("add-and-update").textContent = "Update Product";
}

function AddAndUpdate(){
    if(!titleElmt.value.trim() || !categoryElmt.value || !priceElmt.value || !quantityElmt.value){
        alert("Please fill all fields!")
        return
    }

    if (editID !== null) {
        prods = getFromLocal()
        index = prods.findIndex((p)=>p.id == editID)
        prods[index].title = titleElmt.value
        prods[index].category = categoryElmt.value
        prods[index].price = Number(priceElmt.value)
        prods[index].quantity = Number(quantityElmt.value)
        saveToLocal(prods)
        renderProducts()
        resetFormState()
        if(productFormElmt) productFormElmt.reset()
    } else {
        newProduct = {
            id: String(Date.now()),
            title: titleElmt.value,
            category: categoryElmt.value,
            price: Number(priceElmt.value),
            quantity: Number(quantityElmt.value)
        }
        prods = getFromLocal() || []
        prods.push(newProduct)
        saveToLocal(prods)
        renderProducts()
        if(productFormElmt) productFormElmt.reset()
    }
}

if(addUpdateBTN){
    addUpdateBTN.addEventListener("click", AddAndUpdate)
}

function deleteProd(ID){
    prods = getFromLocal()
    index = prods.findIndex((p)=>p.id == ID)
    prods.splice(index, 1)
    saveToLocal(prods)
    renderProducts()
}

function addToCart(ID){
    prodFromLocal = getFromLocal()
    prodForCart = prodFromLocal.find((p)=>p.id == ID)
    if(!prodForCart){
        alert("Product not found")
        return
    }
    if(prodForCart.quantity < 1){
        alert("Product Not Available")
        return
    }
    cartFrmLocal = getCArtFromLocal()
    Index = cartFrmLocal.findIndex((p)=>p.prod_id == ID)
    if(Index == -1){
         payload = {
         prod_id: prodForCart.id,
         prod_title: prodForCart.title,
         prod_price: Number(prodForCart.price), 
         prod_quantity: 1
        }
        cartFrmLocal.push(payload)
        saveCartToLocal(cartFrmLocal)
    }else{
        cartFrmLocal[Index].prod_quantity += 1 
        saveCartToLocal(cartFrmLocal)
    }
    const cartLenElmt = document.querySelector("#cartLength")
    if(cartLenElmt) cartLenElmt.textContent = cartFrmLocal.length
}

function increaseQty(ID){
    cartFrmLocal = getCArtFromLocal()
    index = cartFrmLocal.findIndex((p)=>p.prod_id == ID)
    if(index !== -1){
        cartFrmLocal[index].prod_quantity += 1
        saveCartToLocal(cartFrmLocal)
        renderCart()
    }
}

function decreaseQty(ID){
    cartFrmLocal = getCArtFromLocal()
    index = cartFrmLocal.findIndex((p)=>p.prod_id == ID)
    if(index !== -1){
        if(cartFrmLocal[index].prod_quantity > 1){
            cartFrmLocal[index].prod_quantity -= 1
        } else {
            cartFrmLocal.splice(index, 1)
        }
        saveCartToLocal(cartFrmLocal)
        renderCart()
    }
}

function removeFromCart(ID){
    cartFrmLocal = getCArtFromLocal()
    index = cartFrmLocal.findIndex((p)=>p.prod_id == ID)
    if(index !== -1){
        cartFrmLocal.splice(index, 1)
        saveCartToLocal(cartFrmLocal)
        renderCart()
    }
}

function renderCart(){
    cartFrmLocal = getCArtFromLocal()
    const cartLenElmt = document.querySelector("#cartLength")
    if(cartLenElmt) cartLenElmt.textContent = cartFrmLocal.length

    if(cartFrmLocal.length === 0){
        cartRenderElmt.innerHTML = `<tr><td colspan="6" class="text-center">Cart is empty</td></tr>`
        amtDetailsElmt.innerHTML = `
            <div>
                <p>Amount Of All Products : ₹ <i>0</i></p>
                <p>discountedPrice : ₹ <i>0</i></p>
                <p>Total Amount : ₹ <i>0</i></p>
            </div>
        `
        return
    }

    cartRenderElmt.innerHTML = cartFrmLocal.map((p,i)=>`
        <tr>
            <th scope="col">${i+1}</th>
            <th scope="col">${p.prod_title}</th>
            <th scope="col">${p.prod_price}</th>
            <th scope="col">
                <button class="btn btn-sm btn-danger" onclick="decreaseQty('${p.prod_id}')">-</button>
                <span class="mx-1">${p.prod_quantity}</span>
                <button class="btn btn-sm btn-success" onclick="increaseQty('${p.prod_id}')">+</button>
            </th>
            <th scope="col">${p.prod_quantity*p.prod_price}</th>
            <th scope="col">
                <button class="btn btn-sm btn-danger" onclick="removeFromCart('${p.prod_id}')">Remove</button>
            </th>
        </tr>
    `).join("")
    
    amtOfAllProducts = cartFrmLocal.reduce((s,p)=>{
        return s = s + p.prod_price * p.prod_quantity 
    },0)
    discountedPrice = amtOfAllProducts * 5 / 100
    TotalAmount = amtOfAllProducts - discountedPrice + shipping_charges 

    amtDetailsElmt.innerHTML = `
    <div>
        <p>Amount Of All Products : ₹ <i><del>${amtOfAllProducts}</del></i></p>
        <p>discountedPrice : ₹ <i>${discountedPrice}</i></p>
        <p>Total Amount : ₹ <i>${TotalAmount}</i></p>
    </div>
    `
}

if(contactFormElmt){
    contactFormElmt.addEventListener("submit", (e)=>{
        e.preventDefault()
        alert("Thank you for contacting us! We will get back to you soon.")
        contactFormElmt.reset()
    })
}

window.addEventListener('DOMContentLoaded',()=>{
    prods = getFromLocal()
    if(!prods){
        saveToLocal()
    }   
    if(renderProductsElmt){
        renderProducts()
    }
    cartFrmLocal = getCArtFromLocal()
    const cartLenElmt = document.querySelector("#cartLength")
    if(cartLenElmt){
        cartLenElmt.textContent = cartFrmLocal.length
    }
    if(cartRenderElmt){
        renderCart()
    }
})
