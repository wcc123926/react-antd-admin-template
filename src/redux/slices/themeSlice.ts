import { PayloadAction, createSlice } from '@reduxjs/toolkit';

export const customColors = {
    system: {
        bgImg: "",
        color: "#1677FF"
    },
    light: {
        bgImg: "",
        color: "#1677FF"
    },
    dark: {
        bgImg: "",
        color: "#1677FF"
    },
    blossom: {
        bgImg: "blossom-bg",
        color: "#ED4192"
    },
    blueJelly: {
        bgImg: "blueJelly-bg",
        color: "#5A54F9"
    }
};

export type AllThemeType = keyof typeof customColors;

interface StorageState {
    presetTheme: AllThemeType;
    lightTheme: boolean;
    navStick: boolean;

    primaryColor: string;
    bgImg: string;
    borderRadius: number;
    compactMode: boolean;
    alpha: number;
}

const isLightTheme = localStorage.getItem('theme') === 'light' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: light)').matches);

const initialState: StorageState = {
    presetTheme: !('theme' in localStorage) ? "system" : isLightTheme ? 'light' : "dark",
    lightTheme: isLightTheme,
    navStick: false,
    primaryColor: '#3498db',
    bgImg: '',
    borderRadius: 4,
    compactMode: false,
    alpha: 1,
};

const themeSlice = createSlice({
    name: 'themeSlice',
    initialState,
    reducers: {
        togglePreset: (state, action: PayloadAction<AllThemeType>) => {
            state.presetTheme = action.payload;
            if (action.payload === "system") {
                localStorage.removeItem('theme');
            }
        },
        toggleTheme: (state, action: PayloadAction<boolean>) => {
            state.lightTheme = action.payload;
            localStorage.setItem('theme', state.lightTheme ? 'light' : 'dark');
            document.documentElement.classList.toggle('dark', !state.lightTheme);
        },
        toggleNavStick: (state, action: PayloadAction<boolean>) => {
            state.navStick = action.payload;
        },
        setPrimaryColor: (state, action: PayloadAction<string>) => {
            state.primaryColor = action.payload;
        },
        setBgImg: (state, action: PayloadAction<string>) => {
            state.bgImg = action.payload;
        },
        setBorderRadius: (state, action: PayloadAction<number>) => {
            state.borderRadius = action.payload;
        },
        setCompactMode: (state, action: PayloadAction<boolean>) => {
            state.compactMode = action.payload;
        },
        setAlpha: (state, action: PayloadAction<number>) => {
            state.alpha = action.payload;
        },
    }
});

export const {
    togglePreset,
    toggleTheme,
    toggleNavStick,
    setPrimaryColor,
    setBgImg,
    setBorderRadius,
    setCompactMode,
    setAlpha,
} = themeSlice.actions;

export default themeSlice.reducer;
