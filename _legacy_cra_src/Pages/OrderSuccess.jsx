import { useContext, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Seo from "../Components/Restaurant/Seo";
import { Store } from "../Utils/Store";
import api from "../Utils/Axios";

function OrderSuccess() {
  const [params] = useSearchParams();
  const orderId = params.get("orderId");
  const sessionId = params.get("session_id");
  const demo = params.get("demo");
  const { dispatch } = useContext(Store);

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    // Clear cart only after successful return from Stripe
    dispatch({ type: "CART_CLEAR" });
  }, [dispatch]);

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      setError("Missing order reference");
      return;
    }

    let cancelled = false;
    let tries = 0;

    const confirm = async () => {
      tries += 1;
      try {
        if (sessionId) {
          const { data } = await api.post("/orders/confirm-payment", {
            orderId,
            sessionId,
          });
          if (cancelled) return;
          setOrder(data.order);
          setVerified(Boolean(data.verified || data.order?.paymentStatus === "paid"));
          setError("");

          // Retry a few times if Stripe is still settling
          if (
            data.order?.paymentStatus !== "paid" &&
            tries < 5
          ) {
            setTimeout(confirm, 1500);
            return;
          }
        } else {
          const { data } = await api.get(`/orders/${orderId}`);
          if (cancelled) return;
          setOrder(data.order);
          setVerified(data.order?.paymentStatus === "paid");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || "Could not verify payment yet");
          if (tries < 4) setTimeout(confirm, 2000);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    confirm();
    return () => {
      cancelled = true;
    };
  }, [orderId, sessionId]);

  const paid = order?.paymentStatus === "paid" || verified;

  return (
    <>
      <Seo title="Order confirmed | Sushi Hanabi" description="Your Sushi Hanabi order confirmation." path="/order-success" noindex />
      <section className="section-paper pt-32 md:pt-40 pb-16 min-h-screen">
        <div className="container mx-auto px-4 max-w-lg text-center">
          <div className="panel-card p-8">
            {loading ? (
              <>
                <div className="text-4xl mb-4 animate-pulse">…</div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  Confirming payment…
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  Please wait while we verify your Stripe payment.
                </p>
              </>
            ) : (
              <>
                <div
                  className={`text-5xl mb-4 ${
                    paid ? "text-green-500" : "text-yellow-500"
                  }`}
                >
                  {paid ? "✓" : "!"}
                </div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {paid ? "Payment confirmed" : "Order received"}
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {paid
                    ? "Thank you. Your card payment was confirmed. Our team will prepare your order shortly. Questions? Call 020 7987 7621."
                    : "Thank you. We are still confirming payment with Stripe — refresh in a moment if it still shows unpaid."}
                </p>

                {demo && (
                  <p className="text-sm text-yellow-700 bg-yellow-50 rounded p-2 mb-4">
                    Demo mode was used — not a live Stripe charge.
                  </p>
                )}

                {paid && (
                  <p className="text-sm text-green-700 bg-green-50 rounded p-2 mb-4 font-semibold">
                    Stripe payment tracked as PAID
                  </p>
                )}

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 rounded p-2 mb-4">{error}</p>
                )}

                {order && (
                  <div className="text-sm text-gray-500 mb-6 text-left bg-gray-50 dark:bg-gray-900 rounded-lg p-4 space-y-1">
                    <div>
                      <strong>Order ID:</strong> {order._id}
                    </div>
                    <div>
                      <strong>Total:</strong> £{Number(order.total).toFixed(2)}
                    </div>
                    <div>
                      <strong>Order status:</strong> {order.status}
                    </div>
                    <div>
                      <strong>Payment:</strong>{" "}
                      <span
                        className={
                          order.paymentStatus === "paid"
                            ? "text-green-600 font-semibold"
                            : "text-yellow-700 font-semibold"
                        }
                      >
                        {order.paymentStatus}
                      </span>
                    </div>
                    {sessionId && (
                      <div className="break-all">
                        <strong>Stripe session:</strong> {sessionId}
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    to="/"
                    className="btn-crimson inline-block px-6 py-3"
                  >
                    Back to Home
                  </Link>
                  <Link
                    to="/menu"
                    className="inline-block border border-gray-300 px-6 py-3 rounded-full text-gray-700 dark:text-gray-200"
                  >
                    Menu
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default OrderSuccess;
