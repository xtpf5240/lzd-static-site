<%@ Control Language="C#" AutoEventWireup="true" CodeFile="b2.ascx.cs" Inherits="kongjian2_b2" %>
  <link rel="stylesheet" href="/private/pub/swiper-3.4.2.min.css">
        <script src="/private/pub/swiper-3.4.2.min.js"></script>
    <!-- Demo styles -->
    <style> 
    .swiper-container{width:100%;height:590px;margin-left:auto;margin-right:auto}
    .swiper-slide{text-align:center;font-size:18px;background:#fff top center;display:-webkit-box;display:-ms-flexbox;display:-webkit-flex;display:flex;-webkit-box-pack:center;-ms-flex-pack:center;-webkit-justify-content:center;justify-content:center;-webkit-box-align:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center}
    .swiper-container-horizontal>.swiper-pagination-bullets{bottom:30px}
    .swiper-pagination-bullet{ width:12px; height:12px;background:#fff;   }
    .swiper-button-next,.swiper-button-prev{ opacity:0.3; margin-left:20px; margin-right:20px;font-size:14px}
    .swiper-button-next:hover,.swiper-button-prev:hover{opacity:1;}
    .swiper-slide a{display:block;height:100%;width:100%}

    @media screen and (max-width:768px) {
     .swiper-container{height:300px;  }
     .swiper-slide{background-size:cover}
    } 
   </style> 
    <div class="swiper-container">
        <div class="swiper-wrapper">
        <asp:repeater id="b2img" runat="server"  >
            <ItemTemplate>
                <div class="swiper-slide" style='background-image:url(<%#Eval("tp").ToString().Replace("~/","/") %>)'> <a href="<%#Eval("url") %>"></a></div>
               </ItemTemplate>
        </asp:repeater>
         
        </div>
        <!-- Add Pagination -->
        <div class="swiper-pagination"></div>
       <div class="swiper-button-prev swiper-button-white"></div>
        <div class="swiper-button-next swiper-button-white"></div>
    </div>  
    <!-- Swiper JS --> 
    <!-- Initialize Swiper -->
    <script>
    var swiper = new Swiper('.swiper-container', {
        pagination: '.swiper-pagination',
        nextButton: '.swiper-button-next',
        prevButton: '.swiper-button-prev',
        paginationClickable: true, 
        spaceBetween: 30,
        centeredSlides: true,  
        autoplay: 4000, //自动播放
        loop: true, //循环
        autoplayDisableOnInteraction: false, 
        }); 
      
    </script>
