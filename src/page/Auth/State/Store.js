
// import { thunk } from 'redux-thunk';
// import authReducer from '../../Action/Reducer';


// import{combineReducers, legacy_createStore,applyMiddleware} from "redux";

// const rootReducer = combineReducers({
//     auth:authReducer
    
// });

// export const store = createStore(rootReducer, applyMiddleware(thunk));



import { thunk } from "redux-thunk";
import authReducer from "../../Action/Reducer";
import coinReducer from "./Coin/Reducer";
import {
  combineReducers,
  legacy_createStore,
  applyMiddleware
} from "redux";
import walletReducer from "./Wallet/Reducer";
import withdrawalReducer from "./Withdrawal/Reducer";
import orderReducer from "./Order/Reducer";
import assetReducer from "./Asset/Reducer";
import watchlistReducer from "./Watchlist/Reducer";




const rootReducer = combineReducers({
  auth: authReducer,
  coin:coinReducer,
  wallet:walletReducer,
  withdrawal:withdrawalReducer,
  order:orderReducer,
  asset:assetReducer,
  watchlist:watchlistReducer
});

export const store = legacy_createStore(
  rootReducer,
  applyMiddleware(thunk)
);