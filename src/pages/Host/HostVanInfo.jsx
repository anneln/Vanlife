import { useOutletContext } from "react-router-dom";
import { Fragment } from "react";

export default function HostVanInfo() {
  const { vanHost } = useOutletContext();

  return (
    <Fragment>
      <div className="submenu-detail">
        <p>
          <strong>Name:</strong> {vanHost.name}
        </p>
        <p>
          <strong>Category:</strong> {vanHost.type}
        </p>
        <p>
          <strong>Description:</strong> {vanHost.description}
        </p>
        <p>
          <strong>Visibility:</strong> Public
        </p>
      </div>
    </Fragment>
  );
}
