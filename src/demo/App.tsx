/** @format */

import {
    ArrowRight,
    Bell,
    Check,
    Download,
    Heart,
    Play,
    Plus,
    Search,
    Settings,
    Star,
    Trash,
} from "@arcade-21/icons";
import { useState } from "react";
import {
    Box,
    Button,
    Checkbox,
    CustomSelect,
    Heading,
    IconButton,
    Input,
    Radio,
    SectionHeading,
    Select,
} from "../index";
import { Demo } from "./Demo";
import { snippets } from "./snippets";

const frameworks = [
	{ value: "react", label: "React" },
	{ value: "vue", label: "Vue" },
	{ value: "svelte", label: "Svelte" },
];

const fruits = [
	{ value: "apple", label: "Apple" },
	{ value: "banana", label: "Banana" },
	{ value: "cherry", label: "Cherry" },
	{ value: "mango", label: "Mango" },
];

const sizes = [
	{ value: "s", label: "Small" },
	{ value: "m", label: "Medium" },
	{ value: "l", label: "Large" },
];

function App() {
	const [fruit, setFruit] = useState("apple");
	const [updates, setUpdates] = useState(true);
	const [size, setSize] = useState("m");

	return (
		<main className="page">
			<header className="page-head">
				<span className="eyebrow">Presenting:</span>
				<img
					className="logo"
					src={`${import.meta.env.BASE_URL}logo.svg`}
					alt="Arcade 21 UI"
				/>
				<p className="lead">
					Arcade 21&apos;s springy, candy-colored component set built
					on the stepped pixel style — hard shadows, and a little too
					much juice. Heavily inspired by Balatro, old arcade machines
					and cozy 2D feel.
				</p>
				<a
					className="scroll-cue"
					href="#workshop">
					Scroll down to enter workshop
					<span aria-hidden="true">↓</span>
				</a>
			</header>

			<section
				className="section"
				id="workshop">
				<div className="section-head">
					<SectionHeading index="01">Buttons</SectionHeading>
				</div>
				<Demo
					code={snippets.buttonVariants}
					label="button variants"
					row>
					<div className="row">
						<Button>Default</Button>
						<Button variant="primary">Primary</Button>
						<Button
							variant="gold"
							iconRight={<ArrowRight />}>
							Cash out
						</Button>
					</div>
				</Demo>
				<Demo
					code={snippets.buttonIcons}
					label="icon buttons"
					row>
					<div className="row">
						<Button icon={<Plus />}>New item</Button>
						<Button iconRight={<ArrowRight />}>Continue</Button>
						<IconButton
							label="Delete item"
							icon={<Trash />}
						/>
						<IconButton
							label="Add item"
							icon={<Plus />}
							variant="primary"
						/>
						<IconButton
							label="Confirm"
							icon={<Check />}
							variant="gold"
						/>
					</div>
				</Demo>
				<Demo
					code={snippets.buttonDisabled}
					label="disabled buttons"
					row>
					<div className="row">
						<Button disabled>Disabled</Button>
						<Button
							variant="primary"
							disabled>
							Disabled
						</Button>
					</div>
				</Demo>
			</section>

			<section className="section">
				<div className="section-head">
					<SectionHeading index="02">Headers</SectionHeading>
				</div>
				<Demo
					code={snippets.headings}
					label="heading examples">
					<Box
						className="stack"
						accent="gold">
						<Heading
							level={1}
							variant="display">
							Display
						</Heading>
						<Heading level={1}>Heading one</Heading>
						<Heading level={2}>Heading two</Heading>
						<Heading level={3}>Heading three</Heading>
						<Heading level={4}>Heading four</Heading>
						<Heading
							level={4}
							variant="eyebrow">
							Eyebrow / overline
						</Heading>
						<p className="copy">
							Body copy sits on the same two-pixel rhythm.
						</p>
					</Box>
				</Demo>
			</section>

			<section className="section">
				<div className="section-head">
					<SectionHeading index="03">Boxes</SectionHeading>
				</div>
				<div className="grid">
					<Demo
						code={snippets.boxBase}
						label="base box">
						<Box
							className="stack"
							accent="blue">
							<Heading level={3}>Base box</Heading>
							<p className="copy">
								Dark slate, a colored top rim, and a hard offset
								shadow.
							</p>
							<div className="row">
								<Button variant="primary">Action</Button>
								<Button
									variant="gold"
									iconRight={<ArrowRight />}>
									Continue
								</Button>
							</div>
						</Box>
					</Demo>
					<Demo
						code={snippets.boxAccent}
						label="accent box">
						<Box
							className="stack"
							accent="purple">
							<Heading level={3}>Accent box</Heading>
							<p className="copy">
								Swap the rim color per panel: blue, red, gold,
								green, or purple.
							</p>
							<div className="row">
								<IconButton
									label="Add item"
									icon={<Plus />}
								/>
								<Button variant="gold">Open pack</Button>
							</div>
						</Box>
					</Demo>
					<Demo
						code={snippets.boxPaper}
						label="paper card">
						<Box
							tone="inverted"
							accent="red"
							className="stack">
							<Heading level={3}>Paper card</Heading>
							<p className="copy">
								Flip to a cream card face for jokers, vouchers,
								and bright content.
							</p>
							<div className="row">
								<Button icon={<Plus />}>Add item</Button>
							</div>
						</Box>
					</Demo>
				</div>
			</section>

			<section className="section">
				<div className="section-head">
					<SectionHeading index="04">
						Inputs &amp; choices
					</SectionHeading>
				</div>
				<div className="grid">
					<Box
						className="stack"
						accent="green">
						<Demo
							code={snippets.inputName}
							label="name field">
							<Input
								label="Name"
								placeholder="Ada Lovelace"
								hint="First and last name."
							/>
						</Demo>
						<Demo
							code={snippets.inputSearch}
							label="search field">
							<Input
								label="Search"
								placeholder="Search components"
								icon={<Search />}
							/>
						</Demo>
						<Demo
							code={snippets.inputEmail}
							label="email field">
							<Input
								label="Email"
								defaultValue="ada@example"
								error="Enter a valid email address."
							/>
						</Demo>
						<Demo
							code={snippets.select}
							label="framework select">
							<Select
								label="Framework"
								options={frameworks}
								defaultValue="react"
							/>
						</Demo>
						<Demo
							code={snippets.customSelect}
							label="fruit select">
							<CustomSelect
								label="Fruit"
								options={fruits}
								value={fruit}
								onChange={setFruit}
							/>
						</Demo>
					</Box>

					<Box
						className="stack"
						accent="purple">
						<Demo
							code={snippets.checkboxes}
							label="checkboxes">
							<fieldset className="group">
								<legend className="field-label">
									Notifications
								</legend>
								<Checkbox
									label="Email updates"
									checked={updates}
									onChange={(event) =>
										setUpdates(event.target.checked)
									}
								/>
								<Checkbox label="Product news" />
								<Checkbox
									label="Disabled option"
									disabled
								/>
							</fieldset>
						</Demo>

						<Demo
							code={snippets.radios}
							label="radios">
							<fieldset className="group">
								<legend className="field-label">Size</legend>
								{sizes.map((option) => (
									<Radio
										key={option.value}
										name="size"
										value={option.value}
										label={option.label}
										checked={size === option.value}
										onChange={() => setSize(option.value)}
									/>
								))}
							</fieldset>
						</Demo>
					</Box>
				</div>
			</section>

			<section className="section">
				<div className="section-head">
					<SectionHeading index="05">Icons</SectionHeading>
				</div>
				<div className="grid">
					<Demo
						code={snippets.iconSet}
						label="external icon set">
						<Box
							className="stack"
							accent="gold">
							<Heading level={3}>Bring your own icons</Heading>
							<p className="copy">
								Icon slots accept any ReactNode. This showcase
								uses @arcade-21/icons for every glyph.
							</p>
							<div className="row">
								<IconButton
									label="Play"
									icon={<Play />}
								/>
								<IconButton
									label="Favorite"
									icon={<Heart />}
									variant="gold"
								/>
								<IconButton
									label="Star"
									icon={<Star />}
								/>
								<IconButton
									label="Settings"
									icon={<Settings />}
								/>
								<IconButton
									label="Download"
									icon={<Download />}
									variant="primary"
								/>
								<IconButton
									label="Notifications"
									icon={<Bell />}
								/>
							</div>
						</Box>
					</Demo>
					<Demo
						code={snippets.iconProvider}
						label="icon provider">
						<Box
							className="stack"
							accent="blue">
							<Heading level={3}>
								Swap the built-in glyphs
							</Heading>
							<p className="copy">
								The select chevron and selected check come from
								the icon provider.
							</p>
							<CustomSelect
								label="Fruit"
								options={fruits}
								value={fruit}
								onChange={setFruit}
							/>
						</Box>
					</Demo>
				</div>
			</section>

			<section className="section">
				<div className="section-head">
					<SectionHeading index="06">Get started</SectionHeading>
				</div>
				<div className="install-grid">
					<Demo
						code={snippets.install}
						label="install">
						<Box
							className="stack"
							accent="green">
							<Heading level={3}>Install from npm</Heading>
							<p className="copy">
								Add Arcade 21 UI to your React project, then
								import the stylesheet once.
							</p>
							<pre className="code-block">
								<code>{snippets.install}</code>
							</pre>
						</Box>
					</Demo>
					<Demo
						code={snippets.usage}
						label="usage">
						<Box
							className="stack"
							accent="blue">
							<Heading level={3}>Use it</Heading>
							<p className="copy">
								Compose the primitives and style the rest with
								tokens.
							</p>
							<pre className="code-block">
								<code>{snippets.usage}</code>
							</pre>
						</Box>
					</Demo>
				</div>
			</section>

			<footer className="page-foot">
				<p className="foot-note">MIT © Arcade 21</p>
				<nav
					className="foot-links"
					aria-label="GitHub links">
					<a
						href="https://github.com/arcade-21/ui"
						target="_blank"
						rel="noreferrer">
						GitHub
					</a>
					<a
						href="https://github.com/arcade-21/ui/issues"
						target="_blank"
						rel="noreferrer">
						Issues
					</a>
					<a
						href="https://github.com/arcade-21/ui/releases"
						target="_blank"
						rel="noreferrer">
						Releases
					</a>
					<a
						href="https://github.com/arcade-21"
						target="_blank"
						rel="noreferrer">
						@arcade-21
					</a>
				</nav>
			</footer>
		</main>
	);
}

export default App;
