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

// |-------------------------------| Video Sources |-------------------------------|	

(function () {
    const videos = document.querySelectorAll('video');

    function loadVideoOnPlay(playedVideo) {
        const videoSource = playedVideo.getAttribute('data-src');

        if (playedVideo.getAttribute('src') || !videoSource) {
            return;
        }

        playedVideo.setAttribute('src', videoSource);
        playedVideo.play();
    }

    function watchVideoPlay(video) {
        video.addEventListener(
            'play',
            function () {
                loadVideoOnPlay(video);
            }
        );

        // A video without a src has its controls disabled, so only a click on it reaches the page
        video.addEventListener(
            'click',
            function () {
                loadVideoOnPlay(video);
            }
        );
    }

    for (var i = 0; i < videos.length; i++) {
        const video = videos[i];
        const videoSource = video.getAttribute('data-src');

        if (!videoSource) {
            continue;
        }

        watchVideoPlay(video);

        // The TV freezes with videos whose src is in the HTML, but not when the src is set from here
        video.setAttribute('src', videoSource);
    }
})();

// |----------------------------| Video Blob Fallback |----------------------------|	

(function () {
    const urlApi = window.URL || window.webkitURL;

    if (!urlApi || !urlApi.createObjectURL) {
        return;
    }

    const sourceNotSupportedErrorCode = 4;

    function hasClass(element, className) {
        return (' ' + element.className + ' ').indexOf(' ' + className + ' ') !== -1;
    }

    // The TV's player can't load the video over HTTPS, but the page can, and the player reads the downloaded copy
    function playDownloadedVideo(video, videoUrl) {
        const request = new XMLHttpRequest();

        request.open('GET', videoUrl, true);
        request.responseType = 'blob';

        request.onload = function () {
            if (request.status !== 200 || !request.response || !request.response.size) {
                return;
            }

            video.src = urlApi.createObjectURL(request.response);
            video.play();
        };

        request.send();
    }

    function switchVideoToBlob(video) {
        const isSourceNotSupported = video.error && video.error.code === sourceNotSupportedErrorCode;

        if (!isSourceNotSupported || hasClass(video, 'blob-fallback') || !video.getAttribute('src')) {
            return;
        }

        video.classList.add('blob-fallback');

        const videoUrl = video.getAttribute('src');

        if (!video.paused) {
            playDownloadedVideo(video, videoUrl);
            return;
        }

        // The download only starts on play, so the TV doesn't fetch every video of the page at once
        function onFirstPlay() {
            video.removeEventListener('play', onFirstPlay);
            playDownloadedVideo(video, videoUrl);
        }

        video.addEventListener('play', onFirstPlay);
    }

    function watchVideoForSourceError(video) {
        video.addEventListener(
            'error',
            function () {
                switchVideoToBlob(video);
            }
        );

        // The video may have failed before this script ran
        switchVideoToBlob(video);
    }

    const videos = document.querySelectorAll('video');

    for (var i = 0; i < videos.length; i++) {
        const video = videos[i];

        watchVideoForSourceError(video);
    }
})();