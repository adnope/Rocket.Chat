import { Badge, Box, NavBarItem } from '@rocket.chat/fuselage';
import { useEffectEvent } from '@rocket.chat/fuselage-hooks';
import { useRouter, useCurrentRoutePath, useSession } from '@rocket.chat/ui-contexts';
import type { HTMLAttributes } from 'react';
import { useTranslation } from 'react-i18next';

type SidebarRailInboxProps = Omit<HTMLAttributes<HTMLElement>, 'is'>;

const SidebarRailInbox = (props: SidebarRailInboxProps) => {
	const { t } = useTranslation();
	const router = useRouter();
	const currentRoute = useCurrentRoutePath();
	const unread = useSession('unread') as string | number | null | undefined;

	const hasUnread = Boolean(unread) && unread !== '';
	const inboxRoute = currentRoute?.includes('/inbox');

	const handleClick = useEffectEvent(() => {
		router.navigate('/home');
	});

	return (
		<Box position='relative' display='inline-flex'>
			<NavBarItem
				{...props}
				title={t('Inbox')}
				icon='inbox'
				onClick={handleClick}
				aria-current={inboxRoute ? 'page' : undefined}
				pressed={inboxRoute}
			/>
			{hasUnread && (
				<Box position='absolute' insetBlockStart={0} insetInlineEnd={0} pointerEvents='none'>
					<Badge variant='danger' />
				</Box>
			)}
		</Box>
	);
};

export default SidebarRailInbox;
