
///多少时间之前
// 调用方法  EachDToS(".bmtime");

function EachDToS(st) {
    $(st).each(function () {
        var dat = parseInt($(this).attr("dat"));
        if (isNaN(dat)) {
            $(this).html("暂无");
        }
        else {
            var dat = 0 - dat;
            $(this).html(DToS(dat));
        }
    });
}
function DToS(longtime) {
    var second = 1;
    var minutes = second * 60;
    var hours = minutes * 60;
    var days = hours * 24;
    var months = days * 30;
    var twomonths = days * 365;
    if (longtime > twomonths) {
        return "1年前";
    }
    else if (longtime > months * 6) {
        return "半年前";
    }
    else if (longtime > months * 4) {
        return "4月前";
    }
    else if (longtime > months * 3) {
        return "3月前";
    }
    else if (longtime > months * 2) {
        return "2月前";
    }
    else if (longtime > months) {
        return "1月前";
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



//倒计时


//定义方法<span class='djs' dat='" + hy.Tsec("2015-07-06 12:35:00") + "' fmt='{0}天{1}小时{2}分{3}秒'></span>
//hy.Tesc()方法是根据指定时间返回服务器当前时间的相差秒数,直接把秒数传给DJS函数,避免DJS获取的当前时间与服务器的当前时间不一至造成倒计时不准确的bug
//前台调用方法
//<span class="djs"  dat='" + hy.Tsec("2015-07-06 12:35:00") + "' fmt='<tt>{0}</tt>天<tt>{1}</tt>小时<tt>{2}</tt>分<tt>{3}</tt>秒'></span>
//<span class="djs"  dat='" + hy.Tsec("2015-07-06 12:35:00") + "'></span>
//<script src="private/pub/timer.js" type="text/javascript"></script>
//<script>    stimer(".djs")</script>//注：stimer方法是批量设置倒计时的方法，一个页面不管有多少个倒计时，只需调用一个就可以


var djs_timer = null;//定义一个全局的计时容器，确保全局只有一个倒计时在运行
function stimer(st) {
    EachDJS(st); //初次调用遍历函数
    if (djs_timer == null) {
        djs_timer = window.setInterval("EachDJS('" + st + "')", 1000); //把遍历函数加入计时器
    }
    else {
        clearInterval(djs_timer);
        djs_timer = window.setInterval("EachDJS('" + st + "')", 1000); //把遍历函数加入计时器
    }
}
//遍历函数
function EachDJS(st) {
    $(st).each(function () {
        var ms = $(this).attr("dat") * 1 - 1; //直接用间隔秒数，间隔秒数由服务器计算出来，确保服务器与客户端时间一直性
        var html = DJS(ms, $(this).attr("fmt")); //利用数据源(dat属性),和数据格式(fmt属性)调用DJS函数，为元素html赋值
        if (html != "") {
            $(this).attr("dat", ms);
            $(this).html(html);
        }
        else {
            $(this).removeClass("djs");
            $(this).html("倒计时已完");
        }
    });
}

//计算函数
function DJS(zms, fmt) {
    if (zms > 0) {
        var day1 = Math.floor(zms / (60 * 60 * 24));
        var hour = Math.floor((zms - day1 * 24 * 60 * 60) / 3600);
        var minute = Math.floor((zms - day1 * 24 * 60 * 60 - hour * 3600) / 60);
        var second = Math.floor(zms - day1 * 24 * 60 * 60 - hour * 3600 - minute * 60);
        if (fmt == null) {//如果fmt为null则表示没有设定格式,按固定格式输出
            return "<tt>" + day1 + "</tt>天<tt>" + hour + "</tt>小时<tt>" + minute + "</tt>分<tt>" + second + "</tt>秒";
        }
        else {
            //利用fmt参数进行格式化.格式化函数在aa.js中
            if (day1 == 0) { var a = fmt.split("{1}")[1]; if (a) { fmt = "{1}" + a; } }
            if (day1 == 0 && hour == 0) { var a = fmt.split("{2}")[1]; if (a) { fmt = "{2}" + a; } }
            if (day1 == 0 && hour == 0 && minute == 0) { var a = fmt.split("{3}")[1]; if (a) { fmt = "{3}" + a; } }
            return fmt.format(day1, hour, minute, second);
        }
    }
    else {
        return "";
    }
}

//倒计时