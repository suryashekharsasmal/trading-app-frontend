import * as types from "./ActionType";

const initialState = {
    userWallet: {},
    loading: false,
    error: null,
    transactions: [], // ছবিতে 'transactions' আছে, তুই শুরুতে 'transaction' লিখেছিলি, ভিডিও অনুযায়ী এটা ঠিক করে নে।
};

const walletReducer = (state = initialState, action) => {
    switch (action.type) {
        case types.GET_USER_WALLET_REQUEST:
        case types.DEPOSIT_MONEY_REQUEST:
        case types.TRANSFER_MONEY_REQUEST:
        case types.GET_WALLET_TRANSACTION_REQUEST:
            return {
                ...state,
                loading: true,
                error: null,
            };
        case types.GET_WALLET_TRANSACTION_SUCCESS:
            return {
                ...state,
                loading: false,
                transactions: action.payload,
                error: null,
            };
        case types.GET_USER_WALLET_SUCCESS:
        case types.DEPOSIT_MONEY_SUCCESS:
        case types.TRANSFER_MONEY_SUCCESS:
            return {
                ...state,
                loading: false,
                userWallet: action.payload,
                error: null,
            };
        case types.GET_USER_WALLET_FAILURE:
        case types.DEPOSIT_MONEY_FAILURE:
        case types.TRANSFER_MONEY_FAILURE:
        case types.GET_WALLET_TRANSACTION_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        default:
            return state;
    }
};

export default walletReducer;