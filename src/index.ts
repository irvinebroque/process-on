
export default {
	async fetch(request, env, ctx): Promise<Response> {
		throw new Error('test');
		return new Response('Hello World!');
	},
} satisfies ExportedHandler<Env>;


// always runs in ctx of the request?
// i.e. treat like it's wrapped in ctx.waitUntil()?
process.on('uncaughtException', (err) => {
	console.error('Uncaught Exception:', err);
});