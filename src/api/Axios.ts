import axios from "axios";


export const api = axios.create({
	baseURL: import.meta.env.VITE_NEBFLIX_API_URL,
	timeout: 5000,
	headers: {
		"Content-Type": "application/json",
	},
})

api.interceptors.request.use(config => {
	//todo: auto auth token
	
	return config;
})


api.interceptors.response.use(res => res, error => {
	if (error.status === 401) {
		//todo: handle out dated or missing token
	}
	
	return Promise.reject(error);
})