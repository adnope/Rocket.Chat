import { Box, IconButton } from '@rocket.chat/fuselage';
import { useTranslation } from 'react-i18next';

import { useSidebarRailView } from './SidebarRailViewContext';

const SidebarRailCallPanel = () => {
	const { t } = useTranslation();
	const { setView } = useSidebarRailView();

	return (
		<Box
			is='aside'
			aria-label={t('New_call')}
			bg='surface-tint'
			borderInlineEndWidth='default'
			borderInlineEndStyle='solid'
			borderInlineEndColor='stroke-light'
			display='flex'
			flexDirection='column'
			width='x280'
			height='full'
			color='default'
		>
			<Box
				display='flex'
				alignItems='center'
				justifyContent='space-between'
				p={16}
				borderBlockEndWidth='default'
				borderBlockEndStyle='solid'
				borderBlockEndColor='stroke-light'
			>
				<Box is='h2' fontScale='h4' color='default'>
					{t('New_call')}
				</Box>
				<IconButton small title={t('Close')} icon='cross' onClick={() => setView('rooms')} />
			</Box>
			<Box flexGrow={1} display='flex' alignItems='center' justifyContent='center' p={16} color='hint'>
				Dialer placeholder
			</Box>
		</Box>
	);
};

export default SidebarRailCallPanel;
