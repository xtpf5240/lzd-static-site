//BMap
; (function (undefined) {
    "use strict"
    var _global;

    // 工具函数
    // 对象合并
    function extend(o, n, override) {
        for (var key in n) {
            if (n.hasOwnProperty(key) && (!o.hasOwnProperty(key) || override)) {
                o[key] = n[key];
            }
        }
        return o;
    }
    // 插件构造函数 - 返回数组结构
    function BMutil(opt) {
        this._initial(opt);
    }

    BMutil.prototype = {
        constructor: this,
        _initial: function (opt) {
            // 默认参数
            var def = {
                mapid: "map",
                poi: "116.404, 39.915",
                city:"北京",
                zoom: 10,
                infoWindow: null
            };
            this.def = extend(def, opt, true); //配置参数
            if (!this.def.center) {
                this.def.center = this.getPoint(this.def.poi);
            }
            this.map = this.getMap();
        },

        /**
         * 创建地图
         * @param {any} mapid   页面地图div块id
         * @param {any} poi     中心坐标
         * @param {any} zoom    地图大小级别
         */
        getMap: function () {
            var _this = this;
            // 创建Map实例
            var map = new BMap.Map(_this.def.mapid);   
            // 初始化地图,设置中心点坐标和地图级别
            map.centerAndZoom(_this.def.center, _this.def.zoom);  
            //添加地图类型控件
            map.addControl(new BMap.MapTypeControl({
                mapTypes: [
                    BMAP_NORMAL_MAP,
                    BMAP_HYBRID_MAP
                ]
            }));
            //添加缩放控件
            map.addControl(new BMap.NavigationControl());
            //添加比例尺控件
            map.addControl(new BMap.ScaleControl()); 
            // 设置地图显示的城市 此项是必须设置的
            map.setCurrentCity(_this.def.city);          
            map.enableScrollWheelZoom(true); 
            return map;
        },

        /**
         * 字符串转坐标
         * @param {any} poistr 坐标字符串([lat,lng]116.680803,39.768234)
         */
        getPoint: function (poistr) {
            var parr = poistr.split(",");
            var poi = new BMap.Point(parseFloat(parr[0]), parseFloat(parr[1]));
            return poi;
        },

        /**
         * 添加点标记
         * @param {any} poi     坐标
         * @param {any} icon    图标
         * @param {any} callback 回调方法
         */
        addMarker: function (poi, icon, callback) {
            var _this = this;
            // 创建点标记
            var marker = new BMap.Marker(poi);
            if (icon) {
                var myIcon = new BMap.Icon(icon, new BMap.Size(52, 26));
                marker = new BMap.Marker(poi, {
                    icon: myIcon,
                });
            }
            // 跳动的动画
            marker.setAnimation(BMAP_ANIMATION_BOUNCE); 
            // 在地图上添加点标记
            _this.map.addOverlay(marker);
            marker.addEventListener("click", callback);
        },

        /**
         * 添加信息窗口
         * @param {any} content 内容
         * @param {any} opt     
         */
        getInfo: function (content, opt) {
            var _this = this;
            var opts = {
                width: 240,     // 信息窗口宽度
                height: 0,     // 信息窗口高度
                title: "", // 信息窗口标题
                message: ""
            }
            opts = extend(opts, opt, true);
            _this.def.infoWindow = new BMap.InfoWindow(content, opts);  // 创建信息窗口对象 

        },

        /**
         * 添加检索信息窗口
         * @param {any} content
         * @param {any} opt
         */
        getSearchInfo: function (content, opt) {
            var _this = this;
            var opts = {
                title: "",      //标题
                width: 270,             //宽度
                height: 0,              //高度
                panel: "panel",         //检索结果面板
                enableAutoPan: true,     //自动平移
                searchTypes: [
                    BMAPLIB_TAB_SEARCH,   //周边检索
                    BMAPLIB_TAB_TO_HERE,  //到这里去
                    BMAPLIB_TAB_FROM_HERE //从这里出发
                ]
            };
            opts = extend(opts, opt, true);
            _this.def.infoWindow = new BMapLib.SearchInfoWindow(_this.map, content, opts);
        },

        /**
         * marker点击事件
         * @param {any} poi      坐标
         * @param {any} title    信息标题
         * @param {any} content  信息描述
         */
        clickMarker: function (poi, title, content) {
            var _this = this;
            _this.map.panTo(poi);
            _this.getSearchInfo(content, { title: title });
            _this.def.infoWindow.open(poi);
        },

        /**
         * 路线规划
         * @param {any} from    起点
         * @param {any} to      终点
         * @param {any} type    交通方式
         * @param {any} callback 回调方法
         */
        route: function (from, to, type, callback) {
            type = type || "driving";
            var _this = this;
            var transit = null;
            var searchComplete = function (results) {
                if (transit.getStatus() != BMAP_STATUS_SUCCESS) {
                    return;
                }
                var plan = results.getPlan(0);
                callback({ duration: plan.getDuration(true), distance: plan.getDistance(true)});
            }
            switch (type) {
                //公交
                case "transit":
                    transit = new BMap.TransitRoute(_this.map, {
                        renderOptions: { map: _this.map, panel: 'result', autoViewport: true },
                        policy: 0,
                        onSearchComplete: searchComplete
                    });
                    break;
                //步行
                case "walking":
                    var transit = new BMap.WalkingRoute(_this.map, {
                        renderOptions: { map: _this.map, panel: "r-result", autoViewport: true },
                        onSearchComplete: searchComplete
                    });
                    break;
                //驾车
                default:
                    transit = new BMap.DrivingRoute(_this.map, {
                        renderOptions: { map: _this.map, autoViewport: true },
                        onSearchComplete: searchComplete,
                        onPolylinesSet: function () { }
                    });
                    break;
            }
            transit.search(from, to);
        },

        /**
         * 地址解析
         * @param {any} address 地址
         * @param {any} city    所在城市
         * @param {any} callback 回调方法
         */
        geoPoint: function (address, city, callback) {
            city = city || "中国";
            //创建地址解析器实例
            var myGeo = new BMap.Geocoder();
            // 将地址解析结果显示在地图上，并调整地图视野
            myGeo.getPoint(address, function (point) {
                point = new BMap.Point(point.lng, point.lat);
                callback(point);
            }, city)
        },

        /**
         * 地址逆解析
         * @param {any} point   坐标
         * @param {any} callback 回调方法
         */
        geoLocation: function (point,callback) {
            var myGeo = new BMap.Geocoder();
            myGeo.getLocation(point, function (rs) {
                var addComp = rs.addressComponents;
                callback(addComp);
            })
        }
    }
    // 最后将插件对象暴露给全局对象
    _global = (function () { return this || (0, eval)('this'); }());
    if (typeof module !== "undefined" && module.exports) {
        module.exports = BMutil;
    } else if (typeof define === "function" && define.amd) {
        define(function () { return BMutil; });
    } else {
        !('BMutil' in _global) && (_global.BMutil = BMutil);
    }
}())

//BMapGL
; (function (undefined) {
    "use strict"
    var _global;

    // 工具函数
    // 对象合并
    function extend(o, n, override) {
        for (var key in n) {
            if (n.hasOwnProperty(key) && (!o.hasOwnProperty(key) || override)) {
                o[key] = n[key];
            }
        }
        return o;
    }
    // 插件构造函数 - 返回数组结构
    function BMGLutil(opt) {
        this._initial(opt);
    }

    BMGLutil.prototype = {
        constructor: this,
        _initial: function (opt) {
            // 默认参数
            var def = {
                mapid: "map",
                poi: "116.404, 39.915",
                zoom: 10,
                infoWindow: null
            };
            this.def = extend(def, opt, true); //配置参数
            this.map = this.getMap(this.def.mapid, this.getPoint(this.def.poi), this.def.zoom);
        },

        /**
            * 创建地图
            * @param {any} mapid   页面地图div块id
            * @param {any} poi     中心坐标
            * @param {any} zoom    地图大小级别
            */
        getMap: function (mapid, poi, zoom) {
            var _this = this;
            var map = new BMapGL.Map(mapid); // 创建Map实例
            map.centerAndZoom(poi, zoom); // 初始化地图,设置中心点坐标和地图级别
            map.enableScrollWheelZoom(true); // 开启鼠标滚轮缩放
            //map.setHeading(0);//罗盘倾斜角度
            //map.setTilt(50);//俯视角度
            var scaleCtrl = new BMapGL.ScaleControl();  // 添加比例尺控件
            map.addControl(scaleCtrl);
            var navi3DCtrl = new BMapGL.NavigationControl3D();  // 添加3D控件
            map.addControl(navi3DCtrl);
            // 创建定位控件
            var locationControl = new BMapGL.LocationControl({
                // 控件的停靠位置（可选，默认左上角）
                anchor: BMAP_ANCHOR_TOP_RIGHT,
                // 控件基于停靠位置的偏移量（可选）
                offset: new BMapGL.Size(20, 20)
            });
            return map;
        },

        //添加缩放控件
        addZoomCtrl: function () {
            var zoomCtrl = new BMapGL.ZoomControl();  // 添加缩放控件
            this.map.addControl(zoomCtrl);
        },

        //添加定位控件
        addLocCtrl: function () {
            var _this = this;
            // 将控件添加到地图上
            _this.map.addControl(locationControl);
            // 添加定位事件
            locationControl.addEventListener("locationSuccess", function (e) {
                var address = '';
                address += e.addressComponent.province;
                address += e.addressComponent.city;
                address += e.addressComponent.district;
                address += e.addressComponent.street;
                address += e.addressComponent.streetNumber;
                alert("当前定位地址为：" + address);
            });
            locationControl.addEventListener("locationError", function (e) {
                alert(e.message);
            });
        },

        //添加城市控件
        addCityCtrl: function () {
            var _this = this;
            var cityControl = new BMapGL.CityListControl({
                // 控件的停靠位置（可选，默认左上角）
                anchor: BMAP_ANCHOR_TOP_LEFT,
                // 控件基于停靠位置的偏移量（可选）
                offset: new BMapGL.Size(10, 5)
            });
            // 将控件添加到地图上
            _this.map.addControl(cityControl);
        },

        /**
            * 添加第三方版权控件
            * @param {any} content 自定义版权信息
            */
        addCopyRight: function (content) {
            var _this = this;
            var cr = new BMapGL.CopyrightControl({
                anchor: BMAP_ANCHOR_TOP_RIGHT,
                offset: new BMapGL.Size(20, 20)
            });   //设置版权控件位置
            _this.map.addControl(cr); //添加版权控件
            var bs = map.getBounds();   //返回地图可视区域
            cr.addCopyright({
                id: 1,
                content: content,
                bounds: bs
            });
        },

        /**
            * 字符串转坐标
            * @param {any} poistr 坐标字符串([lat,lng]116.680803,39.768234)
            */
        getPoint: function (poistr) {
            var parr = poistr.split(",");
            var poi = new BMapGL.Point(parseFloat(parr[0]), parseFloat(parr[1]));
            return poi;
        },

        /**
            * 添加点标记
            * @param {any} poi     坐标
            * @param {any} icon    图标
            * @param {any} callback 回调方法
            */
        addMarker: function (poi, icon, callback) {
            var _this = this;
            // 创建点标记
            var marker = new BMapGL.Marker(poi);
            if (icon) {
                var myIcon = new BMapGL.Icon(icon, new BMapGL.Size(52, 26));
                marker = new BMapGL.Marker(poi, {
                    icon: myIcon,
                });
            }
            // 在地图上添加点标记
            _this.map.addOverlay(marker);
            marker.addEventListener("click", callback);
        },

        /**
            * 添加信息窗口
            * @param {any} content 内容
            * @param {any} opt     
            */
        getInfo: function (content, opt) {
            var _this = this;
            var opts = {
                width: 240,     // 信息窗口宽度
                height: 0,     // 信息窗口高度
                title: "", // 信息窗口标题
                message: ""
            }
            opts = extend(opts, opt, true);
            _this.def.infoWindow = new BMapGL.InfoWindow(content, opts);  // 创建信息窗口对象 

        },

        getInfoBox: function (poi, content, opt) {
            var _this = this;
            if (_this.def.infoWindow && _this.def.infoWindow instanceof BMapGLLib.InfoBox) {
                _this.def.infoWindow.close();
            }
            var opts = {
                boxStyle: {
                    background: "#fff",
                    width: "270px",
                    height: "auto"
                },
                closeIconMargin: "3px 3px 0 0",
                closeIconUrl: '/img/close.svg',
                enableAutoPan: true,
                align: INFOBOX_AT_BOTTOM,
                offset: new BMapGL.Size(15, -150)
            };
            opts = extend(opts, opt, true);
            var infoBox = new BMapGLLib.InfoBox(_this.map, content, opts);
            _this.map.panTo(poi);
            infoBox.open(poi);
            _this.def.infoWindow = infoBox;
        },

        //缩放事件（缩放控件与信息窗口冲突时使用）
        zoomMap: function () {
            var _this = this;
            var map = _this.map;
            map.addEventListener('zoomstart', function (e) {
                var info = map.getInfoWindow();
                _this.def.infoWindow = info;
                if (info) {
                    map.closeInfoWindow();
                }
            });
            map.addEventListener('zoomend', function (e) {
                var info = _this.def.infoWindow;
                if (info) {
                    _this.def.infoWindow = info;
                    var poi = info.getPosition();
                    var title = info.getTitle();
                    var content = info.getContent();
                    _this.getInfo(content, { title: title });
                    map.openInfoWindow(_this.def.infoWindow, poi)
                }
            });
        },

        /**
            * marker点击事件
            * @param {any} poi      坐标
            * @param {any} title    信息标题
            * @param {any} content  信息描述
            */
        clickMarker: function (poi, title, content) {
            var _this = this;
            _this.map.panTo(poi);
            _this.getInfo(content, { title: title });
            _this.map.openInfoWindow(_this.def.infoWindow, poi);
        },

        /**
            * 路线规划
            * @param {any} from    起点
            * @param {any} to      终点
            * @param {any} type    交通方式
            * @param {any} callback 回调方法
            */
        route: function (from, to, type, callback) {
            type = type || "driving";
            var _this = this;
            var transit = null;
            var searchComplete = function (results) {
                if (transit.getStatus() != BMAP_STATUS_SUCCESS) {
                    return;
                }
                var plan = results.getPlan(0);
                callback({ duration: plan.getDuration(true), distance: plan.getDistance(true) });
            }
            switch (type) {
                //公交
                case "transit":
                    transit = new BMapGL.TransitRoute(_this.map, {
                        renderOptions: { map: _this.map, panel: 'result', autoViewport: true },
                        policy: 0,
                        onSearchComplete: searchComplete
                    });
                    break;
                //步行
                case "walking":
                    var transit = new BMapGL.WalkingRoute(_this.map, {
                        renderOptions: { map: _this.map, panel: "r-result", autoViewport: true },
                        onSearchComplete: searchComplete
                    });
                    break;
                //驾车
                default:
                    transit = new BMapGL.DrivingRoute(_this.map, {
                        renderOptions: { map: _this.map, autoViewport: true },
                        onSearchComplete: searchComplete,
                        onPolylinesSet: function () { }
                    });
                    break;
            }
            transit.search(from, to);
        },

        /**
            * 地址解析
            * @param {any} address 地址
            * @param {any} city    所在城市
            * @param {any} callback 回调方法
            */
        geoPoint: function (address, city, callback) {
            city = city || "中国";
            //创建地址解析器实例
            var myGeo = new BMapGL.Geocoder();
            // 将地址解析结果显示在地图上，并调整地图视野
            myGeo.getPoint(address, function (point) {
                callback(point);
            }, city)
        },

        /**
            * 地址逆解析
            * @param {any} point   坐标
            * @param {any} callback 回调方法
            */
        geoLocation: function (point, callback) {
            var myGeo = new BMapGL.Geocoder();
            myGeo.getLocation(point, function (rs) {
                var addComp = rs.addressComponents;
                callback(addComp);
            })
        }
    }
    // 最后将插件对象暴露给全局对象
    _global = (function () { return this || (0, eval)('this'); }());
    if (typeof module !== "undefined" && module.exports) {
        module.exports = BMGLutil;
    } else if (typeof define === "function" && define.amd) {
        define(function () { return BMGLutil; });
    } else {
        !('BMGLutil' in _global) && (_global.BMGLutil = BMGLutil);
    }
}())