// Source drawing for public/grove.webp. Run once on a 2400 × 800 canvas
// and save the WebP, so visitors don't have to draw each individual leaf.
// The spacing of the rows is illustrative.
export function orchard(canvas){
  const c=canvas.getContext('2d')
  if(!c)return
  const {sin,cos,min,max,PI}=Math
  let seed=3584321
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const range=(a,b)=>a+random()*(b-a)
  const sample=arr=>arr[Math.floor(random()*arr.length)]
  const stroke=(x,y,u,v,w,rgb)=>{
    c.lineWidth=w;c.strokeStyle=rgb
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
  }
  function wash(x,y,w,h,color){
    c.fillStyle=color
    c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fill()
  }
  function field(){
    const sky=c.createLinearGradient(0,0,0,570)
    sky.addColorStop(0,'#eedca000');sky.addColorStop(1,'#e3bd6d99')
    c.fillStyle=sky;c.fillRect(0,0,2400,570)
    for(let i=0;i<700;i++){
      const x=range(-200,2400),y=range(295,540)
      stroke(x,y,x+range(15,300),y,range(.5,1.6),sample(['#c08e3b33','#fffce955','#966c2a22']))
    }
    for(let i=0;i<5;i++){
      const offset=random()*133
      c.beginPath();c.moveTo(0,570)
      for(let x=0;x<=2400;x+=4){
        const y=472+15*i+18*sin(x/235+offset)+5*cos(x/66+offset)+range(-3,2)
        c.lineTo(x,y)
      }
      c.lineTo(2400,590);c.fillStyle=['#b4a675','#a99e67','#8e8d59','#788056','#556444'][i];c.fill()
    }
    for(let i=0;i<560;i++)wash(random()*2400,545+range(-6,6),range(6,35),range(7,22),sample(['#536040','#777648','#626538']))
    const ground=c.createLinearGradient(0,548,0,800)
    ground.addColorStop(0,'#eed390');ground.addColorStop(.35,'#cba553');ground.addColorStop(1,'#947138')
    c.fillStyle=ground;c.fillRect(0,548,2400,252)
    for(let i=0;i<155;i++){
      const x=range(-2700,5100)
      stroke(1200+(x-1200)*.035,550,x,815,range(.4,2.8),sample(['#7c4a2b44','#f8d78970','#515f3638']))
    }
    for(let i=0;i<3200;i++){
      const x=random()*2400,y=range(550,800)
      stroke(x,y,x+range(6,88),y+range(-2,2),range(.4,2.1),sample(['#85602a66','#ead08bba','#7b812d66']))
    }
  }
  function tree(x,y,size){
    c.save()
    c.translate(x,y);c.scale(size,size)
    const ink='#393b23',tips=[],forks=[]
    for(let i=0;i<36;i++){
      const offset=range(-240,230)
      wash(offset-128,range(-2,18),range(65,230),range(2,8),'#40391635')
    }
    // Each bough tapers to an upturned tip. Record the crown first so
    // some of the wood can show through the leaf clusters.
    function branch(x,y,angle,len,diam,depth){
      const a=angle+range(-.15,.15)
      const u=x+sin(a)*len,v=y-cos(a)*len
      const cx=x+sin(a+range(-.48,.48))*len*.58,cy=y-cos(a)*len*.47
      forks.push([x,y,cx,cy,u,v,diam])
      if(depth<1){tips.push([u,v]);return}
      const reduce=range(.66,.8)
      const factor=depth>1?.71:.78
      branch(u,v,a*factor+range(.12,.68),len*reduce,diam*.63,depth-1)
      branch(u,v,a*factor-range(.1,.66),len*range(.65,.83),diam*.61,depth-1)
      if(depth===2&&random()<.72)tips.push([u,v])
    }
    const lean=range(-9,9)
    forks.push([0,4,-6,-70,lean,-160,46])
    for(let j=0;j<7;j++){
      const a=(j-3)*.405+range(-.09,.09)
      branch(lean,-134+range(-36,10),a,range(126,160),range(14,25),4)
    }
    const dark=['#354724','#485329','#304123','#51592c']
    const shade=['#747633','#66692e','#56622a','#80803b']
    const sun=['#a89e41','#aaa94b','#9c9834','#bdac57','#86883d']
    tips.sort((a,b)=>b[1]-a[1])
    for(const [tx,ty] of tips){
      for(let i=0;i<5;i++)wash(tx+range(-39,39),ty+range(-20,17),range(12,52),range(8,31),sample(dark))
    }
    for(const [x,y,cx,cy,u,v,w] of forks){
      const d=Math.atan2(u-x,y-v),dx=cos(d)*w*.53,dy=sin(d)*w*.53
      c.beginPath()
      c.moveTo(x-dx,y-dy);c.quadraticCurveTo(cx-dx,cy-dy,u-dx*.52,v-dy*.52)
      c.lineTo(u+dx*.52,v+dy*.52);c.quadraticCurveTo(cx+dx,cy+dy,x+dx,y+dy)
      c.fillStyle=ink;c.fill()
      if(w<4)continue
      for(let i=0;i<w*.55;i++){
        const t=range(-1,.91)
        c.beginPath();c.moveTo(x+t*dx,y+t*dy)
        c.quadraticCurveTo(cx+dx*t,cy+dy*t,u+dx*.5*t,v+dy*.5*t)
        c.strokeStyle=t>.32?sample(['#a0783d','#dac17c','#755127']):sample(['#86572d','#3d2e21','#47351c'])
        c.lineWidth=range(.45,1.65);c.stroke()
      }
    }
    for(const [tx,ty] of tips){
      const r=range(27,78),sunny=random()*.76-clamp((ty+400)/240)*.7
      for(let i=0;i<(size<.4?42:122);i++){
        const a=random()*2*PI,rad=r*Math.sqrt(random()),lx=tx+cos(a)*rad,ly=ty+sin(a)*rad*.61
        const lit=sunny+range(-.26,.35)-(ly-ty)/r+(lx-tx)/r*.21
        const w=range(2,8)
        const color=sample(lit>.79?sun:lit>.26?shade:dark)
        stroke(lx,ly,lx+w,ly+range(-6,5),range(2.5,7.2),color)
      }
    }
    for(let i=0;i<9;i++){
      const d=range(-1,1)
      stroke(d*19,-35,58*d,4,range(3,10),sample(['#49361e','#604323','#876139']))
    }
    c.restore()
  }
  const clamp=x=>max(0,min(1,x))
  function finish(){
    for(let i=0;i<6000;i++){
      const x=random()*2400,y=range(576,835),dist=(y-550)/265
      if(Math.abs(x-1200)<dist*320)continue
      stroke(x,y,x+range(-9,9)*dist,y-range(3,18)*dist,range(.75,2.25),sample(['#e7c97c97','#563e218c','#846532a0','#605729a2']))
    }
    // A narrow ditch, with short reflections and rough, sloping banks.
    const bank=(s,side,w)=>
      1191 - 90*s + s*(side*w + 6*sin(21*s+side) + 3*cos(48*s))
    const surface=c.createLinearGradient(0,552,0,800)
    surface.addColorStop(0,'#a9b8a0')
    surface.addColorStop(.32,'#76a19b')
    surface.addColorStop(1,'#326664')
    for(const [w,color] of [[133,'#947735'],[119,'#644929'],[97,'#464824'],[89,surface]]){
      c.beginPath();c.moveTo(1191,552)
      for(const side of [1,-1]){
        for(let i=0;i<=248;i++){
          const s=side===1?i/248:1-i/248
          c.lineTo(bank(s,side,w)+s*range(-4,5),552+248*s)
        }
      }
      c.closePath()
      c.fillStyle=color;c.fill()
    }
    for(let i=0;i<740;i++){
      const s=Math.sqrt(random()),side=random()<.5?-1:1
      const x=bank(s,side,range(6,86)),y=552+248*s
      stroke(x,y,x-side*range(4,51)*s,y+range(-.85,.85),range(.5,2)*s,
        sample(['#f4e6b172','#ffebc58a','#ecce724a','#214f5c7a','#3b5f4666']))
    }
    for(let i=0;i<1880;i++){
      const s=Math.sqrt(random()),side=random()<.5?-1:1
      const w=range(84,148),x=bank(s,side,w),y=552+248*s
      if(w<105)stroke(x,y,x-side*range(2,29)*s,y+range(-1,1),range(.5,3)*s,
        sample(['#202f2299','#66492487','#65512aba','#ac8b4ebf']))
      else stroke(x,y,x+range(-11,12)*s,y-range(2,17)*s,range(.5,3)*s,
        sample(['#f0c878','#6b5e29','#564322','#c8ad59','#a28b38']))
    }
  }
  c.lineCap='round'
  const distances=[.063,.079,.096,.12,.151,.2,.273,.408,.65,1]
  function render(){
    field()
    for(const d of distances){
      for(const dir of [-1,1]){
        const px=1200+dir*990*d,py=548+197*d
        tree(px,py+range(-8,8)*d,d*range(.95,1.05))
      }
    }
    finish()
  }
  render()
}
