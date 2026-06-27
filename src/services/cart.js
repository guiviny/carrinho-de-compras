//quais ações meu carrinho pode fazer

//-> adicionar item
async function addItem(userCart, item) {
  userCart.push(item);
}

//-> calcular o total do carrinho
async function calculateTotal(useCart) {
  const result = useCart.reduce((total, item) => total + item.subTotal(), 0);
  console.log("Preço total🛒: " + result);
}

//-> deletar item
async function deletItem(userCart, index) {
  //transforma o indice vissual do usuário, para o indice do backend
  const deleteIndex = index - 1;

  if ((index) => 0 && index < userCart.length) {
    useCart.splice(deleteIndex, 1);
  }
}

async function displayCart(userCart) {
  console.log("Welcome to the your Shopee Cart!");
  console.log("\nShopee cart list:");

  userCart.forEach((item, index) => {
    console.log(
      `${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | subtotal = ${item.subTotal()}`,
    );
  });
}

//-> remover um item - diminui um item
async function removeItem(userCart, item) {
  //1. indice do item
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  //2. caso o item não seja encontrado
  if (indexFound == -1) {
    console.log("Item não encontrado");
    return;
  }

  //3. item > 1 subtrair um item
  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
  }

  //4. item = 1 deletar um item
  if (userCart[indexFound].quantity === 1) {
    userCart.splice(indexFound, 1);
    return;
  }
}

export { addItem, calculateTotal, deletItem, removeItem, displayCart };
