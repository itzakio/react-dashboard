import { createBrowserRouter } from "react-router";
import Dashboard2 from "../Dashboard2";
import DashboardHome from "../dashboard/DashboardHome";
import Users from "../dashboard/Users";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Dashboard2/>,
        children: [
            {
                path: '/',
                element: <DashboardHome/>
            },
            {
                path: '/users',
                element: <Users/>
            }
        ]
    }
])

export default router