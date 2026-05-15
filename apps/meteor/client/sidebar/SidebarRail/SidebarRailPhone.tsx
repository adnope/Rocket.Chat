import { NavBarItem } from '@rocket.chat/fuselage';
import { useMediaCallAction } from '@rocket.chat/ui-voip';
import type { HTMLAttributes } from 'react';

type SidebarRailPhoneProps = Omit<HTMLAttributes<HTMLElement>, 'is'>;

const SidebarRailPhone = (props: SidebarRailPhoneProps) => {
	const callAction = useMediaCallAction();

	if (!callAction) {
		return null;
	}

	return <NavBarItem {...props} title={callAction.title} icon={callAction.icon} onClick={() => callAction.action()} />;
};

export default SidebarRailPhone;
