import { Box } from '@rocket.chat/fuselage';
import type { ReactElement, ReactNode } from 'react';

import { useMediaCallWidgetSlot } from '../../context/MediaCallWidgetSlotContext';

type WidgetHeaderProps = {
	title: ReactNode;
	children: ReactNode;
};

// TODO: A11Y - duration/title
const WidgetHeader = ({ title, children }: WidgetHeaderProps): ReactElement | null => {
	const { inline } = useMediaCallWidgetSlot();

	if (inline) {
		return null;
	}

	return (
		<Box is='header' mi={12} mb={4} display='flex' alignItems='center' justifyContent='space-between'>
			<Box is='h3' color='titles-labels' fontScale='p1b' id='rcx-media-call-widget-title'>
				{title}
			</Box>
			<Box mis={8} display='flex' flexDirection='row'>
				{children}
			</Box>
		</Box>
	);
};
export default WidgetHeader;
