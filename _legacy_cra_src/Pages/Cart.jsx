import { useContext } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Seo from "../Components/Restaurant/Seo";
import { Store, cartItemKey } from "../Utils/Store";

function Cart() {
  const { state, dispatch } = useContext(Store);
  const { cart } = state;

  const total = cart.reduce((sum, item) => {
    const price =
      typeof item.price === "number"
        ? item.price
        : parseFloat(String(item.price).replace(/[£$,\s]/g, "")) || 0;
    return sum + price * item.quantity;
  }, 0);

  const removeItem = (item) => {
    dispatch({ type: "CART_REMOVE", payload: cartItemKey(item) });
    toast.info("Item removed from cart");
  };

  const updateQty = (item, quantity) => {
    dispatch({
      type: "CART_UPDATE_QTY",
      payload: { key: cartItemKey(item), quantity },
    });
  };

  return (
    <>
      <Seo title="Basket | Sushi Hanabi" description="Your Sushi Hanabi order basket." path="/cart" noindex />
      <section className="section-paper pt-32 md:pt-40 pb-16 min-h-screen">
        <div className="container mx-auto px-4 max-w-3xl">
          <p className="text-xs tracking-[0.2em] uppercase text-brand-crimson font-semibold mb-2">Your order</p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-8">
            Basket
          </h1>

          {cart.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-10 text-center">
              <p className="text-gray-600 dark:text-gray-300 mb-6">Your basket is empty.</p>
              <Link
                to="/menu"
                className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold"
              >
                Browse menu
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const unit =
                  typeof item.price === "number"
                    ? item.price
                    : parseFloat(String(item.price).replace(/[£$,\s]/g, "")) || 0;
                return (
                  <div
                    key={cartItemKey(item)}
                    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex flex-col sm:flex-row gap-4 sm:items-center"
                  >
                    <img
                      src={item.image || "/sushilogo.png"}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg bg-gray-50 mx-auto sm:mx-0"
                    />
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                      <p className="text-gray-500 text-sm mt-0.5">£{unit.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(item, item.quantity - 1)}
                        className="w-9 h-9 rounded-lg border border-gray-300 dark:border-gray-600 font-semibold text-gray-800 dark:text-white disabled:opacity-40"
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-semibold text-gray-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item, item.quantity + 1)}
                        className="w-9 h-9 rounded-lg border border-gray-300 dark:border-gray-600 font-semibold text-gray-800 dark:text-white"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white text-center sm:text-right sm:w-20">
                      £{(unit * item.quantity).toFixed(2)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(item)}
                      className="text-sm text-gray-500 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                );
              })}

              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-600 dark:text-gray-300">Total</span>
                  <span className="text-2xl font-semibold text-gray-900 dark:text-white">£{total.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-500 mb-5">Prices in GBP. Pay securely with Stripe.</p>
                <div className="flex flex-col-reverse sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      dispatch({ type: "CART_CLEAR" });
                      toast.info("Cart cleared");
                    }}
                    className="sm:w-auto px-5 py-3 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-medium"
                  >
                    Clear basket
                  </button>
                  <Link
                    to="/checkout"
                    className="flex-1 text-center bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold text-base"
                  >
                    Continue to checkout
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Cart;
