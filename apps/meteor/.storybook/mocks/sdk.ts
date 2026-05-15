const noopUnsubscribe = () => undefined;
const noopHandle = { stop: noopUnsubscribe, ready: () => Promise.resolve(), isReady: false, id: '' };

const rest: any = new Proxy(
	{},
	{
		get:
			() =>
			(..._args: unknown[]) =>
				Promise.resolve({}),
	},
);

export const sdk = {
	rest,
	stop: () => undefined,
	stream: () => noopHandle,
	onAnyStreamEvent: () => noopUnsubscribe,
	publish: () => undefined,
	call: () => Promise.resolve(),
};
