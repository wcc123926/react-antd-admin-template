const initialState = {
    userData: null,
    lightTheme: true
}

const storageReducer = (state = initialState, action) => {
    switch (action.type) {

        case "STORE_USER_INFO":
            return {
                ...state,
                userData: action.payload
            }

        case "CLEAN_USER_INFO":
            return {
                ...state,
                userData: null
            }

        case "STORE_THEME_INFO":
            return {
                ...state,
                lightTheme: action.payload
            }

        default:
            return state
    }
}

export default storageReducer