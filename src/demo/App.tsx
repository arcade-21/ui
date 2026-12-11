/** @format */

import { useState } from "react";
import { Demo } from "./Demo";
import { snippets } from "./snippets";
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
} from "../index";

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
				</div>
				<Demo code={snippets.buttonVariants} label="button variants" row>
					<div className="row">
						<Button>Default</Button>
						<Button variant="primary">Primary</Button>
						<Button variant="gold" iconRight={<ArrowRightIcon />}>
							Cash out
						</Button>
					</div>
				</Demo>
				<Demo code={snippets.buttonIcons} label="icon buttons" row>
					<div className="row">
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
					</div>
				</Demo>
				<Demo code={snippets.buttonDisabled} label="disabled buttons" row>
					<div className="row">
						<Button disabled>Disabled</Button>
						<Button variant="primary" disabled>
							Disabled
						</Button>
					</div>
				</Demo>
			</section>

			<section className="section">
				<div className="section-head">
					<Heading level={2}>
						<span className="section-index">02</span>Headers
					</Heading>
				</div>
				<Demo code={snippets.headings} label="heading examples">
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
				</Demo>
			</section>

			<section className="section">
				<div className="section-head">
					<Heading level={2}>
						<span className="section-index">03</span>Boxes
					</Heading>
				</div>
				<div className="grid">
					<Demo code={snippets.boxBase} label="base box">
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
					</Demo>
					<Demo code={snippets.boxAccent} label="accent box">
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
					</Demo>
					<Demo code={snippets.boxPaper} label="paper card">
						<Box tone="inverted" accent="red" className="stack">
							<Heading level={3}>Paper card</Heading>
							<p className="copy">
								Flip to a cream card face for jokers, vouchers, and bright
								content.
							</p>
							<div className="row">
								<Button icon={<PlusIcon />}>Add item</Button>
							</div>
						</Box>
					</Demo>
				</div>
			</section>

			<section className="section">
				<div className="section-head">
					<Heading level={2}>
						<span className="section-index">04</span>Inputs &amp; choices
					</Heading>
				</div>
				<div className="grid">
					<Box className="stack" accent="green">
						<Demo code={snippets.inputName} label="name field">
							<Input
								label="Name"
								placeholder="Ada Lovelace"
								hint="First and last name."
							/>
						</Demo>
						<Demo code={snippets.inputSearch} label="search field">
							<Input
								label="Search"
								placeholder="Search components"
								icon={<SearchIcon />}
							/>
						</Demo>
						<Demo code={snippets.inputEmail} label="email field">
							<Input
								label="Email"
								defaultValue="ada@example"
								error="Enter a valid email address."
							/>
						</Demo>
						<Demo code={snippets.select} label="framework select">
							<Select
								label="Framework"
								options={frameworks}
								defaultValue="react"
							/>
						</Demo>
						<Demo code={snippets.customSelect} label="fruit select">
							<CustomSelect
								label="Fruit"
								options={fruits}
								value={fruit}
								onChange={setFruit}
							/>
						</Demo>
					</Box>

					<Box className="stack" accent="purple">
						<Demo code={snippets.checkboxes} label="checkboxes">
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
						</Demo>

						<Demo code={snippets.radios} label="radios">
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
		</main>
	);
}

export default App;
