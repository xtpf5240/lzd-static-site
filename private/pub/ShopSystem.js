$(function () {
    //HTML+AJAX购物车开始

    $(".gwcadd").on("click", function () {//添加到购物车
        var shu = 1;
        if ($(this).parent().parent().find(".shu").length > 0) {
            shu = $(this).parent().parent().find(".shu").val();
        }
        htmlobj = $.ajax({ url: path + "kj/pbajax.aspx?act=gwcadd&spid=" + $(this).attr("spid") + "&shu=" + shu + "&time=" + new Date().getTime(), async: false });
        var html = htmlobj.responseText;
        if (html == "ok") {
            hy_alt("成功添加到购物车");
        }
    });
    $(".gmadd").on("click", function () {//添加到购物车并立即下单
        if (Cookie.Get("users") == null) {
            zhezhao(); //开启开关
            lgdata("login.html");
        }
        else {
            var shu = 1;
            if ($(this).parent().parent().find(".shu").length > 0) {
                shu = $(this).parent().parent().find(".shu").val();
            }
            htmlobj = $.ajax({ url: path + "kj/pbajax.aspx?act=gmadd&spid=" + $(this).attr("spid") + "&shu=" + shu + "&time=" + new Date().getTime(), async: false });
            eval(htmlobj.responseText);
        }
    });

    $(".gwcjian_jia").click(function () {//购物车减或加按钮
        var txt = $(".shu", $(this).parent());
        var shu = parseInt($(this).attr("data"));
        if (!isNaN(txt.val())) {
            var s = parseInt(txt.val());
            s = s + shu;
            if (s > 0) {
                htmlobj = $.ajax({ url: path + "kj/pbajax.aspx?act=gwc&gwcid=" + $(this).attr("gwcid") + "&spshu=" + s + "&time=" + new Date().getTime(), async: false });
                var html = htmlobj.responseText;
                if (html == "ok") {
                    txt.val(s);
                    gwcjs();
                }
            }
        } else {
            txt.val("1");
        }
        return false;
    });
    $(".gwcjjs .shu").click(function () {//购物车删除单条
        return false; //阻止冒泡
    });
    $(".gwcjjs .shu").on("focus", function () {//使用事件委托
        $(this).attr("bf", $(this).val()); //获得焦点时备份数据
    });
    $(".gwcjjs .shu").on("blur", function () {//使用事件委托
        //失去焦点 
        $this = $(this);
        if ($this.attr("bf") != $this.val()) {
            if (!isNaN($this.val()) && parseInt($this.val()) > 0) {//必须为数字，并大于0
                htmlobj = $.ajax({ url: path + "kj/pbajax.aspx?act=gwc&gwcid=" + $this.prev().attr("gwcid") + "&spshu=" + $this.val() + "&time=" + new Date().getTime(), async: false });
                var html = htmlobj.responseText;
                if (html == "ok") {
                    gwcjs();
                }
                else {
                    $this.val($this.attr("bf"));
                }
            }
            else {
                $this.val($this.attr("bf"));
            }
        }
    });

    $(".gwcdel").click(function () {//购物车删除单条
        htmlobj = $.ajax({ url: path + "kj/pbajax.aspx?act=gwcdel&gwcid=" + $(this).attr("gwcid") + "&time=" + new Date().getTime(), async: false });
        var html = htmlobj.responseText;
        if (html == "ok") {
            $(this).parents(".gwcli").remove();
            gwcjs();
        }
    });

    $(".gwc_empty").click(function () {//购物车删除所有
        if (window.confirm('删除后将不可恢复，确定要删除吗？')) {
            htmlobj = $.ajax({ url: path + "kj/pbajax.aspx?act=gwcempty&time=" + new Date().getTime(), async: false });
            var html = htmlobj.responseText;
            if (html == "ok") {
                $(".gwcli").remove();
                gwcjs();
            }
        }
    });


    $(".gwcli").click(function () {//购物车复选框
        if (!$(this).hasClass("disabled")) {
            if ($(this).hasClass("sel")) {
                $(this).removeClass("sel");
            }
            else {
                $(this).addClass("sel");
            }
            gwcjs();
        }
    });

    $(".dd_del").click(function () {//订单删除
        if (window.confirm('删除后将不可恢复，确定要删除吗？')) {
            var ddid = $(this).attr("ddid");
            htmlobj = $.ajax({ url: path + "kj/pbajax.aspx?act=dd_del&ddid=" + ddid + "&time=" + new Date().getTime(), async: false });
            var html = htmlobj.responseText;
            if (html == "ok") {
                $("div[delete=" + ddid + "]").remove();
            }
        }
    });

    $(".dd_qd").click(function () {//订单商品清单
        $(".ddqdlist").remove();
        var h = $(window).height() - 90;
        $("body").append("<div class='ddqdlist' style='width:450px;height:100%;z-index:19999; background:url(" + path + "img/zezhao.png);position:fixed;left:0px; top:0px;'><img style=' position:absolute; right:10px; top:10px; cursor:pointer' onclick='$(\".ddqdlist\").remove()' src='" + path + "img/x.png' /><div id='nr' style='padding:45px 10px;height:" + h + "px;OVERFLOW-Y: auto; OVERFLOW-X:hidden;'></div></div>");
        var ddid = $(this).attr("ddid");
        var html = $(this).data("gwc");
        if (html == null) {
            htmlobj = $.ajax({ url: path + "kj/pbajax.aspx?act=dd_qd&ddid=" + ddid + "&time=" + new Date().getTime(), async: false });
            html = htmlobj.responseText;
            $(this).data("gwc", html);
        }
        $(".ddqdlist #nr").html(html);
        $(".ddqdlist .qdli").css({ "padding-left": "70px", "position": "relative", "padding-bottom": "50px", "text-align": "left", "line-height": "25px", "font-size": "16px", "color": "#ffffff", "border-bottom": "1px solid #525252", "margin-bottom": "10px" });
        $(".ddqdlist .qdli .s1").css({ "position": "absolute", "left": "0px", "top": "0px", "display": "block", "width": "60px", "font-size": "14px", "text-align": "center", "color": "#fac869", "height": "25px" });
        $(".ddqdlist .qdli .s2").css({ "position": "absolute", "left": "70px", "bottom": "20px", "color": "#999999" });
        $(".ddqdlist .qdli .s3").css({ "position": "absolute", "right": "20px", "bottom": "20px", "color": "#ff0000" });
    });

    $(".dizhisel .showornone").click(function () {//优惠券列表收起展开
        $(".li2", $(this).parent()).slideToggle();
    })

    $(".dizhisel .li").click(function () {//选择地址
        $(this).siblings().removeClass("sel");
        $("[type=radio]", $(this).siblings()).attr("checked", false);
        $(this).addClass("sel");
        $("[type=radio]", $(this)).attr("checked", true);

        if ($(".yf", $(this)).length > 0) {
            $(".ddyf").html($(".yf", $(this)).html());
            $(".ddhj").html($(".ddsp").html() * 1 + $(".ddyf").html() * 1);
        }
    })

    $(".dizhisel .li2").click(function () {//选择优惠卷
        $(this).siblings().removeClass("sel");
        $("[type=radio]", $(this).siblings()).attr("checked", false);
        var yhjg = 0;
        if ($(this).hasClass("sel")) {
            $(this).removeClass("sel");
            $("[type=radio]", $(this)).attr("checked", false);
        }
        else {
            $(this).addClass("sel");
            $("[type=radio]", $(this)).attr("checked", true);
            if ($(".yhjg", $(this)).length > 0) {
                var yhjg = parseInt($(".yhjg", $(this)).html());
            }
        }
        $(".ddhj").html($(".ddsp").html() * 1 + $(".ddyf").html() * 1 - yhjg);
    })


    $(".ddsh").click(function () {//订单收货
        if (window.confirm('确定已收货吗？')) {
            var ddid = $(this).attr("ddid");
            htmlobj = $.ajax({ url: path + "kj/pbajax.aspx?act=ddsh&ddid=" + ddid + "&time=" + new Date().getTime(), async: false });
            var html = htmlobj.responseText;
            if (html == "ok") {
                $("[delete=" + ddid + "]").remove();
            }
            else {
                hy_alt(html);
            }
        }
    });

    $(".ddtk").click(function () {//订单退款
        var ddid = $(this).attr("ddid");
        zhezhao();
        $("body").append("<div class='ddtkbox'><input type='text' placeholder='请填写物流单号' /><a ddid='" + ddid + "' onclick='ddtk(this)'>确认退货</a></div>");
    });

})



function ddurl() {//dzz代表dl,zc,zh ,先检测是否登录，未登录则开户登录框，已登录则页面跳转到 h 属性地址
    if (Cookie.Get("users") == null) {
        zhezhao(); //开启开关
        lgdata("login.html");
    }
    else {
        var url = "dingdan.aspx?gwcidall=";
        $(".gwcli").each(function () {
            if ($(this).hasClass("sel")) {
                var gid = $(this).find(".gwcdel").attr("gwcid");
                if (gid) {
                    url += "|" + gid + "|";
                }
            }
        });
        if (url == "dingdan.aspx?gwcidall=") {
            alert("你没有选择购物车的商品");
        }
        else {
            // window.location = url;
            _blank(url);
        }
    }
};

//购物车计算
function gwcjs() {
    var hj = 0;
    $(".gwcli .kc").remove(); //每次都清除库存不足的提示
    $(".gwcli .xj").remove(); //下架提示
    $(".gwcli").each(function () {
        var zt = $(this).attr("zt");
        var dj = $(this).find(".gwcdj").html();
        var shu = parseInt($(this).find(".shu").val());
        var maxshu = parseInt($(this).find(".shu").attr("maxshu"));
        var xj = dj * shu;
        $(this).find(".gwcxj").html(formatNum(xj.toString()));
        $(this).removeClass("disabled");
        if (shu > maxshu || zt == "0") {
            $(this).find(".na").after("<span class='kc'>[库存不足]</span>"); //增加库存不足显示
            if (zt == "0") { $(this).find(".na").after("<span class='xj'>[商品下架]</span>"); } //增加商品下架显示 
            $(this).removeClass("sel").addClass("disabled");
        }
        if ($(this).hasClass("sel")) {
            hj = hj + xj;
        }
    });
    $(".gwchj").html(formatNum(hj.toString()));
};

//价格数字格式化
function formatNum(str) {
    var newStr = "";
    var count = 0;
    if (str.indexOf(".") == -1) {
        for (var i = str.length - 1; i >= 0; i--) {
            if (count % 3 == 0 && count != 0) {
                newStr = str.charAt(i) + "," + newStr;
            } else {
                newStr = str.charAt(i) + newStr;
            }
            count++;
        }
        str = newStr + ".00"; //自动补小数点后两位
    }
    else {
        for (var i = str.indexOf(".") - 1; i >= 0; i--) {
            if (count % 3 == 0 && count != 0) {
                newStr = str.charAt(i) + "," + newStr;
            } else {
                newStr = str.charAt(i) + newStr; //逐个字符相接起来
            }
            count++;
        }
        str = newStr + (str + "00").substr((str + "00").indexOf("."), 3);
    }
    return str;
}