$(function () {
    auto_size(), $(window).resize(auto_size);
    layui.use(['layer','upload','form'], function (args) {
        var layer = layui.layer;
        var upload = layui.upload;
        var form = layui.form;
        var up = upload.render({
            elem: '.user-up',
            url: '/kj/ajax.aspx', 
            data: {act:"fileup"},
            done: function (res) {
                this.item.prev().val(res[0]);
                this.item.prev().prev().attr("src",res[0].replace("~/","/"));
            }
        });
        form.verify({
            password: [/^[\w.-]{6}$/, "密码必须为6位及以上字母数字下划线半角句号组合"],
            cpInfo:[/^\S.*$/,"您必须添加至少一个产品"]
        });
        form.on("radio(radiolist)", function (data) {
            $(data.elem).parent().prev().val(data.value);
        });
        form.on("submit", function (data) {
            var params = data.field;
            $.post("/kj/ajax.aspx", params, function (res) {
                res = JSON.parse(res);
                if (res.error) {
                    layer.msg(res.msg, {anim:0})
                } else {
                    if (res.msg) {
                        if (res.doing) {
                            layer.msg(res.msg, { anim: 0,time: 1000 }, function () {
                                eval(res.doing);
                            });
                        } else {
                            layer.msg(res.msg, { anim: 0, time: 1000 })
                        }
                    }
                    else if (res.doing) {
                        eval(res.doing);
                    }
                }
            })
            return false;
        });
        form.on("select(cplxs)", function (data) {
            $.post("/kj/ajax.aspx", { act: "getcps", lx: data.value }, function (data, status) {
                if (status == "success") {
                    data = JSON.parse(data);
                    var str = "";
                    $.each(data, function (k, v) {
                        if (k == 0) { $(".cplink").attr("href", "/cp.aspx?id=" + v.id);}
                        str += "<option value='" + v.id + "'>" + v.bh + "</option>";
                    });
                    $(".cplbs").html(str);
                    form.render('select')
                }
            });
        });
        form.on("select(cplbs)", function (data) {
            $(".cplink").attr("href", "/cp.aspx?id=" + data.value);
        });
        layer.photos({ photos: ".gallery", anim:0 });
    });

    $(".blist").slick({
        dots: true,
        dotsClass: "slick-dots bctrl",
        autoplay: true,
        autoplaySpeed:10000
    })
    $(".totop").click(function () {
        $("body,html").animate({ scrollTop: 0 }, "slow");
    });
    $(".navopen").click(function () {
        $(".topm2").slideToggle();
    });
    if ($(".ci2c").length > 4) {
        $(".ci2list").slick({
            centerMode: true,
            swipeToSlide: true,
            slidesToShow: 3
        });
        $(".ci2c").on("click", function () {
            $(".ci2list").slick("slickGoTo", $(this).data("slick-index"));
            $(".ci211-img").attr("src", $(".ci2c-img", $(this)).attr("src"));
        });
    } else {
        $(".ci2c:first-child").addClass("active");
        $(".ci2c").on("click", function () {
            $(this).addClass("active").siblings().removeClass("active");
            $(".ci211-img").attr("src", $(".ci2c-img", $(this)).attr("src"));
        });
    }
    $(".ci211-img").attr("src", $(".ci2c:first-child .ci2c-img").attr("src"));
    $(".ci21b").removeClass("op0");
    order();
    $(".odb-shu").change(function () {
        var shu = $(this).val().match(/\d+/);
        shu = shu && !isNaN(parseInt(shu[0])) ? shu[0] : 0;
        $(this).val(shu);
        if (shu != 0) {
            order();
        } else {
            $(".orderInfo").val("");
        }
    });

    $(".img-zoom-box").mousemove(function (e) {
        var b = $(this);
        var simg = b.find(".img-zoom-simg");
        var sha = b.find(".img-zoom-shadow");
        var w = b.width() - sha.width();
        var h = b.height() - sha.height();
        var l = e.pageX - b.offset().left - (sha.width()/2);
        var t = e.pageY - b.offset().top - (sha.height() / 2);
        l = l < 0 ? 0 : l > w ? w : l;
        t = t < 0 ? 0 : t > h ? h : t;
        sha.css({ left: l, top: t });
        var big = b.next();
        big.width(b.height());
        var bl = big.width() / sha.width();
        var bimg = big.find("img");
        var src = simg.data("bimg");
        src = src ? src : simg.attr("src");
        bimg.attr("src", src)
        bimg.width(b.width() * bl);
        bimg.height(b.height() * bl);
        bimg.css({ left: -l*bl, top: -t*bl });
    });


});

function auto_size() {
    var view = client();
    var h = view.height - $(".top").innerHeight() - $(".bot").innerHeight();
    $(".all-c").css("min-height", h);
}
function order() {
    if ($(".orderInfo").length) {
        var arr = [];
        $(".odb-shu").each(function () {
            if ($(this).val()) {
                arr.push({ id: $(this).data("id"), bt: $(this).data("name"), shu: $(this).val() });
            }
        });
        //console.log(JSON.stringify(arr));
        $(".orderInfo").val(JSON.stringify(arr));
    }
}

