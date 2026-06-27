
//-> criar o item com sub total certo
async function createItem(name, price, quantity) {
    return {
        name,
        price,
        quantity,
        subTotal: () => price * quantity,
    };
}


export default createItem;