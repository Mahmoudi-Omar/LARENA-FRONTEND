import axios from 'axios';
import { loginConfirmedAction, Logout } from '../store/actions/AuthActions';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
    headers: { 'Content-Type': 'application/json' },
});

export const register = (email, password) => api.post('/users/register', { email, password });
export const login = (email, password) => api.post('/users/login', { email, password });

export function formatError(error) {
    return error?.response?.data?.message || error?.message || 'Authentication failed. Please try again.';
}

export function saveTokenInLocalStorage(tokenDetails) {
    const details = { ...tokenDetails, expireDate: new Date(Date.now() + Number(tokenDetails.expiresIn) * 1000) };
    localStorage.setItem('userDetails', JSON.stringify(details));
}

export function runLogoutTimer(dispatch, timer, navigate) {
    setTimeout(() => dispatch(Logout(navigate)), timer);
}

export function checkAutoLogin(dispatch, navigate) {
    const stored = localStorage.getItem('userDetails');
    if (!stored) return;
    try {
        const details = JSON.parse(stored);
        const remaining = new Date(details.expireDate).getTime() - Date.now();
        if (remaining <= 0) return void dispatch(Logout(navigate));
        dispatch(loginConfirmedAction(details));
        runLogoutTimer(dispatch, remaining, navigate);
    } catch {
        localStorage.removeItem('userDetails');
    }
}

export function isLogin() {
    const stored = localStorage.getItem('userDetails');
    if (!stored) return false;
    try { return new Date(JSON.parse(stored).expireDate).getTime() > Date.now(); }
    catch { return false; }
}
