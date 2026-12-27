import BlackLoaderBootstrapper from 'black-loader';
import './style.css';

const log = (msg) => {
  const el = document.getElementById('log');
  const entry = document.createElement('div');
  entry.className = 'log-entry';
  const ts = new Date().toLocaleTimeString();
  entry.innerHTML = `<span class="timestamp">[${ts}]</span> ${msg}`;
  el.appendChild(entry);
  el.scrollTop = el.scrollHeight;
};

let controller = null;
let initialized = false;

log('black-loader imported successfully');
log('Type of BlackLoaderBootstrapper: ' + typeof BlackLoaderBootstrapper);

BlackLoaderBootstrapper.create({
  domElement: document.getElementById('loaderTarget')
}).then((ctrl) => {
  controller = ctrl;
  initialized = true;
  log('BlackLoaderBootstrapper.create() resolved successfully');
  document.getElementById('btnStart').disabled = false;
  document.getElementById('btnAuto').disabled = false;
  document.getElementById('status').textContent = 'Loader initialized';
  document.getElementById('status').style.color = 'green';
}).catch((err) => {
  log('Initialization error: ' + err.message);
  document.getElementById('status').textContent = 'Initialization error: ' + err.message;
  document.getElementById('status').style.color = 'red';
});

document.getElementById('btnStart').addEventListener('click', () => {
  if (!controller) return;
  controller.startLoading();
  log('startLoading() called');
  document.getElementById('status').textContent = 'Loader shown';
  document.getElementById('status').style.color = 'orange';
  document.getElementById('btnStart').disabled = true;
  document.getElementById('btnStop').disabled = false;
});

document.getElementById('btnStop').addEventListener('click', () => {
  if (!controller) return;
  controller.stopLoading();
  log('stopLoading() called');
  document.getElementById('status').textContent = 'Loader hidden';
  document.getElementById('status').style.color = 'green';
  document.getElementById('btnStart').disabled = false;
  document.getElementById('btnStop').disabled = true;
});

document.getElementById('btnAuto').addEventListener('click', async () => {
  if (!initialized || !controller) {
    log('Auto test: waiting for initialization...');
    document.getElementById('status').textContent = 'Waiting for initialization...';
    return;
  }

  document.getElementById('btnAuto').disabled = true;
  log('Auto test: starting...');

  document.getElementById('btnStart').click();
  await new Promise(r => setTimeout(r, 3000));
  log('Auto test: 3 second wait completed');

  document.getElementById('btnStop').click();
  log('Auto test completed successfully');
  document.getElementById('btnAuto').disabled = false;
});