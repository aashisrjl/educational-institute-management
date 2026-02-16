String getRecaptchaHtmlData(String siteKey) {
  return """
  <!DOCTYPE html>
<html>

<head>
    <title>reCAPTCHA</title>
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=yes">
    <script src="https://www.google.com/recaptcha/api.js" async defer></script>
</head>

<body style='background-color: rgba(255,255,255,0.5);'>
  <div style="margin: auto;
  text-align: center;
  height: 100vh;
  padding: 60px;">
    <form action="?" method="POST" style="width: 100%;">
      <div class="g-recaptcha" data-sitekey="$siteKey" data-callback="captchaCallback">
      </div>

    </form>
  </div>
  <script>
    function captchaCallback(response) {
      //console.log(response);
      if (typeof Captcha !== "undefined") {
        Captcha.postMessage(response);
      }
    }
  </script>
</body>

</html>
  """;
}
