/// <reference path="pub/jquery.js" />
$(function () {
    $(".ajaxhref a").on("click", function () {
        var bol = 0; //0表示链接地址后面不显示参数，1表示链接地址后面需要显示参数
        if (bol == 0) {
            $(this).siblings().removeClass("sel");
            $(this).addClass("sel");
        }
        else {
            var da = $(this).parent().attr("data");
            var ta = $(this).attr("data");
            window.location = "#" + ajaxurl(da, ta);
        }
        List_Load();
    });
    $(".page2 a").on("click", function () {
        var bol = 1; //0表示链接地址后面不显示参数，1表示链接地址后面需要显示参数
        if (bol == 0) {
            $(".listajax").attr("page", $(this).attr("page"));
        }
        else {
            var ta = $(this).attr("page");
            window.location = "#" + ajaxurl("page", ta);
        }
        List_Load();
    });
})

function ajaxurl(da, ta) {
//把参数用#号链接在URL后面。使JS返回时也能锁定页数与参数
    if (!da) { da = ""; }
    if (!ta) { ta = ""; }
    var url = "";
    var bool = 0;
    var aurl = window.location.href;
    if (aurl.indexOf('#') > 0) {
        aurl = "a&" + aurl.split("#")[1];
        if (aurl.indexOf('&') > 0) {
            var str = aurl.split("&");
            for (i = 1; i < str.length; i++) {
                if (i != 1) {
                    url += "&";
                }
                if (da == str[i].split("=")[0]) {
                    bool = 1;
                    url += da + "=" + ta;
                }
                else {
                    var a= str[i].split("=")[0];
                    var b= str[i].split("=")[1];
                    url += a + "=" + b;
                    if (da == "" && ta == "") {
                        if (a == "page") {
                            $(".listajax").attr("page", b);
                        }
                        else {
                            $(".ajaxhref[data=" + a + "] a").removeClass("sel");
                            $(".ajaxhref[data=" + a + "] a[data=" + b + "]").addClass("sel");
                        }
                    }
                }
            }
        }
    }
    if (bool == 0 && da != "" && ta != "") {
        if (url == "") {
            url += da + "=" + ta;
        }
        else {
            url += "&" + da + "=" + ta;
        }
    }
    return url;
}


function List_Load() {
    $(".listajax").each(function () {
        var pos = ajaxurl(); //调用默认方法，设置默认项
        $this = $(this);
        $this.prev().html($this.prev().attr("nr"));
        var act = $this.attr("act");
        var page = $this.attr("page");
        var con = $this.attr("con");
        var wh = $this.attr("wh");
        var purl = path + "kj/list.aspx?act=" + act + "&page=" + page + "&con=" + con + "&tim=" + new Date().getTime();
        var postdata = "'wh':'" + escape(wh) + "'";
        
        //if (pos.indexOf('&') > 0) {
        //  var str = pos.split("&");
        //  for (i = 0; i < str.length; i++) {
        //     postdata += ",'" + escape(str[i].split("=")[0]) + "':'" + escape(str[i].split("=")[1]) + "'";
        //  }
        //}
        //遍历地址栏获取参数

        $(".ajaxhref .sel").each(function () {
            postdata += ",'" + escape($(this).parent().attr("data")) + "':'" + escape($(this).attr("data")) + "'";
        });

        $.post(purl, eval('({' + postdata + '})'), function (result) {
            var html = result;
            if (html != "") {
                $this.prev().html(html);
            }
        });
    });
}