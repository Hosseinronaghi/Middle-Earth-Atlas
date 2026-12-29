package ir.raha.middleearthatlas;

import android.app.Activity;
import android.content.Intent;
import android.content.ActivityNotFoundException;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.*;
import java.io.*;
import java.util.Locale;

public final class AtlasActivity extends Activity {
    private WebView reader;
    private static final String HOST = "atlas.invalid";
    private boolean local(Uri u) {
        return "https".equals(u.getScheme()) && HOST.equals(u.getAuthority());
    }
    private String mime(String path) {
        if(path.endsWith(".js")) return "application/javascript";
        if(path.endsWith(".css")) return "text/css";
        if(path.endsWith(".png")) return "image/png";
        if(path.endsWith(".webp")) return "image/webp";
        if(path.endsWith(".svg")) return "image/svg+xml";
        if(path.endsWith(".woff2")) return "font/woff2";
        if(path.endsWith(".webmanifest")) return "application/manifest+json";
        return "text/html";
    }
    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        reader = new WebView(this);
        // Insets belong to a native parent. WebView can reset its own padding.
        final int green=Color.rgb(16,62,53);
        final android.widget.FrameLayout safe=new android.widget.FrameLayout(this);
        safe.setBackgroundColor(green);
        getWindow().setStatusBarColor(green);
        getWindow().setNavigationBarColor(green);
        if(android.os.Build.VERSION.SDK_INT>=30){
            getWindow().setDecorFitsSystemWindows(false);
            safe.setOnApplyWindowInsetsListener((v,insets)->{
                android.graphics.Insets i=insets.getInsets(WindowInsets.Type.systemBars()
                    |WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
                v.setPadding(i.left,i.top,i.right,i.bottom);
                return WindowInsets.CONSUMED;
            });
        }else if(android.os.Build.VERSION.SDK_INT>=28){
            android.view.WindowManager.LayoutParams p=getWindow().getAttributes();
            p.layoutInDisplayCutoutMode=android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_NEVER;
            getWindow().setAttributes(p);
        }
        safe.addView(reader,new android.widget.FrameLayout.LayoutParams(-1,-1));
        setContentView(safe);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_VISIBLE);
        safe.requestApplyInsets();
        WebSettings s = reader.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowContentAccess(false);
        s.setAllowFileAccess(false);
        s.setBlockNetworkLoads(true);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setUserAgentString(s.getUserAgentString()+" AtlasLocal/4");
        reader.addJavascriptInterface(new Transfer(),"AtlasFiles");
        reader.setWebChromeClient(new WebChromeClient());
        reader.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest request){
                Uri uri=request.getUrl();
                if(local(uri)) return false;
                if(request.isForMainFrame() && request.hasGesture() && ("https".equals(uri.getScheme())||"http".equals(uri.getScheme()))){
                    try {startActivity(new Intent(Intent.ACTION_VIEW,uri));} catch(ActivityNotFoundException ignored){}
                }
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest req){
                Uri uri=req.getUrl();
                String path=uri.getPath();
                if(local(uri)&&path!=null&&path.matches("/[a-zA-Z0-9_./-]+")&&!path.contains("..")){
                    try {
                        InputStream in=getAssets().open(path.substring(1));
                        return new WebResourceResponse(mime(path),null,in);
                    }catch(IOException ignored){}
                }
                return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",null,new ByteArrayInputStream(new byte[0]));
            }
        });
        if(state==null||reader.restoreState(state)==null) reader.loadUrl("https://"+HOST+"/index.html");
    }
    private String backup, pictureKey;
    public final class Transfer {
        @JavascriptInterface public void share(String encoded) {
            if(encoded==null || encoded.length()>6000000 || !encoded.startsWith("iVBORw0KGgo"))return;
            try{
                final File dir=new File(getCacheDir(),"cards");
                dir.mkdirs();
                File[] files=dir.listFiles();
                if(files!=null)for(File f:files)if(System.currentTimeMillis()-f.lastModified()>86400000L)f.delete();
                File out=File.createTempFile("atlas",".png",dir);
                try(FileOutputStream stream=new FileOutputStream(out)){
                    stream.write(android.util.Base64.decode(encoded,android.util.Base64.DEFAULT));
                }
                Uri u=new Uri.Builder().scheme("content").authority(getPackageName()+".share").appendPath(out.getName()).build();
                runOnUiThread(()->{
                    Intent send=new Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM,u);
                    send.setClipData(android.content.ClipData.newRawUri("Atlas",u));
                    send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    try{startActivity(Intent.createChooser(send,"اشتراک تصویر"));}catch(ActivityNotFoundException e){notice("برنامه‌ای برای ارسال تصویر پیدا نشد");}
                });
            }catch(Exception e){runOnUiThread(()->notice("ذخیرهٔ تصویر انجام نشد"));}
        }
        @JavascriptInterface public void picture(final String key) {
            if(key==null || !key.matches("[a-zA-Z0-9_.-]{1,150}") || key.contains(".."))return;
            runOnUiThread(()->{
                pictureKey=key;
                Intent pick=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("image/webp").putExtra(Intent.EXTRA_TITLE,key+".webp");
                try{startActivityForResult(pick,43);}catch(ActivityNotFoundException e){notice("مدیریت فایل در دسترس نیست");}
            });
        }
        @JavascriptInterface public void save(final String text) {
            if(text==null || text.length()>16000000) return;
            runOnUiThread(()->{
                backup=text;
                Intent intent=new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("application/json").putExtra(Intent.EXTRA_TITLE,"atlas-backup.json");
                try{startActivityForResult(intent,41);}catch(ActivityNotFoundException err){notice("برنامهٔ مدیریت فایل پیدا نشد");}
            });
        }
        @JavascriptInterface public void open() {
            runOnUiThread(()->{
                Intent intent=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                try{startActivityForResult(intent,42);}catch(ActivityNotFoundException err){notice("برنامهٔ مدیریت فایل پیدا نشد");}
            });
        }
    }
    private void notice(String text){android.widget.Toast.makeText(this,text,android.widget.Toast.LENGTH_SHORT).show();}
    @Override protected void onActivityResult(int code,int result,Intent data){
        super.onActivityResult(code,result,data);
        if(result!=RESULT_OK || data==null || data.getData()==null)return;
        Uri uri=data.getData();
        if(!"content".equals(uri.getScheme()))return;
        try{
            if(code==43 && pictureKey!=null){
                try(InputStream in=getAssets().open("img/"+pictureKey+".webp");
                    OutputStream out=getContentResolver().openOutputStream(uri,"wt")){
                    byte[] bytes=new byte[16384];int n;
                    while((n=in.read(bytes))!=-1)out.write(bytes,0,n);
                }
                pictureKey=null;notice("تصویر ذخیره شد");
            }else if(code==41 && backup!=null){
                try(OutputStream out=getContentResolver().openOutputStream(uri,"wt")){
                    out.write(backup.getBytes("UTF-8"));
                }
                backup=null;reader.evaluateJavascript("backupDone45()",null);notice("پشتیبان ذخیره شد");
            }else if(code==42){
                try(InputStream in=getContentResolver().openInputStream(uri)){
                    ByteArrayOutputStream buf=new ByteArrayOutputStream();
                    byte[] block=new byte[8192];int n;
                    while((n=in.read(block))!=-1){
                        if(buf.size()+n>16000000)throw new IOException();
                        buf.write(block,0,n);
                    }
                    reader.evaluateJavascript("askRestore45("+org.json.JSONObject.quote(buf.toString("UTF-8"))+")", null);
                }
            }
        }catch(Exception e){notice("خواندن یا ذخیرهٔ فایل انجام نشد");}
    }
    @Override protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        reader.saveState(out);
    }
    @Override public void onBackPressed(){
        reader.evaluateJavascript("(function(){var d=document.querySelector('dialog[open]');if(d){d.close();return true}var f=document.querySelector('.fullmap #expand');if(f){f.click();return true}var n=document.querySelector('nav.open');if(n){document.getElementById('menu').click();return true}return false})()",value->{
            if(!"true".equals(value)){if(reader.canGoBack())reader.goBack();else finish();}
        });
    }
    @Override protected void onDestroy(){reader.destroy();super.onDestroy();}
}
