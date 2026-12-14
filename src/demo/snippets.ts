/** @format */

export const snippets = {
	buttonVariants: `import { Button } from "@arcade-21/ui";
import { ArrowRight } from "@arcade-21/icons";

<Button>Default</Button>
<Button variant="primary">Primary</Button>
<Button variant="gold" iconRight={<ArrowRight />}>
  Cash out
</Button>`,

	buttonIcons: `import { Button, IconButton } from "@arcade-21/ui";
import { ArrowRight, Check, Plus, Trash } from "@arcade-21/icons";

<Button icon={<Plus />}>New item</Button>
<Button iconRight={<ArrowRight />}>Continue</Button>
<IconButton label="Delete item" icon={<Trash />} />
<IconButton label="Add item" icon={<Plus />} variant="primary" />
<IconButton label="Confirm" icon={<Check />} variant="gold" />`,

	buttonDisabled: `import { Button } from "@arcade-21/ui";

<Button disabled>Disabled</Button>
<Button variant="primary" disabled>
  Disabled
</Button>`,

	headings: `import { Box, Heading } from "@arcade-21/ui";

<Box accent="gold" style={{ display: "grid", gap: 16 }}>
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
  <p>Body copy sits on the same two-pixel rhythm.</p>
</Box>`,

	boxBase: `import { Box, Button, Heading } from "@arcade-21/ui";
import { ArrowRight } from "@arcade-21/icons";

<Box accent="blue" style={{ display: "grid", gap: 16 }}>
  <Heading level={3}>Base box</Heading>
  <p>Dark slate, a colored top rim, and a hard offset shadow.</p>
  <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
    <Button variant="primary">Action</Button>
    <Button variant="gold" iconRight={<ArrowRight />}>
      Continue
    </Button>
  </div>
</Box>`,

	boxAccent: `import { Box, Button, Heading, IconButton } from "@arcade-21/ui";
import { Plus } from "@arcade-21/icons";

<Box accent="purple" style={{ display: "grid", gap: 16 }}>
  <Heading level={3}>Accent box</Heading>
  <p>Swap the rim color per panel: blue, red, gold, green, or purple.</p>
  <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
    <IconButton label="Add item" icon={<Plus />} />
    <Button variant="gold">Open pack</Button>
  </div>
</Box>`,

	boxPaper: `import { Box, Button, Heading } from "@arcade-21/ui";
import { Plus } from "@arcade-21/icons";

<Box tone="inverted" accent="red" style={{ display: "grid", gap: 16 }}>
  <Heading level={3}>Paper card</Heading>
  <p>Flip to a cream card face for jokers, vouchers, and bright content.</p>
  <Button icon={<Plus />}>Add item</Button>
</Box>`,

	inputName: `import { Input } from "@arcade-21/ui";

<Input
  label="Name"
  placeholder="Ada Lovelace"
  hint="First and last name."
/>`,

	inputSearch: `import { Input } from "@arcade-21/ui";
import { Search } from "@arcade-21/icons";

<Input
  label="Search"
  placeholder="Search components"
  icon={<Search />}
/>`,

	iconSet: `import { Box, Heading, IconButton } from "@arcade-21/ui";
import {
  Bell,
  Download,
  Heart,
  Play,
  Settings,
  Star,
} from "@arcade-21/icons";

<Box accent="gold" style={{ display: "grid", gap: 16 }}>
  <Heading level={3}>Bring your own icons</Heading>
  <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
    <IconButton label="Play" icon={<Play />} />
    <IconButton label="Favorite" icon={<Heart />} variant="gold" />
    <IconButton label="Star" icon={<Star />} />
    <IconButton label="Settings" icon={<Settings />} />
    <IconButton label="Download" icon={<Download />} variant="primary" />
    <IconButton label="Notifications" icon={<Bell />} />
  </div>
</Box>`,

	iconProvider: `import { ArcadeIconProvider } from "@arcade-21/ui";
import { Check, ChevronDown } from "@arcade-21/icons";

<ArcadeIconProvider icons={{ check: Check, chevronDown: ChevronDown }}>
  <App />
</ArcadeIconProvider>`,

	inputEmail: `import { Input } from "@arcade-21/ui";

<Input
  label="Email"
  defaultValue="ada@example"
  error="Enter a valid email address."
/>`,

	select: `import { Select } from "@arcade-21/ui";

const frameworks = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
];

<Select label="Framework" options={frameworks} defaultValue="react" />`,

	customSelect: `import { useState } from "react";
import { CustomSelect } from "@arcade-21/ui";

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "mango", label: "Mango" },
];

export function FruitPicker() {
  const [fruit, setFruit] = useState("apple");

  return (
    <CustomSelect
      label="Fruit"
      options={fruits}
      value={fruit}
      onChange={setFruit}
    />
  );
}`,

	checkboxes: `import { Checkbox } from "@arcade-21/ui";

<Checkbox label="Email updates" defaultChecked />
<Checkbox label="Product news" />
<Checkbox label="Disabled option" disabled />`,

	radios: `import { Radio } from "@arcade-21/ui";

<Radio name="size" value="s" label="Small" />
<Radio name="size" value="m" label="Medium" defaultChecked />
<Radio name="size" value="l" label="Large" />`,

	install: "npm install @arcade-21/ui",

	usage: `import "@arcade-21/ui/styles.css";
import { Box, Button } from "@arcade-21/ui";

export function Example() {
  return (
    <Box accent="gold">
      <Button variant="gold">Cash out</Button>
    </Box>
  );
}`,
};
