import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export interface LatestNotificationType {
    id: null | number;
    time: null | string;
}
interface StorageState {
    data: unknown;
    lightTheme: boolean;
    collapse: boolean;
    navStick: boolean;
    latestNotification: LatestNotificationType;
}

const initialState: StorageState = {
    data: null,
    lightTheme: localStorage.getItem('theme') === 'light' ||
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: light)').matches),
    collapse: true,
    navStick: false,
    latestNotification: {
        id: null,
        time: null
    }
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
            localStorage.setItem('theme', state.lightTheme ? 'light' : 'dark');
            document.documentElement.classList.toggle('dark', !state.lightTheme);
        },
        toggleNavStick: (state, action: PayloadAction<boolean>) => {
            state.navStick = action.payload;
        },
        updateLatestNotification: (state, action: PayloadAction<LatestNotificationType>) => {
            state.latestNotification = action.payload;
        }
    }
});

export const {
    toggleModal,
    menuCollapse,
    toggleTheme,
    toggleNavStick,
    updateLatestNotification
} = storageSlice.actions;

export default storageSlice.reducer;
