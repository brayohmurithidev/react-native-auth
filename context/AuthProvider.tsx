import {createContext, ReactNode, useContext, useEffect, useState} from "react";
import {
    deleteDataAsyncStorage,
    deleteDataSecureStore, getDataAsyncStorage, getDataSecureStore,
    setDataAsyncStorage,
    setDataSecureStore
} from "@/utils/storage.ts";

interface User{
    name: string;
    email: string;
}

interface AuthContextData{
    user: User | null;
    loading: boolean;
    token: string | null;
    login: (user: User, token: string,  refreshToken: string) => Promise<void>;
    logout: () => Promise<void>;
}


const AuthContext = createContext<AuthContextData | null
>(null)


export const AuthProvider = ({children}: {children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const [token, setToken] = useState<string | null>(null)


    useEffect(() => {
        const restoreSession = async () => {
            try {
                const savedUser = await getDataAsyncStorage("user");
                const savedToken = await getDataSecureStore("token");

                if (savedUser && savedToken) {
                    setUser(JSON.parse(savedUser));
                    setToken(savedToken);
                }
            } catch (e) {
                console.error("Failed to restore session", e);
            } finally {
                setLoading(false);
            }
        };

        restoreSession().then(r => console.log(r));
    }, []);

    const login = async (user, token, refreshToken) => {
        setUser(user)
        setToken(token)
        setLoading(false)
        await setDataSecureStore("token", token)
        await setDataSecureStore("refreshToken", refreshToken)
        await setDataAsyncStorage("user", JSON.stringify(user))
    }

    const logout = async() => {
        setUser(null)
        setToken(null)
        setLoading(false)
        await deleteDataSecureStore("token")
        await deleteDataSecureStore("refreshToken")
        await deleteDataAsyncStorage("user")
    }


    return <AuthContext.Provider value={{user, loading, token, login, logout}}>
        {children}
    </AuthContext.Provider>
}


export const useAuth = () => {
    const context = useContext(AuthContext);
    if(!context) throw new Error("useAuth must be used within an AuthProvider");
    return context;
}