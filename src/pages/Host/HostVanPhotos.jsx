import { useOutletContext } from "react-router-dom";

export default function HostVanPhotos() {
  const { vanHost } = useOutletContext();
  return (
    <div className="submenu-detail">
      <img src={vanHost.imageUrl} width={200} />
    </div>
  );
}
