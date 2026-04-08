import { RouterProvider } from "react-router";
import router from "./Routes/Routes";
import "./App.css"
import "@fortawesome/fontawesome-free/css/all.min.css";




export default function App() {
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}
