# Optional asset rebuild helper. Requires Python and Pillow.
from PIL import Image
from collections import deque
from pathlib import Path
import shutil
import sys
root=Path(__file__).resolve().parents[1]
if len(sys.argv)!=2: raise SystemExit('Usage: python3 scripts/prepare_assets.py /path/to/original-assets')
src=Path(sys.argv[1])
out=root/'assets'
for name in ['branding','backgrounds','buildings','characters','advent-doors','decorations','game-objects','icons','audio']:(out/name).mkdir(parents=True,exist_ok=True)
sheet=Image.open(src/'SR1 Winter Discovery Asset Pack.png').convert('RGBA')
def crop(name,box,cut=True):
 im=sheet.crop(box)
 if cut:
  p=im.load(); w,h=im.size; seen=set(); q=deque([(x,0) for x in range(w)]+[(x,h-1) for x in range(w)]+[(0,y) for y in range(h)]+[(w-1,y) for y in range(h)])
  while q:
   x,y=q.popleft()
   if (x,y) in seen or x<0 or y<0 or x>=w or y>=h: continue
   seen.add((x,y)); r,g,b,a=p[x,y]
   if min(r,g,b)>241 and max(r,g,b)-min(r,g,b)<15:
    p[x,y]=(r,g,b,0); q.extend([(x+1,y),(x-1,y),(x,y+1),(x,y-1)])
 im.save(out/(name+'.png'))
crop('backgrounds/winter',(9,9,801,347),False)
for n,b in {'lab':(811,12,1051,190),'university':(1052,34,1294,191),'school':(1297,13,1534,191),'greenhouse':(811,194,1055,353),'community':(1294,194,1534,355)}.items():crop('buildings/'+n,b)
for n,b in {'robot':(8,384,181,579),'explorer-blue':(186,395,304,576),'explorer-red':(301,397,425,578),'explorer-cream':(422,396,535,579),'explorer-glasses':(526,397,646,579),'explorer-purple':(642,396,782,581)}.items():crop('characters/'+n,b)
crop('decorations/tree',(720,354,1005,750))
crop('advent-doors/blue',(986,399,1164,537))
crop('advent-doors/gold',(1345,396,1528,536))
crop('game-objects/gifts',(9,798,177,974))
crop('decorations/snowman',(176,797,289,976))
crop('decorations/lantern',(286,824,369,976))
crop('icons/star',(610,817,677,895))
crop('decorations/evergreens',(1207,764,1535,978))
shutil.copy2(src/'Copy of SR1Logo_YInMnBlue_Social.png',out/'branding/sr1.png')
shutil.copy2(src/'SR1 Cool Zone - Logo (1).png',out/'branding/cool-zone.png')
shutil.copy2(src/'SR1_CollegePreparatory&STEM_Academy (2).jpg',out/'branding/cpsa.jpg')
shutil.copy2(src/'SR1_BrandColors.pdf',out/'branding/brand-colors.pdf')
# Remove baked day number from the felt door, using neighboring native felt texture.
p=out/'advent-doors/blue.png'; im=Image.open(p); patch=im.crop((101,64,134,112)).resize((38,50)); im.paste(patch,(69,57)); im.save(p)
# retain reference sheets separately, never as clickable UI
ref=root/'docs/references';ref.mkdir(exist_ok=True)
for f in ['SR1 Winter Discovery Asset Pack.png','SR1’s 24 Days of Discovery Village.png']:shutil.copy2(src/f,ref/f)

from PIL import Image,ImageDraw
from pathlib import Path
p=root/'assets'
# Native artwork isolation: polygon masks remove adjacent figures, captions and neighboring objects.
polys={
'decorations/tree':[(138,1),(186,39),(194,91),(221,143),(216,203),(263,267),(282,346),(239,394),(22,394),(9,354),(36,297),(41,242),(67,198),(80,147),(101,97),(106,52)],
'buildings/lab':[(0,177),(0,139),(22,110),(31,69),(48,47),(47,26),(68,18),(84,23),(113,2),(147,17),(204,68),(220,113),(239,139),(239,177)],
'buildings/university':[(0,156),(0,122),(12,93),(21,64),(61,36),(92,10),(128,3),(171,37),(209,63),(229,100),(241,128),(241,156)],
'characters/robot':[(0,60),(10,23),(45,1),(109,5),(151,33),(168,62),(160,99),(171,139),(154,160),(139,189),(45,194),(28,174),(23,147),(0,140),(0,118),(21,104)],
'characters/explorer-cream':[(0,179),(0,122),(11,105),(4,70),(12,21),(39,4),(76,0),(101,25),(111,92),(102,117),(113,178)],
'decorations/snowman':[(5,178),(10,142),(18,101),(30,81),(6,61),(10,37),(26,12),(50,0),(79,9),(99,33),(102,62),(88,85),(104,119),(113,173)],
}
for n,pts in polys.items():
 im=Image.open(p/(n+'.png')).convert('RGBA');m=Image.new('L',im.size);ImageDraw.Draw(m).polygon(pts,fill=255)
 from PIL import ImageChops
 im.putalpha(ImageChops.multiply(im.getchannel('A'),m));im.save(p/(n+'.png'))
# Remove caption remnants below greenhouse and buildings by trimming only exterior strips.

from PIL import Image
from collections import deque
from pathlib import Path
p=root/'assets'
for f in p.rglob('*.png'):
 if f.parent.name in ['branding','backgrounds']:continue
 im=Image.open(f).convert('RGBA');w,h=im.size;a=im.getchannel('A');data=list(a.getdata());seen=set();comps=[]
 for i,v in enumerate(data):
  if not v or i in seen:continue
  q=[i];seen.add(i);comp=[]
  while q:
   j=q.pop();comp.append(j);x=j%w;y=j//w
   for k in ([j-1] if x else [])+([j+1] if x<w-1 else [])+([j-w] if y else [])+([j+w] if y<h-1 else []):
    if k not in seen and data[k]:seen.add(k);q.append(k)
  comps.append(comp)
 keep=set(max(comps,key=len))
 # Keep detached pieces over 2% of main character (e.g. snowflake details).
 for c in comps:
  if len(c)>len(keep)*.02:keep.update(c)
 a.putdata([data[i] if i in keep else 0 for i in range(w*h)]);im.putalpha(a);im.save(f)

from PIL import ImageDraw
for n,box in [('buildings/school',(0,0,40,25)),('decorations/evergreens',(0,0,170,27))]:
 im=Image.open(out/(n+'.png'));im.paste((0,0,0,0),box);im.save(out/(n+'.png'))
for name,box,color in [('community',(50,64,181,87),'#fff5e7'),('university',(76,55,207,77),'#fff5e7'),('lab',(87,86,217,108),'#155c88'),('school',(77,86,164,109),'#fff5e7')]:
 im=Image.open(out/'buildings'/(name+'.png'));ImageDraw.Draw(im).rectangle(box,fill=color);im.save(out/'buildings'/(name+'.png'))
print('Prepared native-resolution SR1 assets.')
