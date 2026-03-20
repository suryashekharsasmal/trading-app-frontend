// // import * as types from './ActionType';
// // // import { existInWatchlist } from 'tradingfrontend/src/utlis/existinWatchlist'; // or wherever you have this function
// // import { existInWatchlist } from '../../../utils/existInWatchlist';

// // In src/Auth/State/Watchlist/Reducer.js
// import * as types from './ActionType';
// import { existInWatchlist } from '../../../utils/existInWatchlist'; // This goes up 3 levels
// const initialState = {
//   watchlist: null,
//   items: [],
//   loading: false,
//   error: null,
// };

// const watchlistReducer = (state = initialState, action) => {
//   switch (action.type) {
    
//     // Request cases - loading starts
//     case types.GET_USER_WATCHLIST_REQUEST:
//     case types.ADD_COIN_TO_WATCHLIST_REQUEST:
//       return {
//         ...state,
//         loading: true,
//         error: null,
//       };
    
//     // Success cases - handle data
//     case types.GET_USER_WATCHLIST_SUCCESS:
//       return {
//         ...state,
//         watchlist: action.payload,
//         items: action.payload?.coins || [],
//         loading: false,
//         error: null,
//       };
    
//     case types.ADD_COIN_TO_WATCHLIST_SUCCESS:
//       // Check if coin already exists in watchlist
//       const coinExists = existInWatchlist(state.items, action.payload);
      
//       let updatedItems;
//       if (coinExists) {
//         // Remove coin if already exists (toggle)
//         updatedItems = state.items.filter(
//           (item) => item?.id !== action.payload?.id
//         );
//       } else {
//         // Add coin if doesn't exist
//         updatedItems = [...state.items, action.payload];
//       }
      
//       return {
//         ...state,
//         items: updatedItems,
//         loading: false,
//         error: null,
//       };
    
//     // Failure cases - handle errors
//     case types.GET_USER_WATCHLIST_FAILURE:
//     case types.ADD_COIN_TO_WATCHLIST_FAILURE:
//       return {
//         ...state,
//         loading: false,
//         error: action.payload || action.error,
//       };
    
//     default:
//       return state;
//   }
// };

// export default watchlistReducer;








// src/Auth/State/Watchlist/Reducer.js
import * as types from './ActionType';

// Define the function here instead of importing
const existInWatchlist = (items, coin) => {
  if (!items || !Array.isArray(items) || !coin?.id) {
    return false;
  }
  return items.some(item => item?.id === coin.id);
};

const initialState = {
  watchlist: null,
  items: [],
  loading: false,
  error: null,
};

const watchlistReducer = (state = initialState, action) => {
  switch (action.type) {
    
    case types.GET_USER_WATCHLIST_REQUEST:
    case types.ADD_COIN_TO_WATCHLIST_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    
    case types.GET_USER_WATCHLIST_SUCCESS:
      return {
        ...state,
        watchlist: action.payload,
        items: action.payload?.coins || [],
        loading: false,
        error: null,
      };
    
    case types.ADD_COIN_TO_WATCHLIST_SUCCESS:
      const coinExists = existInWatchlist(state.items, action.payload);
      
      let updatedItems;
      if (coinExists) {
        updatedItems = state.items.filter(
          (item) => item?.id !== action.payload?.id
        );
      } else {
        updatedItems = [...state.items, action.payload];
      }
      
      return {
        ...state,
        items: updatedItems,
        loading: false,
        error: null,
      };
    
    case types.GET_USER_WATCHLIST_FAILURE:
    case types.ADD_COIN_TO_WATCHLIST_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload || action.error,
      };
    
    default:
      return state;
  }
};

export default watchlistReducer;