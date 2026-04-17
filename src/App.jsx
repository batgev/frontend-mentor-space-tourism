import { createHashRouter, RouterProvider } from "react-router-dom";
import LandingPage from "./Pages/LandingPage";
import Crew from "./Pages/Crew";
import DestinationPage from "./Pages/DestinationPage";
import Technologies from "./Pages/Technologies";
function App() {
  const router = createHashRouter([
    {
      path: "/",
      element: <LandingPage />,
    },
    {
      path: "/crew",
      element: <Crew />,
    },
    {
      path: "/destination",
      element: <DestinationPage />,
    },
    {
      path: "/technology",
      element: <Technologies />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
