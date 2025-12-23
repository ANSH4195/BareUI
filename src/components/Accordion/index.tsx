import type {
	AccordionContentProps,
	AccordionGroupProps,
	AccordionProps,
	AccordionTriggerProps,
} from "./types";

export const Accordion = ({ children }: AccordionProps) => {
	return <div>Accordion</div>;
};

Accordion.Trigger = ({ children }: AccordionTriggerProps) => children;
Accordion.Content = ({ children }: AccordionContentProps) => children;
Accordion.Group = ({ children }: AccordionGroupProps) => children;
