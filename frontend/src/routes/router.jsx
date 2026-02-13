import {createBrowserRouter} from "react-router-dom";
import App from "../App";
import HomePage from "../pages/home/HomePage";
import ShopPage from "../pages/shop/ShopPage";
import CategoryPage from "../pages/Category/CategoryPage";
const router = createBrowserRouter([
    {
        path:'/',
        element:<App />,
        children:[
            {
                path:'/',
                element:<HomePage />
            },
            {
                path:'/shop',
                element:<ShopPage />
            },
            {
                path:'/category/:id',
                element:<CategoryPage />
            },
        ]
    }
])
export default router;