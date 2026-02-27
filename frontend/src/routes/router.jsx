import {createBrowserRouter} from "react-router-dom";
import App from "../App";
import HomePage from "../pages/home/HomePage";
import ShopPage from "../pages/shop/ShopPage";
import CategoryPage from "../pages/Category/CategoryPage";
import ErrorePage from "../components/ErrorePage";
import LoginPage from "../components/LoginPage";
import RegisterPage from "../components/RegisterPage";
import SingleProductPage from "../pages/singleProduct/SingleProduct";
const router = createBrowserRouter([
    {
        path:'/',
        element:<App />,
        errorElement:<ErrorePage />,
        children:[
            {
                path:'/',
                element:<HomePage />,
                
            },
            {
                path:'/shop',
                element:<ShopPage />
            },
            {
                path:'/product/:id',
                element:<SingleProductPage />
            },
            {
                path:'/category/:id',
                element:<CategoryPage />
            },
        ]
    },
    {
        path:'/login',
        element:<LoginPage />,
    },
    {
        path:'/register',
        element:<RegisterPage />,
    }
])
export default router;