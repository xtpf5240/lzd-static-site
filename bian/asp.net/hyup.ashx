<%@ webhandler Language="C#" class="Upload" %>

/**
 * KindEditor ASP.NET
 *
 * 本ASP.NET程序是演示程序，建议不要直接在实际项目中使用。
 * 如果您确定直接使用本程序，使用之前请仔细确认相关安全设置。
 *
 */

using System;
using System.Collections;
using System.Web;
using System.IO;
using System.Globalization;
using LitJson;
using System.Web.SessionState; //session

public class Upload : IHttpHandler,IRequiresSessionState
{
    private HttpContext context;

    public void ProcessRequest(HttpContext context)
    {
        this.context = context;
        if (hy.LoginAdmin()==false /*&& hy.Login()==false*/) //简单控制一下权限
        {
            showError("权限不足,可能登录已过期,请重新登录");return;
        }

        String aspxUrl = context.Request.Path.Substring(0, context.Request.Path.LastIndexOf("/") + 1);
        //文件保存目录路径
        String savePath = "~/up/";

        //文件保存目录URL
        String saveUrl = aspxUrl + "../../up/";
        saveUrl = "~/up/";

        //定义允许上传的文件扩展名
        Hashtable extTable = new Hashtable();
        extTable.Add("image", "gif,jpg,jpeg,png,bmp,ico");
        extTable.Add("flash", "swf,flv");
        extTable.Add("media", "swf,flv,mp3,wav,wma,wmv,mid,avi,mpg,asf,rm,rmvb,mp4");
        extTable.Add("file", "doc,docx,xls,xlsx,ppt,htm,html,txt,zip,rar,gz,bz2,pdf,mp4");

        //最大文件大小
        int maxSize = 1000000;


        HttpPostedFile imgFile = context.Request.Files["imgFile"];
        if (imgFile == null)
        {
            showError("请选择文件。");return;
        }
        if (imgFile == null || imgFile.InputStream.Length == 0)
        {
 
            if (context.Request.Form["dataX"] == null)
            {
                showhash("请选择文件。");
            }
            else
            {
                //在这里处理剪切
                int x = Convert.ToInt32(hy.fm("dataX"));
                int y = Convert.ToInt32(hy.fm("dataY"));
                int w = Convert.ToInt32(hy.fm("dataWidth"));
                int h = Convert.ToInt32(hy.fm("dataHeight"));
                string tp = hy.qs("fname");
                string a = hy.tupian3(context.Server.MapPath(tp), x, y, w, h);
                showhash(a);
            }
        }

        String dirPath = context.Server.MapPath(savePath);
        if (!Directory.Exists(dirPath))
        {
            Directory.CreateDirectory(dirPath);
        }

        String dirName = context.Request.QueryString["dir"];
        if (String.IsNullOrEmpty(dirName))
        {
            dirName = "image";
        }
        if (!extTable.ContainsKey(dirName))
        {
            showError("目录名不正确。");return;
        }

        String fileName = imgFile.FileName;
        String fileExt = Path.GetExtension(fileName).ToLower();

        if (dirName == "image") { maxSize = 20000000; }//图片最大100MB 
        if (dirName == "flash") { maxSize = 2100000000; }//视频最大2000MB
        if (dirName == "media") { maxSize = 2100000000; }//视频最大2000MB 
        if (dirName == "file") { maxSize = 210000000; }//文件最大200MB
        if (imgFile.InputStream == null || imgFile.InputStream.Length > maxSize)
        {
            showError("上传文件大小超过限制。");return;
        }

        if (String.IsNullOrEmpty(fileExt) || Array.IndexOf(((String)extTable[dirName]).Split(','), fileExt.Substring(1).ToLower()) == -1)
        {
            showError("上传文件扩展名是不允许的扩展名。\n只允许" + ((String)extTable[dirName]) + "格式。");return;
        }


        ////创建文件夹
        //dirPath += dirName + "/";
        //saveUrl += dirName + "/";
        //if (!Directory.Exists(dirPath)) {
        //	Directory.CreateDirectory(dirPath);
        //}
        //String ymd = DateTime.Now.ToString("yyyyMMdd", DateTimeFormatInfo.InvariantInfo);
        //dirPath += ymd + "/";
        //saveUrl += ymd + "/";
        //if (!Directory.Exists(dirPath)) {
        //	Directory.CreateDirectory(dirPath);
        //}

        String newFileName = DateTime.Now.ToString("yyyyMMddHHmmss_ffff", DateTimeFormatInfo.InvariantInfo) + fileExt;
        String filePath = dirPath + newFileName;

        String fileUrl = saveUrl + newFileName;
        string fhPath;


        bool ys = false;
        if (imgFile.InputStream != null && imgFile.InputStream.Length > 1500000)//图片超过1.5MB进行压缩
        {
            ys = true;
        }
        if (context.Request.QueryString["fname"] != null)//如果fname参数存在，则使用fname重名
        {
            string fname = context.Request.QueryString["fname"];
            if (Array.IndexOf(((String)extTable["image"]).Split(','), fname.Substring(fname.LastIndexOf('.') + 1).ToLower()) == -1)
            {

                showError("上传文件扩展名是不允许的扩展名。\n只允许" + ((String)extTable["image"]) + "格式。"); return;
            }
            else
            {
                fhPath = context.Server.UrlDecode(context.Request.QueryString["fname"]);//名称
                filePath = context.Server.MapPath(fhPath);
                fileUrl = fhPath;
            }

        }

        if (dirName == "image")//判断是否为图片
        {
            int w = Convert.ToInt32(context.Request.QueryString["w"]);
            int h = Convert.ToInt32(context.Request.QueryString["h"]);
            if (w == 0 && h == 0)
            {
                if (ys)//判断是否压缩
                {
                    string p1 = filePath.Replace(fileExt, "ys" + fileExt);
                    imgFile.SaveAs(p1);
                    string p2 = filePath;
                    hy.tupian1(p1, p2, 1920, 0, "W");//按宽度压缩
                    try
                    {
                        File.Delete(p1);
                    }
                    catch { }
                }
                else
                {
                    imgFile.SaveAs(filePath);

                    if (context.Request.Form["dataX"] != null)
                    {
                        //在这里处理剪切
                        int x = Convert.ToInt32(hy.fm("dataX"));
                        int y = Convert.ToInt32(hy.fm("dataY"));
                        int ww = Convert.ToInt32(hy.fm("dataWidth"));
                        int hh = Convert.ToInt32(hy.fm("dataHeight"));
                        string a = hy.tupian3(filePath, x, y, ww, hh);
                        if (a != "剪切成功")
                        {
                            showhash(a);
                        }
                    }
                }
            }
            else
            {
                string p1 = filePath.Replace(fileExt, "ys" + fileExt);
                imgFile.SaveAs(p1);
                string p2 = filePath;
                string ms = "Cut";
                if (w != 0 && h == 0) { ms = "W"; }
                if (h != 0 && w == 0) { ms = "H"; }
                hy.tupian1(p1, p2, w, h, ms);//压缩
                try
                {
                    File.Delete(p1);
                }
                catch { }
            }
        }
        else
        {
            imgFile.SaveAs(filePath);
        }
        showhash(fileUrl, 0);


    }
    private void showhash(string str)
    {
        showhash(str, 1);
    }
    private void showhash(string str,int zt)
    {
        Hashtable hash = new Hashtable();
        if (zt==0)
        {
            hash["error"] = 0;
            hash["url"] = str;
        }
        else
        {
            hash["error"] = 1;
            hash["message"] = str;
        }
        context.Response.AddHeader("Content-Type", "text/html; charset=UTF-8");
        context.Response.Write(JsonMapper.ToJson(hash));
        context.Response.End();
    }

    private void showError(string message)
    {
        Hashtable hash = new Hashtable();
        hash["error"] = 1;
        hash["message"] = message;
        context.Response.AddHeader("Content-Type", "text/html; charset=UTF-8");
        context.Response.Write(JsonMapper.ToJson(hash));
        context.Response.End();
    }

    public bool IsReusable
    {
        get
        {
            return true;
        }
    }
}

