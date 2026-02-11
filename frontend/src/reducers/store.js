// import { applyMiddleware, compose } from "redux";
import { setupListeners } from "@reduxjs/toolkit/query";
import { configureStore, combineReducers, compose } from "@reduxjs/toolkit";
import thunk from "redux-thunk";

// import kaiUtilsReducer, { kaiUtilsAction } from "./reducers/kaiUtilsSlice";
// import counterReducer, { counter } from "./reducers/counterSlice";
import kitpriceReducer from "./kitpriceSlice";
import createDiagramReducer from "./createDiagramSlice";
// import authenReducer, { authen } from "./reducers/authen";
// import { sampleApi } from "./api/sampleApi";

//*************** ไฟล์นี้ใช้รวม reducer และ rtk query // ไล่ใส่ทุกส่วน ***************//

//===== Define reducers here ====//
const rootReducer = combineReducers({
  // kaiUtils: kaiUtilsReducer,
  // counter: counterReducer,
  kitprice: kitpriceReducer,
  createDiagram: createDiagramReducer,
  // authen: authenReducer,
  // [sampleApi.reducerPath]: sampleApi.reducer, // RTK Query
});

//===== Define middleware here ====//
const store = configureStore({
  reducer: rootReducer,
  // middleware: [thunk, sampleApi.middleware], // RTK Query ต้องมาใส่ตรงนี้ด้วยนะ
});

// const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
// export const store = createStore(
//   rootReducer,
//   composeEnhancers(applyMiddleware(thunk,
//     orderItemsApi.middleware,
//     walletApi.middleware,
//     dashboardApi.middleware)),
// );

//===== Define actions here ====//
export const actions = {
  // counter,
  // kitprice
  // authen,
};

export default store;
