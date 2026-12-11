/** @format */

import { useState } from "react";
import "./App.css";
import "./ui.css";
import {
	ArrowRightIcon,
	Box,
	Button,
	Checkbox,
	CheckIcon,
	CustomSelect,
	Heading,
	IconButton,
	Input,
	PlusIcon,
	Radio,
	SearchIcon,
	Select,
	TrashIcon,
} from "./ui";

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
				<div className="suits" aria-hidden="true">
					<span className="suit-hearts">♥</span>
					<span className="suit-diamonds">♦</span>
					<span className="suit-spades">♠</span>
					<span className="suit-clubs">♣</span>
				</div>
				<span className="eyebrow">React · TypeScript · Pixel UI</span>
				<Heading level={1} variant="display">
					Pixel kit
				</Heading>
				<p className="lead">
					A springy, candy-colored component set built on the stepped pixel
					style — Balatro palette, hard shadows, and a little too much juice.
				</p>
			</header>

			<section className="section">
				<div className="section-head">
					<Heading level={2}>
						<span className="section-index">01</span>Buttons
					</Heading>
					<span className="section-note">
						default · primary · gold · with icon · icon-only · disabled
					</span>
				</div>
				<div className="row">
					<Button>Default</Button>
					<Button variant="primary">Primary</Button>
					<Button variant="gold" iconRight={<ArrowRightIcon />}>
						Cash out
					</Button>
					<Button icon={<PlusIcon />}>New item</Button>
					<Button iconRight={<ArrowRightIcon />}>Continue</Button>
					<IconButton label="Delete item" icon={<TrashIcon />} />
					<IconButton
						label="Add item"
						icon={<PlusIcon />}
						variant="primary"
					/>
					<IconButton
						label="Confirm"
						icon={<CheckIcon />}
						variant="gold"
					/>
					<Button disabled>Disabled</Button>
					<Button variant="primary" disabled>
						Disabled
					</Button>
				</div>
			</section>

			<section className="section">
				<div className="section-head">
					<Heading level={2}>
						<span className="section-index">02</span>Headers
					</Heading>
					<span className="section-note">display · h1–h4 · eyebrow</span>
				</div>
				<Box className="stack" accent="gold">
					<Heading level={1} variant="display">
						Display
					</Heading>
					<Heading level={1}>Heading one</Heading>
					<Heading level={2}>Heading two</Heading>
					<Heading level={3}>Heading three</Heading>
					<Heading level={4}>Heading four</Heading>
					<Heading level={4} variant="eyebrow">
						Eyebrow / overline
					</Heading>
					<p className="copy">
						Body copy sits on the same two-pixel rhythm.
					</p>
				</Box>
			</section>

			<section className="section">
				<div className="section-head">
					<Heading level={2}>
						<span className="section-index">03</span>Boxes
					</Heading>
					<span className="section-note">tones · accents · hard shadows</span>
				</div>
				<div className="grid">
					<Box className="stack" accent="blue">
						<Heading level={3}>Base box</Heading>
						<p className="copy">
							Dark slate, a colored top rim, and a hard offset shadow.
						</p>
						<div className="row">
							<Button variant="primary">Action</Button>
							<Button variant="gold" iconRight={<ArrowRightIcon />}>
								Continue
							</Button>
						</div>
					</Box>
					<Box className="stack" accent="purple">
						<Heading level={3}>Accent box</Heading>
						<p className="copy">
							Swap the rim color per panel: blue, red, gold, green, or purple.
						</p>
						<div className="row">
							<IconButton label="Add item" icon={<PlusIcon />} />
							<Button variant="gold">Open pack</Button>
						</div>
					</Box>
					<Box tone="inverted" accent="red" className="stack">
						<Heading level={3}>Paper card</Heading>
						<p className="copy">
							Flip to a cream card face for jokers, vouchers, and bright content.
						</p>
						<div className="row">
							<Button icon={<PlusIcon />}>Add item</Button>
						</div>
					</Box>
				</div>
			</section>

			<section className="section">
				<div className="section-head">
					<Heading level={2}>
						<span className="section-index">04</span>Inputs &amp; choices
					</Heading>
					<span className="section-note">
						text · search · error · select · custom select · checkbox · radio
					</span>
				</div>
				<div className="grid">
					<Box className="stack" accent="green">
						<Input
							label="Name"
							placeholder="Ada Lovelace"
							hint="First and last name."
						/>
						<Input
							label="Search"
							placeholder="Search components"
							icon={<SearchIcon />}
						/>
						<Input
							label="Email"
							defaultValue="ada@example"
							error="Enter a valid email address."
						/>
						<Select label="Framework" options={frameworks} defaultValue="react" />
						<CustomSelect
							label="Fruit"
							options={fruits}
							value={fruit}
							onChange={setFruit}
						/>
					</Box>

					<Box className="stack" accent="purple">
						<fieldset className="group">
							<legend className="field-label">Notifications</legend>
							<Checkbox
								label="Email updates"
								checked={updates}
								onChange={(event) => setUpdates(event.target.checked)}
							/>
							<Checkbox label="Product news" />
							<Checkbox label="Disabled option" disabled />
						</fieldset>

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
					</Box>
				</div>
			</section>
		</main>
	);
}

export default App;
