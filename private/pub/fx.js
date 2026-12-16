document.write("<script language=javascript src='https://res.wx.qq.com/open/js/jweixin-1.2.0.js'></script>");


$(function () {

    var link = encodeURI(location.href);
    $.ajax({
        url: "/kj/wx.aspx",//后台给你提供的接口
        type: "GET",
        data: {
            url: link,
            lx: "hyup"
        },
        async: false,
        dataType: "json",
        success: function (data) {
            console.log(data);
            wx.config({
                debug: false, // 开启调试模式,调用的所有api的返回值会在客户端alert出来
                appId: data.appId, // 必填，公众号的唯一标识
                timestamp: data.timestamp, // 必填，生成签名的时间戳
                nonceStr: data.nonceStr, // 必填，生成签名的随机串
                signature: data.signature,// 必填，签名，见附录1
                jsApiList: [
                    "onMenuShareTimeline",
                    "onMenuShareAppMessage"
                ] // 必填，需要使用的JS接口列表，所有JS接口列表见附录2
            });
            wx.error(function (res) {
                alert(res);
            });
        },
        error: function (error) {
            alert(error)
        }
    });

    wx.ready(function () {   //需在用户可能点击分享按钮前就先调用

        // 分享到朋友圈
        wx.onMenuShareTimeline({
            title: "", // 分享标题
            desc: "https://" + location.host, // 分享描述
            link: link, // 分享链接
            imgUrl: "https://" + location.host + "/img/ewm.jpg", // 分享图标
            success: function () {
                // alert("成功");
            },
            cancel: function () {
                // alert("失败")
            }
        });
        // 分享给朋友
        wx.onMenuShareAppMessage({
            title: "", // 分享标题
            desc: "https://" + location.host, // 分享描述
            link: link, // 分享链接
            imgUrl: "https://" + location.host + "/img/ewm.jpg", // 分享图标
            success: function () {
                // alert("成功");
            },
            cancel: function () {
                // alert("失败")
            }
        });

    });
})