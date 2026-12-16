<%@ WebHandler Language="C#" Class="QrCode" %>
using Gma.QrCodeNet.Encoding;
using Gma.QrCodeNet.Encoding.Windows.Render;
using System;
using System.Collections.Generic;
using System.Drawing.Imaging;
using System.IO;
using System.Text;
using System.Web;

public class QrCode : IHttpHandler {
    public void ProcessRequest(HttpContext context)
    {
        if (context.Request.QueryString["url"] != null)
        {
            string qrurl = context.Server.UrlDecode(context.Request.QueryString["url"]);
            QrEncoder qrEncoder = new QrEncoder(ErrorCorrectionLevel.H);
            Gma.QrCodeNet.Encoding.QrCode qrCode = new Gma.QrCodeNet.Encoding.QrCode();
            qrEncoder.TryEncode(qrurl, out qrCode);
            using (MemoryStream ms = new MemoryStream())
            {
                var renderer = new GraphicsRenderer(new FixedModuleSize(4, QuietZoneModules.Two));
                renderer.WriteToStream(qrCode.Matrix, ImageFormat.Png, ms);
                context.Response.ContentType = "image/png";
                context.Response.OutputStream.Write(ms.GetBuffer(), 0, (int)ms.Length);
            }
        }
    }

    public bool IsReusable
    {
        get
        {
            return false;
        }
    }
}