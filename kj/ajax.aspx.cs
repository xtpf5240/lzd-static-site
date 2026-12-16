using System;
using System.Collections.Generic;
using System.Data;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.IO;
using System.Text.RegularExpressions;
using System.Collections;
using System.Globalization;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;

public partial class kongjian2_ajax : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {

        //此处判断调用域名是否一致，并限制不能单独访问页面，考虑安全问题
        if (Request.UrlReferrer!=null && Request.UrlReferrer.Host.ToString() == Request.Url.Host.ToString())
        {
            string act = hp.fm("act");

            #region 留言
            //从此处开始写代码
            if (act == "liuyan")
            { 
                List<Parameter> list = new List<Parameter>();
                list.Add(Sql_Helper.Par("lyname", hp.fm("name")));
                list.Add(Sql_Helper.Par("lyneirong", hp.fm("message")));
                list.Add(Sql_Helper.Par("lydh", hp.fm("tel")));
                Sql_Helper.AddorUP("liuyan", "", list.ToArray());
                Response.Write("1");
            }
            #endregion

            #region 选择语言
            if (act == "lang")
            {
                hy.setcookie("lang", hp.fm("lang"));
                Response.Write("1");
            }
            #endregion

            #region 上传图片
            if (act == "fileup")
            {
                HttpFileCollection fdata = Request.Files;
                List<string> list = new List<string>();
                for (int i = 0; i < fdata.Count; i++)
                {
                    list.Add(hp.Update(fdata[i], "~/up/", "jpg,png,ico,svg,gif", 10));
                }
                Response.Write(JsonConvert.SerializeObject(list));
            }
            #endregion

            #region 上传图片微信
            if (act == "hyupwx")
            {
                Hashtable rel = new Hashtable();
                //try
                //{
                string lu2 = hp.fm("lu"); //获取路径
                string lu = Server.MapPath(lu2); //转物理路径


                if (!Directory.Exists(lu))
                {
                    Directory.CreateDirectory(lu);
                }

                string url = "http://file.api.weixin.qq.com/cgi-bin/media/get?access_token=" + wx.token() + "&media_id=" + hp.fm("serverId") + "";
  
                String newFileName = DateTime.Now.ToString("yyyyMMddHHmmss_ffff") + ".jpg"; 
                hy.saveimage(url, lu + newFileName);
                rel.Add("cuo", "0");
                rel.Add("tp", lu2 + newFileName);
                rel.Add("serverid", hp.fm("serverId"));
                Response.Write(JsonConvert.SerializeObject(rel));


                //}
                //catch
                //{
                //    rel.Add("cuo", "1");
                //    rel.Add("ts", "出错ajax");
                //    Response.Write(JsonConvert.SerializeObject(rel));
                //}

            }
            #endregion
            
            #region 上传图片批量微信
            if (act == "hyupwxlist")
            {
                Hashtable rel = new Hashtable();
                //try
                //{
                string lu2 = hp.fm("lu"); //获取路径
                string lu = Server.MapPath(lu2); //转物理路径
                 
                if (!Directory.Exists(lu))
                {
                    Directory.CreateDirectory(lu);
                }

                List<string> arr = new List<string>();

                string[] aa = hp.fm("serverId").Split(','); 
                for (int i = 0; i < aa.Length-1; i++)
                {
                    string url = "http://file.api.weixin.qq.com/cgi-bin/media/get?access_token=" + wx.token() + "&media_id=" + aa[i] + "";
                    String newFileName = DateTime.Now.ToString("yyyyMMddHHmmss_ffff") + ".jpg";
                    hy.saveimage(url, lu + newFileName);
                 
                    arr.Add(newFileName);
                }
                rel.Add("arr", arr);
                Response.Write(JsonConvert.SerializeObject(rel));


                //}
                //catch
                //{
                //    rel.Add("cuo", "1");
                //    rel.Add("ts", "出错ajax");
                //    Response.Write(JsonConvert.SerializeObject(rel));
                //}

            }
            #endregion

            #region 登录
            if (act == "login")
            {
                string mode = hp.fm("mode");
                string uname = hp.fm("name");
                string upwd = hp.fm("pwd");
                string code = hp.fm("code");
                string auto = hp.fm("auto");
                string msg = hp.login(mode, uname, upwd, code, auto);
                Hashtable ht = new Hashtable();
                if (msg == "1")
                {
                    ht.Add("msg", "登录成功");
                    ht.Add("doing", "$(location).prop('href','/user/')");
                }
                else
                {
                    ht.Add("error", 1);
                    ht.Add("msg", msg);
                }
                Response.Write(JsonConvert.SerializeObject(ht));
            }
            #endregion

            #region 注册
            if (act == "regist")
            {
                string mode = hp.fm("mode");
                string uname = hp.fm("name");
                string upwd = hp.fm("pwd");
                string upwd2 = hp.fm("pwd2");
                string code = hp.fm("code");
                string msg = hp.regist(mode, uname, upwd, upwd2, code);
                Hashtable ht = new Hashtable();
                if (msg == "1")
                {
                    ht.Add("msg", "注册成功");
                    ht.Add("doing", "$(location).prop('href','/user/uinfo.aspx')");
                }
                else
                {
                    ht.Add("error", 1);
                    ht.Add("msg", msg);
                }
                Response.Write(JsonConvert.SerializeObject(ht));
            }
            #endregion

            #region 密码找回
            if (act == "retrieve")
            {
                string mode = hp.fm("mode");
                string uname = hp.fm("name");
                string upwd = hp.fm("pwd");
                string upwd2 = hp.fm("pwd2");
                string code = hp.fm("code");
                string msg = hp.mima(mode, uname, upwd, upwd2, code);
                Hashtable ht = new Hashtable();
                if (msg == "1")
                {
                    ht.Add("msg", "重置密码成功");
                    ht.Add("doing", "$(location).prop('href','/user/login.aspx')");
                }
                else
                {
                    ht.Add("error", 1);
                    ht.Add("msg", msg);
                }
                Response.Write(JsonConvert.SerializeObject(ht));
            }
            #endregion

            #region 验证码
            if (act == "yzm")
            {
                string mode = hp.fm("mode");
                string uname = hp.fm("uname");
                string msg = hp.yzm(mode, uname);
                Response.Write(msg);
            }
            #endregion

            #region 获取产品
            else if (act == "getcps") {
                DataTable dt = hp.getTabData("news","zt=1 and lx2="+hp.fm("lx"), "", 0);
                Response.Write(JsonConvert.SerializeObject(dt));
            }
            #endregion

            #region 产品订单
            else if (act == "orderMsg")
            {
                if (Session["images"]!=null && Session["images"].ToString() == hp.fm("yzcode")) {
                    List<Parameter> list = new List<Parameter>();
                    list.Add(Sql_Helper.Par("uname", hp.fm("uname")));
                    list.Add(Sql_Helper.Par("cname", hp.fm("cname")));
                    list.Add(Sql_Helper.Par("tel", hp.fm("tel")));
                    list.Add(Sql_Helper.Par("mail", hp.fm("mail")));
                    list.Add(Sql_Helper.Par("bz", hp.fm("msg")));
                    list.Add(Sql_Helper.Par("info", hp.fm("orderinfo")));
                    Sql_Helper.AddorUP("cpmsg", "", list.ToArray());
                    Response.Write(JsonConvert.SerializeObject(new
                    {
                        msg = "Successful.",
                        doing = "data.form.reset();$('.odb-shu').val(0);"
                    }));
                }
                else
                {
                    string msg = "error";
                    if (Session["images"] == null) { msg = "Verification code expired."; }
                    else{ msg = "Verification code error."; }
                    Response.Write(JsonConvert.SerializeObject(new
                    {
                        msg = msg,
                    }));
                }
            }
            #endregion
        }
        else
        {
            Response.Write("不能跨域操作");
        }
    }
}