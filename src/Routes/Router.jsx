import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "../Mainlayouts/Mainlayouts";
import Home from "../Pages/Home";
import Announcements from "../Pages/Announcements";
import Media from "../Pages/Media";
import Gallery from "../Pages/Gallery";
import Contactus from "../Pages/Contactus";
import Events from "../Pages/Events";

const router = createBrowserRouter([
    {
        element: <Mainlayout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/announcements",
                element: <Announcements />,
            },
            {
                path: "/media",
                element: <Media />,
            },
            {
                path: "/gallery",
                element: <Gallery />,
            },
            {
                path: "/contactus",
                element: <Contactus />,
            },
            {
                path: "/events",
                element: <Events />,
            }
        ],
    },
]);

export default router;