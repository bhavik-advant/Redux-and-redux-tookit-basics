// using "redux toolkit" 
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counter";
import authReducer from "./auth";

//now slices are moved to individual file
// slice for the 'counter'
// const initialCounterState = { counter: 0, showCounter: true }
// const counterSlice = createSlice({
//     name: 'counter',
//     initialState: initialCounterState,
//     reducers: {
//         increment(state) {
//             state.counter++;
//         },
//         decrement(state) {
//             state.counter--;
//         },
//         increase(state, action) {
//             state.counter = state.counter + action.payload;
//         },
//         toggleCounter(state) {
//             state.showCounter = !state.showCounter;
//         }
//     }
// })

// slice for auth
// const initialAuthState = {
//     isAuthenticated: false
// }
// const authSlice = createSlice({
//     name: 'auth',
//     initialState: initialAuthState,
//     reducers: {
//         login(state) {
//             state.isAuthenticated = true
//         },
//         logout(state) {
//             state.isAuthenticated = false

//         },
//     }
// })

const store = configureStore({
    reducer: { counter: counterReducer, auth: authReducer } //for multiple reducers
    // reducer : counterSlice.reducer // if one reducer we can use this
});

export default store;


// below is using the core "redux"  using createStore and and reducer function

// import { createStore } from "redux";
// const initialState = {counter : 0 ,showCounter : true}

// const counterReducer = (state = initialState, action) => {

//     if (action.type === 'increment') {
//         return {
//             counter: state.counter + 1,
//             showCounter : state.showCounter
//         }
//     }
//     if (action.type === 'increase') {
//         return {
//             counter: state.counter + action.amount,
//             showCounter : state.showCounter
//         }
//     }
//     if (action.type === 'decrement') {
//         return {
//             counter: state.counter - 1,
//             showCounter : state.showCounter
//         }
//     }
//     if(action.type === 'toggle'){
//         return {
//             showCounter : !state.showCounter,
//             counter : state.counter
//         }
//     }
//     return state;
// }
// const store = createStore(counterSlice.reducer);


