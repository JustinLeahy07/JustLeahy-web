// Visitor counts for justleahy.com, through GoatCounter (https://www.goatcounter.com).
// SITE_CODE is the account name chosen at sign-up: the first part of SITE_CODE.goatcounter.com.
// Every page loads this file, so this is the only place it needs to change.
(function () {
  var SITE_CODE = "justleahy";

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.setAttribute("data-goatcounter", "https://" + SITE_CODE + ".goatcounter.com/count");
  document.head.appendChild(script);
})();
