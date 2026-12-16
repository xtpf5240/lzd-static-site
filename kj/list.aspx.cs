using System;
using System.Collections.Generic;
using System.Data;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

public partial class list : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        try
        {
            if (Request.UrlReferrer != null && Request.UrlReferrer.Host.ToString() == Request.Url.Host.ToString())
            {
                if (Request.QueryString["act"] != null)
                {
                    string act = Server.UrlDecode(Request.QueryString["act"]);

                    if (act == "splist")//在线商城
                    {
                        int page = Convert.ToInt32(Request.QueryString["page"]);
                        int con = Convert.ToInt32(Request.QueryString["con"]);
                        string where = Server.UrlDecode(Request.Form["wh"]);//默认条件
                        if (Request.Form["splx"] != null)
                        {
                            int lx = Convert.ToInt32(Request.Form["splx"]);
                            if (lx != 0) { where += " and splx=" + lx + ""; }
                        }
                        int zong =0;// Convert.ToInt32(Sql_Helper.onesql("select count(*) from shangpin where " + where + ""));
                        string sql = Sql_Helper.SqlList("spid,sptp,spname,spjg", "spid", "shangpin", where, "sptj desc,spid asc", con, page);zong = Sql_Helper.ListZong();
                        DataTable dt = Sql_Helper.reds(sql);
                        string html = "";
                        if (dt.Rows.Count > 0)
                        {
                            for (int i = 0; i < dt.Rows.Count; i++)
                            {
                                html += "<div class='li'>";
                                html += "<a class='sp' href='spxx.aspx?spid=" + dt.Rows[i]["spid"].ToString() + "' target='_blank'><img src='" + dt.Rows[i]["sptp"].ToString().Replace("~/", "") + "' />";
                                html += "<span>" + hy.substr(dt.Rows[i]["spname"].ToString(), 14) + "<span></a>";
                                html += "<div class='jg'>" + Convert.ToDouble(dt.Rows[i]["spjg"]).ToString("C") + "<i class='gwcadd gm fa fa-cart-plus' title='加入购物车' spid='" + dt.Rows[i]["spid"].ToString() + "'></i></div></div>";
                            }
                           if (dt.Rows.Count == con)
                            {
                                html += "<div class='gd'></div>";
                            }
                            else
                            {
                                html += "<div class='ts2'>没有更多了!</div>";
                            }
                        }
                        
                    }
                    if (act == "newslist")//新闻
                    {
                        int page = Convert.ToInt32(Request.QueryString["page"]);
                        int con = Convert.ToInt32(Request.QueryString["con"]);
                        string where = Server.UrlDecode(Request.Form["wh"]);//默认条件

                        int zong = 0;// Convert.ToInt32(Sql_Helper.onesql("select count(*) from shangpin where " + where + ""));
                        string sql = Sql_Helper.SqlList("newsid,newslx,newsname,newstime,newsneirong,newstj,datepart(weekday, newstime) as 'aaa'", "newsid", "news", where, "newstime desc", con, page); zong = Sql_Helper.ListZong();
                        DataTable dt = Sql_Helper.reds(sql);
                        string html = "";
                        if (dt.Rows.Count > 0)
                        {
                            for (int i = 0; i < dt.Rows.Count; i++)
                            {

                                html += dt.Rows[i]["aaa"].ToString() + " <div style=\"background:url(/images/bg.png); border:1px solid #03315b; text-align:left; width:88%; padding:5px 7px; margin-bottom:8px\">";
                                html += "<a href=\"newsxx.aspx?newsid=" + dt.Rows[i]["newsid"].ToString() + "\">";
                                html += "<strong style=\"display: block; font-size:14px; color:#b5ff00\"> " + dt.Rows[i]["newsname"].ToString() + "</strong>";
                                html += "<span style=\"display: block; color:#5788ab\">" + hy.substr(hy.nohtml(dt.Rows[i]["newsneirong"].ToString()), 30) + "</span>";
                                html += "<small><i class=\"fa fa-clock-o\"></i> " + Convert.ToDateTime(dt.Rows[i]["newstime"]).ToString("yyyy-MM-dd") + "  <em style=\"float:right; padding-right:10px\"><i class=\"fa fa-signal\"></i> 阅读数：" + dt.Rows[i]["newstj"].ToString() + "</em></small></a> </div>";
                            }
                            html += "<div class='cls'></div>";

                            if (dt.Rows.Count == con)
                            {
                                html += "<div class='gd'>正在加载..</div>";
                            }
                            else
                            {
                                html += "<div class='ts2'>没有更多了!</div>";
                            }

                            Response.Write(html);
                        }
                        else
                        {
                            Response.Write("<div class='ajaxts'>没有更多了！</div>");
                        }
                    }
                }
            }
            else
            {
                Response.Write("不能跨域操作");
            }
        }
        catch { Response.Write("err"); }
        
    }
}