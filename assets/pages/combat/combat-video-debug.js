// |-------------------------| TEMPORARY - TV Video Debug |--------------------------|

(function () {
    const videosBasePath = './assets/pages/combat/videos/';
    const combinedFile = videosBasePath + 'melee-step-1-keep-distance.mp4';
    const videoOnlyFile = videosBasePath + 'debug-melee-step-1-video-only.mp4';
    const audioOnlyFile = videosBasePath + 'debug-melee-step-1-audio-only.mp4';
    const videoOnly720pFile = videosBasePath + 'debug-melee-step-1-video-only-720p.mp4';
    const combinedType = 'video/mp4; codecs="avc1.640028, mp4a.40.2"';
    const videoOnlyType = 'video/mp4; codecs="avc1.640028"';
    const audioOnlyType = 'audio/mp4; codecs="mp4a.40.2"';
    const videoOnly720pType = 'video/mp4; codecs="avc1.4d401f"';

    const longestMp4boxVideoFile = videosBasePath + 'debug-longest-mp4box-video-only.mp4';
    const longestMp4boxAudioFile = videosBasePath + 'debug-longest-mp4box-audio-only.mp4';
    const meleeMp4boxVideoFile = videosBasePath + 'debug-melee-step-1-mp4box-video-only.mp4';
    const meleeMp4boxAudioFile = videosBasePath + 'debug-melee-step-1-mp4box-audio-only.mp4';
    const mediaErrorNames = { 1: 'ABORTED', 2: 'NETWORK', 3: 'DECODE', 4: 'SRC_NOT_SUPPORTED' };

    const MediaSourceType = window.MediaSource || window.WebKitMediaSource;
    const urlApi = window.URL || window.webkitURL;

    const video = document.querySelector('video');

    // |---------------------------| On-screen Log |----------------------------|

    const debugPanel = document.createElement('div');
    debugPanel.style.cssText =
        'position: fixed; left: 0; right: 0; bottom: 0; height: 50%; overflow: hidden; z-index: 99999;'
        + 'background-color: #101010; color: #FFFFFF; font: 22px Arial, sans-serif; padding: 12px;'
        + 'border-top: 4px solid #FFFF00;';

    const debugLog = document.createElement('div');
    const maxLogLines = 10;

    function log(text, color) {
        const line = document.createElement('p');

        line.style.cssText = 'margin: 3px 0; font: 22px Arial, sans-serif; color: ' + (color || '#FFFFFF') + ';';
        line.innerHTML = (new Date().toLocaleTimeString()) + ' - ' + text;

        debugLog.insertBefore(line, debugLog.firstChild);

        while (debugLog.children.length > maxLogLines) {
            debugLog.removeChild(debugLog.lastChild);
        }
    }

    function logOk(text) { log(text, '#00FF00'); }

    function logFail(text) { log(text, '#FF5050'); }

    const buttonNormalStyle =
        'font: bold 26px Arial, sans-serif; color: #000000; background-color: #FFD700;'
        + 'border: 4px solid #FFFFFF; padding: 10px 18px; margin: 0 12px 10px 0; cursor: pointer;';

    const buttonFocusedStyle =
        'font: bold 26px Arial, sans-serif; color: #FFFFFF; background-color: #0060FF;'
        + 'border: 4px solid #FFFF00; padding: 10px 18px; margin: 0 12px 10px 0; cursor: pointer;';

    function addButton(label, onClick) {
        const button = document.createElement('button');

        button.innerHTML = label;
        button.style.cssText = buttonNormalStyle;

        button.onfocus = function () {
            button.style.cssText = buttonFocusedStyle;
        };

        button.onblur = function () {
            button.style.cssText = buttonNormalStyle;
        };

        button.onclick = function () {
            log('>>> button pressed: ' + label, '#FFFF00');
            onClick();
        };

        debugPanel.appendChild(button);
    }

    window.onerror = function (message) {
        logFail('JS error: ' + message);
    };

    // |---------------------------| Video State |------------------------------|

    function describeVideo() {
        const errorCode = video.error ? video.error.code : null;

        return 'error=' + (errorCode ? errorCode + ' ' + mediaErrorNames[errorCode] : 'none')
            + ', networkState=' + video.networkState
            + ', readyState=' + video.readyState
            + ', paused=' + video.paused
            + ', src=' + (video.src.indexOf('blob:') === 0 ? 'blob' : video.getAttribute('src'));
    }

    function watchVideoEvents() {
        const eventNames = ['loadstart', 'loadedmetadata', 'canplay', 'play', 'playing', 'pause', 'waiting', 'stalled', 'emptied', 'ended'];
        var lastLoggedSecond = -1;

        video.addEventListener(
            'timeupdate',
            function () {
                const currentSecond = Math.floor(video.currentTime);

                if (currentSecond !== lastLoggedSecond) {
                    lastLoggedSecond = currentSecond;
                    log('time ' + video.currentTime.toFixed(2) + ' / ' + video.duration.toFixed(2));
                }
            }
        );

        for (var i = 0; i < eventNames.length; i++) {
            (function (eventName) {
                video.addEventListener(
                    eventName,
                    function () {
                        log('video event: ' + eventName);
                    }
                );
            })(eventNames[i]);
        }

        video.addEventListener(
            'error',
            function () {
                logFail('video event: error -> ' + describeVideo());
            }
        );
    }

    // |-------------------------------| MSE |----------------------------------|

    function download(url, onDownloaded) {
        const request = new XMLHttpRequest();

        request.open('GET', url, true);
        request.responseType = 'arraybuffer';

        request.onload = function () {
            const byteCount = request.response ? request.response.byteLength : 0;

            if (request.status !== 200 || !byteCount) {
                logFail('XHR ' + url + ' status ' + request.status + ', ' + byteCount + ' bytes');
                return;
            }

            logOk('XHR ' + url + ' OK, ' + byteCount + ' bytes');
            onDownloaded(request.response);
        };

        request.onerror = function () {
            logFail('XHR ' + url + ' network error');
        };

        log('XHR started: ' + url);
        request.send();
    }

    function appendToSourceBuffer(sourceBuffer, data) {
        sourceBuffer.appendBuffer
        ? sourceBuffer.appendBuffer(data)
        : sourceBuffer.append(new Uint8Array(data));
    }

    function playThroughMediaSource(label, tracks, shouldAutoplay) {
        if (!MediaSourceType) {
            logFail(label + ': no MediaSource');
            return;
        }

        log('--- ' + label + ' --- before: ' + describeVideo());

        const mediaSource = new MediaSourceType();
        var pendingTracks = tracks.length;
        var hasStarted = false;

        function onSourceOpen() {
            if (hasStarted) {
                return;
            }

            hasStarted = true;
            logOk(label + ': sourceopen');

            for (var i = 0; i < tracks.length; i++) {
                (function (track) {
                    var sourceBuffer;

                    try {
                        sourceBuffer = mediaSource.addSourceBuffer(track.type);
                        logOk(label + ': addSourceBuffer OK ' + track.type);
                    } catch (error) {
                        logFail(label + ': addSourceBuffer FAILED ' + track.type + ' -> ' + error);
                        return;
                    }

                    sourceBuffer.addEventListener(
                        'updateend',
                        function () {
                            logOk(label + ': appended ' + track.url);

                            pendingTracks = pendingTracks - 1;

                            if (pendingTracks === 0) {
                                try {
                                    mediaSource.endOfStream();
                                    logOk(label + ': endOfStream OK, duration ' + video.duration);
                                } catch (error) {
                                    logFail(label + ': endOfStream FAILED -> ' + error);
                                }

                                if (!shouldAutoplay) {
                                    log(label + ': READY - press play on the video', '#FFFF00');
                                    return;
                                }

                                const playResult = video.play();

                                if (playResult && playResult.then) {
                                    playResult.then(
                                        function () {
                                            logOk(label + ': play() resolved');
                                        },
                                        function (error) {
                                            logFail(label + ': play() rejected -> ' + error);
                                        }
                                    );
                                }
                            }
                        }
                    );

                    sourceBuffer.addEventListener(
                        'error',
                        function () {
                            logFail(label + ': SourceBuffer error event for ' + track.url);
                        }
                    );

                    download(
                        track.url,
                        function (data) {
                            try {
                                appendToSourceBuffer(sourceBuffer, data);
                                log(label + ': append called for ' + track.url);
                            } catch (error) {
                                logFail(label + ': append FAILED -> ' + error);
                            }
                        }
                    );
                })(tracks[i]);
            }
        }

        mediaSource.addEventListener('sourceopen', onSourceOpen);
        mediaSource.addEventListener('webkitsourceopen', onSourceOpen);

        mediaSource.addEventListener(
            'sourceclose',
            function () {
                logFail(label + ': MediaSource closed');
            }
        );

        try {
            video.src = urlApi.createObjectURL(mediaSource);
            log(label + ': MediaSource attached');
        } catch (error) {
            logFail(label + ': attaching MediaSource FAILED -> ' + error);
        }

        video.scrollIntoView();
    }

    // |--------------------------| Chunked MSE |---------------------------------|

    const chunkSizeInBytes = 1024 * 1024;
    const maxSecondsBufferedAhead = 20;

    function downloadRange(url, startByte, endByte, onDownloaded) {
        const request = new XMLHttpRequest();

        request.open('GET', url, true);
        request.responseType = 'arraybuffer';
        request.setRequestHeader('Range', 'bytes=' + startByte + '-' + endByte);

        request.onload = function () {
            const byteCount = request.response ? request.response.byteLength : 0;

            if ((request.status !== 206 && request.status !== 200) || !byteCount) {
                logFail('Range XHR ' + url + ' status ' + request.status + ', ' + byteCount + ' bytes');
                return;
            }

            const contentRange = request.getResponseHeader('Content-Range');
            const totalBytes = contentRange ? parseInt(contentRange.split('/')[1], 10) : byteCount;

            onDownloaded(request.response, totalBytes);
        };

        request.onerror = function () {
            logFail('Range XHR ' + url + ' network error');
        };

        request.send();
    }

    function readDurationFromFirstChunk(chunkData) {
        const bytes = new Uint8Array(chunkData);
        const dataView = new DataView(chunkData);
        const searchLimit = Math.min(bytes.length - 40, 4096);

        for (var i = 0; i < searchLimit; i++) {
            const isMvhdBox =
                bytes[i] === 0x6D && bytes[i + 1] === 0x76 && bytes[i + 2] === 0x68 && bytes[i + 3] === 0x64;

            if (!isMvhdBox) {
                continue;
            }

            const version = bytes[i + 4];
            var timescale;
            var duration;

            if (version === 0) {
                timescale = dataView.getUint32(i + 16);
                duration = dataView.getUint32(i + 20);
            } else {
                timescale = dataView.getUint32(i + 24);
                duration = dataView.getUint32(i + 28) * 4294967296 + dataView.getUint32(i + 32);
            }

            return timescale && duration ? duration / timescale : null;
        }

        return null;
    }

    function getBufferedSecondsAhead() {
        const bufferedRanges = video.buffered;

        if (!bufferedRanges.length) {
            return 0;
        }

        return bufferedRanges.end(bufferedRanges.length - 1) - video.currentTime;
    }

    function streamTrackInChunks(label, mediaSource, track, onDurationFound, onFirstChunkAppended, onTrackFinished) {
        const trackName = track.type.indexOf('video') === 0 ? 'video' : 'audio';
        var sourceBuffer;

        try {
            sourceBuffer = mediaSource.addSourceBuffer(track.type);
            logOk(label + ': addSourceBuffer OK ' + trackName);
        } catch (error) {
            logFail(label + ': addSourceBuffer FAILED ' + trackName + ' -> ' + error);
            return;
        }

        var nextByte = 0;
        var totalBytes = null;
        var chunkCount = 0;
        var hasAppendedFirstChunk = false;

        function requestNextChunk() {
            if (totalBytes !== null && nextByte >= totalBytes) {
                logOk(label + ': ' + trackName + ' fully appended (' + chunkCount + ' chunks)');
                onTrackFinished();
                return;
            }

            if (getBufferedSecondsAhead() > maxSecondsBufferedAhead) {
                setTimeout(requestNextChunk, 1000);
                return;
            }

            downloadRange(
                track.url,
                nextByte,
                nextByte + chunkSizeInBytes - 1,
                function (chunkData, fileTotalBytes) {
                    totalBytes = fileTotalBytes;
                    nextByte = nextByte + chunkData.byteLength;
                    chunkCount = chunkCount + 1;

                    if (chunkCount === 1) {
                        const durationInSeconds = readDurationFromFirstChunk(chunkData);

                        durationInSeconds
                        ? logOk(label + ': ' + trackName + ' duration read from file: ' + durationInSeconds + 's')
                        : logFail(label + ': ' + trackName + ' duration not found in file');

                        if (durationInSeconds) {
                            onDurationFound(durationInSeconds);
                        }
                    }

                    try {
                        appendToSourceBuffer(sourceBuffer, chunkData);
                    } catch (error) {
                        logFail(label + ': ' + trackName + ' chunk ' + chunkCount + ' append FAILED -> ' + error);
                    }
                }
            );
        }

        sourceBuffer.addEventListener(
            'updateend',
            function () {
                log(label + ': ' + trackName + ' chunk ' + chunkCount + ' appended (' + Math.round(nextByte / totalBytes * 100) + '%), buffered ahead ' + getBufferedSecondsAhead().toFixed(1) + 's');

                if (!hasAppendedFirstChunk) {
                    hasAppendedFirstChunk = true;
                    onFirstChunkAppended();
                }

                requestNextChunk();
            }
        );

        sourceBuffer.addEventListener(
            'error',
            function () {
                logFail(label + ': SourceBuffer error event for ' + trackName);
            }
        );

        requestNextChunk();
    }

    function playThroughMediaSourceInChunks(label, tracks) {
        if (!MediaSourceType) {
            logFail(label + ': no MediaSource');
            return;
        }

        log('--- ' + label + ' (chunks) --- before: ' + describeVideo());

        const mediaSource = new MediaSourceType();
        var tracksWaitingFirstChunk = tracks.length;
        var tracksStillStreaming = tracks.length;
        var hasStarted = false;

        function endStreamWhenIdle() {
            try {
                mediaSource.endOfStream();
                logOk(label + ': endOfStream OK, duration ' + video.duration);
            } catch (error) {
                setTimeout(endStreamWhenIdle, 300);
            }
        }

        var longestTrackDuration = 0;

        function applyDuration() {
            try {
                mediaSource.duration = longestTrackDuration;
                logOk(label + ': MediaSource duration set to ' + longestTrackDuration + 's');
            } catch (error) {
                setTimeout(applyDuration, 100);
            }
        }

        function onDurationFound(trackDuration) {
            if (trackDuration <= longestTrackDuration) {
                return;
            }

            longestTrackDuration = trackDuration;
            applyDuration();
        }

        function onFirstChunkAppended() {
            tracksWaitingFirstChunk = tracksWaitingFirstChunk - 1;

            if (tracksWaitingFirstChunk === 0) {
                logOk(label + ': first chunks in - calling play()');

                const playResult = video.play();

                if (playResult && playResult.then) {
                    playResult.then(
                        function () {
                            logOk(label + ': play() resolved');
                        },
                        function (error) {
                            logFail(label + ': play() rejected -> ' + error);
                        }
                    );
                }
            }
        }

        function onTrackFinished() {
            tracksStillStreaming = tracksStillStreaming - 1;

            if (tracksStillStreaming === 0) {
                endStreamWhenIdle();
            }
        }

        function onSourceOpen() {
            if (hasStarted) {
                return;
            }

            hasStarted = true;
            logOk(label + ': sourceopen');

            for (var i = 0; i < tracks.length; i++) {
                streamTrackInChunks(label, mediaSource, tracks[i], onDurationFound, onFirstChunkAppended, onTrackFinished);
            }
        }

        mediaSource.addEventListener('sourceopen', onSourceOpen);
        mediaSource.addEventListener('webkitsourceopen', onSourceOpen);

        try {
            video.src = urlApi.createObjectURL(mediaSource);
            log(label + ': MediaSource attached');
        } catch (error) {
            logFail(label + ': attaching MediaSource FAILED -> ' + error);
        }

        video.scrollIntoView();
    }

    // |--------------------------| CSS Experiments |-----------------------------|

    function addStyleOverride(label, cssText) {
        const styleElement = document.createElement('style');

        styleElement.innerHTML = cssText;
        document.head.appendChild(styleElement);

        logOk(label + ': applied - now press D');
    }

    function disableAllStylesheets(label) {
        const styleSheets = document.styleSheets;
        var disabledCount = 0;

        for (var i = 0; i < styleSheets.length; i++) {
            const styleSheet = styleSheets[i];

            styleSheet.disabled = true;
            disabledCount = disabledCount + 1;
        }

        logOk(label + ': ' + disabledCount + ' stylesheets disabled - now press D');
    }

    function removeOtherVideos(label) {
        const allVideos = document.querySelectorAll('video');
        var removedCount = 0;

        for (var i = 0; i < allVideos.length; i++) {
            const otherVideo = allVideos[i];

            if (otherVideo === video) {
                continue;
            }

            otherVideo.pause();
            otherVideo.removeAttribute('src');
            otherVideo.load();
            otherVideo.parentNode.removeChild(otherVideo);

            removedCount = removedCount + 1;
        }

        logOk(label + ': ' + removedCount + ' other videos stopped and removed - now press D');
    }

    // |------------------------------| Start |---------------------------------|

    addButton(
        'I. Sem outros videos',
        function () {
            removeOtherVideos('I');
        }
    );
    addButton(
        'A. MSE combinado (1 arquivo)',
        function () {
            playThroughMediaSource('A', [{ url: combinedFile, type: combinedType }]);
        }
    );
    addButton(
        'B. MSE separado (2 arquivos)',
        function () {
            playThroughMediaSource('B', [{ url: videoOnlyFile, type: videoOnlyType }, { url: audioOnlyFile, type: audioOnlyType }]);
        }
    );
    addButton(
        'C. MSE separado 720p',
        function () {
            playThroughMediaSource('C', [{ url: videoOnly720pFile, type: videoOnly720pType }, { url: audioOnlyFile, type: audioOnlyType }]);
        }
    );
    addButton(
        'D. Video mais longo (em partes)',
        function () {
            playThroughMediaSourceInChunks('D', [{ url: longestMp4boxVideoFile, type: videoOnlyType }, { url: longestMp4boxAudioFile, type: audioOnlyType }]);
        }
    );
    addButton(
        'E. Video 1 via mp4box.js',
        function () {
            playThroughMediaSource('E', [{ url: meleeMp4boxVideoFile, type: videoOnlyType }, { url: meleeMp4boxAudioFile, type: audioOnlyType }]);
        }
    );
    addButton(
        'F. Sem fundo fixo',
        function () {
            addStyleOverride('F', 'body { background-attachment: scroll !important; }');
        }
    );
    addButton(
        'G. Sem sombras/filtros',
        function () {
            addStyleOverride(
                'G',
                '*, *::before, *::after { box-shadow: none !important; filter: none !important; -webkit-filter: none !important; }'
            );
        }
    );
    addButton(
        'H. Sem CSS do site',
        function () {
            disableAllStylesheets('H');
        }
    );
    addButton(
        'Estado do video',
        function () {
            log('state: ' + describeVideo());
        }
    );
    addButton(
        'Ir para o video',
        function () {
            video.scrollIntoView();
        }
    );

    debugPanel.appendChild(debugLog);
    document.body.appendChild(debugPanel);

    if (!video) {
        logFail('No video found');
        return;
    }

    watchVideoEvents();

    log('userAgent: ' + navigator.userAgent);
    log('MediaSource: ' + (window.MediaSource ? 'MediaSource' : (window.WebKitMediaSource ? 'WebKitMediaSource' : 'NONE')));

    if (MediaSourceType && MediaSourceType.isTypeSupported) {
        const types = [combinedType, videoOnlyType, audioOnlyType, videoOnly720pType];

        for (var i = 0; i < types.length; i++) {
            const isSupported = MediaSourceType.isTypeSupported(types[i]);

            (isSupported ? logOk : logFail)('isTypeSupported ' + types[i] + ': ' + isSupported);
        }
    }

    log('initial state: ' + describeVideo());

    setTimeout(
        function () {
            log('state after 5s: ' + describeVideo());
        },
        5000
    );
})();
