// export const getUserWatchlist=()=> async(dispatch)=>{
//     dispatch({type:types.GET_USER_WATCHLIST_REQUEST});

//     try{
//         const response=await api.get('/api/watchlist/user');

//         dispatch({
//             type:types.GET_USER_WATCHLIST_SUCCESS,
//             payload:response.data,
//         });
//     }catch(error){

//     }
// }




import api from "../../../../config/api";
import * as types from './ActionType';

// Action Creators
export const getUserWatchlist = (jwt) => async (dispatch) => {
  dispatch({ 
    type: types.GET_USER_WATCHLIST_REQUEST 
  });

  try {
    const response = await api.get('/api/watchlist/user',{
          headers:{
            Authorization: `Bearer ${jwt}`,
        },
    });

    dispatch({
      type: types.GET_USER_WATCHLIST_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({
      type: types.GET_USER_WATCHLIST_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const addItemToWatchlist = (coinId,jwt) => async (dispatch) => {
  dispatch({
    type: types.ADD_COIN_TO_WATCHLIST_REQUEST
  });

  try {
    const response = await api.patch(`/api/watchlist/add/coin/${coinId}`,{},{
        headers:{
            Authorization: `Bearer ${jwt}`,
        },
    });
    dispatch({
      type: types.ADD_COIN_TO_WATCHLIST_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    console.log("error", error);
    dispatch({
      type: types.ADD_COIN_TO_WATCHLIST_FAILURE,
      payload: error.response?.data?.message || error.message,
    });
  }
};