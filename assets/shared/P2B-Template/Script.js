// |------------------------------| Language Change |------------------------------|	

function changePageLanguageTo(codeLanguageToSwitchTo) {
    const currentPageLanguageCode = getCurrentPageLanguageCode();

    if (currentPageLanguageCode === codeLanguageToSwitchTo) return;

    const currentPageQueries = window.location.search;

    const currentUrl = 
        window.location.href
            .replace(currentPageQueries, '') // Remove queries to prevent bugs
            .replace('index.html', ''); // Remove index.html to prevent bugs

    const currentPageName = currentUrl.split('/').pop().replace('.html', ''); // https://aquilesxd100.github.io/Pathologic2Brasil/en/results.html

    const currentPage = 
        registeredPagesList.filter(
            function (page) {
                return page.name === currentPageName;
            }
        )[0];

    const pageToSwitchTo = 
        registeredPagesList.filter(
            function (page) {
                return (
                    currentPage != null
                    && page.type === currentPage.type
                    && page.languageCode === codeLanguageToSwitchTo
                );
            }
        )[0];           

    const isHomePage = !currentPage;

    const baseUrlEndIndex =
        currentPageLanguageCode === LanguageEnum.PortugueseBR // The Portuguese version doesn't include a language code in the URL
        ? 
            isHomePage 
            ? currentUrl.length - 1
            : currentUrl.indexOf('/' + currentPage.name) 
        : currentUrl.indexOf('/' + currentPageLanguageCode.toLowerCase());

    // Creation of Url to Redirect

    const baseUrl = currentUrl.substring(0, baseUrlEndIndex);

    const languageCodeUrlSegment = 
        codeLanguageToSwitchTo === LanguageEnum.PortugueseBR
        ? ''
        : '/' + codeLanguageToSwitchTo.toLowerCase();

    const pageUrlSegment = 
        isHomePage
        ? ''
        : '/' + pageToSwitchTo.name + '.html';

    const queriesUrlSegment = 
        currentPageQueries !== ''
        ? 
            codeLanguageToSwitchTo === LanguageEnum.PortugueseBR
            ? currentPageQueries.replace('search', 'pesquisa')
            : currentPageQueries.replace('pesquisa', 'search')
        : '';
    
    const urlToRedirect = 
        (baseUrl + languageCodeUrlSegment + pageUrlSegment + queriesUrlSegment);

    window.location.href = urlToRedirect;
};

// |------------------------------| Top Bar Mobile |-----------------------------|	

(function () {
    const mainHeader = document.getElementById('main-header');
    const topBarMobile = document.getElementById('top-bar-mobile');
    
    function updateTopBarMobilePosition() {
        const topBarPosition = 
            mainHeader.offsetHeight - getComputedStyle(topBarMobile).marginTop.replace('px', '') - topBarMobile.offsetHeight;
        
        const hasUserScrolledPastTopBar = window.pageYOffset >= topBarPosition;   

        hasUserScrolledPastTopBar
        ? mainHeader.classList.add('top-bar-mobile-fixed')
        : mainHeader.classList.remove('top-bar-mobile-fixed');
    }

    var isMobileScreen = getIsMobileScreen();
    if (isMobileScreen) {
        window.addEventListener('scroll', updateTopBarMobilePosition, { passive: true });

        updateTopBarMobilePosition();
    }

    window.addEventListener('resize', function () {
        isMobileScreen = getIsMobileScreen();

        isMobileScreen
        ? window.addEventListener('scroll', updateTopBarMobilePosition, { passive: true })
        : window.removeEventListener('scroll', updateTopBarMobilePosition);

        if (isMobileScreen) {
            window.addEventListener('scroll', updateTopBarMobilePosition, { passive: true }); // It doesn't accumulate listeners
            updateTopBarMobilePosition();
        } else {
            window.removeEventListener('scroll', updateTopBarMobilePosition, { passive: true });
        }
    })
})();

// |-------------------------------| Menu Mobile |-------------------------------|	

function openMenuMobile(openMenuMobileButton) {
    const menuMobileWrapper = document.getElementById('menu-mobile-wrapper');

    // Animate the Close Button and the Wrapper through this class
    menuMobileWrapper.classList.add('menu-mobile-open'); 
        
    animateElementClick(openMenuMobileButton, 'open-menu-mobile-button-click-animation');
};

function closeMenuMobile() {
    const menuMobileWrapper = document.getElementById('menu-mobile-wrapper');

    // Animate the Close Button and the Wrapper through this class
    menuMobileWrapper.classList.remove('menu-mobile-open');
};

function showHideMoreOptionsMenuMobile(showHideButton) {
    const isMoreOptionsMenuOpen = 
        showHideButton.classList.contains('more-mobile-menu-open');

    isMoreOptionsMenuOpen
    ? showHideButton.classList.remove('more-mobile-menu-open')
    : showHideButton.classList.add('more-mobile-menu-open');

    animateElementClick(showHideButton, 'navigation-button-mobile-click-animation')    
};

// |------------------------------| Search System |------------------------------|	

function showHideDesktopSearchBar() {
    const isSearchBarClosed = document.querySelector('.search-bar-closed') !== null;

    const searchBarWrapper = document.getElementById('search-bar-wrapper-desktop');

    if (isSearchBarClosed) {
        searchBarWrapper.classList.remove('search-bar-closed');
    } else {
        const searchInput = document.querySelector('#search-input-desktop');
        searchInput.value = '';

        searchBarWrapper.classList.add('search-bar-closed');
    }
};

(function () {
    const currentPageLanguageCode = getCurrentPageLanguageCode();

    const searchInputDesktop = document.querySelector('#search-input-desktop');
    const searchInputMobile = document.querySelector('#search-input-mobile');   
    
    // Fill the search inputs values with the search param
    const searchQueryValue = 
        window.location.search.replace(
            (currentPageLanguageCode == LanguageEnum.PortugueseBR ? '?pesquisa=' : '?search='), 
            ''
        );

    if (searchQueryValue.length) {
        const searchBarWrapper = document.getElementById('search-bar-wrapper-desktop'); 

        // Open the search bar without triggering the transition
        searchBarWrapper.classList.add('disable-transition');
        searchBarWrapper.classList.remove('search-bar-closed');  

        forceElementStylesUpdate(searchBarWrapper);
        
        searchBarWrapper.classList.remove('disable-transition');

        // Set the search input values
        searchInputDesktop.value = searchQueryValue;
        searchInputMobile.value = searchQueryValue;        
    }  

    // Ensure both inputs have the same value
    
    searchInputDesktop.addEventListener('input', function (event) {
        searchInputMobile.value = event.target.value;
    });

    searchInputMobile.addEventListener('input', function (event) {
        searchInputDesktop.value = event.target.value;
    });

    const searchForms = document.querySelectorAll(
        'form#search-wrapper-desktop, form#search-wrapper-mobile'
    );

    for (var i = 0; i < searchForms.length; i++) {
        // Save both input values as lowercase
        searchForms[i].addEventListener('submit', function (event) {
            searchInputDesktop.value = searchInputDesktop.value.toLowerCase();
            searchInputMobile.value = searchInputMobile.value.toLowerCase();
        });
    }      
})();

function search(event) {
    const isDesktopScreen = !getIsMobileScreen();

    // The desktop search button shouldn't work when it's closed
    const isDesktopAndSearchBarIsClosed = 
        isDesktopScreen
        && document.querySelector('.search-bar-closed') !== null;

    if (!isDesktopAndSearchBarIsClosed) {
        isDesktopScreen
        ? animateElementClick(event.currentTarget, 'search-button-desktop-click-animation')
        : animateElementClick(event.currentTarget, 'search-button-mobile-click-animation');       
    }    

    const searchInput = event.currentTarget.parentElement.querySelector('input');
    const isInputEmpty = !searchInput.value.trim().length;

    if (isDesktopAndSearchBarIsClosed || isInputEmpty) {
        event.preventDefault();
    }
};

// |--------------------------| Privacy Notice Modal |---------------------------|

(function () {
    if (!localStorage.getItem('userReceivedPrivacyNotice')) {
        const privacyNoticeModalDiv = document.getElementById('privacy-notice-modal');

        privacyNoticeModalDiv.classList.remove('hide');
      
        forceElementStylesUpdate(privacyNoticeModalDiv);

        privacyNoticeModalDiv.classList.add('show-privacy-notice');       
    }
})();

function closePrivacyModal() {
    localStorage.setItem('userReceivedPrivacyNotice', 'True');

    const privacyNoticeModalDiv = document.getElementById('privacy-notice-modal');

    privacyNoticeModalDiv.classList.remove('show-privacy-notice');

    setTimeout(
        function() {
            privacyNoticeModalDiv.classList.add('hide');
        }, 
        800
    );
};

// |----------------------| Old TVs Video Freeze Workaround |----------------------|	

// All videos start with an empty src that is filled here. This is a workaround for a bug in older TVs.
(function () {
    const videos = document.querySelectorAll('video');

    for (var i = 0; i < videos.length; i++) {
        const video = videos[i];
        const videoSource = video.getAttribute('data-src');

        if (!videoSource) {
            continue;
        }

        video.setAttribute('src', videoSource);
    }
})();

// |---------------------------| Old TVs MSE Fallback |----------------------------|	

// Old TVs may not play videos under normal circumstances. It is suspected that GitHub enforces HTTPS, which is not supported by some of these devices.
// This fallback retrieves the video using XMLHttpRequests and splits it into chunks to prevent older TVs from overloading
(function () {
    const mediaSourceType = window.MediaSource || window.WebKitMediaSource;
    const urlApi = window.URL || window.webkitURL;

    if (!mediaSourceType || !urlApi || !urlApi.createObjectURL) {
        return;
    }

    function getTrackFileUrl(videoUrl, trackType) {
        const lastSlashIndex = videoUrl.lastIndexOf('/');

        const folderUrl = videoUrl.substring(0, lastSlashIndex + 1);
        const fileName = videoUrl.substring(lastSlashIndex + 1).replace('.mp4', '');

        return folderUrl + 'mse/' + fileName + '-' + trackType + '.mp4';
    }

    function downloadRange(fileUrl, startByte, endByte, onDownloaded) {
        const request = new XMLHttpRequest();

        request.open('GET', fileUrl, true);
        request.responseType = 'arraybuffer';
        request.setRequestHeader('Range', 'bytes=' + startByte + '-' + endByte);

        request.onload = function () {
            const isSuccessStatus = request.status === 206 || request.status === 200;

            if (!isSuccessStatus || !request.response || !request.response.byteLength) {
                return;
            }

            // Some servers don't support Range requests and return the whole file instead of a part of it,
            // which changes how he obtain the file's total size
            const contentRange = request.getResponseHeader('Content-Range');
            const fileTotalBytes =
                contentRange
                ? Number(contentRange.split('/')[1], 10)
                : request.response.byteLength;

            onDownloaded(request.response, fileTotalBytes);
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
            const timescale = dataView.getUint32(version === 0 ? i + 16 : i + 24);
            const duration =
                version === 0
                ? dataView.getUint32(i + 20)
                : dataView.getUint32(i + 28) * 4294967296 + dataView.getUint32(i + 32);

            return timescale && duration ? duration / timescale : null;
        }

        return null;
    }

    function getBufferedSecondsAhead(video) {
        const bufferedRanges = video.buffered;

        if (!bufferedRanges.length) {
            return 0;
        }

        return bufferedRanges.end(bufferedRanges.length - 1) - video.currentTime;
    }

    function appendToSourceBuffer(sourceBuffer, chunkData) {
        sourceBuffer.appendBuffer
        ? sourceBuffer.appendBuffer(chunkData)
        : sourceBuffer.append(new Uint8Array(chunkData));
    }

    function streamTrackInChunks(video, mediaSource, track, onFirstChunkAppended, onTrackFinished) {
        const sourceBuffer = mediaSource.addSourceBuffer(track.mimeType);

        var nextByte = 0;
        var fileTotalBytes = null;
        var hasAppendedFirstChunk = false;

        function requestNextChunk() {
            if (mediaSource.readyState !== 'open') {
                return;
            }

            if (fileTotalBytes !== null && nextByte >= fileTotalBytes) {
                onTrackFinished();
                return;
            }

            const maxSecondsBufferedAhead = 20;            

            // Only keeps a few seconds ahead of playback, so the TV doesn't run out of memory
            if (getBufferedSecondsAhead(video) > maxSecondsBufferedAhead) {
                setTimeout(requestNextChunk, 1000);
                return;
            }

            const chunkSizeInMegabytes = 1;
            const chunkSizeInBytes = chunkSizeInMegabytes * 1024 * 1024;            

            downloadRange(
                track.fileUrl,
                nextByte,
                nextByte + chunkSizeInBytes - 1,
                function (chunkData, totalBytes) {
                    if (fileTotalBytes === null) {
                        track.duration = readDurationFromFirstChunk(chunkData);
                    }

                    if (mediaSource.readyState !== 'open') {
                        return;
                    }

                    fileTotalBytes = totalBytes;
                    nextByte = nextByte + chunkData.byteLength;

                    appendToSourceBuffer(sourceBuffer, chunkData);
                }
            );
        }

        sourceBuffer.addEventListener(
            'updateend',
            function () {
                if (!hasAppendedFirstChunk) {
                    hasAppendedFirstChunk = true;
                    onFirstChunkAppended();
                }

                requestNextChunk();
            }
        );

        requestNextChunk();
    }    

    function convertVideoToMSEPlayer(video) {
        const videoUrl = video.getAttribute('src');
        const mediaSource = new mediaSourceType();

        // The video is split into two tracks, one for the image and other for the audio
        const tracks = [
            { fileUrl: getTrackFileUrl(videoUrl, 'video'), mimeType: 'video/mp4; codecs="avc1.640028"' },
            { fileUrl: getTrackFileUrl(videoUrl, 'audio'), mimeType: 'audio/mp4; codecs="mp4a.40.2"' }
        ];

        var tracksWaitingFirstChunk = tracks.length;
        var tracksStillStreaming = tracks.length;

        function getUpdatingSourceBuffer() {
            for (var i = 0; i < mediaSource.sourceBuffers.length; i++) {
                const sourceBuffer = mediaSource.sourceBuffers[i];

                if (sourceBuffer.updating) {
                    return sourceBuffer;
                }
            }

            return null;
        }

        function onSourceBufferIdle(event) {
            const sourceBuffer = event.target;

            sourceBuffer.removeEventListener('updateend', onSourceBufferIdle);
            applyDurationWhenIdle();
        }

        // The duration can't be changed while a track is still appending a chunk
        function applyDurationWhenIdle() {
            if (mediaSource.readyState !== 'open') {
                return;
            }

            const updatingSourceBuffer = getUpdatingSourceBuffer();

            if (updatingSourceBuffer) {
                updatingSourceBuffer.addEventListener('updateend', onSourceBufferIdle);
                return;
            }

            // The browser already knows the duration when a track is fully loaded, and refuses a shorter one
            const videoTrack = tracks[0];

            if (videoTrack.duration > mediaSource.duration) {
                mediaSource.duration = videoTrack.duration;
            }
        }

        function onFirstChunkAppended() {
            tracksWaitingFirstChunk = tracksWaitingFirstChunk - 1;

            if (tracksWaitingFirstChunk === 0) {
                applyDurationWhenIdle();
                video.play();
            }
        }

        function endStreamWhenIdle() {
            try {
                mediaSource.endOfStream();
            } catch (error) {
                setTimeout(endStreamWhenIdle, 300);
            }
        }

        function onTrackFinished() {
            tracksStillStreaming = tracksStillStreaming - 1;

            if (tracksStillStreaming === 0) {
                endStreamWhenIdle();
            }
        }

        // The download only starts on play, so the TV doesn't fetch every video of the page at once
        function startStreaming() {
            if (mediaSource.readyState !== 'open' || mediaSource.sourceBuffers.length > 0) {
                return;
            }

            for (var i = 0; i < tracks.length; i++) {
                const track = tracks[i];

                streamTrackInChunks(video, mediaSource, track, onFirstChunkAppended, onTrackFinished);
            }
        }

        // Read before the new src is set, which resets paused to true
        const wasPlayRequested = !video.paused;

        function onMediaSourceOpen() {
            if (wasPlayRequested) {
                startStreaming();
            }
        }

        video.addEventListener('play', startStreaming);
        mediaSource.addEventListener('sourceopen', onMediaSourceOpen);
        mediaSource.addEventListener('webkitsourceopen', onMediaSourceOpen);

        video.src = urlApi.createObjectURL(mediaSource);
    }

    const sourceNotSupportedErrorCode = 4;
    const videos = document.querySelectorAll('video');

    for (var i = 0; i < videos.length; i++) {
        // Watches for video errors, to activate the fallback when the browser can't play the source normally (as happens on some old TVs)
        videos[i].addEventListener(
            'error',
            function (event) {
                const video = event.currentTarget;

                const isSourceNotSupportedError =
                    video.error && video.error.code === sourceNotSupportedErrorCode;

                const isAlreadyMSEPlayer = video.getAttribute('src').indexOf('blob:') === 0;

                // Runs once per video, when its source fails to load
                if (isSourceNotSupportedError && !isAlreadyMSEPlayer) {
                    convertVideoToMSEPlayer(video);
                }
            }
        );
    }
})();