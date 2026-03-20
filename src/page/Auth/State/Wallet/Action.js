
// // import api from "../../../../config/api";
// // // import * as types from "./ActionType";
// // import *as types from "./ActionType"
// // export const getUserWallet = (jwt) => async (dispatch) => {
// //     dispatch({ type: types.GET_USER_WALLET_REQUEST });
// //     try {
// //         const response = await api.get("/api/wallet", {
// //             headers: {
// //                 Authorization: `Bearer ${jwt}`,
// //             },
// //         });

// //         dispatch({
// //             type: types.GET_USER_WALLET_SUCCESS,
// //             payload: response.data,
// //         });
// //         console.log("user wallet", response.data)
// //     } catch (error) {
// //         console.log(error);
// //         dispatch({
// //             type: types.GET_USER_WALLET_FAILURE,
// //             payload: error.message,
// //         });
// //     }
// // };

// // export const getWalletTransaction = ({ jwt }) => async (dispatch) => {
// //     dispatch({ type: types.GET_WALLET_TRANSACTION_REQUEST });
// //     try {
// //         const response = await api.get("/api/transactions", {
// //             headers: {
// //                 Authorization: `Bearer ${jwt}`,
// //             },
// //         });

// //         dispatch({
// //             type: types.GET_WALLET_TRANSACTION_SUCCESS,
// //             payload: response.data,
// //         });
// //         console.log("wallet transaction", response.data)
// //     } catch (error) {
// //         console.log(error);
// //         dispatch({
// //             type: types.GET_WALLET_TRANSACTION_FAILURE,
// //             payload: error.message,
// //         });
// //     }
// // };

// // export const depositMoney = ({ jwt, orderId, paymentId, amount }) => async (dispatch) => {
// //     dispatch({ type: types.DEPOSIT_MONEY_REQUEST });
// //     try {
// //         const response = await api.put("/api/wallet/deposit", null, {
// //             params: {
// //                 order_id: orderId,
// //                 payment_id: paymentId,
// //                 amount: amount,
// //             },
// //             headers: {
// //                 Authorization: `Bearer ${jwt}`,
// //             },
// //         });

// //         dispatch({
// //             type: types.DEPOSIT_MONEY_SUCCESS,
// //             payload: response.data,
// //         });
// //         dispatch(getUserWallet(jwt));
// //         console.log("deposit money", response.data)
// //     } catch (error) {
// //         console.log(error);
// //         dispatch({
// //             type: types.DEPOSIT_MONEY_FAILURE,
// //             payload: error.message,
// //         });
// //     }
// // };

// // // export const transferMoney = ({ jwt, walletId, amount }) => async (dispatch) => {
// // //     dispatch({ type: types.TRANSFER_MONEY_REQUEST });
// // //     try {
// // //         const response = await api.put(`/api/wallet/transfer/${walletId}`, null, {
// // //             params: {
// // //                 amount: amount,
                
// // //             },
// // //             headers: {
// // //                 Authorization: `Bearer ${jwt}`,
// // //             },
// // //         });

// // //         dispatch({
// // //             type: types.TRANSFER_MONEY_SUCCESS,
// // //             payload: response.data,
// // //         });
// // //         dispatch(getUserWallet(jwt));
// // //         console.log("transfer money sent", response.data)
// // //     } catch (error) {
// // //         console.log(error);
// // //         dispatch({
// // //             type: types.TRANSFER_MONEY_FAILURE,
// // //             payload: error.message,
// // //         });
// // //     }
// // // };

// // export const transferMoney = ({ jwt, walletId, amount }) => async (dispatch) => {
// //     dispatch({ type: types.TRANSFER_MONEY_REQUEST });
// //     try {
// //         const response = await api.put(
// //             `/api/wallet/transfer/${walletId}`,
// //             { amount: amount },
// //             {
// //                 headers: {
// //                     Authorization: `Bearer ${jwt}`,
// //                 },
// //             }
// //         );

// //         dispatch({
// //             type: types.TRANSFER_MONEY_SUCCESS,
// //             payload: response.data,
// //         });

// //         // 🔥 auto refresh
// //         dispatch(getUserWallet(jwt));

// //         console.log("transfer money sent", response.data)
// //     } catch (error) {
// //         console.log(error);
// //         dispatch({
// //             type: types.TRANSFER_MONEY_FAILURE,
// //             payload: error.message,
// //         });
// //     }
// // };







// import api from "../../../../config/api";
// import * as types from "./ActionType"; // বানান ঠিক কর: * as (স্পেস হবে)

// export const getUserWallet = (jwt) => async (dispatch) => {
//     dispatch({ type: types.GET_USER_WALLET_REQUEST });
//     try {
//         const response = await api.get("/api/wallet", {
//             headers: { Authorization: `Bearer ${jwt}` },
//         });
//         dispatch({ type: types.GET_USER_WALLET_SUCCESS, payload: response.data });
//     } catch (error) {
//         dispatch({ type: types.GET_USER_WALLET_FAILURE, payload: error.message });
//     }
// };

// export const getWalletTransaction = ({ jwt }) => async (dispatch) => {
//     dispatch({ type: types.GET_WALLET_TRANSACTION_REQUEST });
//     try {
//         const response = await api.get("/api/transactions", {
//             headers: { Authorization: `Bearer ${jwt}` },
//         });
//         dispatch({ type: types.GET_WALLET_TRANSACTION_SUCCESS, payload: response.data });
//     } catch (error) {
//         dispatch({ type: types.GET_WALLET_TRANSACTION_FAILURE, payload: error.message });
//     }
// };

// export const depositMoney = ({ jwt, orderId, paymentId, amount }) => async (dispatch) => {
//     dispatch({ type: types.DEPOSIT_MONEY_REQUEST });
//     try {
//         const response = await api.put("/api/wallet/deposit", null, {
//             params: { order_id: orderId, payment_id: paymentId, amount: amount },
//             headers: { Authorization: `Bearer ${jwt}` },
//         });
//         dispatch({ type: types.DEPOSIT_MONEY_SUCCESS, payload: response.data });
//         dispatch(getUserWallet(jwt));
//     } catch (error) {
//         dispatch({ type: types.DEPOSIT_MONEY_FAILURE, payload: error.message });
//     }
// };

// export const transferMoney = ({ jwt, walletId, amount }) => async (dispatch) => {
//     dispatch({ type: types.TRANSFER_MONEY_REQUEST });
//     try {
//         const response = await api.put(`/api/wallet/transfer/${walletId}`, { amount: amount }, {
//             headers: { Authorization: `Bearer ${jwt}` },
//         });
//         dispatch({ type: types.TRANSFER_MONEY_SUCCESS, payload: response.data });
//         dispatch(getUserWallet(jwt));
//     } catch (error) {
//         dispatch({ type: types.TRANSFER_MONEY_FAILURE, payload: error.message });
//     }
// };








import api from "../../../../config/api";
import * as types from "./ActionType";

// ১. ইউজারের ওয়ালেট ডেটা দেখা (GET /api/wallet)
// export const getUserWallet = (jwt) => async (dispatch) => {
//     dispatch({ type: types.GET_USER_WALLET_REQUEST });
//     try {
//         const response = await api.get("/api/wallet", {
//             headers: { Authorization: `Bearer ${jwt}` },
//         });
//         dispatch({ type: types.GET_USER_WALLET_SUCCESS, payload: response.data });
//         console.log("Wallet Loaded:", response.data);
//     } catch (error) {
//         dispatch({ type: types.GET_USER_WALLET_FAILURE, payload: error.message });
//     }
// };

// // ২. টাকা পাঠানো (PUT /api/wallet/{walletId}/transfer)
// // export const transferMoney = ({ jwt, walletId, amount }) => async (dispatch) => {
// //     dispatch({ type: types.TRANSFER_MONEY_REQUEST });
// //     try {
// //         // ব্যাকএন্ডে transactionRequest.getBalance() ব্যবহার করা হয়েছে
// //         const response = await api.put(
// //             `/api/wallet/${walletId}/transfer`, 
// //             { balance: amount }, 
// //             { headers: { Authorization: `Bearer ${jwt}` } }
// //         );
// //         dispatch({ type: types.TRANSFER_MONEY_SUCCESS, payload: response.data });
// //         dispatch(getUserWallet(jwt)); // ব্যালেন্স রিফ্রেশ
// //         console.log("Transfer Success:", response.data);
// //     } catch (error) {
// //         dispatch({ type: types.TRANSFER_MONEY_FAILURE, payload: error.message });
// //     }
// // };

// export const transferMoney = ({ jwt, walletId, amount }) => async (dispatch) => {
//     dispatch({ type: types.TRANSFER_MONEY_REQUEST });
//     try {
//         // walletId থেকে '#' বাদ দিয়ে শুধু নম্বরটা নিতে হবে
//         const cleanId = walletId.toString().replace('#', '');
        
//         const response = await api.put(
//             `/api/wallet/${cleanId}/transfer`, // আইডি মাঝখানে হবে
//             { balance: amount }, // বডিতে balance কি (Key) হিসেবে পাঠাতে হবে
//             { headers: { Authorization: `Bearer ${jwt}` } }
//         );
//         dispatch({ type: types.TRANSFER_MONEY_SUCCESS, payload: response.data });
//         dispatch(getUserWallet(jwt));
//     } catch (error) {
//         dispatch({ type: types.TRANSFER_MONEY_FAILURE, payload: error.message });
//     }
// };

// // ৩. ওয়ালেটে টাকা অ্যাড করা (PUT /api/wallet/deposit)
// export const depositMoney = ({ jwt, orderId, paymentId }) => async (dispatch) => {
//     dispatch({ type: types.DEPOSIT_MONEY_REQUEST });
//     try {
//         // ব্যাকএন্ডে @RequestParam(name = "order_id") এবং "payment_id" আছে
//         const response = await api.put("/api/wallet/deposit", null, {
//             params: { order_id: orderId, payment_id: paymentId },
//             headers: { Authorization: `Bearer ${jwt}` },
//         });
//         dispatch({ type: types.DEPOSIT_MONEY_SUCCESS, payload: response.data });
//         dispatch(getUserWallet(jwt)); 
//         console.log("Deposit Success:", response.data);
//     } catch (error) {
//         dispatch({ type: types.DEPOSIT_MONEY_FAILURE, payload: error.message });
//     }
// };

// // ৪. অর্ডারের পেমেন্ট করা (PUT /api/wallet/order/{orderId}/pay)
// export const payOrderPayment = ({ jwt, orderId }) => async (dispatch) => {
//     dispatch({ type: "PAY_ORDER_PAYMENT_REQUEST" }); 
//     try {
//         const response = await api.put(
//             `/api/wallet/order/${orderId}/pay`, 
//             null, 
//             { headers: { Authorization: `Bearer ${jwt}` } }
//         );
//         dispatch({ type: "PAY_ORDER_PAYMENT_SUCCESS", payload: response.data });
//         dispatch(getUserWallet(jwt));
//         console.log("Order Paid:", response.data);
//     } catch (error) {
//         dispatch({ type: "PAY_ORDER_PAYMENT_FAILURE", payload: error.message });
//     }
// };

// ৫. ট্রানজাকশন হিস্ট্রি দেখা (GET /api/wallet/transactions)
export const getUserWallet = (jwt) => async (dispatch) => {
    dispatch({ type: types.GET_USER_WALLET_REQUEST });
    try {
        const response = await api.get("/api/wallet", {
            headers: { Authorization: `Bearer ${jwt}` },
        });
        dispatch({ type: types.GET_USER_WALLET_SUCCESS, payload: response.data });
    } catch (error) {
        dispatch({ type: types.GET_USER_WALLET_FAILURE, payload: error.message });
    }
};

// ম্যানুয়ালি টাকা অ্যাড করা
export const depositMoney = ({ jwt, amount }) => async (dispatch) => {
    dispatch({ type: types.DEPOSIT_MONEY_REQUEST });
    try {
        const response = await api.put(`/api/wallet/deposit?amount=${amount}`, null, {
            headers: { Authorization: `Bearer ${jwt}` },
        });
        dispatch({ type: types.DEPOSIT_MONEY_SUCCESS, payload: response.data });
        // টাকা বাড়ার সাথে সাথে রিফ্রেশ করো
        dispatch(getUserWallet(jwt)); 
    } catch (error) {
        dispatch({ type: types.DEPOSIT_MONEY_FAILURE, payload: error.message });
    }
};

// ট্রান্সফার লজিক
export const transferMoney = ({ jwt, walletId, amount }) => async (dispatch) => {
    dispatch({ type: types.TRANSFER_MONEY_REQUEST });
    try {
        const cleanId = walletId.toString().replace('#', '');
        const response = await api.put(
            `/api/wallet/${cleanId}/transfer`, 
            { balance: amount }, 
            { headers: { Authorization: `Bearer ${jwt}` } }
        );
        dispatch({ type: types.TRANSFER_MONEY_SUCCESS, payload: response.data });
        dispatch(getUserWallet(jwt));
    } catch (error) {
        dispatch({ type: types.TRANSFER_MONEY_FAILURE, payload: error.message });
    }
};
export const getWalletTransaction = ({ jwt }) => async (dispatch) => {
    dispatch({ type: types.GET_WALLET_TRANSACTION_REQUEST });
    try {
        // তোর হিস্ট্রি দেখার জন্য ব্যাকএন্ডে এই পাথটা নিশ্চিত কর
        const response = await api.get("/api/wallet/transactions", {
            headers: { Authorization: `Bearer ${jwt}` },
        });
        dispatch({ type: types.GET_WALLET_TRANSACTION_SUCCESS, payload: response.data });
        console.log("Transactions:", response.data);
    } catch (error) {
        dispatch({ type: types.GET_WALLET_TRANSACTION_FAILURE, payload: error.message });
    }
};

