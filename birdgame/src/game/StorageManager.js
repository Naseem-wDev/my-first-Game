export class StorageManager {
  saveProgress(progress) {
    localStorage.setItem('birdGameProgress', JSON.stringify(progress));
  }
  loadProgress() {
    return JSON.parse(localStorage.getItem('birdGameProgress') || '{}');
  }
}
