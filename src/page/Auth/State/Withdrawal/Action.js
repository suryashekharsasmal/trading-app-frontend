// import { GET_WITHDRAWAL_HISTORY_FAILURE, GET_WITHDRAWAL_HISTORY_REQUEST, GET_WITHDRAWAL_HISTORY_SUCCESS, WITHDRAWAL_FAILURE, WITHDRAWAL_PROCEED_FAILURE, WITHDRAWAL_PROCEED_REQUEST, WITHDRAWAL_PROCEED_SUCCESS, WITHDRAWAL_REQUEST } from "./Reducer"

// export const withdrawalRequest = ({amount, jwt}) => async dispatch=>{
//     dispatch ({type:WITHDRAWAL_REQUEST});

// try{
//    const response = await api.post(`/api/withdrawal/${amount}`,null,{
//      headers:{AuthoriZation:`Bearer ${jwt}`}

//    });
//    console.log("withdrawal-----",response.data)
//    dispatch({
//     type:WITHDRAWAL_REQUEST,
//     payload:response.data
//    });
// }
// catch(error){
//  dispatch({
//     type:WITHDRAWAL_FAILURE,
//  payload:error.message
//  });
// }
// };

// export const procedwithdrawal =({id,jwt,accecpt}) => async dispatch=>{
//     dispatch({type:WITHDRAWAL_PROCEED_REQUEST});
//     try{
//       const response = await api.patch(`/api/withdrawal/${id}/proceed/${accecpt}`,null,{
//         headers:{AuthoriZation:`Bearer ${jwt}`}
//       });

//       console.log("proceed withdrawal------------",response.data)
//       dispatch({
//         type:WITHDRAWAL_PROCEED_SUCCESS,
//         payload:response.data
//       });
//     }catch(error){
//         console.log(error)
//         dispatch({
//             type:WITHDRAWAL_PROCEED_FAILURE,
//             payload:error.message
//         });
//     }
// };



// export const getWithdrawalHistory=jwt=> async dispatch=>{
//     dispatch({type:GET_WITHDRAWAL_HISTORY_REQUEST});
//     try{
//         const response = await api.get(`/api/withdrawal`,{
//             headers:{AuthoriZation:`Bearer ${jwt}`}
//         });

//         console.log("get withdrawal history------",response.data)
//         dispatch({
//             type:GET_WITHDRAWAL_HISTORY_SUCCESS,
//             payload:response.data
//         });
//     } catch(error){
//         dispatch({
//             type:GET_WITHDRAWAL_HISTORY_FAILURE,
//             payload:error.message
//         });
//     }
    
// }


// export const getAllWithdrawalRequest=jwt=>a









import {
  GET_WITHDRAWAL_HISTORY_FAILURE,
  GET_WITHDRAWAL_HISTORY_REQUEST,
  GET_WITHDRAWAL_HISTORY_SUCCESS,
  WITHDRAWAL_FAILURE,
  WITHDRAWAL_PROCEED_FAILURE,
  WITHDRAWAL_PROCEED_REQUEST,
  WITHDRAWAL_PROCEED_SUCCESS,
  WITHDRAWAL_REQUEST,
  WITHDRAWAL_SUCCESS,
  GET_WITHDRAWAL_REQUEST_REQUEST,
  GET_WITHDRAWAL_REQUEST_SUCCESS,
  GET_WITHDRAWAL_REQUEST_FAILURE,
  ADD_PAYMENT_DETAILS_REQUEST,
  ADD_PAYMENT_DETAILS_SUCCESS,
  ADD_PAYMENT_DETAILS_FAILURE,
  GET_PAYMENT_DETAILS_REQUEST,
  GET_PAYMENT_DETAILS_SUCCESS,
  GET_PAYMENT_DETAILS_FAILURE
} from "./ActionType";


import api from "../../../../config/api";

// ✅ 1. Withdrawal Request
export const withdrawalRequest = ({ amount, jwt }) => async (dispatch) => {
  dispatch({ type: WITHDRAWAL_REQUEST });
  try {
    const response = await api.post(`/api/withdrawal/${amount}`, null, {
      headers: { Authorization: `Bearer ${jwt}` }
    });
    console.log("withdrawal success", response.data);
    dispatch({ type: WITHDRAWAL_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: WITHDRAWAL_FAILURE, payload: error.message });
  }
};

// ✅ 2. Proceed Withdrawal (Admin)
export const proceedWithdrawal = ({ id, jwt, accept }) => async (dispatch) => {
  dispatch({ type: WITHDRAWAL_PROCEED_REQUEST });
  try {
    const response = await api.patch(`/api/withdrawal/${id}/proceed/${accept}`, null, {
      headers: { Authorization: `Bearer ${jwt}` }
    });
    console.log("proceed withdrawal", response.data);
    dispatch({ type: WITHDRAWAL_PROCEED_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: WITHDRAWAL_PROCEED_FAILURE, payload: error.message });
  }
};

// ✅ 3. User Withdrawal History
export const getWithdrawalHistory = (jwt) => async (dispatch) => {
  dispatch({ type: GET_WITHDRAWAL_HISTORY_REQUEST });
  try {
    const response = await api.get(`/api/withdrawal`, {
      headers: { Authorization: `Bearer ${jwt}` }
    });
    console.log("withdrawal history", response.data);
    dispatch({ type: GET_WITHDRAWAL_HISTORY_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: GET_WITHDRAWAL_HISTORY_FAILURE, payload: error.message });
  }
};

// ✅ 4. Admin: Get All Withdrawal Requests
export const getAllWithdrawalRequest = (jwt) => async (dispatch) => {
  dispatch({ type: GET_WITHDRAWAL_REQUEST_REQUEST });
  try {
    const response = await api.get(`/api/admin/withdrawal`, {
      headers: { Authorization: `Bearer ${jwt}` }
    });
    console.log("all withdrawal requests", response.data);
    dispatch({ type: GET_WITHDRAWAL_REQUEST_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: GET_WITHDRAWAL_REQUEST_FAILURE, payload: error.message });
  }
};

// ✅ 5. Add Payment Details
export const addPaymentDetails = ({ paymentDetails, jwt }) => async (dispatch) => {
  dispatch({ type: ADD_PAYMENT_DETAILS_REQUEST });
  try {
    const response = await api.post(`/api/payment-details`, paymentDetails, {
      headers: { Authorization: `Bearer ${jwt}` }
    });
    console.log("add payment details", response.data);
    dispatch({ type: ADD_PAYMENT_DETAILS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: ADD_PAYMENT_DETAILS_FAILURE, payload: error.message });
  }
};

// ✅ 6. Get Payment Details
export const getPaymentDetails = ({ jwt }) => async (dispatch) => {
  dispatch({ type: GET_PAYMENT_DETAILS_REQUEST });
  try {
    const response = await api.get(`/api/payment-details`, {
      headers: { Authorization: `Bearer ${jwt}` }
    });
    console.log("get payment details", response.data);
    dispatch({ type: GET_PAYMENT_DETAILS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({ type: GET_PAYMENT_DETAILS_FAILURE, payload: error.message });
  }
};