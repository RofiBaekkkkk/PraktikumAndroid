import ApiLocal from "./ApiLocal";
import { getToken } from "./Token";

export const AddUser = async (
    nama: string,
    email: string,
    password: string
) => {
    try {
        const response = await ApiLocal.post(
            "/users",
            {
                nama,
                email,
                password,
            },
            {
                headers: {
                    Authorization: `Bearer ${getToken()}`,
                },
            }
        );

        return response;
    } catch (error) {
        console.log("Error AddUser:", error);
        throw error;
    }
};
