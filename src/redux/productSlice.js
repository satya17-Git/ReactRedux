import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

// export const fetchProducts = createAsyncThunk('products',async()=>{
//     const resp = await fetch('https://dummyjson.com/products');
//     const jsonResp = await resp.json();
//     return jsonResp.products
// })

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',

    async (_, { rejectWithValue }) => {

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                return rejectWithValue("Please Login First");
            }

            const resp = await fetch(
                'http://localhost:5109/api/product/getproducts',
                {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (resp.status === 401) {
                return rejectWithValue("Token Invalid or Expired");
            }

            if (!resp.ok) {
                return rejectWithValue("API Failed");
            }

            const jsonResp = await resp.json();

            return jsonResp;
        }
        catch (error) {
            return rejectWithValue(error.message);
        }
    }
);


const initialState={
    items:[],
    status: undefined,
    error: null
}

const productSlice = createSlice({
    name:'productSlice',
    initialState,
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.status = 'succeeded',
            state.items = action.payload
            console.log(state.items);
        })

        builder.addCase(fetchProducts.pending, (state) => {
            state.status = 'loading';
        });

        builder.addCase(fetchProducts.rejected, (state, action) => {
            state.status = 'failed';
            state.error = action.payload || action.error.message;
        });
    }    
})

export default productSlice.reducer;
