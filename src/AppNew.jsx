// using useReducer
import "./App.css";
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      return [...state, `Item ${state.length + 1}`];
    case "REMOVE_ITEM": {
      const filteredItems = state.filter((item) => {
        return item != action.cartItem;
      });
      return [...filteredItems];
    }
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
}

function AppNew() {
  const [cart, dispatch] = useReducer(reducer, []);
  //   const [cart, setCart] = useState(["laptop", "phone"]);

  //   function addItem() {
  //     const newItem = `Item ${cart.length + 1}`;
  //     setCart((cart) => [...cart, newItem]);
  //   }

  //   function removeItem(cartItem) {
  //     const filteredItems = cart.filter((item) => {
  //       return item != cartItem;
  //     });
  //     setCart(filteredItems);
  //   }

  //   function clearAll() {
  //     setCart([]);
  //   }

  return (
    <>
      <div
        style={{
          paddingLeft: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h2>Cart using useReducer: </h2>
        <ul>
          {cart.map((cartItem) => {
            return (
              <li>
                {cartItem} &nbsp;
                <button
                  onClick={() => dispatch({ type: "REMOVE_ITEM", cartItem })}
                >
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
        <button
          style={{ marginTop: 10, background: "blue" }}
          onClick={() => dispatch({ type: "ADD_ITEM" })}
        >
          Add Item
        </button>
        &nbsp;
        <button
          style={{ marginTop: 10, background: "red" }}
          onClick={() => dispatch({ type: "CLEAR_CART" })}
        >
          Clear Cart
        </button>
        <p>Total items: {cart.length}</p>
      </div>
      {/* <button onClick={() => dispatch({ type: "INCREMENT" })}>
        count is {state}
      </button> */}
    </>
  );
}

export default AppNew;
