import { combineReducers } from "redux";

import storageReducer from './storage/reducer'

const rootReducer = combineReducers({
    storageReducer: storageReducer
})

export default rootReducer