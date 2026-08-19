import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Seo from "../Components/Restaurant/Seo";
import { Store } from "../Utils/Store";
import api from "../Utils/Axios";

const fieldClass =
  "w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-red-600 dark:focus:ring-red-400 focus:border-transparent outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400";

function Checkout() {
  const { state } = useContext(Store);
  const { cart } = state;
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fulfilment, setFulfilment] = useState("collection");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const total = cart.reduce((sum, item) => {
    const price =
      typeof item.price === "number"
        ? item.price
        : parseFloat(String(item.price).replace(/[£$,\s]/g, "")) || 0;
    return sum + price * item.quantity;
  }, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      navigate("/menu");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        customer: {
          ...form,
          address:
            fulfilment === "collection"
              ? form.address
                ? `Collection. Note: ${form.address}`
                : "Collection — 123 Meridian Place, London E14 9FF"
              : form.address,
        },
        items: cart.map((item) => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          categoryId: item.categoryId,
          itemId: item.itemId || item.id,
        })),
      };

      const { data } = await api.post("/orders/create-checkout", payload);

      if (!data.success || !data.url) {
        throw new Error(data.message || "Checkout failed");
      }

      if (data.demoMode) {
        toast.error(
          data.message ||
            "Stripe is not configured on the server. Live payment could not start."
        );
        setLoading(false);
        return;
      }

      window.location.href = data.url;
    } catch (error) {
      console.error(error);
      const msg =
        error.code === "ECONNABORTED"
          ? "Request timed out. Please try again."
          : error.message === "Network Error"
            ? "Cannot reach server. Please try again."
            : error.response?.data?.message || error.message || "Checkout failed";
      toast.error(msg);
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <>
        <Seo title="Checkout | Sushi Hanabi" description="Secure checkout." path="/checkout" noindex />
        <section className="section-paper pt-32 md:pt-40 pb-16 min-h-screen">
          <div className="container mx-auto px-4 text-center">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl max-w-md mx-auto p-8">
              <p className="text-gray-600 dark:text-gray-300 mb-4">Your basket is empty.</p>
              <Link
                to="/menu"
                className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Browse menu
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Seo
        title="Checkout | Sushi Hanabi"
        description="Secure Stripe checkout for Sushi Hanabi London."
        path="/checkout"
        noindex
      />
      <section className="section-paper pt-32 md:pt-40 pb-16 min-h-screen">
        <div className="container mx-auto px-4 max-w-5xl">
          <p className="text-xs tracking-[0.2em] uppercase text-brand-crimson font-semibold mb-2">
            Step 2 of 2
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-2">
            Checkout
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            Your details, then secure card payment with Stripe.
          </p>

          <div className="grid lg:grid-cols-5 gap-8">
            <form onSubmit={handleSubmit} className="lg:col-span-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 md:p-8 space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Collection or delivery
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFulfilment("collection")}
                    className={`rounded-lg border px-4 py-3 text-sm font-semibold text-left ${
                      fulfilment === "collection"
                        ? "border-red-600 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300"
                        : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200"
                    }`}
                  >
                    Collection
                    <span className="block font-normal text-xs mt-1 opacity-80">123 Meridian Place, E14</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfilment("delivery")}
                    className={`rounded-lg border px-4 py-3 text-sm font-semibold text-left ${
                      fulfilment === "delivery"
                        ? "border-red-600 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300"
                        : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200"
                    }`}
                  >
                    Delivery
                    <span className="block font-normal text-xs mt-1 opacity-80">London postcode required</span>
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Your details</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      UK mobile
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="07..."
                      value={form.phone}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      {fulfilment === "delivery" ? "Delivery address & postcode" : "Order note (optional)"}
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      rows="3"
                      required={fulfilment === "delivery"}
                      autoComplete="street-address"
                      placeholder={
                        fulfilment === "delivery"
                          ? "Street, city, postcode"
                          : "Allergies or collection time"
                      }
                      value={form.address}
                      onChange={handleChange}
                      className={`${fieldClass} resize-none`}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 rounded-lg font-semibold text-base disabled:opacity-60"
              >
                {loading ? "Opening Stripe…" : `Pay £${total.toFixed(2)} with Stripe`}
              </button>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center leading-relaxed">
                You will be redirected to Stripe to pay by card in GBP. Allergen advice: call 020 7987 7621.
              </p>
            </form>

            <aside className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 md:p-6 lg:sticky lg:top-36">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Order summary</h2>
                <ul className="space-y-3 mb-4">
                  {cart.map((item, idx) => {
                    const unit =
                      typeof item.price === "number"
                        ? item.price
                        : parseFloat(String(item.price).replace(/[£$,\s]/g, "")) || 0;
                    return (
                      <li key={idx} className="flex justify-between gap-3 text-sm text-gray-700 dark:text-gray-300">
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span className="whitespace-nowrap font-medium">£{(unit * item.quantity).toFixed(2)}</span>
                      </li>
                    );
                  })}
                </ul>
                <div className="border-t border-gray-200 dark:border-gray-600 pt-4 flex justify-between text-gray-900 dark:text-white">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-semibold">£{total.toFixed(2)}</span>
                </div>
                <Link to="/cart" className="mt-4 inline-block text-sm text-red-600 hover:underline">
                  ← Edit basket
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default Checkout;
