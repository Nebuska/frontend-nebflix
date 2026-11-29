import {createTheme} from "@mui/material/styles";

export const Theme = createTheme({
	palette: {
		mode: 'dark',
		primary: {
			main: '#9ca7af',
		},
		secondary: {
			main: '#f48fb1',
		},
		background: {
			paper: '#1e1e1e',
			default: '#16171d',
		}
	},
	typography: {
		fontFamily: [
			'Roboto',
			'"Helvetica Neue"',
			'Arial',
			'sans-serif',
		].join(','),
	}
})