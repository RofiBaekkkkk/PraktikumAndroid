import ApiLocal from "./ApiLocal";
import { getToken } from "./Token";

export const UpdateUser = async (
    id: number,
    nama: string,
    email: string,
    password?: string
) => {
    try {
        const data: {
            nama: string;
            email: string;
            password?: string;
        } = {
            nama,
            email,
        };

        if (password && password.trim() !== "") {
            data.password = password;
        }

        const response = await ApiLocal.put(
            `/users/${id}`,
            data,
            {
                headers: {
                    Authorization: `Bearer ${getToken()}`,
                },
            }
        );

        return response;
    } catch (error) {
        console.log("Error UpdateUser:", error);
        throw error;
    }
};
