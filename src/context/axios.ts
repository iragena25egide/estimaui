import axios from "axios";

const API = axios.create({
	baseURL: "/api/estimaApp", 
});

API.interceptors.request.use((config) => {
	const token = localStorage.getItem("authToken");
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

export default API;
