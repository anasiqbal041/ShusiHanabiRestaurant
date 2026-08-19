import { Link, useSearchParams } from "react-router-dom";
import Seo from "../Components/Restaurant/Seo";

function OrderCancel() {
  const [params] = useSearchParams();
  const orderId = params.get("orderId");

  return (
    <>
      <Seo title="Payment cancelled | Sushi Hanabi" description="Payment was cancelled." path="/order-cancel" noindex />
      <section className="section-paper pt-32 md:pt-40 pb-16 min-h-screen">
        <div className="container mx-auto px-4 max-w-lg text-center">
          <div className="card-3d p-8">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Payment Cancelled
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Your payment was cancelled. You can try again from checkout.
            </p>
            {orderId && (
              <p className="text-xs text-gray-400 mb-4">Order ref: {orderId}</p>
            )}
            <div className="flex gap-3 justify-center">
              <Link
                to="/cart"
                className="btn-crimson px-6 py-3"
              >
                Back to Cart
              </Link>
              <Link
                to="/menu"
                className="border border-gray-300 px-6 py-3 rounded-full text-gray-700 dark:text-gray-200"
              >
                Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default OrderCancel;
