import { createBrowserRouter } from "react-router"
import Root from "../../Pages/Root/Root"
import Home from "../../Pages/Home/Home"
import AllBills from "../../Pages/AllBills/AllBills"
import Profile from "../../Pages/Profile/Profile"
import Login from "../../Auth/Login/Login"
import Register from "../../Auth/Register/Register"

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
                path: '/bills',
                Component: AllBills,
            },
            {
                path: '/profile',
                Component: Profile,
            }
        ]
    },
    {
        path: '/login',
        Component: Login,
    },
    {
        path: '/register',
        Component: Register,
    }
])