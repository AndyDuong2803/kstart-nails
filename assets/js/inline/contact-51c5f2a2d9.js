
            $(document).ready(function() {

                var now = new Date().getTime();
                var setupTime = localStorage.getItem('setupTime');
                if (setupTime == null) {
                    localStorage.setItem('setupTime', now)
                } else {
                    // to clear the localStorage after 2 hour
                    if (now - setupTime > 2 * 60 * 60 * 1000) {
                        localStorage.clear()
                        localStorage.setItem('setupTime', now);
                    }
                }

                // replace logo review
                var newUrl = "";
                var results = new RegExp('[\?&]logoreview=([^&#]*)').exec(window.location.href);

                if (results == null) {
                    var value = localStorage.getItem("urllogo");
                    if (value) {
                        newUrl = value;
                    }
                } else {
                    newUrl = decodeURIComponent(results[1]);
                    localStorage.setItem("urllogo", newUrl);
                    window.location.href = "/";
                }

                if (newUrl !== null && newUrl !== undefined && newUrl !== "") {
                    $("#id_logo").find('img:first').attr("src", newUrl);
                    $("#id_logo").find('img:first').attr("srcset", newUrl);
                }
            });
        