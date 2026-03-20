import { 
    FETCH_COIN_BY_ID_REQUEST, 
    FETCH_COIN_DETAILS_REQUEST, 
    FETCH_COIN_LIST_REQUEST, 
    FETCH_TOP_50_COINS_REQUEST, 
    SEARCH_COIN_REQUEST, 
    FETCH_MARKET_CHART_REQUEST, 
    FETCH_COIN_LIST_SUCCESS, 
    FETCH_TOP_50_COINS_SUCCESS, 
    FETCH_MARKET_CHART_SUCCESS, 
    FETCH_COIN_BY_ID_SUCCESS, 
    SEARCH_COIN_SUCCESS, 
    FETCH_COIN_DETAILS_SUCCESS, 
    FETCH_MARKET_CHART_FAILURE, 
    FETCH_COIN_LIST_FAILURE, 
    SEARCH_COIN_FAILURE, 
    FETCH_COIN_BY_ID_FAILURE, 
    FETCH_COIN_DETAILS_FAILURE, 
    FETCH_TOP_50_COINS_FAILURE 
} from "./ActionType";

const initialState = {
    coinList: [],
    top50: [],
    searchCoinList: [],
    marketChart: { data: [], loading: false },
    coinById: null,
    coinDetails: null,
    loading: false,
    error: null,
};

const coinReducer = (state = initialState, action) => {
    switch (action.type) {
        // রিকোয়েস্ট কেসগুলো সব একসাথে হ্যান্ডেল করা হয়েছে (image_129a02.jpg অনুযায়ী)
        case FETCH_COIN_LIST_REQUEST:
        case FETCH_COIN_BY_ID_REQUEST:
        case FETCH_COIN_DETAILS_REQUEST:
        case SEARCH_COIN_REQUEST:
        case FETCH_TOP_50_COINS_REQUEST:
            return { ...state, loading: true, error: null };

        case FETCH_MARKET_CHART_REQUEST:
            return {
                ...state,
                marketChart: { loading: true, data: [] },
                error: null,
            };

        // সাকসেস কেসগুলো
        case FETCH_COIN_LIST_SUCCESS:
            return {
                ...state,
                coinList: action.payload,
                loading: false,
                error: null,
            };

        case FETCH_TOP_50_COINS_SUCCESS:
            return {
                ...state,
                top50: action.payload,
                loading: false,
                error: null,
            };

        case FETCH_MARKET_CHART_SUCCESS:
            return {
                ...state,
                marketChart: { data: action.payload.prices, loading: false },
                error: null,
            };

        case FETCH_COIN_BY_ID_SUCCESS:
            return {
                ...state,
                coinDetails: action.payload, // ভিডিও অনুযায়ী এটি coinDetails এ সেট হতে পারে
                loading: false,
                error: null,
            };

        case SEARCH_COIN_SUCCESS:
            return {
                ...state,
                searchCoinList: action.payload.coins,
                loading: false,
                error: null,
            };

        case FETCH_COIN_DETAILS_SUCCESS:
            return {
                ...state,
                coinDetails: action.payload,
                loading: false,
                error: null,
            };

        // ফেইলর বা এরর কেসগুলো সব একসাথে (image_12443f.jpg অনুযায়ী)
        case FETCH_MARKET_CHART_FAILURE:
            return {
                ...state,
                marketChart: { loading: false, data: [] },
                error: action.payload,
            };

        case FETCH_COIN_LIST_FAILURE:
        case SEARCH_COIN_FAILURE:
        case FETCH_COIN_BY_ID_FAILURE:
        case FETCH_COIN_DETAILS_FAILURE:
        case FETCH_TOP_50_COINS_FAILURE:
            return { ...state, loading: false, error: action.payload };

        default:
            return state;
    }
};

export default coinReducer;