import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://192.168.134.33:5000/'
});

export const getTimeData = async () => {
    try {
        const response = await api.post('betting/get_betting_time');
        return { status: true, data: response.data };
    } catch (error: any) {
        return { status: false, message: error.response.data.msg };
    }
}

export const getUserInfo = async (walletAddress: string) => {
    try {
        const response = await api.post('auth/get-userinfo', { wallet_address: walletAddress });
        return { status: true, data: response.data };
    } catch (error: any) {
        console.log(error)
        return { status: false, message: error.response.data.msg }
    }
}

export const register = async (walletAddress: string, userName: string, phoneNumber: string, email: string) => {
    try {
        const response = await api.post('auth/register', { wallet_address: walletAddress, username: userName, phone_num: phoneNumber, email: email });
        return { status: true, data: response.data };
    } catch (error: any) {
        return { status: false, message: error.response.data.msg };
    }
}