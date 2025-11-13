import { useState } from "react";
import "./App.css";
// import { useReducer } from "react";

// function reducer(state, action) {
//   console.log({ state });
//   console.log({ action });

//   switch (action.type) {
//     case "INCREMENT":
//       return state + 1;
//     default:
//       return state;
//   }
// }

function App() {
  // const [state, dispatch] = useReducer(reducer, 0);
  const [cart, setCart] = useState(["laptop", "phone"]);

  function addItem() {
    const newItem = `Item ${cart.length + 1}`;
    setCart((cart) => [...cart, newItem]);
  }

  function removeItem(cartItem) {
    const filteredItems = cart.filter((item) => {
      return item != cartItem;
    });
    setCart(filteredItems);
  }

  function clearAll() {
    setCart([]);
  }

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
        <h2>Cart using useState: </h2>
        <ul>
          {cart.map((cartItem) => {
            return (
              <li>
                {cartItem} &nbsp;
                <button onClick={() => removeItem(cartItem)}>Remove</button>
              </li>
            );
          })}
        </ul>
        <button style={{ marginTop: 10, background: "blue" }} onClick={addItem}>
          Add Item
        </button>
        &nbsp;
        <button style={{ marginTop: 10, background: "red" }} onClick={clearAll}>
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

export default App;
