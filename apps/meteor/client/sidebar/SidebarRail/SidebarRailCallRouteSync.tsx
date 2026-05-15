import { useMediaCallView, useWidgetExternalControls } from '@rocket.chat/ui-voip';
import { useEffect, useRef } from 'react';

type SidebarRailCallRouteSyncProps = {
	currentRoutePath?: string;
};

const SidebarRailCallRouteSync = ({ currentRoutePath }: SidebarRailCallRouteSyncProps) => {
	const { sessionState } = useMediaCallView();
	const { toggleWidget } = useWidgetExternalControls();
	const prevOnRouteRef = useRef(false);

	useEffect(() => {
		const onRoute = currentRoutePath?.includes('/call-history') ?? false;
		const wasOnRoute = prevOnRouteRef.current;
		prevOnRouteRef.current = onRoute;

		if (onRoute && !wasOnRoute && sessionState.state === 'closed') {
			toggleWidget();
			return;
		}

		if (!onRoute && wasOnRoute && sessionState.state === 'new') {
			toggleWidget();
		}
	}, [currentRoutePath, sessionState.state, toggleWidget]);

	return null;
};

export default SidebarRailCallRouteSync;
