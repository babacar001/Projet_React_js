import { applyMiddleware, combineReducers, createStore } from "redux";
import thunk from 'redux-thunk';
import commentReducer from './comments/reducerComments';
import phoneReducer from './phone/reducerPhone';
import tvReducer from './tv/reducerTv';

const rootReducer = combineReducers({
    phone: phoneReducer,
    television: tvReducer,
    comments: commentReducer
})

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;