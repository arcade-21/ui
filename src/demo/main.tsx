/** @format */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Check, ChevronDown } from "@nicked-nicky/pix-icons-react";
import { PixIconProvider } from "../index";
import "../styles/pix.css";
import "./demo.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<PixIconProvider
			icons={{ check: Check, chevronDown: ChevronDown }}>
			<App />
		</PixIconProvider>
	</StrictMode>
);
