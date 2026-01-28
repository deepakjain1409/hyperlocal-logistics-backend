let lock = false;

async function acquireLock() {
  while (lock) {
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  lock = true;
}

function releaseLock() {
  lock = false;
}

module.exports = { acquireLock, releaseLock };
