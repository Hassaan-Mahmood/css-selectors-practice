// CSS Selectors Practice
// Each button outlines the elements matched by one selector type.

var buttons = document.querySelectorAll('.try-btn');
var status = document.getElementById('status');
var activeButton = null;

function clearSpotlight() {
  var lit = document.querySelectorAll('.spotlight');
  for (var i = 0; i < lit.length; i++) {
    lit[i].classList.remove('spotlight');
  }
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove('active');
  }
  activeButton = null;
}

buttons.forEach(function (button) {
  button.addEventListener('click', function () {
    var selector = button.getAttribute('data-selector');

    // Clicking the same button again turns the outline off.
    if (activeButton === button) {
      clearSpotlight();
      status.textContent = 'Tip: try a button to see which elements each selector matches.';
      return;
    }

    clearSpotlight();

    var matches = document.querySelectorAll(selector);
    matches.forEach(function (element) {
      element.classList.add('spotlight');
    });

    button.classList.add('active');
    activeButton = button;
    status.textContent =
      'Selector "' + selector + '" matches ' + matches.length +
      (matches.length === 1 ? ' element' : ' elements') + ' on this page.';
  });
});
