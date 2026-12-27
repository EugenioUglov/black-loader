import BlackLoaderBootstrapper from 'black-loader';

console.log('=== black-loader Import Test (Node.js) ===');
console.log('Type of BlackLoaderBootstrapper:', typeof BlackLoaderBootstrapper);
console.log('Method create:', typeof BlackLoaderBootstrapper.create);

// Node.js has no DOM, so create should throw an error
// This is expected behavior — the package requires a browser environment
try {
  await BlackLoaderBootstrapper.create({ targetId: 'test' });
  console.log('Unexpected success: create() did not throw an error');
} catch (err) {
  console.log('Expected error in Node.js (no DOM):', err.message);
}

console.log('=== Test completed ===');