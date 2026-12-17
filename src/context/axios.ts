import axios from "axios";

const API = axios.create({
	baseURL: "https://194-164-72-181.nip.io/api/estimaApp", 
});

API.interceptors.request.use((config) => {
	const token = localStorage.getItem("authToken");
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

export default API;
