/// <reference path="jquery.js" />
function gundong() {
    $(".gundong").each(function () {
        $gundong = $(this).find(".gd");
        if (!$gundong.attr("stop")) {
            $gundong.attr("stop", "ok");
            var shu = $gundong.attr("shu");
            var w = $(".gdli", $gundong).outerWidth(true);
            if ($(".gdbox", $gundong).css("left") == "auto") {
                $gundong.height($gundong.height());
                var html = $(".gdbox", $gundong).html();
                $(".gdbox", $gundong).prepend(html);
                $(".gdbox", $gundong).append(html);
                var shu2 = $(".gdli", $gundong).length;
                $(".gdbox", $gundong).css({ "width": shu2 * w, "position": "absolute", "top": 0, "left": -shu2 * w / 3 });
            }
            var left = parseInt($(".gdbox", $gundong).css("left"));
            for (var i = 0; i < shu; i++) {
                $(".gdli", $gundong).eq(0).remove().appendTo($(".gdbox", $gundong));
            }
            var left2 = left + w * shu;
            $(".gdbox", $gundong).css({ "left": left2 });
            $(".gdbox", $gundong).stop().animate({ 'left': left }, 1000, function () { $gundong.removeAttr("stop"); });
        }
    })
};

function GDload() {
    $(".gundong").each(function () {
        var html = $(this).html();
        var shu = $(this).attr("shu");
        $(this).html("<div class='gd' shu='" + shu + "'><div class='gdbox'>" + html + "</div></div><span class='prevSpan' onclick='prevSpan(this)'></span><span class='nextSpan' onclick='nextSpan(this)'></span>");
    })
};

function prevSpan(obj) {
    $gundong = $(obj).parent().find(".gd");
    if (!$gundong.attr("stop")) {
        $gundong.attr("stop", "ok");
        var shu = $gundong.attr("shu");
        var w = $(".gdli", $gundong).outerWidth(true);
        if ($(".gdbox", $gundong).css("left") == "auto") {
            $gundong.height($gundong.height());
            var html = $(".gdbox", $gundong).html();
            $(".gdbox", $gundong).prepend(html);
            $(".gdbox", $gundong).append(html);
            var shu2 = $(".gdli", $gundong).length;
            $(".gdbox", $gundong).css({ "width": shu2 * w, "position": "absolute", "top": 0, "left": -shu2 * w / 3 });
        }
        var left = parseInt($(".gdbox", $gundong).css("left"));
        for (var i = 0; i < shu; i++) {
            $(".gdli", $gundong).last().remove().prependTo($(".gdbox", $gundong));
        }
        var left2 = left - w * shu;
        $(".gdbox", $gundong).css({ "left": left2 });
        $(".gdbox", $gundong).stop().animate({ 'left': left }, 1000, function () { $gundong.removeAttr("stop"); });
    }
};
function nextSpan(obj) {
    $gundong = $(obj).parent().find(".gd");
    if (!$gundong.attr("stop")) {
        $gundong.attr("stop", "ok");
        var shu = $gundong.attr("shu");
        var w = $(".gdli", $gundong).outerWidth(true);
        if ($(".gdbox", $gundong).css("left") == "auto") {
            $gundong.height($gundong.height());
            var html = $(".gdbox", $gundong).html();
            $(".gdbox", $gundong).prepend(html);
            $(".gdbox", $gundong).append(html);
            var shu2 = $(".gdli", $gundong).length;
            $(".gdbox", $gundong).css({ "width": shu2 * w, "position": "absolute", "top": 0, "left": -shu2 * w / 3 });
        }
        var left = parseInt($(".gdbox", $gundong).css("left"));
        for (var i = 0; i < shu; i++) {
            $(".gdli", $gundong).eq(0).remove().appendTo($(".gdbox", $gundong));
        }
        var left2 = left + w * shu;
        $(".gdbox", $gundong).css({ "left": left2 });
        $(".gdbox", $gundong).stop().animate({ 'left': left }, 1000, function () { $gundong.removeAttr("stop"); });
    }
};

$(function () {
    GDload();
    window.setInterval('gundong()', 5000);
})