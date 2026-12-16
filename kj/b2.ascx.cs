using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;

public partial class kongjian2_b2 : System.Web.UI.UserControl
{
    protected void Page_Load(object sender, EventArgs e)
    {
        b2img.DataSource = hy.hc("banner","xs='1'","tj asc,id asc");
        b2img.DataBind();
    }
}