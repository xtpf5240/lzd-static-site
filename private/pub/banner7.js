// JavaScript Document
function indexBanner(speed){
	speed=speed||5000;
	var $banner=$(".index-banner");
	
	var liLen=$banner.find("li").length;
	for(var i=0;i<liLen;i++){
		$banner.find(".pages").append("<span data-index='"+i+"'></span>");	
	}
	$banner.find(".pages span").eq(0).addClass("active");
	
	$banner.find("li").hide();
	var index=-1,activeIndex=0;
	function animate(){
		$banner.find("li").fadeOut(600);
		index++;
		if(index>=liLen) index=0;
		
		$banner.find("li").eq(index).fadeIn(600);
		$banner.find(".pages span").removeClass("active");
		$banner.find(".pages span").eq(index).addClass("active");	
	}
	animate();
	var claer=window.setInterval(animate,speed);
	
	
	$banner.find(".pages span").hover(function(){
		window.clearInterval(claer);
		activeIndex=$(this).attr("data-index");
		
		if(index!=activeIndex)
			$banner.find("li").fadeOut(600);
		
		index=activeIndex;
		$banner.find("li").eq(index).fadeIn(600);
		$banner.find(".pages span").removeClass("active");
		$banner.find(".pages span").eq(index).addClass("active");
		
	},function(){
		claer=window.setInterval(animate,speed);
	});
}

$(function () {
    window.onload = function () {//初始化
        $(".index-banner ul").empty();
        $(".index-banner ul").html($(".none-banner ul").html());
        var a = 1;
        $(".index-banner img").load(function () {
            if (a == 1) {
                $(".index-banner").attr("h", $(".index-banner img").height());
                $(".index-banner").attr("w", $(".index-banner img").width());
                resize();
            }
            a++;
        });
    
        indexBanner();
    };
    window.onresize = function () { resize(); };
});
function resize() {
    var bodyWidth = $(window).width();
    var w = $(".index-banner").attr("w");
    var h = $(".index-banner").attr("h");
    var hh = bodyWidth / w * h;
    $(".index-banner,.index-banner ul,.index-banner li").width(bodyWidth);
    $(".index-banner,.index-banner ul,.index-banner li").height(hh);
}