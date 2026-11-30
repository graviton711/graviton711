// ==UserScript==
// @name         graviton711 · animated avatar
// @namespace    https://github.com/graviton711
// @version      1.0.0
// @description  Swap the GitHub avatar with the animated autumn frame wherever github.com shows it
// @author       graviton711
// @match        https://github.com/*
// @run-at       document-idle
// @grant        none
// @license      MIT
// ==/UserScript==

/*
 * GitHub re-encodes every uploaded avatar to a single-frame PNG, so the real
 * avatar cannot animate server-side. This script only swaps the <img> in the
 * DOM after the page renders, which is why it animates for whoever installs it
 * and nobody else.
 */

(function () {
  'use strict';

  var ID = '87570779';
  var GIF = 'https://raw.githubusercontent.com/graviton711/graviton711/main/assets/avatar.gif';

  function isMine(img) {
    return (img.src && img.src.indexOf(ID) !== -1) ||
           (img.srcset && img.srcset.indexOf(ID) !== -1);
  }

  function paint(img) {
    if (img.dataset.animPfp || !isMine(img)) return;
    img.dataset.animPfp = '1';
    img.removeAttribute('srcset');
    img.src = GIF;
  }

  function sweep(root) {
    if (root.nodeType === 1 && root.tagName === 'IMG') paint(root);
    if (root.querySelectorAll) root.querySelectorAll('img').forEach(paint);
  }

  sweep(document);
  new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      var added = muts[i].addedNodes;
      for (var j = 0; j < added.length; j++) sweep(added[j]);
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
