const Cart = ({ items = [] }) => {
  return (
    <div className="cart">
      <h2>Shopping Cart</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.id}>{item.name} is in your cart.</li>
            ))}
          </ul>
          <p className="cart-total">Total items: {items.length}</p>
        </>
      )}
    </div>
  );
};

export default Cart;
