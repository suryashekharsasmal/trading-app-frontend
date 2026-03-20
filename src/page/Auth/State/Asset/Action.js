
import api from "../../../../config/api";
import * as types from './ActionType';

// ১. আইডি দিয়ে নির্দিষ্ট একটি অ্যাসেট দেখা (getAssetById)
export const getAssetById = ({ assetId, jwt }) => async (dispatch) => {
    dispatch({ type: types.GET_ASSET_REQUEST });

    try {
        const response = await api.get(`/api/asset/${assetId}`, {
            headers: { Authorization: `Bearer ${jwt}` }
        });

        dispatch({
            type: types.GET_ASSET_SUCCESS,
            payload: response.data
        });
        console.log("Get Asset Success:", response.data);
    } catch (error) {
        dispatch({
            type: types.GET_ASSET_FAILURE,
            payload: error.message
        });
    }
};

// ২. কয়েন আইডি এবং ইউজার দিয়ে অ্যাসেট দেখা (getAssetByUserIdAndCoinId)
export const getAssetDetails = ({ coinId, jwt }) => async (dispatch) => {
    dispatch({ type: types.GET_ASSET_DETAILS_REQUEST });

    try {
        // ব্যাকেন্ড পাথ: /api/asset/coin/{coinId}/user
        const response = await api.get(`/api/asset/coin/${coinId}/user`, {
            headers: { Authorization: `Bearer ${jwt}` }
        });

        dispatch({
            type: types.GET_ASSET_DETAILS_SUCCESS,
            payload: response.data
        });
    } catch (error) {
        dispatch({
            type: types.GET_ASSET_DETAILS_FAILURE,
            payload: error.message
        });
    }
};

// ৩. লগইন করা ইউজারের সব অ্যাসেট দেখা (getAssetsForUser)
export const getUserAssets = (jwt) => async (dispatch) => {
    dispatch({ type: types.GET_USER_ASSETS_REQUEST });

    try {
        // ব্যাকেন্ড পাথ: /api/asset
        const response = await api.get("/api/asset", {
            headers: { Authorization: `Bearer ${jwt}` }
        });

        dispatch({
            type: types.GET_USER_ASSETS_SUCCESS,
            payload: response.data
        });
        console.log("user assets------",response.data)
    } catch (error) {
        console.log("user assets----------",error.response?.data)
        dispatch({
            type: types.GET_USER_ASSETS_FAILURE,
            payload: error.message
        });
    }
};