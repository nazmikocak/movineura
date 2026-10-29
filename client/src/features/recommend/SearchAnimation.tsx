import { useRef } from "react";
import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import searchAnimation from "../../assets/animation/SearchLottie.json";

/** Lottie kütüphanesi büyük olduğu için ayrı parçada, sayfa açıldıktan sonra yüklenir. */
export default function SearchAnimation() {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  return (
    <Lottie
      animationData={searchAnimation}
      loop
      lottieRef={lottieRef}
      onDOMLoaded={() => lottieRef.current?.setSpeed(0.75)}
      className="rec-empty__lottie"
    />
  );
}
