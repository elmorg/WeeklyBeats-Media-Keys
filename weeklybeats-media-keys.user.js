// ==UserScript==
// @name         WeeklyBeats Media Keys
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Enable media keys (F7/F8) for WeeklyBeats audio player
// @match        https://weeklybeats.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function setupMediaSession() {
        const audio = document.querySelector('audio');
        if (!audio) {
            setTimeout(setupMediaSession, 500);
            return;
        }

        // Update Media Session metadata when track changes
        function updateMetadata() {
            const titleDiv = document.querySelector('.jp-selected-title');
            let artist = 'Unknown Artist';
            let title = 'Unknown Track';

            if (titleDiv) {
                const text = titleDiv.textContent;
                // Split on the colon to separate artist and title
                const parts = text.split(':');
                if (parts.length >= 2) {
                    artist = parts[0].trim();
                    title = parts.slice(1).join(':').trim(); // In case title has colons
                }
            }

            if ('mediaSession' in navigator) {
                navigator.mediaSession.metadata = new MediaMetadata({
                    title: title,
                    artist: artist
                });
            }
        }

        // Set up action handlers
        if ('mediaSession' in navigator) {
            navigator.mediaSession.setActionHandler('play', () => audio.play());
            navigator.mediaSession.setActionHandler('pause', () => audio.pause());

            navigator.mediaSession.setActionHandler('previoustrack', () => {
                const prevButton = document.querySelector('a.jp-previous');
                if (prevButton) prevButton.click();
            });

            navigator.mediaSession.setActionHandler('nexttrack', () => {
                const nextButton = document.querySelector('a.jp-next');
                if (nextButton) nextButton.click();
            });

            updateMetadata();
            audio.addEventListener('loadedmetadata', updateMetadata);
        }
    }

    // Start setup when page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupMediaSession);
    } else {
        setupMediaSession();
    }
})();