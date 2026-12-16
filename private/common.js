/*自定义提示框样式加载*/
var altstyle='<style>' +
'.hide{display: none!important;}' +
'.mask{position: fixed;width: 100%;height: 100%;left: 0;top: 0;bottom: 0; background:#000000;filter:alpha(opacity=50); -moz-opacity:0.5; -khtml-opacity: 0.5;opacity: 0.5;z-index: 99999;}' +
'.c-float-modePop{text-align: center;background-color: #FAFAFC;}' +
'.c-float-modePop .warnMsg{padding: 20px 10px 10px 10px;color: #fff}' +
'.c-float-modePop .doBtn{width: 100%;margin: 0 auto;}' +
'.c-float-modePop button{padding: 6px 9px 6px 9px;color: #949494;border: 0;}' +
'.c-float-shade{width: 100%;display: block;position: absolute;z-index: 9999;background-color: #000;opacity: .5;top: 0;left: 0}' +
'.c-float-shade.hide{display: none}' +
'.c-float-popWrap{width: 85%;z-index: 999999;position: fixed;border-radius: 3px;overflow: ;}' +
'.c-float-popWrap .c-float-modePop{overflow: hidden;border-radius: 6px;}' +
'.c-float-popWrap .c-float-modePop .warnMsg{padding: 0.8em 0 0.8em;font-size: 15px;color: #333;}' +
'.c-float-popWrap .c-float-modePop .content{padding: 0 20px;font-size: 14px;color: #888;word-wrap: break-word;word-break: break-all;text-align: left;}' +
'.c-float-popWrap .c-float-modePop .doBtn{width: 100%;margin-top: 15px;position: relative;}' +
'.c-float-popWrap .c-float-modePop .doBtn:after{content: " ";position: absolute;left: 0;top: 0;width: 100%;height: 1px;border-top: 1px solid #D5D5D6;color: #D5D5D6;-webkit-transform-origin: 0 0;transform-origin: 0 0;-webkit-transform: scaleY(0.5);transform: scaleY(0.5);}' +
'.c-float-popWrap .c-float-modePop button{background-color: #FAFAFC;width: 50%;height: 42px;line-height: 42px;color: #444;font-size: 17px;border: 0;padding: 0;}' +
'.c-float-popWrap .c-float-modePop button.ok{color: #0BB20C;}' +
'.c-float-popWrap .c-float-modePop button.cancel{position: relative;}' +
'.c-float-popWrap .c-float-modePop button.cancel:after{content: " ";position: absolute;right: -1px;top: 0;width: 1px;height: 100%;border-left: 1px solid #D5D5D6;color: #D5D5D6;-webkit-transform-origin: 0 0;transform-origin: 0 0;-webkit-transform: scaleX(0.5);transform: scaleX(0.5);}' +
'.c-float-popWrap.hide{display: none;-webkit-box-shadow: none}' +
'.c-float-popWrap.show{display: block;}' +
'.c-float-popWrap.msgMode .c-float-modePop .content,.c-float-popWrap.msgMode .c-float-modePop .doBtn{display: none}' +
'.c-float-popWrap.alertMode .c-float-modePop .doBtn .cancel{display: none}' +
'.c-float-popWrap.confirmMode .c-float-modePop .content, .c-float-popWrap.confirmMode .c-float-modePop .doBtn{display: block}' +
'.confirm_input{border: 1px solid #D5D5D6;padding: 10px;width: 70%;}' +
'.weui_mask_transparent{position: fixed;z-index: -1;width: 100%;height: 100%;top: 0;left: 0; background:#000000;filter:alpha(opacity=50); -moz-opacity:0.5; -khtml-opacity: 0.5;opacity: 0.5;}' +
'.cx_mask_transparent{position: fixed;z-index: -1;width: 100%;height: 100%;top: 0;left: 0;background: rgba(255, 255, 255, 0.1);}' +
'.web_toast{position: fixed;margin: 0 10px; line-height:34px; width:300px;z-index: 999999;display: none;display: block;padding: 10px;color: #FFFFFF;background: rgba(0, 0, 0, 0.7);font-size:14px;text-align: center;border-radius: 4px;}' +
'</style>'
$("head").append(altstyle);
function compareVersion(c, d) { c = c.toString().split("."); d = d.toString().split("."); for (var e = 0; e < c.length || e < d.length; e++) { var b = parseInt(c[e], 10), h = parseInt(d[e], 10); window.isNaN(b) && (b = 0); window.isNaN(h) && (h = 0); if (b < h) return -1; if (b > h) return 1 } return 0 } function callback(c, d) { var e = navigator.userAgent, b = /Android/i.test(e), e = e.match(/(?:OS|Android)[\/\s](\d+[._]\d+(?:[._]\d+)?)/i); b && 0 > compareVersion(e, "2.4.0") ? setTimeout(function () { c && c(d) }, 1) : c && c(d) } (function (c) { if (void 0 == window.define) { var d = {}, e = d.exports = {}; c(null, e, d); window.popTipShow = window.notification = d.exports } else define(c) })(function (c, d, e) { function b(a) { this._options = h.extend({ mode: "msg", text: "\u7f51\u9875\u63d0\u793a", useTap: !1 }, a || {}); this._init() } var h = $, p = h(window), g = h('<div class="c-float-popWrap msgMode hide"><div class="weui_mask_transparent"></div><div class="c-float-modePop"><div class="warnMsg"></div><div class="content"></div><div class="doBtn"><button class="cancel">\u53d6\u6d88</button><button class="ok">\u786e\u5b9a</button></div></div></div>'), t = g.find(".warnMsg"), u = g.find(".content"), l = g.find(".doBtn .ok"), q = g.find(".doBtn .cancel"), r = !1, k; h.extend(b.prototype, { _init: function () { var a = this, f = a._options, b = f.mode, c = f.text, d = f.content, e = f.callback, k = f.background, m = f.btns, f = f.useTap ? "tap" : "click", n = g.attr("class"), n = n.replace(/(msg|alert|confirm)Mode/i, b + "Mode"); g.attr("class", n); k && g.css("background", k); c && t.html(c); d && u.html(d); m && l.html(m[0]); m && q.html(m[1]); "alert" == b ? l.css("width", "100%") : l.css("width", ""); l.off(f).on(f, function (f) { e.call(a, f, !0) }); q.off(f).on(f, function (f) { e.call(a, f, !1) }); r || (r = !0, h("body").append(g), p.on("resize", function () { a._pos() })) }, _pos: function () { 680 < p.width() ? g.width(300) : g.css("width", ""); var a = document, f = a.documentElement, b = a.body, c, d, e; this.isHide() || (a = b.scrollTop, b = b.scrollLeft, c = f.clientWidth, f = f.clientHeight, d = g.width(), e = g.height(), g.css({ top:/* a + */(f - e) / 2, left: b + (c - d) / 2 })) }, isShow: function () { return g.hasClass("show") }, isHide: function () { return g.hasClass("hide") }, _cbShow: function () { var a = this._options.onShow; g.css("opacity", "1").addClass("show"); a && a.call(this) }, show: function () { var a = this; k && (clearTimeout(k), k = void 0); a.isShow() ? a._cbShow() : (g.css("opacity", "0").removeClass("hide"), a._pos(), setTimeout(function () { a._cbShow() }, 300), setTimeout(function () { g.animate({ opacity: "1" }, 300, "linear") }, 1)) }, _cbHide: function () { var a = this._options.onHide; g.css("opacity", "0").addClass("hide"); a && a.call(this) }, hide: function () { var a = this; a.isHide() ? a._cbHide() : (g.css("opacity", "1").removeClass("show"), setTimeout(function () { a._cbHide() }, 300), setTimeout(function () { g.animate({ opacity: "0" }, 300, "linear", function () { g.fadeOut() }) }, 1)) }, flash: function (a) { var b = this; opt = b._options; opt.onShow = function () { k = setTimeout(function () { k && b.hide() }, a) }; b.show() } }); e.exports = new function () { this.simple = function (a, f, c) { 2 == arguments.length && "number" == typeof arguments[1] && (c = arguments[1], f = void 0); var d = new b({ mode: "msg", text: a, background: f }); d.flash(c || 2E3); return d }; this.msg = function (a, c) { a = new b({ mode: "msg", text: a }); a.show(); return a }; this.alert = function (a, c, d, e) { a = new b({ mode: "alert", text: a, content: c, btns: d, callback: e }); a.show(); return a }; this.confirm = function (a, c, d, e) { a = new b({ mode: "confirm", text: a, content: c, btns: d, callback: e }); a.show(); return a }; this.pop = function (a) { return new b(a) } } });
function webToast() { var c = "\u63d0\u793a\u4fe1\u606f", d = "top", e = 3E3, b = arguments[0]; if (0 < arguments.length) { var c = arguments[0], c = b, h = arguments[1], b = /[1-9]\d*/; /(bottom|top|middle)/i.test(h) ? d = h : b.test(h) && (e = h); h = arguments[2]; b = /[1-9]\d*/; b.test(h) && (e = h) } b = "<div class='web_toast'><div class='cx_mask_transparent'></div>" + c + "</div>"; 0 >= $(".web_toast").length ? $("body").append(b) : ($(".web_toast").css("left", ""), b = "<div class='cx_mask_transparent'></div>" + c, $(".web_toast").html(b)); c = $(".web_toast").width(); b = $(window).width(); $(".web_toast").fadeIn(); $(".web_toast").css("left", (b - c) / 2 - 20); "bottom" == d ? ($(".web_toast").css("bottom", 50), $(".web_toast").css("top", "")) : "top" == d ? ($(".web_toast").css("bottom", ""), $(".web_toast").css("top", 50)) : "middle" == d && ($(".web_toast").css("bottom", ""), $(".web_toast").css("top", ""), d = $(".web_toast").height(), c = $(window).height(), $(".web_toast").css("bottom", (c - d) / 2 - 20)); setTimeout(function () { $(".web_toast").remove() }, e) };
$.fn.isOnScreen = function () {
    //判断元素是否在可视区域内
    var win = $(window);
    var viewport = { top: win.scrollTop(), left: win.scrollLeft() };
    viewport.right = viewport.left + win.width();
    viewport.bottom = viewport.top + win.height();
    var bounds = this.offset();
    bounds.right = bounds.left + this.outerWidth();
    bounds.bottom = bounds.top + this.outerHeight();
    return (!(viewport.right < bounds.left || viewport.left > bounds.right || viewport.bottom < bounds.top || viewport.top > bounds.bottom));
};
var mouse_down = false;  //鼠标按下状态
$(function () {
    $(document).mousedown(function () {
        mouse_down = true; //鼠标按下
    });
    $(document).mouseup(function () {
        mouse_down = false; //鼠标放开
    });
});
var path = "/";

var Cookie = {
    Set: function (name, value, expires) {
        var Days = expires || 365; 			//默认此 cookie 将被保存 365 天
        var exp = new Date();    			//new Date("December 31, 9998");
        exp.setTime(exp.getTime() + Days * 24 * 60 * 60 * 1000);
        document.cookie = name + "=" + escape(value) + ";expires=" + exp.toGMTString() + ";path=/"; //path=/;domain=.baidu.com
    },
    Get: function () {
        var returnValue = document.cookie.match(new RegExp("[\b\^;]?" + arguments[0] + "=([^;]*)(?=;|\b|$)", "i"));
        return returnValue ? unescape(returnValue[1]) : returnValue;
    },
    Delete: function () {
        var name = arguments[0];
        document.cookie = name + "=1 ; expires=Fri, 31 Dec 1900 23:59:59 GMT;";
    }
};
function center(obj) {
    var windowWidth = document.documentElement.clientWidth;
    var windowHeight = document.documentElement.clientHeight;
    var popupHeight = $(obj).outerHeight();
    var popupWidth = $(obj).outerWidth();
    $(obj).css({
        "position": "absolute",
        "top": (windowHeight - popupHeight) / 2 + $(document).scrollTop(),
        "left": (windowWidth - popupWidth) / 2
    });
};
function zhezhao() {
    if ($("#bodyzhezhao").length > 0) {
        $("#bodyzhezhao").nextAll().remove();
        $("#bodyzhezhao").remove();
        $("form").eq(0).css("overflow", "visible");
        $("body").eq(0).css("overflow", "visible");
        $("html").eq(0).css("overflow", "visible");
    }
    else {
        $("html").eq(0).css("overflow", "hidden");
        $("body").eq(0).css("overflow", "hidden");
        $("form").eq(0).css("overflow", "hidden");
        $("body").eq(0).append("<div id='bodyzhezhao' onclick='zhezhao();' style=' width:100%;height:100%;z-index:29999; background:#000000;filter:alpha(opacity=50); -moz-opacity:0.5; -khtml-opacity: 0.5;opacity: 0.5;  position:fixed;left:0px; top:0px;'></div>");
    }
};
function hy_alt(nr, bol) {//自定义alt样式
    $(".hyalt").remove();
    var id = "alt" + new Date().getTime();
    $alt = $("<div class='hyalt' onclick='$(this).remove();' id='" + id + "' style='z-index:99999; background:#000000;filter:alpha(opacity=80); -moz-opacity:0.8; -khtml-opacity: 0.8;opacity: 0.8;  font-size:15px; color:#fff;position:absolute;left:0; top:0; padding:20px 40px;border-radius:10px;'></div>");
    $alt.html(nr);
    $alt.appendTo($("body").eq(0));
    var W = $(window).width();
    var w = $alt.width(); 
    if (W - 100 < w) { w = W - 100; } 
    if (w > 400) { w = 400; }
    $alt.width(w);
    center($alt);
    //bol=true则永久显示，点击自身才关闭。bol=false或者默认不填写则自动4秒关闭
    if (!bol) {
        $("#" + id).animate({ opacity: 0 }, 4000, function () { $("#" + id).remove(); });
    }
};


/*
 * toast使用方式：
 *      webToast("屌丝逆袭了","bottom",1000);
 *      webToast("出任SEO","bottom");
 *      webToast("赢取白富美",1000);
 *      webToast("走向人生巅峰");
 * alert、confirm使用方式：
 *      popTipShow.alert('弹窗标题',['知道了'],function(e){//do something})
 *      popTipShow.confirm('弹窗标题','自定义弹窗内容，居左对齐显示，告知需要确认的信息等',['确 定','取 消'],function(e){//do something})
 */
function alt(nr, a, b) {
    popTipShow.alert('提示信息', nr, ['知道了'],
         function (e) {
             var button = $(e.target).attr('class');
             if (button == 'ok') {
                 this.hide();
                 if (a && b) {
                     eval(a + '.window.location="' + b + '";');
                     return false;
                 }
                 if (a) { window.location = a; return false; }
             }
         }
     );
};

function cfmload() {
    $(".cfm").each(function () {
        var w = $(this).outerWidth();
        var h = $(this).outerHeight();
        var t = $(this).offset().top;
        var l = $(this).offset().left;
        $(this).after("<i onclick='cfm(this);' style='width:" + w + "px;height:" + h + "px; left:" + l + "px; top:" + t + "px;display:block;  position:absolute;cursor:pointer'></i>");
    })
    $(".cfmi").each(function () {
        var w = $(this).prev().outerWidth();
        var h = $(this).prev().outerHeight();
        var t = $(this).prev().offset().top;
        var l = $(this).prev().offset().left;
        $(this).attr("onclick", "cfm(this);");
        $(this).attr("style", "width:" + w + "px;height:" + h + "px; left:" + l + "px; top:" + t + "px;display:block;  position:absolute;cursor:pointer;");
    })
    $("[onclick$='？');']").each(function () {
        var c = $(this).attr("onclick");
        if (c.indexOf('confirm')) {
            c = c.substring(c.indexOf('\'') + 1, c.lastIndexOf('\''));
            var w = $(this).outerWidth();
            var h = $(this).outerHeight();
            var t = $(this).offset().top;
            var l = $(this).offset().left;
            $(this).removeAttr("onclick");
            $(this).after("<i onclick='cfm(this);' nr='" + c + "' style='width:" + w + "px;height:" + h + "px; left:" + l + "px; top:" + t + "px;display:block;  position:absolute;cursor:pointer'></i>");
        }
    })
};


function cfm(obj) {
    var nr =$(obj).attr("nr");
    if (!nr) { nr = "确定要继续完成操作吗？"; }
    popTipShow.confirm('消息提示',nr, ['确 定', '取 消'], function (e) {
        var button = $(e.target).attr('class');
        if (button == 'ok') {
            this.hide();
            $(obj).prev()[0].click();
        }
        else {
            this.hide();
        }
    });
};


//标签类型判断取值
function type_val(obj) {
    if (typeof ($(obj).attr("type")) == "undefined") {
        var tagn = $(obj)[0].tagName
        if (tagn == "SELECT" || tagn == "TEXTAREA") {
            return $(obj).val();
        }
        if (tagn == "TABLE") {
            var type2 = $("input", $(obj)).attr("type");
            if (type2 == "checkbox") {
                var str = "";
                $("input:checked", $(obj)).each(function () {
                    str += "|" + $(this).val() + "|";
                });
                if (str != "")
                    return str;
            }
            if (type2 == "radio") {
                if ($("input:checked", $(obj)).val())
                    return $("input:checked", $(obj)).val();
            }
        } 
    }
    else {
        var type = $(obj).attr("type");
        if (type == "text" || type == "password") {
            return $(obj).val();
        }
        if (type == "checkbox") {
            if ($(obj).attr("checked")) {
                return "1";
            }
            else {
                return "0";
            }
        }
        if (type == "radio") {
            if ($(obj).attr("checked")) {
                return "1";
            }
            else {
                return "0";
            }
        } 
    }
    return "null";
}

//数据格式验证
function yanzhen(obj) {
    var yz = $(obj).attr("yz");
    var val = $(obj).val();
    return hyyz(yz, val);
};

function StrToUn(test) {
    str = "";
    for (i = 0; i < test.length; i++) {
        temp = test.charCodeAt(i).toString(16);
        str += "u" + new Array(5 - String(temp).length).join("0") + temp;
    }
    return str;
};

function hyyz(yz, val) {
    if (yz == "fk") {//非空
        if (val != "") {
            return true;
        }
    }
    if (yz == "mail") {//E-mail
        reg = /^\w{3,}@\w+(\.\w+)+$/;
        if (reg.test(val)) {
            return true;
        }
    }
    if (yz == "sj") {//手机号大陆｜台湾｜香港｜香港｜澳门
        reg = /^1\d{10}$|^88609\d{8}$|^8529\d{7}$|^8526\d{7}$|^8536\d{7}$/;
        if (reg.test(val)) {
            return true;
        }
    }
    if (yz == "zm") {//字母
        reg = /^[a-z,A-Z]+$/;
        if (reg.test(val)) {
            return true;
        }
    }
    if (yz == "sz") {//数字
        reg = /^[0-9]+$/;
        if (reg.test(val)) {
            return true;
        }
    }
    if (yz == "sfz") {//身份证
        reg = /^\d{17}(\d|X|x)$/;
        if (reg.test(val)) {
            return true;
        }
    }
    return false
};

function hy_upload(obj) {//自定义上传辅助方法    
    var aid = $(obj).parent().parent().attr("id");
    var ytp = "";//原图片
    if ($("[aid='" + aid + "']").prev().length > 0 && $("[aid='" + aid + "']").prev()[0].tagName == "IMG") {
        ytp = $("[aid='" + aid + "']").prev().attr("src");
        $("[aid='" + aid + "']").prev().attr("src", "/img/loading.gif");//换成加载的标示图
    }
    $(obj).parent().prev().load(function () {
        var da = eval('(' + $(obj).parent().prev().contents().text() + ')');
        if (da.error == 0) {
            $("[aid='" + aid + "']").val(da.url);
            if ($("[aid='" + aid + "']").prev().length > 0 && $("[aid='" + aid + "']").prev()[0].tagName == "IMG") {
                $("[aid='" + aid + "']").prev().attr("src", path + da.url.replace("~/", "") + "?tim=" + new Date().getTime()); //获取图片地址
            }
        }
        else {
            if ($("[aid='" + aid + "']").prev().length > 0 && $("[aid='" + aid + "']").prev()[0].tagName == "IMG") {
                $("[aid='" + aid + "']").prev().attr("src", ytp); //获取图片地址
            }
            alert(da.message);
        }
        $(obj).parent().parent().remove();
    });
};
//动态加载js或css方法
var JC_Loading = {
    css: function (pathurl) {
        if (!pathurl || pathurl.length === 0) {
            throw new Error('路径不正确');
        }
        if (pathurl.indexOf("http") ==-1) {
            pathurl = path + pathurl;
        }

        var head = document.getElementsByTagName('head')[0];
        var link = document.createElement('link');
        link.href = pathurl;
        link.rel = 'stylesheet';
        link.type = 'text/css';
        head.appendChild(link);
    },
    js: function (pathurl) {
        if (!pathurl || pathurl.length === 0) {
            throw new Error('路径不正确');
        }
        if (pathurl.indexOf("http") ==-1) {
            pathurl = path + pathurl;
        }
        var head = document.getElementsByTagName('head')[0];
        var script = document.createElement('script');
        script.src = pathurl;
        script.type = 'text/javascript';
        head.appendChild(script);
    }
}

//判断是否是电脑版
function IsPC() {
    var userAgentInfo = navigator.userAgent;
    var Agents = ["Android", "iPhone", "SymbianOS", "Windows Phone", "iPad", "iPod"];
    var flag = true;
    for (var v = 0; v < Agents.length; v++) {
        if (userAgentInfo.indexOf(Agents[v]) > 0) {
            flag = false;
            break;
        }
    }
    return flag;
}

function _blank(url) {
    var newWin = window.open("", "_blank");
    newWin.location.href = url;
} 