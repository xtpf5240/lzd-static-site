/// <reference path="pub/jquery.js" />


$(function () {
    $('.inp-date').focus(function () {
        //获得焦点
        this.blur();
    });
      
    //上传按钮
    $('.upbtn').click(function () {
        if ($.browser.msie) {
            // 此浏览器为 IE
            $txt = $(this).prev();
            $img = $(this).prev().prev();
            var upurl = path + "bian/asp.net/hyup.ashx";
            var w = $img.attr("w");
            var h = $img.attr("h");
            var fname = $img.attr("fname");
            if (w || h || fname) {
                upurl += "?";
            }
            if (w) { upurl += "&w=" + w + ""; }
            if (h) { upurl += "&h=" + h + ""; }
            if (fname) { upurl += "&fname=" + fname + ""; }
            var editor = KindEditor.editor({
                uploadJson: upurl
            });

            editor.loadPlugin('image', function () {
                //图片弹窗的基本参数配置
                editor.plugin.imageDialog({
                    //  showLocal: false, //不开启本地图片上传
                    showRemote: false, //网络图片不开启

                    //  imageUrl: $txt.val(), //如果图片路径框内有内容直接赋值于弹出框的图片地址文本框
                    //点击弹窗内”确定“按钮所执行的逻辑
                    clickFn: function (url, title, width, height, border, align) {
                        url = url.substr(url.indexOf('~'));
                        $txt.val(url); //获取图片地址
                        $img.attr("src", path + url.replace("~/", "") + "?tim=" + new Date().getTime()); //获取图片地址
                        editor.hideDialog(); //隐藏弹窗
                    }
                });
            });
        } else {
            // 非 IE
            var lx = $(this).attr("lx");
            if (!lx) { lx = "image"; }
            var upurl = path + "bian/asp.net/hyup.ashx?dir=" + lx;
            $img = $(this).prev().prev();
            if ($img.length > 0 && $img[0].tagName == "IMG") {
                var w = $img.attr("w");
                var h = $img.attr("h");
                var fname = $img.attr("fname");
                if (w) { upurl += "&w=" + w + ""; }
                if (h) { upurl += "&h=" + h + ""; }
                if (fname) { upurl += "&fname=" + fname + ""; }
            }
            var aid = "aid" + new Date().getTime();
            $(this).prev().attr("aid", aid);
            $file = $("<div class='hyup' id='" + aid + "' style='display:none;'><iframe name='upiframe_" + aid + "'></iframe><form method='post' enctype='multipart/form-data' action='" + upurl + "' target='upiframe_" + aid + "'><input name='imgFile' type='file' onchange='submit();hy_upload(this);' /></form></div>");
            $file.appendTo($("body").eq(0));
            $file.find("[name='imgFile']").click();
        }
    });

    //批量上传图片
    jQuery(document).ready(function ($) {
        $(".upfile-btn").click(function () {
            if ($(".upimg-box li").length < 6) {

                $(this).parents(".fileup").find("input.upfile").click();
            } else {
                alt("超过上传限制数量！");
            }
        });
        $(document).on("click", ".upimg-box li:not(.upfile-btn)", function () {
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
        $(".upfile").change(function () {
            var fd = new FormData();
            fd.append("mod", "fileup");
            fd.append("path", "up2");
            for (var i = 0; i < $(".upfile")[0].files.length; i++) {
                fd.append("file", $(".upfile")[0].files[i]);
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
                            for (var i = 0; i < JSON.parse(data)["arr"].length && i < 6 - $(".upimg-box li").length; i++) {
                                str += "<li style='height:" + $(".upfile-btn").innerHeight() + "px'><div><a class='close'>&times;</a><a class='setfm'>封面</a>";
                                str += "<img src='/up2/" + JSON.parse(data)["arr"][i] + "'/></div></li>";
                            }
                            $(".upfile-btn").before(str);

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


});

KindEditor.ready(function (K) {
    var editor1 = K.create('.edit', {
        allowFileManager: true,
        cssPath: path + 'bian/plugins/code/prettify.css',
        uploadJson: path + 'bian/asp.net/hyup2.ashx',
        allowPreviewEmoticons: false,
        allowImageUpload: true,
        afterCreate: function () {
            this.loadPlugin('autoheight');
        },
        items: [
            'justifyleft', 'justifycenter', 'justifyright',
            'justifyfull', 'insertorderedlist', 'insertunorderedlist', 'indent', 'outdent', 'subscript',
            'superscript',
            'formatblock', 'fontname', 'fontsize', '|', 'forecolor', 'hilitecolor', 'bold',
            'italic', 'underline', 'strikethrough', 'lineheight', 'removeformat', '|', 'table', 'hr', 'emoticons',
            'link', 'unlink', '|', 'image']
    });
    prettyPrint();
});