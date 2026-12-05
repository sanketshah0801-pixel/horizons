import('./server.ts').catch((error) => {
	console.error('[hostinger] failed to start the application server', error);
	process.exitCode = 1;
});
