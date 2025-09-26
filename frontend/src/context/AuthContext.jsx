import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { decodeJwt } from '../lib/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [token, setToken] = useState(() => localStorage.getItem('token'));
	const [user, setUser] = useState(() => (token ? decodeJwt(token) : null));

	useEffect(() => {
		if (token) {
			localStorage.setItem('token', token);
			setUser(decodeJwt(token));
		} else {
			localStorage.removeItem('token');
			setUser(null);
		}
	}, [token]);

	const value = useMemo(() => ({ token, setToken, user, logout: () => setToken(null) }), [token, user]);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	return useContext(AuthContext);
}
