export const isAuthenticated = (state) => {
    const user = state.auth.auth;
    return Boolean(user.idToken && (user.role === 'admin' || user.status === 'confirmed'));
};
