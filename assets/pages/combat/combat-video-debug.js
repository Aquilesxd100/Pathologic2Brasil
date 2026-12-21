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

    const firearmsMp4boxVideoFile = videosBasePath + 'debug-firearms-step-2-mp4box-video-only.mp4';
    const firearmsMp4boxAudioFile = videosBasePath + 'debug-firearms-step-2-mp4box-audio-only.mp4';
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
        'D. Copia do teste 6 (autoplay)',
        function () {
            playThroughMediaSource('D', [{ url: firearmsMp4boxVideoFile, type: videoOnlyType }, { url: firearmsMp4boxAudioFile, type: audioOnlyType }], true);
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
