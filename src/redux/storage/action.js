export const storeUserData = (data) => ({
    type: 'STORE_USER_INFO',
    payload: data
})

export const cleanUserData = () => ({
    type: 'CLEAN_USER_INFO',
})

export const themeData = (data) => ({
    type: 'STORE_THEME_INFO',
    payload: data
})

export const menuCollapse = (bool) => ({
    type: 'STORE_MENU_COLLAPSE',
    payload: bool
})

