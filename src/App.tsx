import {BrowserRouter, Route, Routes} from "react-router";
import {IndexPage} from "./pages/IndexPage.tsx";
import {MainLayout} from "./layouts/MainLayout.tsx";

function App() {
	
	return (
		<>
			<BrowserRouter>
				<Routes>
					<Route element={<MainLayout />}>
						<Route path="/" element={<IndexPage />} />
					</Route>
				</Routes>
			</BrowserRouter>
		</>
	)
}

export default App
