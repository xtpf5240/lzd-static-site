using System;
using System.Collections.Generic;
using System.Data;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

public partial class kongjian2_ajax : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        try
        {
            if (Request.UrlReferrer != null && Request.UrlReferrer.Host.ToString() == Request.Url.Host.ToString())
            {
                string act = hy.qs("act");

                #region 登录
                if (act == "dl")//登录
                {
                    string loginname = hy.fm("loginname");
                    string loginpwd = hy.fm("loginpwd");
                    string loginmode = hy.fm("loginmode");
                    string loginauto = hy.fm("loginauto");

                    if (loginname == "") { Response.Write("hy_alt('账号不能为空');"); return; }
                    if (loginmode != "")
                    {
                        if (Session["images"] == null) { Response.Write("hy_alt('验证码过期');"); return; }
                        if (Session["images"].ToString().Trim() != loginmode) { Response.Write("hy_alt('验证码错误');"); return; }
                    }
                    DataTable dt = Sql_Helper.reds("select userpwd,rz,username,userid,userlx from users where username='" + loginname + "' or userid in (select uid from userop where opstr='" + loginname + "')");
                    if (dt.Rows.Count > 0)
                    {
                        if (dt.Rows[0]["userpwd"].ToString() != hy.MD5to32(loginpwd)) { Response.Write("hy_alt('密码不正确');"); return; }
                        if (dt.Rows[0]["rz"].ToString() == "0") { Response.Write("hy_alt('用户还未通过审核，不能登录');"); return; }

                        string username = dt.Rows[0]["username"].ToString();
                        string uid = dt.Rows[0]["userid"].ToString();
                        string ulx = dt.Rows[0]["userlx"].ToString();
                       
                        string ut1 = System.DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss");
                        Sql_Helper.onesql("insert into usersrizhi(rzname,rzok,rzip,rztime) values ('" + username + "','登录成功','" + hy.GetWebClientIp() + "','"+ut1+"')");
                        if (loginauto == "1")
                        {
                            hy.SetLogin(uid, ulx, username,ut1, 15);//设置登录信息
                        }
                        else
                        {
                            hy.SetLogin(uid, ulx, username,ut1);//设置登录信息
                        }
                        if (hy.ck("Products") != "") { hy.GWCadd(); }
                        Response.Write("location.reload();");

                    }
                    else
                    {
                        Response.Write("hy_alt('账号不存在');"); return;
                    }
                }
                #endregion
                #region 注册
                if (act == "zc")//注册
                {
                    string username = hy.fm("name");
                    string pwd1 = hy.fm("pwd1");
                    string pwd2 = hy.fm("pwd2");
                    string usersj = hy.fm("sj");
                    string usermail = hy.fm("mail");
                    if (username == null) { username = hy.IDzdy("U"); }

                    if (Session["sjzcmode"] != null) { username = hy.fm("sj"); }

                    if (usersj == null) { usersj = ""; }
                    if (usermail == null) { usermail = ""; }

                    string yz = zcyanhen();
                    if (yz == "")
                    {
                        string suid = hy.ck("suid");
                        if (  suid == "") { suid = "0"; }
              
                        int uid = Convert.ToInt32(Sql_Helper.onesql("insert into users(suid,username,username2,usermail,usersj,userpwd,rz) values ('"+suid+"','" + username + "','匿名','" + usermail + "','" + usersj + "','" + hy.MD5to32(pwd1) + "',1)"));

                        if (Session["mailzcmode"] != null && hy.ISstr(usermail, "mail"))
                        {
                            //如果邮箱注册验证码Session存在，并usermail验证为正确邮箱，则绑定邮箱登录
                            Sql_Helper.onesql("insert into userop(uid,opstr,oplx) values (" + uid + ",'" + usermail + "','umail')");
                        }
                        if (Session["sjzcmode"] != null && hy.ISstr(usersj, "sj"))
                        {
                            //如果手机注册验证码Session存在，并usersj验证为正确手机，则绑定手机登录
                            Sql_Helper.onesql("insert into userop(uid,opstr,oplx) values (" + uid + ",'" + usersj + "','usj')");
                        }
                        string ut1 = System.DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss");
                        Sql_Helper.onesql("insert into usersrizhi(rzname,rzok,rzip,rztime) values ('" + username + "','登录成功','" + hy.GetWebClientIp() + "(注册)','"+ut1+"')");
                        hy.SetLogin(uid.ToString(), "1", username,ut1);//设置登录信息
                        if (hy.ck("Products") != "") { hy.GWCadd(); }

                        hy.AdminXiaoxi("新会员注册成功");
                        Response.Write("location.reload();");

                    }
                    else
                    {
                        Response.Write("alert('" + yz + "');");
                    }
                }
                #endregion
                #region 找回
                if (act == "zh")//找回
                {
                    string zhlx = hy.qs("zhlx");
                    string na = hy.fm("name");
                    string pwd1 = hy.fm("pwd1");
                    string pwd2 = hy.fm("pwd2");
                    string mode = hy.fm("mode");
                    string mail = hy.fm("mail");
                    if (na=="") // 如果为空.则是手机号. 获取sj的值.
                    {
                        na = hy.fm("sj");
                    } 

                    string yz = zhyanhen();
                    if (yz == "")
                    {
                        if (zhlx == "mailzh" || zhlx == "sjzh")
                        {
                            Sql_Helper.onesql("update users set userpwd='" + hy.MD5to32(pwd1) + "' where userid in (select uid from userop where opstr='" + na + "')");
                        }
                        else
                        {
                            Sql_Helper.onesql("update users set userpwd='" + hy.MD5to32(pwd1) + "' where username='" + na + "' and usermail='" + mail + "'");
                        }
                        Response.Write("alert('恭喜您！您可以用新密码登录了！');location='denglu.aspx';");
                    }
                    else
                    {
                        Response.Write("alert('" + yz + "');");
                    }
                }
                #endregion
                #region 绑定
                if (act == "bangding")//手机邮箱绑定
                {
                    if (hy.Login())
                    {
                        string na = hy.fm("name");
                        string pwd1 = hy.fm("pwd1");
                        string mode = hy.fm("mode");
                        string lx = hy.qs("lx");
                        if (lx == "umail")
                        {
                            if (Session["yzv"] != null && Session["mailbdmode"] != null)
                            {
                                if (Session["yzv"].ToString().Trim() != na) { Response.Write("hy_alt('绑定邮箱与接收验证码邮箱不一致');"); return; }
                                if (Session["mailbdmode"].ToString().Trim() != mode) { Response.Write("hy_alt('邮件验证码错误');"); return; }
                                //if (Sql_Helper.onesql("select count(*) from users where userid=" + hy.ck("uid") + " and userpwd='" + hy.MD5to32(pwd1) + "'") == "0") { Response.Write("hy_alt('密码不正确');"); return; }
                            }
                            else { Response.Write("hy_alt('邮件验证码过期');"); return; }
                            Sql_Helper.onesql("insert into userop(uid,opstr,oplx) values (" + hy.ck("uid") + ",'" + na + "','umail')");
                            Sql_Helper.onesql("update users set usermail='" + na + "' where userid=" + hy.ck("uid") + "");
                            Response.Write("hy_alt('绑定成功');$('.lg').remove();zhezhao();$(\"a[lx='umail']\").attr('class','jiebang').html(\"<img src='img/jiebang.png' />解绑\")");
                        }
                        if (lx == "usj")
                        {
                            if (Session["yzv"] != null && Session["sjbdmode"] != null)
                            {
                                if (Session["yzv"].ToString().Trim() != na) { Response.Write("hy_alt('绑定手机号与接收短信手机不一致');"); return; }
                                if (Session["sjbdmode"].ToString().Trim() != mode) { Response.Write("hy_alt('手机号验证码错误');"); return; }
                                //if (Sql_Helper.onesql("select count(*) from users where userid=" + hy.ck("uid") + " and userpwd='" + hy.MD5to32(pwd1) + "'") == "0") { Response.Write("hy_alt('密码不正确');"); return; }
                            }
                            else { Response.Write("hy_alt('邮件验证码过期');"); return; }
                            Sql_Helper.onesql("insert into userop(uid,opstr,oplx) values (" + hy.ck("uid") + ",'" + na + "','usj')");
                            Sql_Helper.onesql("update users set usersj='" + na + "' where userid=" + hy.ck("uid") + "");
                            Response.Write("hy_alt('绑定成功');$('.lg').remove();zhezhao();$(\"a[lx='usj']\").attr('class','jiebang').html(\"<img src='img/jiebang.png' />解绑\")");
                        }
                    }
                    else
                    {
                        Response.Write("hy_alt('账户失效');");
                    }
                }
                #endregion
                #region 解除绑定
                if (act == "jiebang")//解除绑定
                {
                    if (hy.Login())
                    {
                        string lx = hy.qs("lx");
                        Sql_Helper.onesql("delete from userop where uid=" + hy.ck("uid") + " and oplx like '%" + lx + "%'");
                        Response.Write("ok");
                    }
                    else
                    {
                        Response.Write("账户失效");
                    }
                }
                #endregion
                #region 验证码统一处理接口
                if (act == "yzm")//验证码
                {
                    string yzmlx = hy.qs("yzmlx");
                    string v = hy.qs("val");
                    string yzm = hy.RandNumber(6);
                    Session[yzmlx] = yzm;//当前验证码值
                    Session["yzv"] = v;//当前验证码接收帐号
                    if (yzmlx == "zhmode")
                    {
                        //普通找回
                        if (Sql_Helper.onesql("select count(*) from users where usermail='" + v + "'") != "0")
                        {
                            hy.SendMail(v, "邮箱找回验证码", "邮箱找回验证码：" + yzm);
                            Response.Write("ok");
                        }
                        else
                        {
                            Response.Write("此邮箱不存在");
                        }
                    }
                    else
                    {
                        string s = Sql_Helper.onesql("select count(*) from userop where opstr='" + v + "'");
                        if (yzmlx == "mailzcmode")
                        {
                            if (s == "0")
                            {
                                hy.SendMail(v, "注册验证码", "注册验证码：" + yzm);
                                Response.Write("ok");
                            }
                            else
                            {
                                Response.Write("此邮箱已被注册");
                            }
                        }
                        if (yzmlx == "sjzcmode")
                        {
                            if (s == "0")
                            {
                                string aa = hy.duanxin("尊敬的客户: 您本次的验证码为:" + yzm + "", v);
                              
                                if (aa == "1") { Response.Write("ok"); } else { Response.Write(aa); }
                            }
                            else
                            {
                                Response.Write("此手机号已被注册");
                            }
                        }
                        if (yzmlx == "mailzhmode")
                        {
                            if (s == "1")
                            {
                                hy.SendMail(v, "邮箱找回验证码", "邮箱找回验证码：" + yzm);
                                Response.Write("ok");
                            }
                            else
                            {
                                Response.Write("此邮箱还没有注册");
                            }
                        }
                        if (yzmlx == "sjzhmode")
                        {
                            if (s == "1")
                            {
                                string aa = hy.duanxin("手机找回验证码:" + yzm + "", v);
                                if (aa == "1") { Response.Write("ok"); } else { Response.Write(aa); }
                           
                            }
                            else
                            {
                                Response.Write("此手机还没有注册");
                            }
                        }

                        if (yzmlx == "mailbdmode")
                        {
                            if (s == "0")
                            {
                                hy.SendMail(v, "邮箱绑定验证码", "邮箱绑定验证码：" + yzm);
                                Response.Write("ok");
                            }
                            else
                            {
                                Response.Write("此邮箱已绑定其他账号");
                            }
                        }
                        if (yzmlx == "sjbdmode")
                        {
                            if (s == "0")
                            {
                                string aa = hy.duanxin("手机绑定验证码:" + yzm + "", v);
                                if (aa == "1") { Response.Write("ok"); } else { Response.Write(aa); }
                                Response.Write("ok");
                            }
                            else
                            {
                                Response.Write("此手机已绑定其他账号");
                            }
                        }

                    }
                }
                #endregion
                #region 购物车添加
                if (act == "gwcadd")//添加购物车
                {
                    string spid = hy.Qsnum("spid").ToString();
                    string shu = hy.Qsnum("shu").ToString();
                    if (hy.Login())
                    {
                        //添加到购物车SQL函数
                        hy.gwc(spid, shu);
                        string num = Sql_Helper.onesql("select sum(gwcspshu) from gouwuche where gwcddid=0 and gwcuid=" + hy.ck("uid"));
                        DataTable car = Sql_Helper.reds("select gwcid,gwcspshu,gwcspjg from gouwuche where gwcddid=0 and gwcuid=" + hy.ck("uid"));
                        Double sum = 0;
                        string jsid = "";
                        for (int i = 0; i < car.Rows.Count; i++)
                        {
                            sum += Convert.ToDouble(car.Rows[i]["gwcspshu"]) * Convert.ToDouble(car.Rows[i]["gwcspjg"]);
                            jsid += "|" + car.Rows[i]["gwcid"] + "|";
                        }
                        Response.Write("ok," + num + "," + sum + "," + jsid);
                    }
                    else
                    {
                        hy.AddShoppingCar(shu, spid, 1);
                        string[] sp = HttpContext.Current.Request.Cookies["Products"].Value.Split('&');
                        Double sum = 0;
                        int num = 0;
                        for (int i = 0; i < sp.Length; i++)
                        {
                            string[] s = sp[i].Split('=');
                            DataTable spxx = Sql_Helper.reds("select spjg,spjg3,spzs from shangpin where spid=" + s[0]);
                            if (spxx.Rows[0]["spzs"].ToString().IndexOf("1") > -1)
                            {
                                sum += Convert.ToDouble(spxx.Rows[0]["spjg3"]) * Convert.ToInt32(s[1]);
                            }
                            else
                            {
                                sum += Convert.ToDouble(spxx.Rows[0]["spjg"]) * Convert.ToInt32(s[1]);
                            }
                            num += Convert.ToInt32(s[1]);
                        }
                        Response.Write("ok," + num + "," + sum);
                    }
                    
                }
                #endregion
                #region 购物车添加并立即下单
                if (act == "gmadd")//添加购物车
                {
                    string spid = hy.Qsnum("spid").ToString();
                    string shu = hy.Qsnum("shu").ToString();
                    if (hy.Login())
                    {
                        string gwcid = hy.gwc(spid, shu);
                        if (gwcid != "0")
                        {
                            if (Sql_Helper.onesql("select gwcspshu from gouwuche where gwcid="+gwcid)=="0")
                            {
                                Sql_Helper.onesql("update gouwuche set gwcspshu=" + shu + " where gwcid=" + gwcid + "");
                            }
                            Response.Write("_blank('users/dingdan.aspx?gwcidall=|" + gwcid + "|');");
                        }
                        else
                        {
                            Response.Write("hy_alt('出错了，请重新试一下');");
                        }
                    }
                    else
                    {
                        Response.Write("hy_alt('登录验证失败，请重新登录');");
                    }
                }
                #endregion

                #region 购物车更新
                if (act == "gwc")//购物车
                {
                    string gwcid = hy.qs("gwcid");
                    string spshu = hy.qs("spshu");
                    if (hy.Login())
                    {
                        Sql_Helper.onesql("update gouwuche set gwcspshu=" + spshu + " where gwcddid=0 and gwcid=" + gwcid + " and gwcuid=" + hy.ck("uid") + "");
                    }
                    else
                    {
                        hy.UpdateShoppingCar(gwcid, spshu);
                    }
                    Response.Write("ok");
                }
                #endregion
                #region 购物车删除
                if (act == "gwcdel")//购物车删除
                {
                    string gwcid = hy.qs("gwcid");
                    if (hy.Login())
                    {
                        Sql_Helper.onesql("delete from gouwuche where  gwcddid=0 and gwcid=" + gwcid + " and gwcuid=" + hy.ck("uid") + "");
                    }
                    else
                    {
                        hy.RemoveShoppingCar(gwcid);
                    }
                    Response.Write("ok");
                }
                #endregion
                #region 购物车清空
                if (act == "gwcempty")//购物车删除所有
                {
                    if (hy.Login())
                    {
                        Sql_Helper.onesql("delete from gouwuche where gwcddid=0 and gwcuid=" + hy.ck("uid") + "");
                    }
                    else
                    {
                        HttpCookie myCookie = new HttpCookie("Products");
                        DateTime now = DateTime.Now;
                        myCookie.Expires = now.AddYears(-2);//时间设置负数就能删除
                        HttpContext.Current.Response.Cookies.Add(myCookie);
                    }
                    Response.Write("ok");
                }
                #endregion

                #region 订单收货
                if (act == "ddsh")
                {
                    string ddid = hy.qs("ddid");
                    if (hy.Login())
                    {
                        Sql_Helper.onesql("update dingdan set ddzt='已完成' where ddid=" + ddid + " and dduid=" + hy.ck("uid") + "");
                        Response.Write("ok");
                    }
                    else
                    {
                        Response.Write("未登录不能操作");
                    }
                }
                #endregion
                #region 申请退货
                if (act == "ddth")
                {
                    if (hy.Login())
                    {
                        string ddid = hy.qs("ddid");
                        string num = hy.qs("num");
                        string type = hy.kdtype(num);
                        if (type != null && type != "err_null")
                        {
                            Sql_Helper.onesql("update dingdan set ddzt='退货中',ddwldh2='" + num + "' where ddid=" + ddid + " and dduid=" + hy.ck("uid") + "");
                            Response.Write("ok");
                        }
                        else
                        {
                            Response.Write("所填运单号无效");
                        }
                    }
                    else
                    {
                        Response.Write("未登录不能操作");
                    }
                }
                #endregion

                #region 订单删除
                //有两个方式，未付款则为直接删除，已付款则标记删除
                if (act == "dd_del")//订单删除
                {
                    string ddid = hy.qs("ddid");
                    if (hy.Login())
                    {
                        string del = Sql_Helper.onesql("delete from dingdan where ddid=" + ddid + " and dduid=" + hy.ck("uid") + " and ddzt='未付款'");
                        if (del == "1")
                        {
                            Sql_Helper.onesql("delete from gouwuche where gwcddid=" + ddid + "");
                        }
                        else
                        {
                            Sql_Helper.onesql("update dingdan set dddel=1 where ddid=" + ddid + " and dduid='" + hy.ck("uid") + "'");
                        }
                        Response.Write("ok");
                    }
                    else
                    {
                        Response.Write("未登录不能删除");
                    }
                }
                #endregion
                #region 订单清单显示
                if (act == "dd_qd")//订单清单
                {
                    string html = "";
                    string ddid = hy.qs("ddid");
                    DataTable dt = Sql_Helper.reds("select gwcspname,gwcspjg,gwcspshu from gouwuche where gwcddid=" + ddid + "");
                    for (int i = 0; i < dt.Rows.Count; i++)
                    {
                        html += "<div class='qdli'>" + dt.Rows[i]["gwcspname"].ToString() + "<span class='s1'>第" + (i + 1).ToString() + "项</span><span class='s2'>数量：" + dt.Rows[i]["gwcspshu"].ToString() + "</span><span class='s3'>单价：" + Convert.ToDouble(dt.Rows[i]["gwcspjg"]).ToString("C") + "</span></div>";
                    }
                    Response.Write(html);
                }
                #endregion
                #region 留言提交
                if (act == "ly")
                {
                    if (Session["ly"] == null)
                    {
                        List<Parameter> list = new List<Parameter>();
                        for (int i = 0; i < Request.Form.Count; i++)
                        {
                            string a = Request.Form.Keys[i].ToString();
                            if (a.Contains("ly"))
                            {
                                list.Add(Sql_Helper.Par(a, hy.fm(a)));
                            }
                        }
                        Sql_Helper.AddorUP("liuyan", "", list.ToArray());
                        Session["ly"] = "ok";
                        hy.AdminXiaoxi("您有新的留言信息 请查收");
                        Response.Write("hy_alt('感谢你的提交');$('.lobtn').remove();");
                    }
                    else
                    {
                        Response.Write("hy_alt('留言过于频繁');");
                    }
                }
                #endregion

            }
            else
            {
                Response.Write("不能跨域操作");
            }
        }
        catch { Response.Write("err"); }

    }
 
    #region 注册验证方法
    public string zcyanhen()//注册验证
    { 
        string uname = hy.fm("name");
        string upwd1 = hy.fm("pwd1");
        string upwd2 = hy.fm("pwd2");
        string mode = hy.fm("mode");
        string mail = hy.fm("mail");
        string sj = hy.fm("sj");

       

        //密码验证为共用
        if (upwd1 == "") { return "密码不能为空!"; }
        if (upwd1.Length <= 5) { return "密码不能少于6位数!"; }
        if (upwd1 != upwd2) { return "两次密码不一至!"; }
        //两组验证码必会产生一组，images为图片验证码，yzv为邮箱或手机验证码
        if (Session["images"] == null && Session["yzv"] == null) { return "验证码过期!"; }

        if (sj != "")//手机注册
        {
            if(Session["sjzcmode"] == null) { return "手机注册验证码过期!"; }

            if (Session["yzv"] != null && Session["sjzcmode"] != null)
            {
                //此为注册
                if (Session["yzv"].ToString().Trim() != sj) { return "手机号与接收短信手机不一致!"; }
                if (Session["sjzcmode"].ToString().Trim() != mode) { return "手机验证码错误!"; }
                if (Sql_Helper.onesql("select count(*) from userop where opstr='" + sj + "' and oplx='usj'") == "1") { return "手机号已被注册"; }
            }
           
        }
        if (mail != "")//邮箱注册
        {
            if (Session["mailzcmode"] != null) { return "邮箱注册验证码过期!"; }

            if (Session["yzv"] != null && Session["mailzcmode"] != null)
            {
                //此为注册
                if (Session["yzv"].ToString().Trim() != mail) { return "注册邮箱与接收验证码邮箱不一致!"; }
                if (Session["mailzcmode"].ToString().Trim() != mode) { return "邮件验证码错误!"; }
                if (Sql_Helper.onesql("select count(*) from userop where opstr='" + mail + "' and oplx='umail'") == "1") { return "邮箱已被注册"; }
            }
                   
        }
        if (uname != "")//默认验证
        {
            if (uname == "") { return "用户名不能为空"; }
            if (uname.Length < 2) { return "用户名不能少于3位数!"; }
          
            if (Session["images"] != null)
            {
                //此为普通注册
                if (Session["images"].ToString().Trim() != mode) { return "验证码错误!"; }               
            }
            int i = Convert.ToInt32(Sql_Helper.onesql("select count(*) from users where username='" + uname + "'"));
            if (i >= 1) { return "用户名已存在!"; }
        }
        return "";
    }
    #endregion

    #region 找回验证方法
    public string zhyanhen()//注册验证
    {
        string uname = hy.fm("name");
        string upwd1 = hy.fm("pwd1");
        string upwd2 = hy.fm("pwd2");
        string mode = hy.fm("mode");
        string mail = hy.fm("mail");
        string sj = hy.fm("sj");
      
        //密码验证为共用
        if (upwd1 == "") { return "密码不能为空!"; }
        if (upwd1.Length <= 5) { return "密码不能少于6位数!"; }
        if (upwd1 != upwd2) { return "两次密码不一至!"; }
        //两组验证码必会产生一组，images为图片验证码，yzv为邮箱或手机验证码
        if (Session["images"] == null && Session["yzv"] == null) { return "验证码过期!"; }

        if (sj != "")//手机找回
        {
            if (Session["sjzhmode"] == null) { return "手机找回验证码过期!"; }
            if (Session["yzv"] != null && Session["sjzhmode"] != null)
            {
                //此为找回
                if (Session["yzv"].ToString().Trim() != sj) { return "手机号与接收短信手机不一致!"; }
                if (Session["sjzhmode"].ToString().Trim() != mode) { return "手机验证码错误!"; }
                if (Sql_Helper.onesql("select count(*) from userop where opstr='" + sj + "' and oplx='usj'") == "0") { return "此手机号还未注册"; }
            }
        }
        if (mail != "")//邮箱找回
        {
            if (Session["mailzcmode"] != null) { return "邮箱找回验证码过期!"; }
            if (Session["yzv"] != null && Session["mailzhmode"] != null)
            {
                //此为找回
                if (Session["yzv"].ToString().Trim() != mail) { return "注册邮箱与接收验证码邮箱不一致!"; }
                if (Session["mailzhmode"].ToString().Trim() != mode) { return "邮件验证码错误!"; }
                if (Sql_Helper.onesql("select count(*) from userop where opstr='" + mail + "' and oplx='umail'") == "0") { return "此邮件还未注册"; }
            }
        }
        if (uname != "")//默认验证
        {
            if (Session["zhmode"] == null) { return "邮件验证码过期!"; }
            if (uname == "") { return "用户名不能为空"; }
            if (uname.Length < 2) { return "用户名不能少于3位数!"; }
            if (Session["yzv"] != null && Session["zhmode"] != null)
            {
                //此为普通找回
                if (Session["yzv"].ToString().Trim() != mail) { return "注册邮箱与接收验证码邮箱不一致!"; }
                if (Session["zhmode"].ToString().Trim() != mode) { return "邮件验证码错误!"; }
                if (Sql_Helper.onesql("select count(*) from users where username='" + uname + "' and usermail='" + mail + "'") == "0") { return "邮箱与用户名不匹配"; }
            }
           
        }
        return "";
    }
    #endregion
}
