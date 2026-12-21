// |------------------------| 🎬 Video Source On Play 🎬 |--------------------------|

(function () {
    // const urlApi = window.URL || window.webkitURL;
    const videos = document.querySelectorAll('video');

    // function releaseVideo(video) {
        // const videoSource = video.getAttribute('src');

        // if (!videoSource) {
            // return;
        // }

        // video.pause();

        // if (videoSource.indexOf('blob:') === 0 && urlApi && urlApi.revokeObjectURL) {
            // urlApi.revokeObjectURL(videoSource);
        // }

        // video.classList.remove('mse-fallback');
        // video.removeAttribute('src');
        // video.load();
    // }

    // function loadVideoOnPlay(playedVideo) {
        // if (playedVideo.getAttribute('src')) {
            // return;
        // }

        // for (var i = 0; i < videos.length; i++) {
            // const video = videos[i];

            // if (video !== playedVideo) {
                // releaseVideo(video);
            // }
        // }

        // playedVideo.setAttribute('src', playedVideo.getAttribute('data-src'));
        // playedVideo.play();
    // }

    // The TV sets up a media player for every video with a src in the HTML, and the playing one freezes without them
    // function watchVideoPlay(video) {
        // video.addEventListener(
            // 'play',
            // function () {
                // loadVideoOnPlay(video);
            // }
        // );

        // A video without a src has its controls disabled, so only a click on it reaches the page
        // video.addEventListener(
            // 'click',
            // function () {
                // loadVideoOnPlay(video);
            // }
        // );
    // }

    for (var i = 0; i < videos.length; i++) {
        const video = videos[i];

        // watchVideoPlay(video);
        video.setAttribute('src', video.getAttribute('data-src'));
    }
})();

// |---------------------------| 🎬 Video MSE Fallback 🎬 |---------------------------|

// (function () {
    // const MediaSourceType = window.MediaSource || window.WebKitMediaSource;
    // const urlApi = window.URL || window.webkitURL;

    // if (!MediaSourceType || !urlApi || !urlApi.createObjectURL) {
        // return;
    // }

    // const videoTrackMimeType = 'video/mp4; codecs="avc1.640028"';
    // const audioTrackMimeType = 'audio/mp4; codecs="mp4a.40.2"';
    // const sourceNotSupportedErrorCode = 4;
    // const chunkSizeInBytes = 1048576;
    // const maxSecondsBufferedAhead = 20;

    // function hasClass(element, className) {
        // return (' ' + element.className + ' ').indexOf(' ' + className + ' ') !== -1;
    // }

    // function getTrackFileUrl(videoUrl, trackName) {
        // const lastSlashIndex = videoUrl.lastIndexOf('/');
        // const folderUrl = videoUrl.substring(0, lastSlashIndex + 1);
        // const fileName = videoUrl.substring(lastSlashIndex + 1).replace('.mp4', '');

        // return folderUrl + 'mse/' + fileName + '-' + trackName + '.mp4';
    // }

    // function downloadRange(fileUrl, startByte, endByte, onDownloaded) {
        // const request = new XMLHttpRequest();

        // request.open('GET', fileUrl, true);
        // request.responseType = 'arraybuffer';
        // request.setRequestHeader('Range', 'bytes=' + startByte + '-' + endByte);

        // request.onload = function () {
            // const isSuccessStatus = request.status === 206 || request.status === 200;

            // if (!isSuccessStatus || !request.response || !request.response.byteLength) {
                // return;
            // }

            // const contentRange = request.getResponseHeader('Content-Range');
            // const fileTotalBytes =
                // contentRange
                // ? parseInt(contentRange.split('/')[1], 10)
                // : request.response.byteLength;

            // onDownloaded(request.response, fileTotalBytes);
        // };

        // request.send();
    // }

    // function readDurationFromFirstChunk(chunkData) {
        // const bytes = new Uint8Array(chunkData);
        // const dataView = new DataView(chunkData);
        // const searchLimit = Math.min(bytes.length - 40, 4096);

        // for (var i = 0; i < searchLimit; i++) {
            // const isMvhdBox =
                // bytes[i] === 0x6D && bytes[i + 1] === 0x76 && bytes[i + 2] === 0x68 && bytes[i + 3] === 0x64;

            // if (!isMvhdBox) {
                // continue;
            // }

            // const version = bytes[i + 4];
            // const timescale = dataView.getUint32(version === 0 ? i + 16 : i + 24);
            // const duration =
                // version === 0
                // ? dataView.getUint32(i + 20)
                // : dataView.getUint32(i + 28) * 4294967296 + dataView.getUint32(i + 32);

            // return timescale && duration ? duration / timescale : null;
        // }

        // return null;
    // }

    // function getBufferedSecondsAhead(video) {
        // const bufferedRanges = video.buffered;

        // if (!bufferedRanges.length) {
            // return 0;
        // }

        // return bufferedRanges.end(bufferedRanges.length - 1) - video.currentTime;
    // }

    // function appendToSourceBuffer(sourceBuffer, chunkData) {
        // sourceBuffer.appendBuffer
        // ? sourceBuffer.appendBuffer(chunkData)
        // : sourceBuffer.append(new Uint8Array(chunkData));
    // }

    // function streamTrackInChunks(video, mediaSource, track, onDurationFound, onFirstChunkAppended, onTrackFinished) {
        // const sourceBuffer = mediaSource.addSourceBuffer(track.mimeType);

        // var nextByte = 0;
        // var fileTotalBytes = null;
        // var hasAppendedFirstChunk = false;

        // function requestNextChunk() {
            // if (mediaSource.readyState !== 'open') {
                // return;
            // }

            // if (fileTotalBytes !== null && nextByte >= fileTotalBytes) {
                // onTrackFinished();
                // return;
            // }

            // Only keeps a few seconds ahead of playback, so the TV doesn't run out of memory
            // if (getBufferedSecondsAhead(video) > maxSecondsBufferedAhead) {
                // setTimeout(requestNextChunk, 1000);
                // return;
            // }

            // downloadRange(
                // track.fileUrl,
                // nextByte,
                // nextByte + chunkSizeInBytes - 1,
                // function (chunkData, totalBytes) {
                    // if (fileTotalBytes === null) {
                        // const durationInSeconds = readDurationFromFirstChunk(chunkData);

                        // if (durationInSeconds) {
                            // onDurationFound(durationInSeconds);
                        // }
                    // }

                    // if (mediaSource.readyState !== 'open') {
                        // return;
                    // }

                    // fileTotalBytes = totalBytes;
                    // nextByte = nextByte + chunkData.byteLength;

                    // appendToSourceBuffer(sourceBuffer, chunkData);
                // }
            // );
        // }

        // sourceBuffer.addEventListener(
            // 'updateend',
            // function () {
                // if (!hasAppendedFirstChunk) {
                    // hasAppendedFirstChunk = true;
                    // onFirstChunkAppended();
                // }

                // requestNextChunk();
            // }
        // );

        // requestNextChunk();
    // }

    // function switchVideoToMediaSource(video) {
        // const isSourceNotSupported = video.error && video.error.code === sourceNotSupportedErrorCode;

        // if (!isSourceNotSupported || hasClass(video, 'mse-fallback')) {
            // return;
        // }

        // video.classList.add('mse-fallback');

        // const videoUrl = video.getAttribute('src');
        // const mediaSource = new MediaSourceType();

        // Read before the new src is set, which resets paused to true
        // const wasPlayRequested = !video.paused;

        // const tracks = [
            // { fileUrl: getTrackFileUrl(videoUrl, 'video'), mimeType: videoTrackMimeType },
            // { fileUrl: getTrackFileUrl(videoUrl, 'audio'), mimeType: audioTrackMimeType }
        // ];

        // var longestTrackDuration = 0;
        // var tracksWaitingFirstChunk = tracks.length;
        // var tracksStillStreaming = tracks.length;

        // function applyDuration() {
            // try {
                // mediaSource.duration = longestTrackDuration;
            // } catch (error) {
                // setTimeout(applyDuration, 100);
            // }
        // }

        // function onDurationFound(trackDuration) {
            // if (trackDuration <= longestTrackDuration) {
                // return;
            // }

            // longestTrackDuration = trackDuration;
            // applyDuration();
        // }

        // function onFirstChunkAppended() {
            // tracksWaitingFirstChunk = tracksWaitingFirstChunk - 1;

            // if (tracksWaitingFirstChunk === 0) {
                // video.play();
            // }
        // }

        // function endStreamWhenIdle() {
            // try {
                // mediaSource.endOfStream();
            // } catch (error) {
                // setTimeout(endStreamWhenIdle, 300);
            // }
        // }

        // function onTrackFinished() {
            // tracksStillStreaming = tracksStillStreaming - 1;

            // if (tracksStillStreaming === 0) {
                // endStreamWhenIdle();
            // }
        // }

        // The download only starts on play, so the TV doesn't fetch every video of the page at once
        // function startStreaming() {
            // if (mediaSource.readyState !== 'open' || mediaSource.sourceBuffers.length > 0) {
                // return;
            // }

            // for (var i = 0; i < tracks.length; i++) {
                // const track = tracks[i];

                // streamTrackInChunks(video, mediaSource, track, onDurationFound, onFirstChunkAppended, onTrackFinished);
            // }
        // }

        // function onMediaSourceOpen() {
            // if (wasPlayRequested) {
                // startStreaming();
            // }
        // }

        // video.addEventListener('play', startStreaming);
        // mediaSource.addEventListener('sourceopen', onMediaSourceOpen);
        // mediaSource.addEventListener('webkitsourceopen', onMediaSourceOpen);

        // video.src = urlApi.createObjectURL(mediaSource);
    // }

    // function watchVideoForSourceError(video) {
        // video.addEventListener(
            // 'error',
            // function () {
                // switchVideoToMediaSource(video);
            // }
        // );

        // The video may have failed before this script ran
        // switchVideoToMediaSource(video);
    // }

    // const videos = document.querySelectorAll('video');

    // for (var i = 0; i < videos.length; i++) {
        // const video = videos[i];

        // watchVideoForSourceError(video);
    // }
// })();
