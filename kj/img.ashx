<%@ WebHandler Language="C#" Class="Handler" %>
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Text;
using System.Web;
using System.IO;
using System.Web.SessionState;

public class Handler : IHttpHandler, IRequiresSessionState
{

    public void ProcessRequest(HttpContext context)
    {
        if (context.Request.UrlReferrer != null)
        {
            if (context.Request.UrlReferrer.Host.ToString() == context.Request.Url.Host.ToString())
            {
                string u = "~/" + context.Server.UrlDecode(context.Request.QueryString["u"]).ToLower();
                string kzm = Path.GetExtension(u).Replace(".", "");
                System.Drawing.Image image = System.Drawing.Image.FromFile(context.Server.MapPath(u));
                Graphics g = Graphics.FromImage(image);
                g.DrawImage(image, 0, 0, image.Width, image.Height);

                //创建存储区为内存的流
                System.IO.MemoryStream ms = new System.IO.MemoryStream();
                if (kzm == "jpg")
                {
                    //将此图像以指定的格式保存到指定的流中(将其保存在内存流中,图像的格式)
                    image.Save(ms, System.Drawing.Imaging.ImageFormat.Jpeg);
                    //清除缓冲区将流中的内容输出
                    context.Response.ClearContent();
                    //获取输出流的类型
                    context.Response.ContentType = "image/jpeg";
                    //将二进制字符串写入HTTP输出流
                }
                if (kzm == "gif")
                {
                    //将此图像以指定的格式保存到指定的流中(将其保存在内存流中,图像的格式)
                    image.Save(ms, System.Drawing.Imaging.ImageFormat.Gif);
                    //清除缓冲区将流中的内容输出
                    context.Response.ClearContent();
                    //获取输出流的类型
                    context.Response.ContentType = "image/gif";
                    //将二进制字符串写入HTTP输出流
                }
                if (kzm == "png")
                {
                    //将此图像以指定的格式保存到指定的流中(将其保存在内存流中,图像的格式)
                    image.Save(ms, System.Drawing.Imaging.ImageFormat.Png);
                    //清除缓冲区将流中的内容输出
                    context.Response.ClearContent();
                    //获取输出流的类型
                    context.Response.ContentType = "image/png";
                    //将二进制字符串写入HTTP输出流
                }
                context.Response.BinaryWrite(ms.ToArray());
                g.Dispose();
                image.Dispose();
            }
            else
            {
                context.Response.Write("图片不能跨域名访问");
            }
        }
        else
        { context.Response.Write("图片不能直接访问"); }
    }

    public bool IsReusable
    {
        get { return true; }
    }
}