import type { Props } from "../../../types/propsNavigate";
import AboutTop from "./AboutTop";
import AboutBottom from "./AboutBottom";

type AboutLayoutProps = {
  onNavigate: Props["onNavigate"];
};

export default function AboutLayout({ onNavigate }: AboutLayoutProps) {
  return (
    <>
      <AboutTop onNavigate={onNavigate} />
      <AboutBottom />
    </>
  );
}
