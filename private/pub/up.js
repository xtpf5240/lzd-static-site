document.write("<script language=javascript src='https://res.wx.qq.com/open/js/jweixin-1.2.0.js'></script>");

$(function () { 

    $(".hyup").click(function () {
        if (isWeiXin() == false) {
             
            $(this).prev().click();  
            $(this).prev().change(function () { 

                var tp = $(this)[0].files[0]; 
                if (tp.length != 0) {

                    $(this).prev().attr("src", "/img/loading.gif");
                    var formData = new FormData();
                    formData.append("mod", "hyup");
                    formData.append("dir", "image");
                    formData.append("lu", "/up2/");
                    formData.append("fd", tp);

                    var obj = $(this);

                    $.ajax({
                        url: "/kj/ajax.aspx?",
                        type: "POST",
                        data: formData,
                        processData: false,
                        contentType: false,
                        success: function (res) {  

                            if (JSON.parse(res).cuo == 0) { 
                                var aa = JSON.parse(res).tp; //vivo手机不加会上传不了
                                obj.prev().attr("src", aa);
                                obj.prev().prev().val(aa);
                            }
                            else { 
                                obj.prev().attr("src", "");
                                alt(JSON.parse(res).ts);
                            }

                        }
                    });

                }
            }) 
        }
        else {
            
            if (1==1) {   //默认开启微信上传接口
                var link = location.href;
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
                                'chooseImage',
                                'uploadImage'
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
                openCamera($(this));
            }
            else {
                $(this).prev().click(); 
            }
        }
    });
    
    function openCamera(obj) {
       
        wx.chooseImage({
            count: 1, // 默认9
            sizeType: ['original', 'compressed'], // 指定是原图还是压缩图，默认都有
            sourceType: ['album', 'camera'], // 指定来源是相册还是相机，默认都有
            success: function (res) {
                 
                var localIds = res.localIds; // 返回选定照片的本地ID列表，localId可以作为img标签的src属性显示图片
                wx.uploadImage({
                    localId: localIds.toString(), // 需要上传的图片的本地ID，由chooseImage接口获得
                    isShowProgressTips: 1, // 默认为1，显示进度提示
                    success: function (res) {
                        var serverId = res.serverId; // 返回图片的服务器端ID 
                        //在页面显示图片 
                        console.log(serverId);
                       
                        $.ajax({
                            type: "post",
                            url: "/kj/ajax.aspx",//mediaId这个就是微信返回的id传到后台
                            data: {
                                serverId: serverId,
                                mod: "hyupwx",
                                dir: "image",
                                lu: "/up2/"
                            },
                            dataType: "json",
                            success: function (res) { 

                                console.log(res); 
                                if (res.cuo == 0) {     //不解析直接用，否则出错

                                    var aa = res.tp;
                                    obj.prev().prev().attr("src", aa); 
                                    obj.prev().prev().prev().val(aa);

                                }
                                else {
                                    obj.prev().prev().attr("src", "");
                                    alt(res.ts);
                                }

                            }
                        });

                    }, fail: function (res) {
                        alert('上传图片失败，请重试')
                    }
                });
            }
        });
    } 
    function isWeiXin() {
        var ua = window.navigator.userAgent.toLowerCase();
        if (ua.match(/MicroMessenger/i) == 'micromessenger') {
            return true;
        } else {
            return false;
        }
    }

     
    jQuery(document).ready(function ($) {
        $(".hyuplist").click(function () {

            var shu = 5;
            if (isWeiXin() == false) {
                if ($(".upimg-box li").length <= shu) {
                    $(this).parents(".fileup").find("input.upfilelist").click();
                } else {
                    alt("超过上传限制数量！");
                }

            }
            else {
                if (1 == 1) {

                    var link = location.href;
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
                                    'chooseImage',
                                    'uploadImage'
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
                    openCameralist($(this));


                } else {

                    if ($(".upimg-box li").length <= shu) {
                        $(this).parents(".fileup").find("input.upfilelist").click();
                    } else {
                        alt("超过上传限制数量！");
                    }
                }

            }
          
           
        });
        $(document).on("click", ".upimg-box li:not(.hyuplist)", function () {
            if ($(this).hasClass("active")) {
                $(this).removeClass("active").find(".setfm").animate({ bottom: "-32px" });

                $(".tp").val("");
                var html = $(".upimg-box ul").html();//tp2的html记录
                $(".tp2").val(html);

            } else {
                $(this).parents(".upimg-box").find("li.active").removeClass("active").find(".setfm").animate({ bottom: "-32px" });
                $(this).addClass("active").find(".setfm").animate({ bottom: "0" });

                $(".tp").val("");
                var html = $(".upimg-box ul").html();//tp2的html记录
                $(".tp2").val(html);

            }
        });
        $(document).on("click", ".upimg-box .close", function () {
            $(this).parent().parent().remove();

            $(".tp").val("");
            var html = $(".upimg-box ul").html();//tp2的html记录
            $(".tp2").val(html);

        });
        $(".upfilelist").change(function () {
            var fd = new FormData();
            fd.append("mod", "fileup");
            fd.append("path", "up2");
            for (var i = 0; i < $(".upfilelist")[0].files.length; i++) {
                fd.append("file", $(".upfilelist")[0].files[i]);
            }
            $.ajax({
                url: "/kj/ajax.aspx",
                type: "POST",
                data: fd,
                contentType: false,
                processData: false,
                success: function (data, status) {
                    if (status == "success" && data) {
                        //console.log(JSON.parse(data));
                        try {
                            var str = "";
                            for (var i = 0; i < JSON.parse(data)["arr"].length && i <= 5 - $(".upimg-box li").length; i++) {
                                str += "<li style='height:" + $(".hyuplist").innerHeight() + "px'><div><a class='close'>&times;</a><a class='setfm'>封面</a>";
                                str += "<img src='/up2/" + JSON.parse(data)["arr"][i] + "'/></div></li>";
                            }
                            $(".hyuplist").before(str);

                            var html = $(".upimg-box ul").html();  //tp2的html记录
                            $(".tp2").val(html);

                        } catch (err) {
                            console.log(err);
                        }
                    }
                }
            });
        });
    });


    function openCameralist(obj) {

        wx.chooseImage({
            count: 5, // 默认9
            sizeType: ['original', 'compressed'], // 指定是原图还是压缩图，默认都有
            sourceType: ['album', 'camera'], // 指定来源是相册还是相机，默认都有
            success: function (res) {
                 
                var localIds = res.localIds; // 返回选定照片的本地ID列表，localId可以作为img标签的src属性显示图片 
                 
                wxUploadImg(localIds);
              
            }
        });
    }
    var idx = 0;
    var serverIds = "";
    function wxUploadImg(localIds) {

      
        wx.uploadImage({//获取图片媒体ID
         
            localId: localIds[idx].toString(),  // 需要上传的图片的本地ID
            isShowProgressTips: 1, // 默认为1，显示进度提示
            success: function (res) {//获取成功
               
                idx++
                //存储图片媒体ID，用，号分割
                serverIds += res.serverId + ','; 
                if (idx < localIds.length) { 
                    wxUploadImg(localIds); 
                }
                else {
                    
                    $.ajax({
                        type: "post",
                        url: "/kj/ajax.aspx",//mediaId这个就是微信返回的id传到后台
                        data: {
                            serverId: serverIds,
                            mod: "hyupwxlist",
                            dir: "image",
                            lu: "/up2/"
                        },
                        dataType: "json",
                        success: function (data) { 
                            
                            var str = "";
                            for (var i = 0; i < data["arr"].length && i <= 5 - $(".upimg-box li").length; i++) {
                                str += "<li style='height:" + $(".hyuplist").innerHeight() + "px'><div><a class='close'>&times;</a><a class='setfm'>封面</a>";
                                str += "<img src='/up2/" + data["arr"][i] + "'/></div></li>";
                            }
                            $(".hyuplist").before(str);

                            var html = $(".upimg-box ul").html();  //tp2的html记录
                            $(".tp2").val(html);

                        }
                    });


                    //上传序号归零
                    idx = 0;
                    serverIds = "";
                    
                }

            }
        })

    }
})