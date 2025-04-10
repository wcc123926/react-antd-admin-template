import { combineReducers } from "redux";
import storageSlice from "./slices/storageSlice";
import authSlice from "./slices/authSlice";

const rootReducer = combineReducers({
    storageSlice,
    authSlice,
})

export default rootReducer