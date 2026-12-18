import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LandingHero from "../../components/LandingHero/LandingHero";
import "./landingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  
  const [isAutoRedirectEnabled, setIsAutoRedirectEnabled] = useState(true);

  useEffect(() => {
    
    if (!isAutoRedirectEnabled) return;

    const timerId = setTimeout(() => {
      navigate("/home");
    }, 5000);

    return () => clearTimeout(timerId);
  }, [navigate, isAutoRedirectEnabled]);

  
  const handleUserInteraction = () => {
    setIsAutoRedirectEnabled(false);
  };

  return (
    <div
      className="landing-page"
      onMouseDown={handleUserInteraction}
      onKeyDown={handleUserInteraction}
      onTouchStart={handleUserInteraction}
    >
      <div className="landing-page__bg" />

      <div className="landing-page__content">
        <LandingHero />
        {isAutoRedirectEnabled && (
          <p className="landing-page__hint">
            Si no haces nada, te llevaremos al catálogo en 5 segundos.
          </p>
        )}
      </div>
    </div>
  );
}

export default LandingPage;
