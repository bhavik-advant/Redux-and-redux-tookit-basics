import { createSlice } from "@reduxjs/toolkit";

const initialAuthState = {
    isAuthenticated: false
}
const authSlice = createSlice({
    name: 'auth',
    initialState: initialAuthState,
    reducers: {
        login(state) {
            state.isAuthenticated = true
        },
        logout(state) {
            state.isAuthenticated = false

        },
    }
})
export const authActions = authSlice.actions;
// it will create unique identifiers for each reducers so no need of the if checks for the identifiers
// instead we will export this actions and use it on anywhere

export default authSlice.reducer;