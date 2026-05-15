export const Meteor = {
	Device: {
		isDesktop: () => false,
	},
	isClient: true,
	isServer: false,
	_localStorage: window.localStorage,
	absoluteUrl: Object.assign(() => {}, {
		defaultOptions: {},
	}),
	userId: () => {},
	Streamer: () => ({
		on: () => {},
		removeListener: () => {},
	}),
	StreamerCentral: {
		on: () => {},
		removeListener: () => {},
	},
	startup: () => {},
	methods: () => {},
	call: () => {},
	callAsync: () => Promise.resolve(),
	apply: () => {},
	applyAsync: () => Promise.resolve(),
	subscribe: () => ({ stop: () => {}, ready: () => true }),
	user: () => null,
	loggingIn: () => false,
	connection: {
		_stream: {
			on: () => {},
			off: () => {},
		},
		subscribe: () => ({ stop: () => {}, ready: () => true }),
		call: () => {},
		callAsync: () => Promise.resolve(),
		apply: () => {},
		applyAsync: () => Promise.resolve(),
	},
	status: () => ({ connected: false, status: 'offline', retryCount: 0, retryTime: undefined, reason: undefined }),
	users: {},
};

export const DDPCommon = {
	parseDDP: () => undefined,
	stringifyDDP: () => '',
};

export const Tracker = {
	autorun: () => ({
		stop: () => {},
	}),
	nonreactive: (fn) => fn(),
	Dependency: () => {},
};

export const Accounts = {
	onLogin: () => {},
	onLogout: () => {},
};

export const Mongo = {
	Collection: () => ({
		find: () => ({
			observe: () => {},
			fetch: () => [],
		}),
	}),
};

export const ReactiveVar = (val) => {
	let currentVal = val;
	return {
		get: () => currentVal,
		set: (val) => {
			currentVal = val;
		},
	};
};

export const ReactiveDict = () => ({
	get: () => {},
	set: () => {},
	all: () => {},
});

export const Template = Object.assign(
	() => ({
		onCreated: () => {},
		onRendered: () => {},
		onDestroyed: () => {},
		helpers: () => {},
		events: () => {},
	}),
	{
		registerHelper: () => {},
		__checkName: () => {},
	},
);

export const check = () => {};

export const FlowRouter = {
	route: () => {},
	group: () => ({
		route: () => {},
	}),
};

export const Session = {
	get: () => {},
	set: () => {},
};
