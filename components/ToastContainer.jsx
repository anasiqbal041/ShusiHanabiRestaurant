"use client";

import { ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/** Previously autoClose was 300ms — "added to basket" feedback vanished before it could be read. */
export default function ToastContainers() {
  return (
    <ToastContainer
      position="top-center"
      autoClose={2200}
      hideProgressBar
      newestOnTop
      closeOnClick
      pauseOnFocusLoss={false}
      draggable
      limit={2}
      pauseOnHover
      transition={Slide}
      theme="dark"
    />
  );
}
