(function () {
    if (window.location.protocol === 'http:' && window.location.hostname === 'kubouchi-office.com') {
        window.location.replace('https://' + window.location.host + window.location.pathname + window.location.search + window.location.hash);
    }
})();
