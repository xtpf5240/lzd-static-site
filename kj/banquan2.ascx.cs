using System;
using System.Data;
using System.Configuration;
using System.Collections;
using System.Web;
using System.Web.Security;
using System.Web.UI;
using System.IO;
using System.Web.UI.WebControls;
using System.Web.UI.WebControls.WebParts;
using System.Web.UI.HtmlControls;

public partial class banquan : System.Web.UI.UserControl
{
    protected void Page_Load(object sender, EventArgs e)
    {
        ///OnInit要用override定义，并比Page_Load更先执行
        ///以下为各页面时间执行先后
        
        //用户控件OnInit
        //母版OnInit
        //页面OnInit
        //页面Page_Load
        //母版Page_Load
        //用户控件Page_Load
    }

    public void banquanbd()
    {
        string s5 = hy.pzb(10);//备案号
        string s26 = hy.pzb(4);//技术支持
        string s27 = hy.pzb(9);//技术支持链接
        if (s26 != "")
        {
            s26 = " <a href='" + s27 + "' target='_blank'>" + s26 + "</a>";
        }
        if (s5 != "")
        {
            s5 = " <a href='http://www.beian.miit.gov.cn' target='_blank'>备案号:" + s5 + "</a>";
        }
        Label1.Text = hy.pzb2(2)+s5+s26;//版权
    }

    protected override void OnInit(EventArgs e)
    {
        Url301.CheckProductUrl();//301重定向
        string url = Request.RawUrl.ToLower();
        if (hy.urlsel("zhuce,denglu,mima", "sel") != "sel" && hy.ck("users") == null)
        {
            //在会员未登录并且页面不是注册登录找回页面是，默认记录当前网址，用于第三方登录成功后返回的网址
            hy.setcookie("pre_url", url);
        }
        if (hy.MobDev() && Directory.Exists(Server.MapPath("~/mobile")))//访问设备是移动设备并有mobile目录，则证明有移动版网站
        {
            if (url.Contains("mobile"))//当前路径已经是在mobile下，则正常加载版权等数据
            {
                // banquanbd();//手机版默认不加载版权信息
            }
            else//否则进行目录跳转
            {
                if (url.Contains(".aspx"))
                {
                    Response.Redirect("~/mobile" + url);
                }
                else
                {
                    Response.Redirect("/mobile/Default.aspx");
                }
            }
        }
        else
        {
            banquanbd();
        }
    }

}
