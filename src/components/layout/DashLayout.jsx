import DashDrawer from "../dashboard/DashDrawer";
import { Outlet } from "react-router";

export default function DashLayout() {
  return (
    <DashDrawer>
      <Outlet />
    </DashDrawer>
  );
}
