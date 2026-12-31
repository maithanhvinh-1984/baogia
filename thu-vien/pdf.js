// Tạo file PDF báo giá. Dữ liệu vào: xem hàm duLieu() trong index.html
window.taoPDF = q => {
  const D = new jspdf.jsPDF({unit:'mm',format:'a4',compress:true}), F='BVP';
  D.addFileToVFS('a.ttf',PHONG_CHU.thuong);D.addFont('a.ttf',F,'normal');D.addFileToVFS('b.ttf',PHONG_CHU.dam);D.addFont('b.ttf',F,'bold');
  const W=210,L=15,R=195,XANH=[11,90,43],MINT=[220,243,228],MUC=[23,33,28],NHAT=[95,110,101];
  const chu=(t,x,y,o={})=>{D.setFont(F,o.b?'bold':'normal');D.setFontSize(o.s||10);D.setTextColor(...(o.c||MUC));D.text(t,x,y,{align:o.a||'left',maxWidth:o.w,lineHeightFactor:1.35})};
  const tien=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'.');
  // dau trang
  D.setFillColor(...XANH);D.rect(0,0,W,37,'F');const X=L+31,Tr=[255,255,255];
  D.addImage(LOGO,'PNG',L,5,27,27,'logo','FAST');
  chu(q.ct.ten,X,12.5,{b:1,s:14,c:Tr});chu(q.ct.phapNhan,X,18.5,{s:9,c:Tr});
  if(q.ct.diaChi)chu('Địa chỉ: '+q.ct.diaChi,X,24.2,{s:9,c:Tr});chu('Điện thoại: '+q.ct.dienThoai,X,29.9,{s:9,c:Tr});
  chu('BÁO GIÁ',R,13.5,{b:1,s:20,a:'right',c:Tr});chu('Số: '+q.so,R,20,{s:9,a:'right',c:Tr});chu('Ngày '+q.ngay,R,25,{s:9,a:'right',c:Tr});
  // khach
  let y=45;const dong=(n,v,x,w)=>{chu(n,x,y,{s:9,c:NHAT});const a=D.setFont(F,'bold').setFontSize(10.5).splitTextToSize(v||'................................',w);chu(a,x,y+5.5,{b:1,s:10.5});return a.length*5};
  let h=Math.max(dong('Khách hàng',q.kh.ten,L,82),dong('Điện thoại',q.kh.sdt,110,80));y+=h+7;
  h=Math.max(dong('Địa chỉ lắp đặt',q.kh.diaChi,L,82),q.kh.nhanVien?dong('Người báo giá',q.kh.nhanVien,110,80):0);y+=h+7;
  // bang
  const body=[];let stt=0;
  q.nhom.forEach(([t,ds])=>{body.push([{content:t,colSpan:7,styles:{fontStyle:'bold',fillColor:MINT,textColor:XANH,halign:'left'}}]);
    ds.forEach(d=>body.push([String(++stt),d.ten,d.quyCach||'',d.dv,d.sl,d.gia==null?'':tien(d.gia),d.tien==null?'Báo sau':tien(d.tien)]))});
  D.autoTable({startY:y,margin:{left:L,right:15,top:16,bottom:20},head:[['STT','Hạng mục','Quy cách','ĐVT','Số lượng','Đơn giá (đ)','Thành tiền (đ)']],body,rowPageBreak:'avoid',theme:'grid',
    styles:{font:F,fontSize:9,cellPadding:{top:1.9,bottom:1.9,left:2,right:2},textColor:MUC,lineColor:[201,210,205],lineWidth:.2,valign:'middle'},
    headStyles:{fillColor:XANH,textColor:[255,255,255],fontStyle:'bold',halign:'center'},
    columnStyles:{0:{cellWidth:11,halign:'center'},1:{cellWidth:46},2:{cellWidth:41},3:{cellWidth:13,halign:'center'},4:{cellWidth:18,halign:'right'},5:{cellWidth:24,halign:'right'},6:{cellWidth:27,halign:'right',fontStyle:'bold'}}});
  y=D.lastAutoTable.finalY;
  const cho=n=>{if(y+n>284){D.addPage();y=18}};
  cho(22);D.setFillColor(...XANH);D.rect(L,y,180,11,'F');chu('TỔNG CỘNG',L+4,y+7.3,{b:1,s:12,c:[255,255,255]});chu(q.tong||!q.choGia?tien(q.tong)+' đ':'Báo sau',R-3,y+7.5,{b:1,s:14,a:'right',c:[255,255,255]});y+=17;
  if(q.tong){chu('Bằng chữ: '+q.bangChu,L,y,{s:9.5,w:180});y+=D.splitTextToSize('Bằng chữ: '+q.bangChu,180).length*5}
  if(q.choGia){chu('Tổng cộng chưa gồm các mục ghi "Báo sau".',L,y,{s:9.5});y+=5}
  // ghi chu
  const muc=(ten,ds)=>{if(!ds.length)return;const a=ds.map(t=>D.setFont(F,'normal').setFontSize(9).splitTextToSize(t,174));
    y+=4;cho(6+a[0].length*4.3);chu(ten,L,y,{b:1,s:10.5,c:XANH});y+=5.5;
    a.forEach(t=>{cho(t.length*4.3);D.setFillColor(...XANH);D.circle(L+1.2,y-1.1,.65,'F');chu(t,L+5,y,{s:9});y+=t.length*4.3+.9})};
  muc('Ghi chú',q.ghiChu);
  // giữ Khuyến nghị và chỗ ký cùng một trang, tránh trang chỉ có chữ ký
  const kn=q.khuyenNghi||[];if(kn.length){const c=kn.reduce((n,t)=>n+D.setFont(F,'normal').setFontSize(9).splitTextToSize(t,174).length*4.3+.9,10);if(y+c+36>284&&y>60){D.addPage();y=14}}
  muc('Khuyến nghị',kn);
  // ky
  y+=6;cho(30);chu('Khách hàng',60,y,{b:1,a:'center'});chu('Người báo giá',150,y,{b:1,a:'center'});chu('(Ký, ghi rõ họ tên)',60,y+5,{s:9,a:'center',c:NHAT});chu('(Ký, ghi rõ họ tên)',150,y+5,{s:9,a:'center',c:NHAT});
  if(q.kh.nhanVien)chu(q.kh.nhanVien,150,y+27,{a:'center'});
  (q.hinh||[]).forEach((h,i)=>{if(i%2===0){D.addPage();if(!i)chu('HÌNH MINH HỌA',L,15,{b:1,s:13,c:XANH})}const y0=i%2?152:20;D.addImage(h.url,'JPEG',L+15,y0,150,150*(h.ti||.75),'h'+i,'FAST');if(h.ten)chu(h.ten,105,y0+118,{s:9.5,a:'center',w:176})});
  const n=D.getNumberOfPages();for(let i=1;i<=n;i++){D.setPage(i);chu(q.ct.ten+', '+q.ct.dienThoai,L,290,{s:8.5,c:NHAT});chu('Trang '+i+'/'+n,R,290,{s:8.5,a:'right',c:NHAT})}
  D.setProperties({title:'Báo giá '+q.so,author:q.ct.ten});
  return D.output('blob');
};
// Đọc số tiền thành chữ
window.docTien = n => {
  n=Math.round(n);if(!n)return 'Không đồng';
  const C=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'],B=['',' nghìn',' triệu',' tỷ'];
  const ba=(x,day)=>{const t=Math.floor(x/100),c=Math.floor(x%100/10),d=x%10,a=[];if(t||day)a.push(C[t]+' trăm');
    if(c>1)a.push(C[c]+' mươi');else if(c===1)a.push('mười');else if(d&&(t||day))a.push('lẻ');
    if(d)a.push(c>1&&d===1?'mốt':c>0&&d===5?'lăm':c>1&&d===4?'tư':C[d]);return a.join(' ')};
  const g=[];while(n){g.push(n%1000);n=Math.floor(n/1000)}
  const s=g.map((x,i)=>x?ba(x,i<g.length-1)+B[i]:'').reverse().filter(Boolean).join(' ');return s[0].toUpperCase()+s.slice(1)+' đồng';
};
