/** @format */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Check, ChevronDown } from "@arcade-21/icons";
import { ArcadeIconProvider } from "../index";
import "../styles/pix.css";
import "./demo.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<ArcadeIconProvider
			icons={{ check: Check, chevronDown: ChevronDown }}>
			<App />
		</ArcadeIconProvider>
	</StrictMode>
);
