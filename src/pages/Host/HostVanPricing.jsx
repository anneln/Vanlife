import { useOutletContext } from "react-router-dom";

export default function HostVanPricing() {
  const { vanHost } = useOutletContext();
  return (
    <div className="submenu-detail">
      <p>
        <strong>${vanHost.price}</strong>/day
      </p>
    </div>
  );
}
