import React, { createContext } from "react";

const AccordionContext: React.Context<{ flag?: boolean }> = createContext({});

export const AccordionContextProvider = ({ children, initialValue }) => {
	return (
		<AccordionContext.Provider value={initialValue}>
			{children}
		</AccordionContext.Provider>
	);
};
