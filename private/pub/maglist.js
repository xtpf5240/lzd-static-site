/// <reference path="jquery.js" />

var lb = true;//用于小屏时判断主要显示界面,列表或对话框,true为显示会员列表

window.onload = function () {
    $("#abox").show();
    magbody();
    xiaoxi("1");
    window.setInterval('xiaoxi()', 9000);
}

function magbody() { 
    $(".userlist,.magbox").hide();
    $(".bt i").remove();
    if ($(window).width() > 550) {
        $(".userlist,.magbox").show();
        $(".userlist .box").height($(window).height() - 80);
        $(".userlist,.userlist .box").width(220);
        $(".magxx").height($(window).height() - 150);
        $(".magbox").width($(window).width() - 270);
        $('.maghf input').width($('.maghf').width() - 100);
        $('.magxx').scrollTop($('.magxx').height());
        $(".lr .img img").attr("src", $("#usertp img").attr("src"));        
    }
    else { 
        if (lb) {
            $(".userlist").show();
            $(".userlist .bt").append("<i onclick='lb=false;magbody();'>></i>");
            $(".userlist .box").height($(window).height() - 80);
            $(".userlist,.userlist .box").width($(window).width() - 30);   
        }
        else {
            $(".magbox").show();
            $(".magbox .bt").append("<i onclick='lb=true;magbody();'><</i>");
            $(".magbox").width($(window).width() - 30); 
            $(".magxx").height($(window).height() - 150);
            $('.maghf input').width($('.maghf').width() - 100);
            $('.magxx').scrollTop($('.magxx').height());
            $(".lr .img img").attr("src", $("#usertp img").attr("src"));
        }
    }

}

function xiaoxi(o) {
    var a = "0";
    var uid = $("#dhus").attr("uid");
    if (!o) {
        htmlobj = $.ajax({ url: path + "kj/mag.aspx?act=xiaoxi&time=" + new Date().getTime(), async: false });
        mli = eval(htmlobj.responseText);
    }
    for (var i = 0; i < mli.length; i++) {
        if (uid == mli[i]) { a = "1"; } else {
            $ml = $(".li[uid=" + mli[i] + "]");
            $(".useradd").after($ml);
            $ml.prepend("<i></i>");
        }
    }
    if (a == "1") {
        maglist(uid); //监测到有打开窗口的uid，则直接调用接口
    }
}

//加载列表和发送消息总接口
function maglist(uid, hf) {
    var imgsrc = $(".userlist .li[uid=" + uid + "] .img img").attr("src");
    var maxmagid = $("#user" + uid + " .li:last").attr("magid");
    if (!maxmagid) { maxmagid = "0"; }
    if (hf) {
        var postdata = "'nr':'" + escape(hf) + "'";
        $.post(path + "kj/mag.aspx?act=maglist&uid=" + uid + "&maxmagid=" + maxmagid + "&time=" + new Date().getTime(), eval('({' + postdata + '})'), function (result) {
            if (result == "no") {
                hy_alt("发送失败");
            }
            else {
                $(".magxx #user" + uid + "").append(result);
                $('.magxx').scrollTop($(".magxx #user" + uid + "").height());
                $("#user" + uid + " .lr .img img").attr("src", $("#usertp img").attr("src"));
                $("#user" + uid + " .ll .img img").attr("src", imgsrc);
            }
        });
    }
    else {
        if ($(".magxx #user" + uid + "").length > 0) {
            htmlobj = $.ajax({ url: path + "kj/mag.aspx?act=maglist&uid=" + uid + "&maxmagid=" + maxmagid + "&time=" + new Date().getTime(), async: false });
            var html = htmlobj.responseText;
            $(".magxx #user" + uid + "").append(html);
            $(".magxx #user" + uid + "").show();
        }
        else {
            htmlobj = $.ajax({ url: path + "kj/mag.aspx?act=maglist&uid=" + uid + "&time=" + new Date().getTime(), async: false });
            var html = htmlobj.responseText;
            $(".magxx").append("<div id='user" + uid + "'>" + html + "</div>");
        }
        $('.magxx').scrollTop($(".magxx #user" + uid + "").height());
        $("#user" + uid + " .lr .img img").attr("src", $("#usertp img").attr("src"));
        $("#user" + uid + " .ll .img img").attr("src", imgsrc);
    }
}


$(function () {
    $('.useradd input').keyup(function () {
        var a = $(this).val();
        if (a == "") {
            $(".userlist .li").show();
        }
        else {
            $(".userlist .li").hide();
            $(".userlist .li").each(function () {
                var un = $(".name", this).html();
                if (un.indexOf(a) != -1) {
                    $(this).show();
                }
            });
        }
    });
    $('.useradd a').click(function () {
        var a = $(this).prev().val();
        if (a == "") {
            $(".useradd input")[0].focus();
            hy_alt("请输入需要加为好友的用户名");
        }
        else {
            htmlobj = $.ajax({ url: path + "kj/mag.aspx?act=useradd&un=" + escape(a) + "&time=" + new Date().getTime(), async: false });
            var html = htmlobj.responseText;
            if (html == "no") {
                hy_alt("未找到对应好友，请确认好友用户名是否正确！");
            }
            else {
                if (html == "no2") {
                    hy_alt("已经是好友不能重复添加");
                }
                else {
                    $(".useradd").after(html);
                }
            }
        }
    });

    $(window).resize(function () {
        magbody();
    });

    $(".delhaoyou").on("click", function () {//点击会员
        var uid = $(this).attr("uid");
        htmlobj = $.ajax({ url: path + "kj/mag.aspx?act=userdel&uid=" + uid + "&time=" + new Date().getTime(), async: false });
        var html = htmlobj.responseText;
        if (html == "ok") {
            $(this).parent().remove();
            $(".magxx #user" + uid + "").remove();
        }
        else {
            hy_alt(html);
        }
        return false;
    });

    $(".userlist .li").on("click", function () {//点击会员
        if ($(window).width() <= 550) {
            lb = false;
            magbody();
        }

        var uid = $(this).attr("uid");
        var un = $(this).attr("un");
        $("#dhus").html(un);
        $("#dhus").attr("uid", uid);
        $(".magxx>div").hide();
        $("i", this).remove();
        $(".maghf input")[0].focus();
        maglist(uid); //调用加载列表接口
    });

    $('.maghf input').keyup(function (e) {
        if (e.keyCode == 13) {
            $(".magup")[0].click();
        }
    });

    $(".magup").on("click", function () {//发送
        var uid = $("#dhus").attr("uid") * 1;
        if (uid > 0) {
            var hf = $(this).prev().val();
            if (hf.length > 250 && hf.length < 1) {
                hy_alt("短信内容不能超过250个字符或少于1个字符");
            }
            else {
                maglist(uid, hf);
                $(this).prev().val("");
            }
        }
        else {
            hy_alt("不能给非会员账号发短信");
        }
        $(".maghf input")[0].focus();
    });
});

