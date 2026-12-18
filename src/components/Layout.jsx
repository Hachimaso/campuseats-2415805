import { Suspense } from "react";
import { Outlet } from "react-router";
import { Loading } from "./Status.jsx";

function Layout() {
  return (
    <main className="container">
      <Suspense fallback={<Loading />}>
        <Outlet />
      </Suspense>
    </main>
  );
}

export default Layout;
