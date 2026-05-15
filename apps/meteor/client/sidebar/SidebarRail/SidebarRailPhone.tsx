import { NavBarItem } from '@rocket.chat/fuselage';
import { useMediaCallAction } from '@rocket.chat/ui-voip';
import type { HTMLAttributes } from 'react';

import { useSidebarRailView } from './SidebarRailViewContext';

type SidebarRailPhoneProps = Omit<HTMLAttributes<HTMLElement>, 'is'>;

const SidebarRailPhone = (props: SidebarRailPhoneProps) => {
	const callAction = useMediaCallAction();
	const { view, setView } = useSidebarRailView();

	if (!callAction) {
		return null;
	}

	const isActive = view === 'call';

	return (
		<NavBarItem
			{...props}
			title={callAction.title}
			icon={callAction.icon}
			pressed={isActive}
			aria-pressed={isActive}
			onClick={() => setView(isActive ? 'rooms' : 'call')}
		/>
	);
};

export default SidebarRailPhone;
