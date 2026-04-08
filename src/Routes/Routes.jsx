import { createBrowserRouter } from "react-router";
import Main from "../Main/Main";
import Error from "../error/Error";
import Home from "../pages/Home/Home";
import Donor from "../pages/Donor/Donor";
import Beneficiaries from "../pages/Beneficiaries/Beneficiaries";
import Volunteer from "../pages/Volunteer/Volunteer";
import Organizations from "../pages/Organizations/Organizations";

const router=createBrowserRouter([{
path:"/",
element:<Main/>,
errorElement:<Error/>,
children:[


{
    path:"/",
    element:<Home/>
},
{
    path:"/Donor",
    element:<Donor/>
},
{
    path:"/Beneficiaries",
    element:<Beneficiaries/>
},
{
    path:"/Volunteer",
    element:<Volunteer/>
},
{
    path:"/Organizations",
    element:<Organizations/>
},

]

}])

export default router;



