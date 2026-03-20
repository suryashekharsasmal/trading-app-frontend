// import { FETCH_COIN_LIST_FAILURE, FETCH_COIN_LIST_REQUEST, FETCH_COIN_LIST_SUCCESS } from "./ActionType";
// import axios  from "axios";
// export const getCoinList  = (page) => async (dispatch) => {
//   dispatch({ type: FETCH_COIN_LIST_REQUEST});

//   const baseUrl="http://localhost:8080";
//   try {
//     const {data} = await axios.get(`${baseUrl}/coins?page=${page}`);
//     console.log("coin list",data);
//     if (user.jwt) {
//       localStorage.setItem("jwt", user.jwt);
//     }
//     dispatch({ type: FETCH_COIN_LIST_SUCCESS, payload: data });
    
//   } catch (error) {
//     dispatch({ type: 
//     FETCH_COIN_LIST_FAILURE, payload: error.message });
//     console.log(error);
//   }
// };

// export const getTop50CoinList =()=> async (dispatch)=>{

// }











// import api, { API_BASE_URL } from "./config"; // আপনার ApiConfig ফাইলের নাম অনুযায়ী ইমপোর্ট করুন
// ৩৬ নম্বর লাইনে এটি লিখুন


import { 
    FETCH_COIN_BY_ID_FAILURE, 
    FETCH_COIN_BY_ID_REQUEST, 
    FETCH_COIN_BY_ID_SUCCESS, 
    FETCH_COIN_DETAILS_FAILURE, 
    FETCH_COIN_DETAILS_REQUEST, 
    FETCH_COIN_DETAILS_SUCCESS, 
    FETCH_COIN_LIST_FAILURE, 
    FETCH_COIN_LIST_REQUEST, 
    FETCH_COIN_LIST_SUCCESS, 
    FETCH_MARKET_CHART_FAILURE, 
    FETCH_MARKET_CHART_REQUEST, 
    FETCH_MARKET_CHART_SUCCESS, 
    FETCH_TOP_50_COINS_FAILURE, 
    FETCH_TOP_50_COINS_REQUEST, 
    FETCH_TOP_50_COINS_SUCCESS, 
    SEARCH_COIN_FAILURE, 
    SEARCH_COIN_REQUEST, 
    SEARCH_COIN_SUCCESS 
} from "./ActionType";
import axios from "axios";
// import api, { API_BASE_URL } from "tradingfrontend/src/config/api";
// ৪ ধাপ পেছনে গিয়ে config ফোল্ডারে ঢোকা
// import api, { API_BASE_URL } from "../../../../config/api";
import api, { API_BASE_URL } from "../../../../config/api";
// ১. পুরো কয়েন লিস্ট পাওয়ার জন্য
// export const getCoinList = (page) => async (dispatch) => {
//     dispatch({ type: FETCH_COIN_LIST_REQUEST });
//     try {
//         const { data } = await axios.get(`${API_BASE_URL}/coins?page=${page}`);
//         console.log("coin list", data);
//         dispatch({ type: FETCH_COIN_LIST_SUCCESS, payload: data });
//     } catch (error) {
//         console.log("error", error);
//         dispatch({ type: FETCH_COIN_LIST_FAILURE, payload: error.message });
//     }
// };

// // ২. সেরা ৫০টি কয়েন লিস্ট পাওয়ার জন্য (image_12b4e1.jpg অনুযায়ী)
// export const getTop50CoinList = () => async (dispatch) => {
//     dispatch({ type: FETCH_TOP_50_COINS_REQUEST });
//     try {
//         const response = await axios.get(`${API_BASE_URL}/coins/top50`);
//         dispatch({ type: FETCH_TOP_50_COINS_SUCCESS, payload: response.data });
//         console.log("top 50", response.data);
//     } catch (error) {
//         console.log("error", error);
//         dispatch({ type: FETCH_TOP_50_COINS_FAILURE, payload: error.message });
//     }
// };


// ১. পুরো কয়েন লিস্ট পাওয়ার জন্য
export const getCoinList = (page) => async (dispatch) => {
    dispatch({ type: FETCH_COIN_LIST_REQUEST });
    try {
        // সরাসরি axios এর বদলে api ব্যবহার করুন
        const { data } = await api.get(`/coins?page=${page}`); 
        console.log("coin list", data);
        dispatch({ type: FETCH_COIN_LIST_SUCCESS, payload: data });
    } catch (error) {
        dispatch({ type: FETCH_COIN_LIST_FAILURE, payload: error.message });
    }
};

// ২. সেরা ৫০টি কয়েন লিস্ট পাওয়ার জন্য
export const getTop50CoinList = () => async (dispatch) => {
    dispatch({ type: FETCH_TOP_50_COINS_REQUEST });
    try {
        // এখানেও api ব্যবহার করুন
        const response = await api.get(`/coins/top50`); 
        dispatch({ type: FETCH_TOP_50_COINS_SUCCESS, payload: response.data });
    } catch (error) {
        dispatch({ type: FETCH_TOP_50_COINS_FAILURE, payload: error.message });
    }
};

// ৩. মার্কেট চার্ট ডাটা পাওয়ার জন্য (image_12acc5.jpg অনুযায়ী)
export const fetchMarketChart = ({ coinId, days, jwt }) => async (dispatch) => {
    dispatch({ type: FETCH_MARKET_CHART_REQUEST });
    try {
        const response = await api.get(`/coins/${coinId}/chart?days=${days}`, {
            headers: {
                Authorization: `Bearer ${jwt}`
            }
        });
        dispatch({ type: FETCH_MARKET_CHART_SUCCESS, payload: response.data });
    } catch (error) {
        console.log("error", error);
        dispatch({ type: FETCH_MARKET_CHART_FAILURE, payload: error.message });
    }
};

// ৪. কয়েন আইডি দিয়ে ডাটা পাওয়ার জন্য (image_12a97f.jpg অনুযায়ী)
export const fetchCoinById = (coinId) => async (dispatch) => {
    dispatch({ type: FETCH_COIN_BY_ID_REQUEST });
    try {
        const response = await axios.get(`${API_BASE_URL}/coins/${coinId}`);
        dispatch({ type: FETCH_COIN_BY_ID_SUCCESS, payload: response.data });
        console.log("coin by id", response.data);
    } catch (error) {
        console.log("error", error);
        dispatch({ type: FETCH_COIN_BY_ID_FAILURE, payload: error.message });
    }
};

// ৫. কয়েন ডিটেইলস পাওয়ার জন্য (image_12a921.jpg অনুযায়ী)
export const fetchCoinDetails = ({ coinId, jwt }) => async (dispatch) => {
    dispatch({ type: FETCH_COIN_DETAILS_REQUEST });
    try {
        const response = await api.get(`/coins/details/${coinId}`, {
            headers: {
                Authorization: `Bearer ${jwt}`
            }
        });
        dispatch({ type: FETCH_COIN_DETAILS_SUCCESS, payload: response.data });
        console.log("coin details", response.data);
    } catch (error) {
        console.log("error", error);
        dispatch({ type: FETCH_COIN_DETAILS_FAILURE, payload: error.message });
    }
};

// ৬. কয়েন সার্চ করার জন্য (image_12a8e5.jpg অনুযায়ী)
export const searchCoin = (keyword) => async (dispatch) => {
    dispatch({ type: SEARCH_COIN_REQUEST });
    try {
        const response = await api.get(`/coins/search?q=${keyword}`);
        dispatch({ type: SEARCH_COIN_SUCCESS, payload: response.data });
        console.log("search coin", response.data);
    } catch (error) {
        console.log("error", error);
        dispatch({ type: SEARCH_COIN_FAILURE, payload: error.message });
    }
};