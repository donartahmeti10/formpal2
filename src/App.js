import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {lazy, Suspense, useEffect } from "react";
import "./App.scss";
import { IntlProvider } from "react-intl";
import { translate } from "./translation/translate";
import { useSelector } from "react-redux";
import Aos from "aos";
import "aos/dist/aos.css";
import ScrollToTop from "./ScrollToTop";
import Loading from "./components/shared/Loading/Loading";
import Forgot from "./pages/Forgot/Forgot";

const Home = lazy(() => import('./pages/Home/Home'))
const Forms = lazy(() => import('./pages/Forms/Forms'))
const Features = lazy(() => import('./pages/Features/Features'))
const Datamanagement = lazy(() => import('./pages/Data-Management/Datamanagement'))
const LoginPage = lazy(() => import('./pages/Login/LoginPage'))
const SignUp = lazy(() => import('./pages/SignUp/SignUp'))
const PricingPage = lazy(() => import('./pages/Pricing-page/PricingPage'))
const Faq = lazy(() => import('./pages/Faq/Faq'))
const Guides = lazy(() => import('./pages/Guides/Guides'))

function App() {

   useEffect(() => {
    Aos.init({
      duration: 1500,
      once: true,
    });
  }, []);

  const language = useSelector((state) => state.language.language )

  return (
    <Router>

      <Suspense fallback={<Loading />}>

      <IntlProvider
      locale={language}
      formats={{translate:'translate'}}
      messages={translate[language]}>

        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="forms" element={<Forms />} />
          <Route path="features" element={<Features />} />
          <Route path="datamenagement" element={<Datamanagement />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="faqs" element={<Faq />} />
          <Route path="guides" element={<Guides />} />
          <Route path="forgot" element={<Forgot />} />
        </Routes>

      </IntlProvider>
      
      </Suspense>

    </Router>
  );
}

export default App;
