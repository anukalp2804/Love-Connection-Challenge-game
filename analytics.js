(function () {
  'use strict';

  var GOATCOUNTER_CODE = 'anukalp6';   // <-- your GoatCounter code goes here, e.g. 'anukalp'

  // Not set up (or an invalid value): do nothing and send nothing anywhere.
  if (!/^[a-z0-9-]{2,}$/i.test(GOATCOUNTER_CODE)) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
