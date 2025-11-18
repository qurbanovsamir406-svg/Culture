import './App.css';
import { RouterProvider } from "react-router-dom";
import router from "./Routes/Router"; // import etdiyin dəyişən adı router olmalıdır
import './i18n';


function App() {
    return (
        <>
            <RouterProvider router={router} />
        </>
    );
}

export default App;
