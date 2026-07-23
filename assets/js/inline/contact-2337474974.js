
            jQuery(document).ready(function() {
                var text_expand_text = "Read More";
                var text_collapse_text = "Close";
                var text_expand_icon = "3";
                var text_collapse_icon = "2";
                jQuery(".pa-toggle-text").each(function() {
                    jQuery(this).append('<div class="pa-text-expand-button"><span class="pa-text-collapse-button">' + text_expand_text + ' <span class="pa-text-toggle-icon">' + text_expand_icon + '</span></span></div>');
                    jQuery(this).find(".pa-text-collapse-button").on("click", function() {
                        jQuery(this).parent().siblings(".et_pb_text_inner").toggleClass("pa-text-toggle-expanded");
                        if (jQuery(this).parent().siblings(".et_pb_text_inner").hasClass("pa-text-toggle-expanded")) {
                            jQuery(this).html(text_collapse_text + "<span class='pa-text-toggle-icon'>" + text_collapse_icon + "</span>");
                        } else {
                            jQuery(this).html(text_expand_text + "<span class='pa-text-toggle-icon'>" + text_expand_icon + "</span>");
                        }
                    });
                });
            });
        