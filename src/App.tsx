import { Accordion } from "./components/Accordion";

function App() {
	return (
		<Accordion>
			<Accordion.Trigger>Hi I am trigger</Accordion.Trigger>
			<Accordion.Content>Hi I am content</Accordion.Content>
		</Accordion>
	);
}

export default App;
