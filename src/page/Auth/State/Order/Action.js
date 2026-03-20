import api from "../../../../config/api";
import * as types from './ActionType';


export const payOrder = ({ jwt, orderData }) => async (dispatch) => {
    dispatch({ type: types.PAY_ORDER_REQUEST });
    
    console.log("Sending order to backend:", { jwt, orderData });
    
    try {
        const response = await api.post('/api/orders/pay', orderData, {
            headers: {
                Authorization: `Bearer ${jwt}`
            }
        });
        
        console.log("Order response:", response.data);
        
        dispatch({
            type: types.PAY_ORDER_SUCCESS,
            payload: response.data
        });
        
        return { type: types.PAY_ORDER_SUCCESS, data: response.data };
    } catch (error) {
        console.log("Order Error:", error.response?.data || error.message);
        
        dispatch({
            type: types.PAY_ORDER_FAILURE,
            payload: error.response?.data?.message || error.message
        });
        
        throw error;
    }
};


// export const payOrder = ({ jwt, orderData }) => async (dispatch) => {
//     dispatch({ type: types.PAY_ORDER_REQUEST });

//     try {
//         // ব্যাকেন্ডে @PostMapping("/pay") এবং @RequestBody CreateOrderRequest নিচ্ছে
//         const response = await api.post('/api/orders/pay', orderData, {
//             headers: {
//                 Authorization: `Bearer ${jwt}` // সরাসরি JWT পাঠাচ্ছি কারণ ইন্টারসেপ্টরে 'Bearer ' যোগ করা থাকতে পারে
//             }
//         });

//         dispatch({
//             type: types.PAY_ORDER_SUCCESS,
//             payload: response.data
//         });

//         console.log("Order Success:", response.data);
//     } catch (error) {
//         console.log("Order Error:", error);
//         dispatch({
//             type: types.PAY_ORDER_FAILURE,
//             payload: error.message
//         });
//     }
// };

// ২. নির্দিষ্ট একটি অর্ডারের ডিটেইলস দেখা (getOrderById)
export const getOrderById = ({ jwt, orderId }) => async (dispatch) => {
    dispatch({ type: types.GET_ORDER_REQUEST });

    try {
        const response = await api.get(`/api/orders/${orderId}`, {
            headers: {
                Authorization: jwt
            }
        });

        dispatch({
            type: types.GET_ORDER_SUCCESS,
            payload: response.data
        });
    } catch (error) {
        dispatch({
            type: types.GET_ORDER_FAILURE,
            payload: error.message
        });
    }
};

// ৩. ইউজারের সব অর্ডার লিস্ট দেখা (getAllOrdersForUser)
export const getAllOrdersForUser = ({ jwt, orderType, assetSymbol }) => async (dispatch) => {
    dispatch({ type: types.GET_ALL_ORDERS_REQUEST });

    try {
        const response = await api.get('/api/orders', {
            headers: {
                Authorization: jwt
            },
            // ব্যাকেন্ডে @RequestParam হিসেবে order_type এবং asset_symbol আছে
            params: {
                order_type: orderType,
                asset_symbol: assetSymbol
            }
        });

        dispatch({
            type: types.GET_ALL_ORDERS_SUCCESS,
            payload: response.data
        });
    } catch (error) {
        dispatch({
            type: types.GET_ALL_ORDERS_FAILURE,
            payload: error.message
        });
    }
};