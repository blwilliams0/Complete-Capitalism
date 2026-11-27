function paintSkyline(u,martial,W,H){
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  const r=rng('cc-skyline-v2'),heat=Math.min(1,u/10);
  const mixc=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  const css=a=>'rgb('+a.join(',')+')';
  const top=mixc([28,30,62],[60,18,40],heat),mid=mixc([92,58,120],[170,52,60],heat),low=mixc([236,140,120],[255,120,60],heat);
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,css(top));g.addColorStop(.62,css(mid));g.addColorStop(1,css(low));x.fillStyle=g;x.fillRect(0,0,W,H);
  // stars / moon
  x.fillStyle='rgba(255,255,255,'+(0.5-heat*.4)+')';for(let i=0;i<70;i++){x.fillRect(r()*W,r()*H*.4,1.2,1.2);}
  const mg=x.createRadialGradient(W*.82,H*.2,0,W*.82,H*.2,H*.25);mg.addColorStop(0,'rgba(255,236,210,'+(.9-heat*.5)+')');mg.addColorStop(.2,'rgba(255,220,190,'+(.5-heat*.3)+')');mg.addColorStop(1,'rgba(255,200,180,0)');x.fillStyle=mg;x.fillRect(0,0,W,H);
  const layers=[{c:mixc([70,62,110],[110,50,70],heat),fog:.0,minH:.25,maxH:.55,win:.12,w:[30,70]},{c:mixc([44,40,78],[70,30,50],heat),fog:.0,minH:.35,maxH:.75,win:.25,w:[40,90]},{c:[22,22,40],fog:0,minH:.4,maxH:.95,win:.38,w:[50,120]}];
  const signs=['#4fd1c5','#e0609a','#a58cf0','#f0b960'];const tops=[];
  layers.forEach((L,li)=>{
    let px=-20;
    while(px<W){
      const w=L.w[0]+r()*(L.w[1]-L.w[0]),h=H*(L.minH+r()*(L.maxH-L.minH)),y=H-h;
      x.fillStyle=css(L.c);
      if(r()<.25&&li>0){x.beginPath();x.moveTo(px,H);x.lineTo(px,y+20);x.lineTo(px+w/2,y);x.lineTo(px+w,y+20);x.lineTo(px+w,H);x.fill();}
      else x.fillRect(px,y,w,h);
      if(li===2&&r()<.35){x.fillRect(px+w/2-1.5,y-26,3,26);x.save();x.shadowColor='#ff4d6d';x.shadowBlur=10;x.fillStyle='#ff6b81';x.beginPath();x.arc(px+w/2,y-26,2.6,0,7);x.fill();x.restore();}
      // windows
      const ws=li===2?7:5,gap=li===2?11:8;
      for(let wy=y+8;wy<H-4;wy+=gap)for(let wx=px+5;wx<px+w-ws-3;wx+=gap){
        if(r()<L.win*(1-heat*.45)){x.fillStyle=r()<.75?'rgba(255,214,150,'+(.35+r()*.5)+')':'rgba(140,230,240,'+(.35+r()*.5)+')';x.fillRect(wx,wy,ws,ws*.8);}
      }
      if(li===2&&r()<.3){const sw=Math.min(w-12,70),sy=y+14+r()*40,sc=signs[Math.floor(r()*4)];x.save();x.shadowColor=sc;x.shadowBlur=18;x.fillStyle=sc;x.globalAlpha=.85;x.fillRect(px+6,sy,sw,10);x.globalAlpha=1;x.restore();}
      if(li===2&&r()<.12){const bw=w*.7,bh=h*.22,bx=px+w*.15,by=y+h*.15,sc=signs[Math.floor(r()*4)];x.save();const bg2=x.createLinearGradient(bx,by,bx+bw,by+bh);bg2.addColorStop(0,sc);bg2.addColorStop(1,'rgba(30,30,60,.4)');x.globalAlpha=.55;x.fillStyle=bg2;x.shadowColor=sc;x.shadowBlur=24;x.fillRect(bx,by,bw,bh);x.restore();}
      if(li===2)tops.push([px+w/2,y]);
      px+=w+(li===2?4:2);
    }
    // haze between layers
    const hz=x.createLinearGradient(0,H*.45,0,H);hz.addColorStop(0,'rgba('+low.join(',')+',0)');hz.addColorStop(1,'rgba('+low.join(',')+','+(li<2?.18:.05)+')');x.fillStyle=hz;x.fillRect(0,0,W,H);
  });
  // flying cars
  for(let i=0;i<10;i++){const fx=r()*W,fy=H*(.15+r()*.4);x.save();x.shadowColor='#fff';x.shadowBlur=8;x.fillStyle=r()<.5?'#ffe7c2':'#ff6b81';x.fillRect(fx,fy,6,2);x.globalAlpha=.25;x.fillRect(fx-30,fy+.5,30,1);x.restore();}
  // searchlights
  if(martial){x.save();x.globalCompositeOperation='lighter';[[W*.18,-0.35],[W*.7,0.3]].forEach(([bx,a])=>{const gg=x.createLinearGradient(bx,H,bx+Math.sin(a)*H,0);gg.addColorStop(0,'rgba(210,235,255,.28)');gg.addColorStop(1,'rgba(210,235,255,0)');x.fillStyle=gg;x.beginPath();x.moveTo(bx-6,H);x.lineTo(bx+Math.sin(a)*H*1.2-50,-10);x.lineTo(bx+Math.sin(a)*H*1.2+50,-10);x.lineTo(bx+6,H);x.fill();});x.restore();}
  // fires & smoke
  const fr=rng('cc-fires'),n=Math.max(0,u-4)*2;
  for(let i=0;i<n&&tops.length;i++){const t=tops[Math.floor(fr()*tops.length)];
    for(let k=0;k<6;k++){x.fillStyle='rgba(60,50,70,'+(.18-k*.02)+')';x.beginPath();x.arc(t[0]-k*8+fr()*10,t[1]-12-k*18,10+k*6,0,7);x.fill();}
    x.save();x.globalCompositeOperation='lighter';const fg=x.createRadialGradient(t[0],t[1],0,t[0],t[1],28);fg.addColorStop(0,'rgba(255,230,140,.95)');fg.addColorStop(.35,'rgba(255,120,40,.7)');fg.addColorStop(1,'rgba(255,60,20,0)');x.fillStyle=fg;x.beginPath();x.arc(t[0],t[1],28,0,7);x.fill();x.restore();}
  // rain
  x.strokeStyle='rgba(200,220,255,.08)';x.lineWidth=1;for(let i=0;i<220;i++){const rx=r()*W,ry=r()*H;x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-3,ry+12);x.stroke();}
  const vg=x.createLinearGradient(0,H*.75,0,H);vg.addColorStop(0,'rgba(15,16,30,0)');vg.addColorStop(1,'rgba(15,16,30,.55)');x.fillStyle=vg;x.fillRect(0,0,W,H);
  return cv.toDataURL('image/jpeg',.88);
}
