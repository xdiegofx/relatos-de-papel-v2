import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Layout from "../components/Layout/Layout";

import LandingPage from "../pages/LandingPage/LandingPage";
import RecommendedPage from "../pages/RecommendedPage/RecommendedPage";
import HomePage from "../pages/HomePage/HomePage";
import BookDetailPage from "../pages/BookDetailPage/BookDetailPage";
import CheckoutPage from "../pages/CheckoutPage/CheckoutPage";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
      
        <Route path="/" element={<LandingPage />} />

        <Route element={<Layout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/recommended" element={<RecommendedPage />} />
          <Route path="/book/:id" element={<BookDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;

