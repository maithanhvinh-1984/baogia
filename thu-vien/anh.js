// Tạo ảnh báo giá (PNG, một tấm dọc) dễ đọc trên điện thoại. Dữ liệu vào giống taoPDF
window.taoAnh = async q => {
  if(!window.__bvp)window.__bvp=Promise.all([['400','thuong'],['700','dam']].map(async([w,k])=>{const f=new FontFace('BVP','url(data:font/ttf;base64,'+PHONG_CHU[k]+')',{weight:w});await f.load();document.fonts.add(f)})).catch(e=>{window.__bvp=null;throw e});
  await window.__bvp;const lg=new Image();lg.src=LOGO;await lg.decode();const hi=[];for(const h of q.hinh||[]){const i=new Image();i.src=h.url;await i.decode();hi.push([i,h.ten])}
  const W=1080,L=56,R=W-56,XANH='#0b5a2b',MINT='#dcf3e4',MUC='#17211c',NHAT='#5f6e65',KE='#c9d2cd',TRANG='#fff';
  const cv=document.createElement('canvas');cv.width=W;cv.height=10;let c=cv.getContext('2d');
  const tien=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'.'),so=(s,b)=>c.font=(b?700:400)+' '+s+'px BVP, sans-serif';
  const chia=(t,w,s,b)=>{so(s,b);const ra=[];let d='';String(t).split(/[ \n\t]+/).forEach(x=>{
      while(c.measureText(x).width>w){let i=x.length;while(i>1&&c.measureText(x.slice(0,i)).width>w)i--;if(d){ra.push(d);d=''}ra.push(x.slice(0,i));x=x.slice(i)}
      const n=d?d+' '+x:x;if(c.measureText(n).width>w){ra.push(d);d=x}else d=n});if(d||!ra.length)ra.push(d);return ra};
  const chu=(t,x,y,{s=30,b=0,m=MUC,a='left',w=R-x}={})=>{const ds=a==='left'?chia(t,w,s,b):[t],h=Math.round(s*1.42);so(s,b);c.fillStyle=m;c.textAlign=a;ds.forEach((l,i)=>c.fillText(l,x,y+s+i*h));return ds.length*h};
  const o=(x,y,w,h,m)=>{c.fillStyle=m;c.fillRect(x,y,w,h)};
  const ve=()=>{let y=0;
    // đầu trang
    const X=L+210,lh=['Điện thoại: '+q.ct.dienThoai.replace(/(\d) (?=[\d(])/g,'$1\u00a0'),q.ct.diaChi&&'Địa chỉ: '+q.ct.diaChi.replace(/ (?=\S+$)/,'\u00a0')].filter(Boolean),hd=Math.max(260,36+chia(q.ct.ten,R-X,38,1).length*54+4+chia(q.ct.phapNhan,R-X,26).length*37+lh.reduce((n,t)=>n+chia(t,R-X,26).length*37,0)+36);
    o(0,0,W,hd,XANH);c.drawImage(lg,L-6,(hd-190)/2,190,190);y=36;y+=chu(q.ct.ten,X,y,{s:38,b:1,m:TRANG})+4;y+=chu(q.ct.phapNhan,X,y,{s:26,m:TRANG});lh.forEach(t=>y+=chu(t,X,y,{s:26,m:TRANG}));
    y=hd+34;chu('BÁO GIÁ',L,y,{s:52,b:1,m:XANH});chu('Số: '+q.so,R,y+2,{s:26,m:NHAT,a:'right'});chu('Ngày '+q.ngay,R,y+40,{s:26,m:NHAT,a:'right'});y+=96;
    [['Khách hàng',q.kh.ten],['Điện thoại',q.kh.sdt],['Địa chỉ lắp đặt',q.kh.diaChi],['Người báo giá',q.kh.nhanVien]].forEach(([n,v])=>{if(!v)return;chu(n,L,y,{s:28,m:NHAT});y+=chu(v,L+240,y,{s:30,b:1})+8});
    y+=18;let stt=0;
    q.nhom.forEach(([t,ds])=>{const n=chia(t,R-L-40,30,1).length;o(L,y,R-L,n*43+28,MINT);chu(t,L+20,y+12,{s:30,b:1,m:XANH,w:R-L-40});y+=n*43+28;
      ds.forEach(d=>{y+=16;const g=d.tien==null?'Báo sau':tien(d.tien)+' đ';so(32,1);const gw=c.measureText(g).width;chu(g,R-10,y,{s:32,b:1,a:'right'});
        y+=chu(++stt+'. '+d.ten,L+20,y,{s:30,b:1,w:R-L-60-gw});
        if(d.quyCach)y+=chu(d.quyCach,L+20,y,{s:26,m:NHAT,w:R-L-40});
        const sl=d.sl==null||d.sl===''?'':d.sl+' '+(d.dv||'');if(sl)y+=chu(sl+(d.gia==null?'':'  ×  '+tien(d.gia)+' đ'),L+20,y,{s:28,m:NHAT});
        y+=14;o(L,y,R-L,2,KE)})});
    y+=24;o(L,y,R-L,96,XANH);chu('TỔNG CỘNG',L+24,y+26,{s:34,b:1,m:TRANG});chu(q.tong||!q.choGia?tien(q.tong)+' đ':'Báo sau',R-24,y+20,{s:44,b:1,m:TRANG,a:'right'});y+=112;
    if(q.tong)y+=chu('Bằng chữ: '+q.bangChu,L,y,{s:27});
    if(q.choGia)y+=chu('Tổng cộng chưa gồm các mục ghi "Báo sau".',L,y,{s:27});
    const muc=(t,ds)=>{if(!ds||!ds.length)return;y+=26;y+=chu(t,L,y,{s:32,b:1,m:XANH})+4;ds.forEach(x=>{c.fillStyle=XANH;c.beginPath();c.arc(L+8,y+20,5,0,7);c.fill();y+=chu(x,L+30,y,{s:27})+8})};
    muc('Ghi chú',q.ghiChu);muc('Khuyến nghị',q.khuyenNghi);
    if(hi.length){y+=26;y+=chu('Hình minh họa',L,y,{s:32,b:1,m:XANH})+8;hi.forEach(([i,t])=>{const h=(R-L)*i.height/i.width;c.drawImage(i,L,y,R-L,h);y+=h+(t?10:22);if(t)y+=chu(t,L,y,{s:26,m:NHAT})+22})}
    return y+50};
  const h=ve();cv.height=Math.ceil(h);c=cv.getContext('2d');o(0,0,W,h,TRANG);ve();
  return new Promise((a,b)=>cv.toBlob(x=>x?a(x):b(new Error('anh')),'image/png'));
};
