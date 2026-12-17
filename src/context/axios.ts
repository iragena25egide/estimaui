import axios from "axios";

const API = axios.create({
	baseURL: import.meta.env.VITE_API_URL || "http://194.164.72.181:5200/api/estimaApp", 
});

API.interceptors.request.use((config) => {
	const token = localStorage.getItem("authToken");
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

export default API;
