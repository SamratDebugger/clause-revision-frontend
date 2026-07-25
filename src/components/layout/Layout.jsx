import { Outlet } from "react-router";
import Drawer from "../Drawer";

export default function Layout() {
  return (
    <>
      <Drawer>
        <Outlet />
      </Drawer>
    </>
  );
}
