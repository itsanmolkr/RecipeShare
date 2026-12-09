/**
 * main.js - entry point, loaded last. Draws the shared layout, then the current page.
 */
function refreshPage() {
  if (pages[page]) pages[page]();
}
renderLayout();
refreshPage();
