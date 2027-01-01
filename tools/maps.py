# Draws the four map grids from Natural Earth's public domain outlines. Usage: python3 maps.py c.json
# c.json is made from the npm packages world-atlas@2 and topojson-client@3:
#   topojson.feature(w, w.objects.countries).features.map(a => ({id: a.id, name: a.properties.name, g: a.geometry}))
# It writes maps.json. Copy each grid, the alphabet and the code list into index.html.
import json,sys
from PIL import Image,ImageDraw
A2={826:'GB',372:'IE',250:'FR',724:'ES',620:'PT',276:'DE',528:'NL',56:'BE',442:'LU',756:'CH',40:'AT',380:'IT',705:'SI',191:'HR',70:'BA',688:'RS',499:'ME',8:'AL',807:'MK',300:'GR',100:'BG',642:'RO',348:'HU',703:'SK',203:'CZ',616:'PL',440:'LT',428:'LV',233:'EE',246:'FI',752:'SE',578:'NO',208:'DK',352:'IS',804:'UA',112:'BY',498:'MD',643:'RU',792:'TR',268:'GE',51:'AM',31:'AZ',504:'MA',12:'DZ',788:'TN',434:'LY',818:'EG',364:'IR',398:'KZ',496:'MN',156:'CN',392:'JP',410:'KR',408:'KP',760:'SY',422:'LB',376:'IL',368:'IQ',484:'MX',840:'US',124:'CA',196:'CY',795:'TM',860:'UZ',762:'TJ',417:'KG',4:'AF',586:'PK',356:'IN',524:'NP',36:'AU',76:'BR',32:'AR',710:'ZA',554:'NZ',360:'ID',764:'TH',458:'MY',608:'PH',704:'VN',604:'PE',170:'CO',862:'VE',218:'EC',152:'CL',450:'MG',188:'CR',591:'PA',558:'NI',340:'HN',320:'GT'}
codes=['--','**']+sorted(set(A2.values()))+['TW','GY','SR','KE','TZ','MZ','NA','SD','ML','NE','TD','MR','SA'] # New codes go last, because the saved grids count along this list.
A2.update({158:'TW',328:'GY',740:'SR',404:'KE',834:'TZ',508:'MZ',516:'NA',729:'SD',466:'ML',562:'NE',148:'TD',478:'MR',682:'SA'})
abc=[c for c in map(chr,range(35,127)) if c not in "'\\`<$"]+[chr(i) for i in range(192,214)]
assert len(codes)<=len(abc),len(codes)
fs=json.load(open(sys.argv[1]))
def grid(l,t,dx,dy,w,h,S=6):
    im=Image.new('L',(w*S,h*S),0);d=ImageDraw.Draw(im)
    for f in fs:
        n=int(f['id']) if f.get('id') else 0
        c=codes.index(A2.get(n,'**')) if n in A2 else (codes.index('RS') if f['name']=='Kosovo' else codes.index('CY') if f['name']=='N. Cyprus' else 1)
        if f['name']=='Antarctica' or not f['g']: continue
        ps=f['g']['coordinates'];ps=[ps] if f['g']['type']=='Polygon' else ps
        for p in ps:
            for i,r in enumerate(p):
                # A country that crosses the date line is joined up, then drawn on both sides.
                q=[];o=0
                for j,(x,y) in enumerate(r):
                    if j and x-r[j-1][0]>180:o-=360
                    if j and x-r[j-1][0]<-180:o+=360
                    q.append((x+o,y))
                for z in (-360,0,360):
                    pts=[((x+z-l)/dx*S,(t-y)/dy*S) for x,y in q]
                    if i==0:d.polygon(pts,fill=c)
                    elif len(r)>12:d.polygon(pts,fill=0)
    px=im.load();rows=[]
    for j in range(h):
        row=[]
        for i in range(w):
            cnt={}
            for a in range(S):
                for b in range(S):
                    v=px[i*S+a,j*S+b];cnt[v]=cnt.get(v,0)+1
            sea=cnt.pop(0,0);land=sum(cnt.values())
            row.append(max(cnt,key=cnt.get) if land>=S*S*.42 else 0)
        rows.append(row)
    return rows
def pack(rows):
    s=''
    flat=[c for r in rows for c in r];i=0
    while i<len(flat):
        n=1
        while i+n<len(flat) and flat[i+n]==flat[i] and n<len(abc)-1:n+=1
        s+=abc[flat[i]]+abc[n];i+=n
    return s
M={'world':(-170,82,360/168,140/66,168,66),'europe':(-25,70.5,94/168,36.5/98,168,98),'mexico':(-119,33.5,34/168,20/98,168,98),'america':(-168,72,116/168,47/98,168,98),'asia':(92,55,62/168,40/98,168,98),'newzealand':(154,-33.4,38/168,14.8/98,168,98),
 'southafrica':(8,-17,44/168,22/98,168,98),'australia':(112,-10,68/168,38/98,168,98),'tropics':(-122,34,70/168,42/98,168,98),
 'eastafrica':(10,6,57/168,33/98,168,98),'malaya':(92,14,34/168,20/98,168,98),
 'sahara':(-19,39,80/168,46/98,168,98),'nile':(8,36.5,34/168,20/98,168,98),'southwest':(-126,43,36/168,21/98,168,98)}
out={}
for k,(l,t,dx,dy,w,h) in M.items():
    g=grid(l,t,dx,dy,w,h);s=pack(g);out[k]=dict(l=l,t=t,dx=round(dx,5),dy=round(dy,5),w=w,h=h,s=s);print(k,len(s),file=sys.stderr)
    if k!='world':
        for r in g[::4]:print(''.join('.' if c==0 else '#' for c in r[::2]),file=sys.stderr)
json.dump(dict(codes=codes,abc=''.join(abc),maps=out),open('maps.json','w'))
