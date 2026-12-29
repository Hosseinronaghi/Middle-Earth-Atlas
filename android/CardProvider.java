package ir.raha.middleearthatlas;
import android.content.*;
import android.database.*;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import java.io.*;

public final class CardProvider extends ContentProvider {
    public boolean onCreate(){return true;}
    private File file(Uri u){
        String name=u.getLastPathSegment();
        if(name==null||!name.matches("atlas[0-9]+\\.png")||u.getPathSegments().size()!=1)return null;
        File f=new File(new File(getContext().getCacheDir(),"cards"),name);
        return f.isFile() && System.currentTimeMillis()-f.lastModified()<86400000L?f:null;
    }
    public String getType(Uri u){return "image/png";}
    public ParcelFileDescriptor openFile(Uri u,String mode)throws FileNotFoundException{
        File f=file(u);
        if(!"r".equals(mode)||f==null)throw new FileNotFoundException();
        return ParcelFileDescriptor.open(f,ParcelFileDescriptor.MODE_READ_ONLY);
    }
    public Cursor query(Uri u,String[] p,String s,String[] a,String sort){
        File f=file(u);
        if(f==null)return null;
        MatrixCursor c=new MatrixCursor(new String[]{"_display_name","_size"});
        c.addRow(new Object[]{f.getName(),f.length()});return c;
    }
    public Uri insert(Uri u,ContentValues c){throw new UnsupportedOperationException();}
    public int update(Uri u,ContentValues c,String s,String[] a){throw new UnsupportedOperationException();}
    public int delete(Uri u,String s,String[] a){throw new UnsupportedOperationException();}
}
