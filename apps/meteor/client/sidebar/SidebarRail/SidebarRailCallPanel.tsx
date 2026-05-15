import { Box, IconButton, Sidepanel, SidepanelHeader, SidepanelHeaderTitle } from '@rocket.chat/fuselage';
import { useEffectEvent } from '@rocket.chat/fuselage-hooks';
import { useRouter } from '@rocket.chat/ui-contexts';
import { useTranslation } from 'react-i18next';

const SidebarRailCallPanel = () => {
	const { t } = useTranslation();
	const router = useRouter();

	const handleClose = useEffectEvent(() => {
		router.navigate('/home');
	});

	return (
		<Box width='x280' minWidth='x280'>
			<Sidepanel role='complementary' aria-label={t('New_call')}>
				<SidepanelHeader>
					<SidepanelHeaderTitle>{t('New_call')}</SidepanelHeaderTitle>
					<IconButton small title={t('Close')} icon='cross' onClick={handleClose} />
				</SidepanelHeader>
				<Box flexGrow={1} display='flex' alignItems='center' justifyContent='center' p={16} color='hint'>
					Dialer placeholder
				</Box>
			</Sidepanel>
		</Box>
	);
};

export default SidebarRailCallPanel;
