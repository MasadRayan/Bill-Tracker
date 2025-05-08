import { createBrowserRouter } from "react-router"
import Root from "../../Pages/Root/Root"
import Home from "../../Pages/Home/Home"
import Profile from "../../Pages/Profile/Profile"
import Login from "../../Auth/Login/Login"
import Register from "../../Auth/Register/Register"
import PrivateRoute from "../PrivateRoute/PrivateRoute"
import Loading from "../../Components/Loading/Loading"
import BillPage from "../../Pages/BillPage/BillPage"
import EachBill from "../../Components/EachBill/EachBill"
import ProfileShow from "../../Pages/ProfileShow/ProfileShow"
import BillCategory from "../../Components/BillCategory/BillCategory"

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                Component: Home,
            }, 
            {
                path: '/profile',
                element: <PrivateRoute>
                    <ProfileShow></ProfileShow>
                </PrivateRoute>
            },
            {
                path: '/profile/update',
                element: <PrivateRoute>
                    <Profile></Profile>
                </PrivateRoute>
            },
            {
                path: '*',
                element: <div>No page found</div>
            }
        ]
    },
    {
        path: '/bills',
        element: <PrivateRoute>
            <BillPage></BillPage>
        </PrivateRoute>,
        loader: () => fetch('/companyData.json'),
        hydrateFallbackElement: <Loading></Loading>
    },
    {
        path: '/bills/:id',
        element: <PrivateRoute>
            <EachBill></EachBill>
        </PrivateRoute>,
        loader: () => fetch('/companyData.json'),
        hydrateFallbackElement: <Loading></Loading>
    },
    {
        path: '/billing/:category',
        element: <PrivateRoute>
            <BillCategory></BillCategory>
        </PrivateRoute>,
        loader: () => fetch('/companyData.json'),
        hydrateFallbackElement: <Loading></Loading>
    },
    {
        path: '/login',
        Component: Login,
    },
    {
        path: '/register',
        Component: Register,
    },
    {
        path: '*',
        element: <div>No page found</div>
    }
])