window.AuthSync = {
  recordScore(entry) {
    const logs = JSON.parse(localStorage.getItem('mathPlatformScores') || '[]');
    logs.push({ ...entry, timestamp: new Date().toISOString() });
    localStorage.setItem('mathPlatformScores', JSON.stringify(logs));
  }
};
