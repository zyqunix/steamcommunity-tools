// ==UserScript==
// @name         Steamcommunity Tools
// @namespace    http://tampermonkey.net/
// @version      2025-11-10
// @description  various tools to help with steamcommunity.com links
// @author       zyqunix
// @match        *://*steamcommunity.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=steamcommunity.com
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    function removeNSFW() {
        document.querySelectorAll('.has_adult_content').forEach(el => el.classList.remove('has_adult_content'));
    }

    function redirectExternal() {
        const link = document.querySelector('#proceedButton');
        if (link) window.location.replace(link.href);
    }

    if (window.location.href.includes('https://steamcommunity.com/linkfilter/?')) {
        redirectExternal();
    }

    removeNSFW();
})();
