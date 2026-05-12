import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./screens/Home";
import { Listening } from "./screens/Listening";
import { Confirmation } from "./screens/Confirmation";
import { ActivePlay } from "./screens/ActivePlay";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "listening", Component: Listening },
      { path: "confirmation", Component: Confirmation },
      { path: "active-play", Component: ActivePlay },
    ],
  },
]);
