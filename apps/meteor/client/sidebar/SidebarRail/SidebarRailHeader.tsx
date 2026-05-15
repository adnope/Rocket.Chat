import { NavBar as NavBarComponent, NavBarSection } from '@rocket.chat/fuselage';

import NavBarNavigation from '../../navbar/NavBarNavigation';

const SidebarRailHeader = () => (
	<NavBarComponent aria-label='header'>
		<NavBarSection />
		<NavBarNavigation />
		<NavBarSection />
	</NavBarComponent>
);

export default SidebarRailHeader;
