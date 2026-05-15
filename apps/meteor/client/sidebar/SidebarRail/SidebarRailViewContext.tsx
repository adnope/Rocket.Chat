import type { ReactNode } from 'react';
import { createContext, useContext, useMemo, useState } from 'react';

export type SidebarRailView = 'rooms' | 'call';

type SidebarRailViewContextValue = {
	view: SidebarRailView;
	setView: (view: SidebarRailView) => void;
};

const SidebarRailViewContext = createContext<SidebarRailViewContextValue>({
	view: 'rooms',
	setView: () => undefined,
});

export const SidebarRailViewProvider = ({ children }: { children: ReactNode }) => {
	const [view, setView] = useState<SidebarRailView>('rooms');

	const value = useMemo(() => ({ view, setView }), [view]);

	return <SidebarRailViewContext.Provider value={value}>{children}</SidebarRailViewContext.Provider>;
};

export const useSidebarRailView = () => useContext(SidebarRailViewContext);
