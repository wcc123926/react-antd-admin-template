import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface StorageState {
    data: unknown;
    lightTheme: boolean;
    collapse: boolean;
}

const initialState: StorageState = {
    data: null,
    lightTheme: true,
    collapse: true,
};

const storageSlice = createSlice({
    name: 'storageSlice',
    initialState,
    reducers: {
        toggleModal: (state, action: PayloadAction<null | unknown>) => {
            state.data = action.payload;
        },
        menuCollapse: (state, action: PayloadAction<boolean>) => {
            state.collapse = action.payload;
        },
        toggleTheme: (state, action: PayloadAction<boolean>) => {
            state.lightTheme = action.payload;
        }
    }
});

export const {
    toggleModal,
    menuCollapse,
    toggleTheme,
} = storageSlice.actions;

export default storageSlice.reducer;
