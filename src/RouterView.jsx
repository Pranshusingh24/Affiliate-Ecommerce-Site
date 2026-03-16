import { useRouter } from "./router/AppRouter";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
// import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useEffect } from "react";
// import FAQPage from "./pages/FaqPage";

export default function RouterView() {

  const { page } = useRouter();

  // for Browser Tab by useEffect 
    useEffect(() => {
  const siteName = "Induction Cooking";

  const titles ={
    home: "Home",
    about: "About",
    contact: "Contact",
    products: "Products",
    product: "Product Details",
    faq: "FAQ",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions"
  };

    // document.title = `${titles[page] || "Page"} | ${siteName}`;
    document.title = `${titles[page] || "Page"} | ${siteName}`;
  }, [page]);


  switch (page) {
    case "home":
      return <HomePage />;

    case "about":
      return <AboutPage />;

    // case "blogpost":
    //   return <BlogPage />;

    case "contact":
      return <ContactPage />;

    case "products":
      return <ProductsPage />;

    case "product":
      return <ProductDetailPage />;

      // case "faq":
      // return <FAQPage />;

    case "privacy":
      return <PrivacyPage />;

    case "terms":
      return <TermsPage />;

    default:
      return <NotFoundPage />;
  }
  
}