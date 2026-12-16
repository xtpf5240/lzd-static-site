<%@ WebHandler Language="C#" Class="upfile" %>

using System;
using System.Web;

public class upfile : IHttpHandler {

    public void ProcessRequest (HttpContext context) {
        context.Response.ContentType = "text/plain";
        string act = hp.fm("action");
        context.Response.Write(act);
    }

    public bool IsReusable {
        get {
            return false;
        }
    }

}