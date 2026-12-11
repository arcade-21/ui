/** @format */

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type CopyState = "idle" | "copied" | "error";

async function copyText(text: string) {
	try {
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			return;
		}
	} catch {
		// Fall through to the legacy path when the async clipboard is blocked.
	}

	const area = document.createElement("textarea");
	area.value = text;
	area.setAttribute("readonly", "");
	area.style.position = "fixed";
	area.style.opacity = "0";
	document.body.appendChild(area);
	area.select();
	document.execCommand("copy");
	area.remove();
}

type DemoProps = {
	code: string;
	label: string;
	row?: boolean;
	children: ReactNode;
};

export function Demo({ code, label, row, children }: DemoProps) {
	const [state, setState] = useState<CopyState>("idle");
	const timer = useRef<number>(0);

	useEffect(() => () => window.clearTimeout(timer.current), []);

	const onCopy = async () => {
		try {
			await copyText(code);
			setState("copied");
		} catch {
			setState("error");
		}

		window.clearTimeout(timer.current);
		timer.current = window.setTimeout(() => setState("idle"), 1600);
	};

	return (
		<div className={row ? "demo-item demo-item--row" : "demo-item"}>
			{children}
			<button
				type="button"
				className="demo-copy"
				data-state={state}
				onClick={onCopy}
				aria-label={`Copy ${label} code`}
				title={`Copy ${label} code`}
			>
				{state === "copied" ? "Copied" : state === "error" ? "Failed" : "Copy"}
			</button>
			<span className="sr-only" role="status" aria-live="polite">
				{state === "copied" ? `${label} code copied` : ""}
			</span>
		</div>
	);
}
