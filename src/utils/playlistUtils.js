/**
 * Playlist Utility Helpers for DSA MODE
 */

/**
 * Validates a single track object
 * @param {Object} track 
 * @returns {Boolean}
 */
export const isValidTrack = (track) => {
  if (!track || typeof track !== 'object') return false;
  if (!track.id || typeof track.id !== 'string') return false;
  if (!track.mode || typeof track.mode !== 'string') return false;
  if (!track.title || typeof track.title !== 'string') return false;
  if (!track.artist || typeof track.artist !== 'string') return false;
  if (!track.youtubeId || typeof track.youtubeId !== 'string') return false;

  // Ensure youtubeId is not a full URL
  if (track.youtubeId.includes('http') || track.youtubeId.includes('youtube.com') || track.youtubeId.includes('youtu.be')) {
    return false;
  }

  return true;
};

/**
 * Validates and deduplicates a playlist array
 * @param {Array} playlist 
 * @returns {Array} Clean playlist without duplicates or invalid entries
 */
export const validatePlaylist = (playlist) => {
  if (!Array.isArray(playlist)) return [];

  const seenIds = new Set();
  const seenYoutubeIds = new Set();
  const validTracks = [];

  for (const track of playlist) {
    if (!isValidTrack(track)) continue;
    if (seenIds.has(track.id)) continue;
    if (seenYoutubeIds.has(track.youtubeId)) continue;

    seenIds.add(track.id);
    seenYoutubeIds.add(track.youtubeId);
    validTracks.push(track);
  }

  return validTracks;
};

/**
 * Filter tracks that are enabled (enabled === true)
 * @param {Array} playlist 
 * @returns {Array}
 */
export const getEnabledTracks = (playlist) => {
  const clean = validatePlaylist(playlist);
  return clean.filter((track) => track.enabled !== false);
};

/**
 * Sort tracks by numerical order ascending
 * @param {Array} playlist 
 * @returns {Array}
 */
export const sortTracksByOrder = (playlist) => {
  if (!Array.isArray(playlist)) return [];
  return [...playlist].sort((a, b) => (a.order || 0) - (b.order || 0));
};

/**
 * Get enabled tracks filtered by mode and sorted by order
 * @param {Array} playlist 
 * @param {String} mode 
 * @returns {Array}
 */
export const getTracksByMode = (playlist, mode = 'DSA') => {
  const enabled = getEnabledTracks(playlist);
  const filtered = enabled.filter(
    (track) => track.mode && track.mode.toUpperCase() === mode.toUpperCase()
  );
  return sortTracksByOrder(filtered);
};

/**
 * Find index of a track by trackId
 * @param {Array} playlist 
 * @param {String} trackId 
 * @returns {Number} Index or -1
 */
export const findTrackIndex = (playlist, trackId) => {
  if (!Array.isArray(playlist) || !trackId) return -1;
  return playlist.findIndex((track) => track.id === trackId);
};
