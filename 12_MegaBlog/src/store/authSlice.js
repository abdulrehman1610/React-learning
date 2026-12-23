import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    status : false,
    userData : null,
}

const authSlice = createSlice({
    name : 'auth',
    initialState,
    reducers : {
        // These are the actions that will be dispatched to update the state
        login : (state , action) => {
            state.status = true;
            state.userData = action.payload.userData;
        },
        logout : (state) => {
            state.status = false;
            state.userData = null;
        }

    }
})

export const {login , logout} = authSlice.actions

export default authSlice.reducer