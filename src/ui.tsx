/** @format */

import {
	createContext,
	useContext,
	useEffect,
	useId,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import type {
	ButtonHTMLAttributes,
	ComponentType,
	HTMLAttributes,
	InputHTMLAttributes,
	KeyboardEvent,
	ReactNode,
	SelectHTMLAttributes,
	SVGProps,
} from "react";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const cx = (...parts: Array<string | false | null | undefined>) =>
	parts.filter(Boolean).join(" ");

export type Option = { value: string; label: string };

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

export type IconProps = SVGProps<SVGSVGElement> & {
	/** Width and height in pixels. Defaults to 16. */
	size?: number | string;
};

const defaultIconSize = 16;

function Icon({ size = defaultIconSize, children, ...props }: IconProps) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="square"
			shapeRendering="crispEdges"
			aria-hidden="true"
			{...props}
		>
			{children}
		</svg>
	);
}

export const PlusIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d="M8 2v12M2 8h12" />
	</Icon>
);

export const SearchIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d="M3 3h6v6H3zM8 8l5 5" />
	</Icon>
);

export const ArrowRightIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d="M2 8h11M9 4l4 4-4 4" />
	</Icon>
);

export const ChevronDownIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d="M3 6l5 5 5-5" />
	</Icon>
);

export const CheckIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d="M3 8l3 3 7-7" />
	</Icon>
);

export const TrashIcon = (props: IconProps) => (
	<Icon {...props}>
		<path d="M2 4h12M6 4V2h4v2M4 4l1 10h6l1-10M7 7v4M9 7v4" />
	</Icon>
);

export type ArcadeIconSet = {
	chevronDown?: ComponentType<IconProps>;
	check?: ComponentType<IconProps>;
};

/** @deprecated Use `ArcadeIconSet`. */
export type PixIconSet = ArcadeIconSet;

const defaultIconSet: Required<ArcadeIconSet> = {
	chevronDown: ChevronDownIcon,
	check: CheckIcon,
};

const IconSetContext = createContext<Required<ArcadeIconSet>>(defaultIconSet);

/**
 * Replace the glyphs Arcade 21 UI draws itself (the select chevron and the
 * selected check). Icons passed through `icon` / `iconRight` props already
 * accept any ReactNode, so this only matters when you want a fully external
 * icon set.
 */
export function ArcadeIconProvider({
	icons,
	children,
}: {
	icons: ArcadeIconSet;
	children: ReactNode;
}) {
	const parent = useContext(IconSetContext);
	const value = useMemo(() => ({ ...parent, ...icons }), [parent, icons]);

	return (
		<IconSetContext.Provider value={value}>{children}</IconSetContext.Provider>
	);
}

/** @deprecated Use `ArcadeIconProvider`. */
export const PixIconProvider = ArcadeIconProvider;

function useIconSet() {
	return useContext(IconSetContext);
}

/* ------------------------------------------------------------------ */
/* Box                                                                 */
/* ------------------------------------------------------------------ */

type BoxProps = HTMLAttributes<HTMLDivElement> & {
	tone?: "default" | "inverted";
	accent?: "blue" | "red" | "gold" | "green" | "purple";
};

export function Box({
	tone = "default",
	accent = "blue",
	className,
	...props
}: BoxProps) {
	return (
		<div
			className={cx(
				"pixel",
				"box",
				tone === "inverted" && "box-inverted",
				`accent-${accent}`,
				className,
			)}
			{...props}
		/>
	);
}

/* ------------------------------------------------------------------ */
/* Headings                                                            */
/* ------------------------------------------------------------------ */

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
	level?: 1 | 2 | 3 | 4;
	variant?: "display" | "eyebrow";
};

export function Heading({
	level = 2,
	variant,
	className,
	...props
}: HeadingProps) {
	const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";

	return (
		<Tag
			className={cx(
				"heading",
				`h${level}`,
				variant && `heading-${variant}`,
				className,
			)}
			{...props}
		/>
	);
}

type SectionHeadingProps = Omit<HeadingProps, "variant"> & {
	index: ReactNode;
};

export function SectionHeading({
	index,
	level = 2,
	className,
	children,
	...props
}: SectionHeadingProps) {
	return (
		<Heading
			level={level}
			className={cx("section-heading", className)}
			{...props}
		>
			<span className="section-heading-index">{index}</span>
			{children}
		</Heading>
	);
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: "default" | "primary" | "gold";
	icon?: ReactNode;
	iconRight?: ReactNode;
};

export function Button({
	variant = "default",
	icon,
	iconRight,
	children,
	className,
	type = "button",
	...props
}: ButtonProps) {
	const iconOnly = children == null;

	return (
		<button
			type={type}
			className={cx(
				"pixel",
				"btn",
				`btn-${variant}`,
				iconOnly && "btn-square",
				className,
			)}
			{...props}
		>
			{icon}
			{!iconOnly && <span>{children}</span>}
			{iconRight}
		</button>
	);
}

type IconButtonProps = Omit<ButtonProps, "children" | "icon" | "iconRight"> & {
	label: string;
	icon: ReactNode;
};

export function IconButton({ label, icon, ...props }: IconButtonProps) {
	return <Button {...props} icon={icon} aria-label={label} />;
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
	label?: string;
	hint?: string;
	error?: string;
	icon?: ReactNode;
};

export function Input({
	label,
	hint,
	error,
	icon,
	className,
	id,
	...props
}: InputProps) {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	const message = error ?? hint;
	const messageId = message ? `${inputId}-message` : undefined;

	return (
		<div className="field">
			{label && (
				<label className="field-label" htmlFor={inputId}>
					{label}
				</label>
			)}
			<span className="field-control">
				{icon && <span className="field-icon">{icon}</span>}
				<input
					id={inputId}
					className={cx(
						"pixel",
						"input",
						icon ? "input-with-icon" : false,
						className,
					)}
					aria-invalid={error ? true : undefined}
					aria-describedby={messageId}
					{...props}
				/>
			</span>
			{message && (
				<span
					id={messageId}
					className={error ? "field-error" : "field-hint"}
				>
					{message}
				</span>
			)}
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Native select                                                       */
/* ------------------------------------------------------------------ */

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
	label?: string;
	options: Option[];
};

export function Select({
	label,
	options,
	className,
	id,
	...props
}: SelectProps) {
	const generatedId = useId();
	const selectId = id ?? generatedId;
	const { chevronDown: ChevronDown } = useIconSet();

	return (
		<div className="field">
			{label && (
				<label className="field-label" htmlFor={selectId}>
					{label}
				</label>
			)}
			<span className="select">
				<select
					id={selectId}
					className={cx("pixel", "input", "select-input", className)}
					{...props}
				>
					{options.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</select>
				<ChevronDown className="select-chevron" />
			</span>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Custom select                                                       */
/* ------------------------------------------------------------------ */

type CustomSelectProps = {
	label?: string;
	options: Option[];
	value: string;
	onChange: (value: string) => void;
	placeholder?: string;
	className?: string;
};

export function CustomSelect({
	label,
	options,
	value,
	onChange,
	placeholder = "Select an option…",
	className,
}: CustomSelectProps) {
	const [open, setOpen] = useState(false);
	const [active, setActive] = useState(0);
	const rootRef = useRef<HTMLDivElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const id = useId();
	const { chevronDown: ChevronDown, check: Check } = useIconSet();
	const selected = options.find((option) => option.value === value);

	useEffect(() => {
		if (!open) return;

		const onPointerDown = (event: PointerEvent) => {
			if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
		};

		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	}, [open]);

	// Render the list in the top layer so no ancestor stacking context or
	// overflow container can paint over it.
	useLayoutEffect(() => {
		if (!open) return;
		const list = listRef.current;
		if (!list) return;

		const position = () => {
			const button = buttonRef.current;
			if (!button) return;

			const rect = button.getBoundingClientRect();
			const gap = 10;
			const padding = 12;
			const spaceBelow = window.innerHeight - rect.bottom - gap - padding;
			const spaceAbove = rect.top - gap - padding;
			const openAbove = spaceBelow < 180 && spaceAbove > spaceBelow;

			list.style.left = `${rect.left}px`;
			list.style.width = `${rect.width}px`;
			list.style.maxHeight = `${Math.max(120, openAbove ? spaceAbove : spaceBelow)}px`;

			if (openAbove) {
				list.style.top = "auto";
				list.style.bottom = `${window.innerHeight - rect.top + gap}px`;
			} else {
				list.style.bottom = "auto";
				list.style.top = `${rect.bottom + gap}px`;
			}
		};

		position();
		if (typeof list.showPopover === "function") {
			try {
				list.showPopover();
			} catch {
				// Already open or the element is not connected yet.
			}
		}

		window.addEventListener("resize", position);
		window.addEventListener("scroll", position, true);
		return () => {
			window.removeEventListener("resize", position);
			window.removeEventListener("scroll", position, true);
			if (
				typeof list.hidePopover === "function" &&
				list.matches(":popover-open")
			) {
				list.hidePopover();
			}
		};
	}, [open]);

	const openList = () => {
		const index = options.findIndex((option) => option.value === value);
		setActive(index < 0 ? 0 : index);
		setOpen(true);
	};

	const choose = (index: number) => {
		const option = options[index];
		if (!option) return;
		onChange(option.value);
		setOpen(false);
	};

	const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
		const last = options.length - 1;

		switch (event.key) {
			case "Escape":
				setOpen(false);
				break;
			case "ArrowDown":
			case "ArrowUp": {
				event.preventDefault();
				if (!open) {
					openList();
					break;
				}
				const step = event.key === "ArrowDown" ? 1 : -1;
				setActive((index) =>
					options.length
						? (index + step + options.length) % options.length
						: 0,
				);
				break;
			}
			case "Home":
				if (!open) break;
				event.preventDefault();
				setActive(0);
				break;
			case "End":
				if (!open) break;
				event.preventDefault();
				setActive(last < 0 ? 0 : last);
				break;
			case "Enter":
			case " ":
				event.preventDefault();
				if (open) choose(active);
				else openList();
				break;
		}
	};

	return (
		<div className={cx("cselect", "field", className)} ref={rootRef}>
			{label && (
				<span className="field-label" id={`${id}-label`}>
					{label}
				</span>
			)}
			<div className="cselect-control">
				<button
					ref={buttonRef}
					type="button"
					className="pixel input cselect-button"
					role="combobox"
					aria-haspopup="listbox"
					aria-expanded={open}
					aria-controls={open ? `${id}-list` : undefined}
					aria-labelledby={label ? `${id}-label ${id}-value` : undefined}
					aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
					onClick={() => (open ? setOpen(false) : openList())}
					onKeyDown={onKeyDown}
					onBlur={(event) => {
						if (!event.currentTarget.contains(event.relatedTarget)) {
							setOpen(false);
						}
					}}
				>
					<span
						id={`${id}-value`}
						className={cx("cselect-value", !selected && "is-placeholder")}
					>
						{selected?.label ?? placeholder}
					</span>
					<ChevronDown />
				</button>

				{open && (
					<ul
						ref={listRef}
						popover="manual"
						className="pixel cselect-list"
						id={`${id}-list`}
						role="listbox"
						aria-labelledby={label ? `${id}-label` : undefined}
					>
						{options.map((option, index) => {
							const isSelected = option.value === value;

							return (
								<li
									key={option.value}
									id={`${id}-opt-${index}`}
									role="option"
									aria-selected={isSelected}
									className={cx(
										"cselect-option",
										index === active && "is-active",
									)}
									style={{ animationDelay: `${index * 28}ms` }}
									onPointerDown={(event) => {
										event.preventDefault();
										choose(index);
									}}
									onPointerEnter={() => setActive(index)}
								>
									<span>{option.label}</span>
									{isSelected && <Check />}
								</li>
							);
						})}
					</ul>
				)}
			</div>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Checkbox & radio                                                    */
/* ------------------------------------------------------------------ */

type ChoiceProps = InputHTMLAttributes<HTMLInputElement> & {
	label: ReactNode;
};

export function Checkbox({ label, className, ...props }: ChoiceProps) {
	return (
		<label className={cx("choice", className)}>
			<input type="checkbox" className="pixel pixel-check" {...props} />
			<span>{label}</span>
		</label>
	);
}

export function Radio({ label, className, ...props }: ChoiceProps) {
	return (
		<label className={cx("choice", className)}>
			<input type="radio" className="pixel pixel-radio" {...props} />
			<span>{label}</span>
		</label>
	);
}
