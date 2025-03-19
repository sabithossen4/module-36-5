const handelAddToCart=()=>{
  const productName= document.getElementById('product-name');
  const productQuantity= document.getElementById('product-quantity');

  const name=productName.value;
  const quantity=productQuantity.value;
 
  saveProductToLocalStorage(name ,quantity);
  // handleSetToLocalStorage(name , quantity);
  displayProduct(name , quantity);

  productName.value='';
  productQuantity.value=''
}

const displayProduct = (productName,quantity) => { 

  const productContainer=document.getElementById('product-container');

  const li=document.createElement('li');
  li.innerText=` ${productName} : ${quantity}
  `;
  productContainer.appendChild(li)
}


// const handleSetToLocalStorage =(productName,quantity) =>{
  
//   const newProduct = {name : quantity};
//   localStorage.setItem("cart",JSON.stringify(newProduct))
// }

const getProductFromeLocalStorage=()=>{
  let cart = {};
  const getProduct = localStorage.getItem("cart");

  if(getProduct) {
    cart =JSON.parse(getProduct);
  }
  return cart; 
}



const displayProductFromLocalStorage =() =>{
  const products = getProductFromeLocalStorage();
  for(const product in products) {
    
    displayProduct(product,products[product])
  }
}


const saveProductToLocalStorage =(productName,quantity) =>{
  const cart= getProductFromeLocalStorage();
  cart[productName]=quantity;
  const cartString =JSON.stringify(cart);
  localStorage.setItem("cart",cartString);
}

displayProductFromLocalStorage()