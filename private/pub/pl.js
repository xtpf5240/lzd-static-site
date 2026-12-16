/// <reference path="jquery.js" />
JC_Loading.css("private/pub/pl.css"); //动态加载css样式
window.onload = function () {
    PL_Load();//加载评论插件
    imgLoad("qq"); //提前加载QQ图片。避免点击QQ图标时等待时间长
}
$(function () {
    $(".PL_li").on("mouseover", function () {
        $(this).find(".PL_Del").show();
    }).on("mouseout", function () {
        $(this).find(".PL_Del").hide();
    });
    $(".pfBtn em").on("mouseover", function () {
        $(".pfBtn em").addClass("s");
        $(this).nextAll().removeClass("s");
        $(this).parent().attr("pfs", $(this).index() + 1);
    });
});

function Each() {
//此方法在加载评论后需要调用
    EachDToS_date(".dtos");//统一修改时间格式。
    EachPL_PF(".PL_pf");//统一生成评分
}

function postBtn(obj) {
    var pfs = $(".pfBtn",$(obj).parent()).attr("pfs");
    if ((pfs != "0" && pfs) || $(".pfBtn", $(obj).parent()).length == 0) {
        var plnr = $(obj).parent().prev().prev().val();
        if (plnr != "" && plnr != $(obj).parent().prev().prev().attr("data")) {
            var maxplid = "0";
            if ($("#" + $(obj).attr("lbid")).children(".PL_li").length > 0) {
                maxplid = $("#" + $(obj).attr("lbid") + " .PL_li:first").attr("plid");
            }
            var purl = path + $(obj).attr("purl") + "&path=" + path + "&time=" + new Date().getTime();
            var postdata = "'plnr':'" + escape(plnr) + "','plid':'" + maxplid + "'";
            if ($(".pfBtn", $(obj).parent()).length == 1) { postdata += ",'plpf':'" + pfs + "'"; }
            htmlobj = $.ajax({ type: "POST", url: purl, data: eval('({' + postdata + '})'), async: false });
            var html = htmlobj.responseText;
            var res = eval('(' + html + ')');
            if (res.mag == "ok") {
                $("#" + $(obj).attr("lbid")).prepend(res.plnr).hide().fadeIn(1300);
                $("html,body").animate({ scrollTop: $("#" + $(obj).attr("lbid")).offset().top }, 500);
                $(obj).parent().prev().prev().val("");
                Each();
            }
            else {
                if (res.mag == "发布成功，等待审核") {
                    $(obj).parent().prev().prev().val("");
                }
                hy_alt(res.mag);
            }
        }
        else {
            hy_alt("说点什么吧！");
        }
    }
    else {
        hy_alt("请选择评分！");
    }
}

function imgBtn(obj) {
    var kg = $(obj).attr("kg");
    if (kg == "0" || !kg) {
        var files = $(obj).attr("files");
        imgLoad(files);
        $(obj).attr("kg", "1");
        $(obj).parent().prev().children("#" + files).show();
        $(obj).parent().prev().show(300);
    } else {
        $(obj).attr("kg", "0");
        $(obj).parent().prev().children().hide();
        $(obj).parent().prev().hide();
    }
}

function imgSel(obj) {
    if ($(obj).parent().parent().prev().val() == $(obj).parent().parent().prev().attr("data")) {
        $(obj).parent().parent().prev().val("");
        $(obj).parent().parent().prev().css({ "color": "#333" });
    }

    $(".imgBtn").attr("kg", "0");
    $(obj).parent().hide();
    $(obj).parent().parent().hide();
    insertAtCursor($(obj).parent().parent().prev()[0], "[" + $(obj).attr("path") + "]");
}

function PL_Load() {
    $(".PL_load").each(function () {
        var lx = $(this).attr("lx");
        var sid = $(this).attr("sid");
        var con = $(this).attr("con");
        var pf = $(this).attr("pf");
        var sh = $(this).attr("sh");
        var un = $(this).attr("un");
        htmlobj = $.ajax({ url: path + "kj/pinlun.aspx?act=plload&lx=" + lx + "&sid=" + sid + "&con=" + con + "&pf=" + pf + "&sh=" + sh + "&un=" + un, async: false });
        var html = htmlobj.responseText;
        $(this).html(html);
    });
    Each();
}
function imgLoad(files) {
    if ($(".PL_face").children("#" + files).length == 0) {
        $(".PL_face").append("<div id='" + files + "'></div>");
        htmlobj = $.ajax({ url: path + "kj/pinlun.aspx?act=face&f=" + files, async: false });
        var html = htmlobj.responseText;
        $(".PL_face #" + files).html(html);
    }
}

function PL_GD(obj) {
    var zt = $(obj).attr("zt");
    var con = $(obj).attr("con");
    var lx = $(obj).attr("lx");
    var sid = $(obj).attr("sid");
    var minplid = "0";
    if ($("#" + $(obj).attr("lbid")).children(".PL_li").length > 0) {
        minplid = $("#" + $(obj).attr("lbid") + " .PL_li:last").attr("plid");
    }
    if (zt != "0" || !zt) {
        htmlobj = $.ajax({ url: path + "kj/pinlun.aspx?act=plgd&plid=" + minplid + "&con=" + con + "&lx=" + lx + "&sid=" + sid + "&time=" + new Date().getTime(), async: false });
        var html = htmlobj.responseText;
        if (html == "") {
            hy_alt("已经没有了！");
            $(this).attr("zt", "0");
        }
        else {
            $("#" + $(obj).attr("lbid")).append(html);
            Each();
        }
    }
    else {
        hy_alt("已经没有了！");
    }
}

function PL_Del(obj) {
    var plid = $(obj).parent().parent().attr("plid");
    htmlobj = $.ajax({ url: path + "kj/pinlun.aspx?act=pldel&plid=" + plid + "&time=" + new Date().getTime(), async: false });
    var html = htmlobj.responseText;
    if (html == "ok") {
        $(obj).parent().parent().remove();
    }
    else {
        $(obj).remove();
        hy_alt("删除失败,您不可以操作");
    }
}


function pl_txtfocus(obj) {//获得焦点
    $(obj).parent().css("border-color", "rgba(19,105,172,.75)");
    $(obj).parent().css("box-shadow", "0 0 3px rgba(19,105,192,.5)");
    $(obj).parent().css("-moz-box-shadow", "0 0 3px rgba(241,39,232,.5)");
    $(obj).parent().css("-webkit-box-shadow", "0 0 3px rgba(19,105,252,3)");
    if ($(obj).val() == $(obj).attr("data")) {
        $(obj).val("");
        $(obj).css({ "color": "#333" });
    }
}
function pl_txtblur(obj) {//失去焦点
    $(obj).parent().css("border-color", "#cccccc");
    $(obj).parent().css("box-shadow", "none");
    $(obj).parent().css("-moz-box-shadow", "none");
    $(obj).parent().css("-webkit-box-shadow", "none");
    if ($(obj).val() == "") {
        $(obj).val($(obj).attr("data"));
        $(obj).css({ "color": "#b0b0b0" });
    }
}

function insertAtCursor(myField, myValue) {
    if (document.selection) {
        myField.focus();
        sel = document.selection.createRange();
        sel.text = myValue;
        sel.select();
    } else if (myField.selectionStart || myField.selectionStart == "0") {
        var startPos = myField.selectionStart;
        var endPos = myField.selectionEnd;
        var restoreTop = myField.scrollTop;
        myField.value = myField.value.substring(0, startPos) + myValue + myField.value.substring(endPos, myField.value.length);
        if (restoreTop > 0) {
            myField.scrollTop = restoreTop;
        }
        myField.focus();
        myField.selectionStart = startPos + myValue.length;
        myField.selectionEnd = startPos + myValue.length;
    } else {
        myField.value += myValue;
        myField.focus();
    }
}

//此方法为评分图标显示
function EachPL_PF(st) {
    $(st).addClass("plfs16x16");
    $(st).each(function () {
        var s = $(this).attr("pf") * 20;
        $(this).html("<span></span>");
        $(this).children().css("width", s + "%");
    });
}

//此方法在time.js中有
function EachDToS_date(st) {
    $(st).each(function () {
        $(this).html(DToS($(this).attr("date")));
    });
}
function DToS(postdate) {
    var second = 1000;
    var minutes = second * 60;
    var hours = minutes * 60;
    var days = hours * 24;
    var months = days * 30;
    var twomonths = days * 365;
    var myDate = new Date(Date.parse(postdate));
    if (isNaN(myDate)) {
        myDate = new Date(postdate.replace(/-/g, "/"));
    }
    var nowtime = new Date();
    var longtime = nowtime.getTime() - myDate.getTime();
    var showtime = 0;
    if (longtime > months * 2) {
        return postdate;
    }
    else if (longtime > months) {
        return "1个月前";
    }
    else if (longtime > days * 7) {
        return ("1周前");
    }
    else if (longtime > days) {
        return (Math.floor(longtime / days) + "天前");
    }
    else if (longtime > hours) {
        return (Math.floor(longtime / hours) + "小时前");
    }
    else if (longtime > minutes) {
        return (Math.floor(longtime / minutes) + "分钟前");
    }
    else if (longtime > second) {
        return (Math.floor(longtime / second) + "秒前");
    } else {
        return ("刚刚");
    }
}
///之少时间之前