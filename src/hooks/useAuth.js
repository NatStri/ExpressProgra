import { useState } from "react";
import { api } from "../api/api";
import { useRouter } from "expo-router";

export const useAuth = () => {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const register = async (data) => {
        try {
         const response = aeait api.post("/users/register", data);
         if(response-data.msg) router.replace("/login");
        } catch (err) {
            
        }
    }
}