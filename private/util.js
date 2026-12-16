//基于swiper.js
/**
 * 轮播初始化
 * @param {any} el 元素
 */
function banner(el,param) {
    if ($(el).length) {
        var params = {
            spaceBetween: 10,
            loop: true,
            speed: 600,
            navigation: {
                nextEl: el + "-next",
                prevEl: el + "-prev",
            },
            pagination: {
                el: el + "-ctrl",
                clickable: true,
            },
            autoplay: {
                delay: 5000,
                stopOnLastSlide: false,
                disableOnInteraction: true,
            }
        };
        $.extend(params, param);
        var banner = new Swiper(el, params);
        $(el).hover(function () {
            banner.autoplay.stop();
        }, function () {
            banner.autoplay.start();
        });
        return banner;
    }
}
/**
 * 跑马灯
 * @param {any} el          元素
 * @param {any} param       定制属性
 * @param {any} height      banner高度
 */
function gdban(el, param, height) {
    if ($(el).length) {
        if (height) { $(el).height(height); }
        params = {
            loop: true,
            freeMode: true,
            speed: 3000,
            autoplay: {
                delay: 1,
                stopOnLastSlide: false,
                disableOnInteraction: true,
            }
        };
        $.extend(params, param);
        var sw = new Swiper(el, params);
        sw.$wrapperEl.css("transition-timing-function", "linear");
        $(el).hover(function () {
            sw.autoplay.stop();
        }, function () {
            sw.autoplay.start();
        });
    }
}

//基于txmap.js
var txmap_key = "ZFSBZ-KN3KS-LEWO3-6YUUA-Y2TUT-3ABJK";
/**
* 获取坐标
* @param {any} fn 回调方法
*/
function getPoi(fn) {
    if (/(iphone|android)/i.test(navigator.userAgent.toLowerCase())) {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function (res) {
                zbzh(res.coords.latitude + "," + res.coords.longitude, 1, fn);
            })
        }
    } else {
        var url = "https://apis.map.qq.com/ws/location/v1/ip?output=jsonp&callback=?&key=" + txmap_key;
        $.getJSON(url, function (res) {
            if (res.status == 0) {
                fn(res.result.location);
            } else {
                console.log(res.message);
            }
        });

    }
};
/**
 * 坐标解析
 * @param {any} poi 坐标
 * @param {any} fn  回调方法
 */
function poi2dz(poi, fn) {
    var url = "https://apis.map.qq.com/ws/geocoder/v1/?output=jsonp&callback=?&key=" + txmap_key + "&location=" + poi.lat + "," + poi.lng;
    $.getJSON(url, function (res) {
        if (res.status == 0) {
            fn(res.result);
        } else {
            console.log(res.message);
        }
    });
}
/**
 * 地址解析
 * @param {any} dz   地址
 * @param {any} city 所在城市
 * @param {any} fn   回调方法
 */
function dz2poi(dz, city, fn) {
    var url = "https://apis.map.qq.com/ws/geocoder/v1/?output=jsonp&callback=?&key=" + txmap_key + "&city=" + city + "&address=" + dz;
    $.getJSON(url, function (res) {
        if (res.status == 0) {
            fn(res.result);
        } else {
            console.log(res.message);
        }
    });
}
/**
 * 路线规划
 * @param {any} mode 出行方式
 * @param {any} data 参数对象
 * @param {any} fn   回调方法
 */
function lxgh(mode,data, fn) {
    var url = "https://apis.map.qq.com/ws/direction/v1/" + mode + "/?output=jsonp&callback=?&key=" + txmap_key;
    for (var k in data) {
        if (k) { url += "&" + k + "=" + data[k];}
    }
    $.getJSON(url, function (res) {
        if (res.status == 0) {
            var routes = res.result.routes;
            for (var j = 0; j < routes.length; j++) {
                var coors = routes[j].polyline;
                for (var i = 2; i < coors.length; i++) { coors[i] = Math.round((coors[i - 2] + coors[i] / 1000000)*100000)/100000; }
            }
            fn(res.result);
        } else {
            console.log(res.message);
        }
    });
}
/**
 * 距离计算
 * @param {any} mode 出行方式
 * @param {any} from 起始坐标
 * @param {any} to   结束坐标
 * @param {any} fn   回调方法
 */
function juli(mode, from, to, fn) {
    var url = "https://apis.map.qq.com/ws/distance/v1/matrix/?output=jsonp&callback=?&key=" + txmap_key + "&mode=" + mode + "&from=" + from + "&to=" + to;
    $.getJSON(url, function (res) {
        if (res.status == 0) {
            fn(res.result);
        } else {
            console.log(res.message);
        }
    });
}
/**
 * 坐标转换
 * @param {any} poi  坐标
 * @param {any} type 坐标类型    
 * @param {any} fn   回调方法
 */
function zbzh(poi, type, fn) {
    var url = "https://apis.map.qq.com/ws/coord/v1/translate?output=jsonp&callback=?&key=" + txmap_key + "&locations=" + poi + "&type=" + type;
    $.getJSON(url, function (res) {
        if (res.status == 0) {
            fn(res.locations[0]);
        } else {
            console.log(res.message);
        }
    });
}
/**
 * IP定位
 * @param {any} ip IP
 * @param {any} fn 回调方法
 */
function ip2poi(ip, fn) {
    var url = "https://apis.map.qq.com/ws/location/v1/ip?output=jsonp&callback=?&key=" + txmap_key + "&ip=" + ip;
    $.getJSON(url, function (res) {
        if (res.status == 0) {
            fn(res.result);
        } else {
            console.log(res.message);
        }
    });
}
/**
 * 地点搜索
 * @param {any} skw      关键词
 * @param {any} boundary 范围({定点：region(city_name<城市名称>[,auto_extend<是否扩大范围[0,1]>][,lat,lng<中心坐标>])},{圆形范围：nearby(lat,lng,radius<半径/米>[, auto_extend])},{矩形范围：rectangle(lat,lng<左下/西南>, lat,lng<右上/东北>)})
 * @param {any} size
 * @param {any} page
 * @param {any} fn
 */
function searchMap(skw, boundary, size, page, fn) {
    var url = "https://apis.map.qq.com/ws/place/v1/search?output=jsonp&callback=?&key=" + txmap_key;
    url += "&boundary=" + boundary + "keyword=" + skw + "&page_size=" + size + "&page_index" + page;
    $.getJSON(url, function (res) {
        if (res.status == 0) {
            fn(res.data);
        } else {
            console.log(res.message);
        }
    });
}
/**
 * 地图搜索
 * @param {any} skw      关键词
 * @param {any} city     城市
 * @param {any} location 坐标
 * @param {any} fn       回调方法
 */
function searchMap2(skw, city, location, fn) {
    var url = "https://apis.map.qq.com/ws/place/v1/suggestion?output=jsonp&callback=?&key=" + txmap_key;
    url += "&region=" + city + "&location=" + location + "keyword=" + skw + "&page_size=" + size + "&page_index" + page;
    $.getJSON(url, function (res) {
        if (res.status == 0) {
            fn(res.data);
        } else {
            console.log(res.message);
        }
    });
}
/**
 * 生成地图
 * @param {any} lat  纬度
 * @param {any} lng  经度
 */
function createMap(lat,lng) {
    //定义地图中心点坐标
    var center = new TMap.LatLng(lat, lng)
    //定义map变量，调用 TMap.Map() 构造函数创建地图
    var map = new TMap.Map(document.getElementById('txmap'), {
        center: center,//设置地图中心点坐标
        zoom: 10,   //设置地图缩放级别
    });
    return map;
}
/**
 * 添加点标记
 * @param {any} marker 点标记对象
 * @param {any} data   数据([{lat<纬度>,lng<经度>,title<标题>,content<内容>}])
 * @param {any} map    所属地图
 * @param {any} ico    标记图标
 */
function addMarker(marker, data, map, ico) {
    var geometries = [];
    for (var i = 0; i < data.length; i++) {
        geometries.push({
            "id": "marker"+i,   //点标记唯一标识，后续如果有删除、修改位置等操作，都需要此id
            "styleId": 'myStyle',  //指定样式id
            "position": new TMap.LatLng(data[i].lat, data[i].lng),  //点标记坐标位置
            "properties": {//自定义属性
                "ms": data[i].ms
            }
        })
    }
    if (marker) {
        marker.add(geometries);
    } else {
        var styleObj = {
            "width": 25,  // 点标记样式宽度（像素）
            "height": 35, // 点标记样式高度（像素）
            //焦点在图片中的像素位置，一般大头针类似形式的图片以针尖位置做为焦点，圆形点以圆心位置为焦点
            "anchor": { x: 16, y: 32 }
        };
        if (ico) { styleObj.src = ico;}
        marker = new TMap.MultiMarker({
            map: map,  //指定地图容器
            //样式定义
            styles: {
                //创建一个styleId为"myStyle"的样式（styles的子属性名即为styleId）
                "myStyle": new TMap.MarkerStyle(styleObj)
            },
            //点标记数据数组
            geometries: geometries
        });
    }
}
/**
 * 添加信息窗口
 * @param {any} map    地图
 * @param {any} poi    坐标位置
 * @param {any} marker 点标记对象
 * @param {any} x      x轴偏移
 * @param {any} y      y轴偏移
 */
function addInfo(map, poi, marker, x, y) {
    var infoWindow = new TMap.InfoWindow({
        map: map,
        position: poi,
        offset: { x: x, y: y } //设置信息窗相对position偏移像素，为了使其显示在Marker的上方
    });
    infoWindow.close();//初始关闭信息窗关闭
    //监听标注点击事件
    marker.on("click", function (evt) {
        //设置infoWindow
        infoWindow.open(); //打开信息窗
        infoWindow.setPosition(evt.geometry.position);//设置信息窗位置
        var infob = $("<div></div>");
        var info = $("<div class='txmap-infobox'></div>");
        info.append("<div class='txmap-infobt'>" + evt.geometry.properties.title + "</div>");
        info.append("<div class='txmap-infonr'>" + evt.geometry.properties.content + "</div>");
        info.appendTo(infob);
        infoWindow.setContent(infob.html());//设置信息窗内容
    })
}


/**
 * 设置cookie
 * @param {any} key    键
 * @param {any} value  值
 * @param {any} exdays 保存时间
 */
function setCookie(key, value, exdays) {
    var expires = "";
    if (exdays) {
        var d = new Date();
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        var expires = "expires=" + d.toGMTString();
    }
    document.cookie = key + "=" + encodeURI(value) + "; " + expires;
}
/**
 * 获取cookie
 * @param {any} key 键
 */
function getCookie(key) {
    var name = key + "=";
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i].trim();
        if (c.indexOf(name) == 0) {
            return decodeURI(c.substring(name.length, c.length));
        }
    }
    return "";
}
/**
 * 表单提交
 * @param {any} formData 表单数据
 * @param {any} yzobj    验证对象
 * @param {any} fn       回调方法
 */
function formSub(formData,yzobj,fn) {
    var postData = {};
    for (var i = 0; i < formData.length; i++) {
        var v = formData[i];
        if (typeof(yzobj[v.name]) != 'undefined' && !yzgs(v.value, yzobj[v.name])) { return false;  }
        if (v.value) { postData[v.name] = v.value;}
    }
    $.post("/kj/ajax.aspx", postData, function (data) {
        try {
            fn(data); 
        } catch (e) {
            console.error(e);
            alt("err");
        }
    })
}
/**
 * 弹窗后执行
 * @param {any} msg 弹窗内容
 * @param {any} fn  弹窗确定后执行方法
 */
function alt2(msg, fn) {
    popTipShow.alert('提示信息', msg, ['知道了'],
        function (e) {
            var button = $(e.target).attr('class');
            if (button == 'ok') {
                fn();
            }
        }
    );
}
/**
 * 验证格式
 * @param {any} val 内容
 * @param {any} type 验证类型(默认非空)
 */
function yzgs(val, type) {
    var flag = true;
    var msg = "";
    switch (type) {
        case "tel":
            flag = /^1[3456789]\d{9}$/.test(val);
            msg = "手机号码有误";
            break;
        case "mail":
            flag = /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(val);
            msg = "邮箱格式有误";
            break;
        case "pwd":
            flag = /^\w{6}$/.test(val);
            msg = "密码必须为6及以上英文数字下划线";
            break;
        default:
            flag = /^\S+$/.test(val);
            msg = "必填项不能为空";
            break;
    }
    if (!flag) { alt(msg);}
    return flag;
}

/**
 * 判断滚轮方向
 * @param {any} fn 回调方法
 */
function handdir(fn) {
    if (window.addEventListener)//FF,火狐浏览器会识别该方法
    {
        window.addEventListener('DOMMouseScroll', wheel, false);
    }
    window.onmousewheel = document.onmousewheel = wheel;//W3C
    //统一处理滚轮滚动事件
    function wheel(event) {
        var delta = 0;
        if (!event) event = window.event;
        if (event.wheelDelta) {//IE、chrome浏览器使用的是wheelDelta，并且值为“正负120”
            delta = event.wheelDelta / 120;
            if (window.opera) delta = -delta;//因为IE、chrome等向下滚动是负值，FF是正值，为了处理一致性，在此取反处理
        } else if (event.detail) {//FF浏览器使用的是detail,其值为“正负3”
            delta = -event.detail / 3;
        }
        if (delta) { fn(delta); }
    }
}
/**
 * 上传文件
 * @param {any} e    元素
 * @param {any} path 文件保存路径
 * @param {any} fn   上传成功回调方法
 */
function upfile(e, path, fn) {
    var fd = new FormData();
    for (var i = 0; i < e.files.length; i++) {
        fd.append("file", e.files[i]);
    }
    fd.append("act", "fileup");
    fd.append("path", path);
    $.ajax({
        url: "/kj/ajax.aspx",
        type: "POST",
        data: fd,
        contentType: false,
        processData: false,
        cache: false,
        success: function (data) {
            fn(data);
        }
    });
}
/**
     * 点击图片刷新(用于图片验证码)
     * @param {any} obj 图片元素
     */
function imgres(obj) {
    var src = $(obj).attr("srcbf");
    if (!src) {
        src = $(obj).attr("src");
        $(obj).attr("srcbf", src);
    }
    $(obj).attr("src", src + "?t=" + new Date().getTime());
}
/**
 * 发送验证码
 * @param {any} el 发送按钮
 */
function yzmSend(el,mode,inpel) {
    if (!$(el).hasClass("running")) {
        var mode = mode || $("input[name=mode]", $(el).parents(".dlzc")).val();
        var uname = inpel ? $(inpel).val():$("input[name=name]", $(el).parents(".layui-form")).val();
        $.post("/kj/ajax.aspx", { act: "yzm", mode: mode, uname: uname }, function (data) {
            if (data == 1) {
                hy_alt("验证码已发送至：" + uname + "，请注意查收");
                djs($(el), 120);
            } else if (!isNaN(parseInt(data))) {
                hy_alt("操作频繁，请等待...");
                djs($(el), parseInt(data));
            }
            else {
                hy_alt(data);
            }
        })
    }
}
/**
 * 发送验证码倒计时
 * @param {any} el 发送按钮(jquery对象)
 * @param {any} sj 剩余时间
 */
function djs(el, sj) {
    if (sj >= 0) {
        if (!el.hasClass("running")) { el.addClass("running"); }
        el.text("发送(" + sj + ")");
        setTimeout(function () {
            sj--;
            djs(el, sj);
        }, 1000);
    } else {
        el.removeClass("running").text("发送");
    }
}


//获取屏幕可视区域的宽高
function client() {
    if (window.innerHeight !== undefined) {
        return {
            "width": window.innerWidth,
            "height": window.innerHeight
        }
    } else if (document.compatMode === "CSS1Compat") {
        return {
            "width": document.documentElement.clientWidth,
            "height": document.documentElement.clientHeight
        }
    } else {
        return {
            "width": document.body.clientWidth,
            "height": document.body.clientHeight
        }
    }
}

//fullScreen()和exitScreen()有多种实现方式，此处只使用了其中一种
//全屏
function fullScreen() {
    var element = document.documentElement;
    if (element.requestFullscreen) {
        element.requestFullscreen();
    } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen();
    } else if (element.mozRequestFullScreen) {
        element.mozRequestFullScreen();
    } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen();
    }
}

//退出全屏 
function exitFullscreen() {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
    } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    }
}

//监听window是否全屏,支持esc键退出
function isFull() {
    var isFull = !!(document.webkitIsFullScreen || document.mozFullScreen ||
        document.msFullscreenElement || document.fullscreenElement
    );
    return isFull;
}

/*扩展字符串repeat方法*/
if (typeof String.prototype.repeat == 'undefined') {
    String.prototype.repeat = function (n) {
        var str = this;
        return (new Array(n + 1)).join(str);
    }
}
/*扩展数值isNaN方法*/
if (typeof Number.isNaN == 'undefined') {
    Number.isNaN = function (obj) {
        return typeof (obj) === 'number' && isNaN(obj)
    }
}


// 加入收藏 <a href="javascript:;" onclick="addFavorite(window.location,document.title)">加入收藏</a>
function addFavorite(url, title) {
    url = url || window.location;
    title = title || document.title;
    var ua = navigator.userAgent.toLowerCase();
    if (ua.indexOf("msie 8") > -1) {
        external.AddToFavoritesBar(url, title, '');//IE8
    } else {
        try {
            window.external.addFavorite(url, title);
        } catch (e) {
            try {
                window.sidebar.addPanel(title, url, "");//firefox
            } catch (e) {
                alert("加入收藏失败，请使用Ctrl+D进行添加");
            }
        }
    }
}

//设为首页 <a href="javascript:;" onclick="setHome(this,window.location)" >设为首页</a>
function setHome(obj, vrl) {
    vrl = vrl || window.location;
    try {
        obj.style.behavior = 'url(#default#homepage)';
        obj.setHomePage(vrl);
    }
    catch (e) {
        if (window.netscape) {
            try {
                netscape.security.PrivilegeManager.enablePrivilege("UniversalXPConnect");
            }
            catch (e) {
                alert("此操作被浏览器拒绝！\n请在浏览器地址栏输入“about:config”并回车\n然后将 [signed.applets.codebase_principal_support]的值设置为'true',双击即可。");
            }
            var prefs = Components.classes['@mozilla.org/preferences-service;1'].getService(Components.interfaces.nsIPrefBranch);
            prefs.setCharPref('browser.startup.homepage', vrl);
        } else {
            alert("您的浏览器不支持，请按照下面步骤操作：1.打开浏览器设置。2.点击设置网页。3.输入：" + vrl + "点击确定。");
        }
    }
}

/**
 * 无缝滚动
 * @param {any} speed   滚动速度
 * @param {any} dir     滚动方向(top:向上，left:向左)
 */
$.fn.extend({
    gundong: function gundong(opt) {
        //默认配置参数
        var def = {
            speed: 100,
            dir:"top"
        };
        opt = extend(def, opt, true);
        scroll($(this).children().first(), opt.speed, opt.dir);
        //添加悬浮事件
        $(this).hover(function () {
            $(this).children().first().stop(true);
        }, function () {
                scroll($(this).children().first(), opt.speed, opt.dir);
        });
        //合并对象
        function extend(o, n, override) {
            for (var key in n) {
                if (n.hasOwnProperty(key) && (!o.hasOwnProperty(key) || override)) {
                    o[key] = n[key];
                }
            }
            return o;
        }
        //滚动主方法
        function scroll(el, speed, dir) {
            var next = el.next();
            if (dir == "top") {
                var top = parseInt(el.css("margin-top").replace("px"));
                var h = el.innerHeight();
                var time = parseInt((h + top) / speed * 1000);
                el.animate({ marginTop: 0 - h }, time, "linear", function () {
                    $(this).appendTo($(this).parent()).css("margin", "0");
                    scroll(next, speed, dir)
                });
            } else {
                var left = parseInt(el.css("margin-left").replace("px"));
                var w = el.innerWidth();
                var time = parseInt((w + left) / speed * 1000);
                el.animate({ marginLeft: 0 - w }, time, "linear", function () {
                    $(this).appendTo($(this).parent()).css("margin", "0");
                    scroll(next, speed, dir)
                });
            }
        }
    }
});



