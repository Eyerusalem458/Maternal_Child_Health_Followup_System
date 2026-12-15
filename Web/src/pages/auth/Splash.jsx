import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import splashImg from "../../assets/images/splash.jpg";

export default function Splash() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(user ? `/${user.role}` : "/login", { replace: true });
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate, user]);

  return (
    <div className="splash">
      <div className="splash-stage">
        {/* static picture */}
        <img src={splashImg} alt="Mekenet MCH" className="splash-base" />
        {/* same picture, clipped to the baby and raised arms, and animated */}
        <img src={splashImg} alt="" aria-hidden="true" className="splash-baby" />
      </div>
      <div className="splash-bar"><span /></div>
    </div>
  );
}
