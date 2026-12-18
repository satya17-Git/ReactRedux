import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "./slice"
import productsReducer from "./productSlice"


const store = configureStore({
    reducer:{
        cart:cartReducer,
        products: productsReducer
    },
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
        (store) => (next) => (action) => {

            if (action.type.endsWith("/rejected") && action.payload === "Token Invalid or Expired") {

                localStorage.removeItem("token");

                window.location.href = "/";
            }

            return next(action);
        }
    )
    
})

export default store;