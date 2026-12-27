import axios from "axios";

const ApiLocal = axios.create({
    baseURL: "http://192.168.1.5:8000/api",
    responseType: "json",
    timeout: 10000,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
});

export default ApiLocal;
