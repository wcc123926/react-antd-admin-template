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

export interface ThemeValuesType {
    lightTheme: boolean;
    primary: {
        bgImg: string;
        color: string;
    };
    borderRadius: number;
    alpha: number;
    compact: boolean;
};

export const customTheme: Record<AllThemeType, ThemeValuesType> = {
    system: {
        lightTheme: window.matchMedia('(prefers-color-scheme: light)').matches,
        primary: customColors.system,
        borderRadius: 6,
        compact: false,
        alpha: 1,
    },
    light: {
        lightTheme: true,
        primary: customColors.light,
        borderRadius: 6,
        compact: false,
        alpha: 1,
    },
    dark: {
        lightTheme: false,
        primary: customColors.dark,
        borderRadius: 6,
        compact: false,
        alpha: 1,
    },
    blossom: {
        lightTheme: true,
        primary: customColors.blossom,
        borderRadius: 16,
        compact: false,
        alpha: 0.5,
    },
    blueJelly: {
        lightTheme: true,
        primary: customColors.blueJelly,
        borderRadius: 6,
        compact: false,
        alpha: 0.5,
    },
}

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

const {
    lightTheme: systemLight,
    primary: { color: systemColor, bgImg: systemBgImg },
    borderRadius: systemRadius,
    compact: systemCompact,
    alpha: systemAlpha,
} = customTheme.system;

const isLightThemeFlag = localStorage.getItem('theme') === 'light' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: light)').matches);

const initialState: StorageState = {
    presetTheme: !('theme' in localStorage)
        ? 'system'
        : isLightThemeFlag
            ? 'light'
            : 'dark',
    lightTheme: systemLight,
    navStick: false,
    primaryColor: systemColor,
    bgImg: systemBgImg,
    borderRadius: systemRadius,
    compactMode: systemCompact,
    alpha: systemAlpha,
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
