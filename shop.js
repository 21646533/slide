const $=s=>document.querySelector(s), get=id=>$('#'+id),paths=['M21 21l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0','M12 21 3.5 12C-2 5 7 0 12 6 17 0 26 5 20.5 12Z','M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3','M3 5h18M3 12h18M3 19h18','M6 6l12 12M6 18 18 6','M15 5l-7 7 7 7','M9 5l7 7-7 7','M2 7h4m5 0h11M2 17h11m5 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0']
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
;['#search','#liked','#bag','#menu','.close','.arrows button','.arrows button:last-child','#filter'].forEach((s,i)=>$(s).insertAdjacentHTML('afterbegin',icon(i)))
const groups=['Tất cả','Kẻ sọc','Ngôi sao','Nhân vật','Khác'],products=[
['Sao To',2,109,104,110,'Đen'],['King',4,78,76,82,'Đen,Hồng'],['Karl',3,74,68,75,'Đỏ mận,Đen'],['Kẻ ngang',1,32,25,33,'Đen,Trắng'],
['GEM',4,20,17,24,'Đen'],['Mafia Mèo',3,88,87,94,'Đỏ mận,Đen'],['Sao trắng',2,7,4,16,'Đen'],['Hai sọc',1,0,0,2,'Đen,Đỏ mận'],
['Caro',4,34,34,39,'Đen'],['Sao màu',2,47,45,49,'Đen'],['Karl Hiệp Sĩ',3,83,83,86,'Đỏ mận,Đen'],['Vương miện',4,56,50,56,'Đen'],
['Sao đen trắng',2,41,40,44,'Trắng,Đen'],['Karl cạnh',3,67,66,67,'Đỏ mận,Đen'],['SKT kẻ sọc',1,113,111,114,'Đen'],['Mèo đeo kính',3,98,95,99,'Đỏ mận,Đen'],
['Gò vá',4,57,57,61,'Đen,Trắng'],['Mèo đầu ngang',3,100,100,103,'Đỏ mận,Đen'],['Vá vương miện',4,62,62,65,'Trắng,Đen']
].map(([name,g,p,a,b,c],i)=>({i,name:'Dép '+name,g,p,c,pics:[p,...Array.from({length:b-a+1},(_,j)=>j+a).filter(x=>x!==p&&x!==89)]}))
const src=n=>(n<60?'p/':'p2/')+n+([33,57,58,59,60,61,87,88,97,98,99].includes(n)?'.png':'.jpg')
let slide=0,group=0,color='',q='',order='',fav=JSON.parse(localStorage.slideFav||'[]'),cart=JSON.parse(localStorage.slideCart||'[]')
function showSlide(n){
slide=n%3
get('art').style.backgroundImage='url('+(slide?src(products[slide].p):'hero.png')+')'
get('art').className=slide?'real':''
$('h1').textContent=products[slide].name.toUpperCase()
get('desc').textContent=['Sao trắng nổi bật trên nền đen, điểm thêm đường viền đỏ đậm chất thể thao.','Chữ KING bản lớn trên quai ngang, với hai phiên bản đen và hồng.','Họa tiết kính đen và mái tóc bạc trên nền quai đỏ mận hoặc đen.'][slide]
get('dots').innerHTML=[0,1,2].map(i=>'<button aria-label="'+products[i].name+'" class="'+(slide===i?'on':'')+'" onclick="showSlide('+i+')"></button>').join('')
}
function save(){
localStorage.slideFav=JSON.stringify(fav);localStorage.slideCart=JSON.stringify(cart)
get('bag').innerHTML=icon(2)+'<small>'+cart.reduce((t,r)=>t+r.n,0)+'</small>'
get('liked').innerHTML=icon(1)+(fav.length?'<small>'+fav.length+'</small>':'')
}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
function render(){
save()
get('tabs').innerHTML=groups.map((g,i)=>'<button class="'+(i===group?'on':'')+'" onclick="group='+i+';render()">'+g+'</button>').join('')
let list=products.filter(r=>(!group||r.g===group)&&r.c.includes(color)&&normalize(r.name+' '+r.c+' '+groups[r.g]).includes(normalize(q)))
if(order)list.sort((a,b)=>a.name.localeCompare(b.name,'vi')*Number(order))
get('tags').innerHTML=''
if(color||q||order){let t=document.createElement('button');t.textContent=[q,color,order?'Tên '+(order==1?'A–Z':'Z–A'):''].filter(Boolean).join(' · ')+' ×';t.onclick=reset;get('tags').append(t)}
get('grid').innerHTML=list.map(({i,p,name,c})=>`<article><button onclick="detail(${i})"><figure><img loading="lazy" src="${src(p)}" alt="${name}"></figure><h3>${name}</h3><span class="muted">${c.replaceAll(',',' · ')}</span></button><button class="heart ${fav.includes(i)?'saved':''}" aria-label="Yêu thích ${name}" aria-pressed="${fav.includes(i)}" onclick="toggleFav(${i})">${icon(1)}</button></article>`).join('')||'<div>Không tìm thấy mẫu phù hợp. <button class="link" onclick="reset()">Xem tất cả</button></div>'
}
function reset(){color=q=order='';group=0;render()}
const panel=get('panel')
function modal(html,wide=false){get('body').innerHTML=html;panel.className=wide?'wide':'';panel.showModal();panel.scrollTop=0;$('nav').classList.remove('open')}
panel.onclick=e=>{if(e.target===panel&& !panel.getBoundingClientRect().toJSON().width)return;if(e.target===panel){let b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}}
get('menu').onclick=()=>$('nav').classList.toggle('open')
$('nav').onclick=()=>$('nav').classList.remove('open')
function guide(){modal('<h2>Hướng dẫn chọn size</h2><p>Đo từ gót đến đầu ngón chân dài nhất rồi đối chiếu với bảng dưới đây. Hãy xác nhận lại size theo mẫu khi hỏi giá.</p><img src="p2/89.jpg" alt="Size 38 đến 43 tương ứng 22 đến 28 cm"><details><summary>Cách đo bàn chân</summary><img src="p/3.jpg" alt="Cách đo"></details>')}
function toggleFav(i){fav=fav.includes(i)?fav.filter(x=>x!==i):[...fav,i];render();if(get('favList'))favorites()}
function favorites(){modal('<h2>Yêu thích</h2><div id="favList">'+fav.map(i=>`<div class="line"><img src="${src(products[i].p)}" alt=""><span><button onclick="detail(${i})">${products[i].name}</button></span><button onclick="toggleFav(${i})" aria-label="Bỏ yêu thích">${icon(4)}</button></div>`).join('')+'</div>'+(fav.length?'':'<p>Chạm vào trái tim trên sản phẩm để lưu mẫu anh chị thích.</p>')+'<button class="primary" onclick="browse()">Xem sản phẩm</button>')}
function browse(){panel.close();get('sp').scrollIntoView()}
get('liked').onclick=favorites
get('search').onclick=()=>{modal('<h2>Tìm sản phẩm</h2><form id="find"><input id="query" aria-label="Từ khóa" placeholder="Tên mẫu, màu sắc…" maxlength="60"><button class="primary">Tìm kiếm</button></form>');get('query').value=q;get('query').focus();get('find').onsubmit=e=>{e.preventDefault();reset();q=get('query').value.trim();render();browse()}}
get('filter').onclick=()=>{modal('<h2>Bộ lọc</h2><label>Màu sắc<select id="color"><option value="">Tất cả màu</option><option>Đen</option><option>Đỏ mận</option><option>Trắng</option><option>Hồng</option></select></label><label>Sắp xếp<select id="sort"><option value="">Nổi bật</option><option value="1">Tên A–Z</option><option value="-1">Tên Z–A</option></select></label><button class="primary" onclick="color=get(\'color\').value;order=get(\'sort\').value;render();panel.close()">Áp dụng</button>');get('color').value=color;get('sort').value=order}
let pic,size
function detail(i){
let r=products[i];pic=r.p;size=0
modal(`<div class="detail"><div class="photos"><img id="big" alt="${r.name}" src="${src(pic)}"><div class="thumbs">${r.pics.map(n=>`<button class="${n===pic?'on':''}" onclick="pic=${n};get('big').src=src(pic);$('.thumbs .on').classList.remove('on');this.classList.add('on')"><img src="${src(n)}" alt="Ảnh ${n}"></button>`).join('')}</div></div><div class="info"><h2>${r.name}</h2><p>${r.c.replaceAll(',',' · ')} · Liên hệ báo giá</p><p>Chọn ảnh của mẫu bạn muốn hỏi.</p><details><summary>Bảng size tham khảo</summary><img src="p2/89.jpg" alt="Bảng size"></details><strong>Size cần hỏi</strong><div class="sizes">${[38,39,40,41,42,43].map(s=>`<button onclick="size=${s};$('.sizes .on')?.classList.remove('on');this.classList.add('on');get('err').textContent=''">${s}</button>`).join('')}</div><div id="err" role="alert"></div><button class="primary" onclick="add(${i})">Thêm vào túi</button></div></div>`,true)}
function add(i){if(!size){get('err').textContent='Vui lòng chọn size.';return}let row=cart.find(r=>r.pic===pic&&r.size===size);if(row)row.n++;else cart.push({i,size,pic,n:1});bagView()}
function adjust(j,v){cart[j].n+=v;if(cart[j].n<=0)cart.splice(j,1);bagView()}
function bagView(){
save();modal('<h2>Túi hàng</h2>'+cart.map(({i,pic,n,size},j)=>`<div class="line"><img src="${src(pic)}" alt=""><span>${products[i].name}<br><small>Ảnh ${pic} · Size ${size}</small></span><button aria-label="Giảm" onclick="adjust(${j},-1)">−</button>${n}<button aria-label="Tăng" onclick="adjust(${j},1)">+</button><button aria-label="Xóa" onclick="adjust(${j},-${n})">${icon(4)}</button></div>`).join('')+(cart.length?'<button class="primary" onclick="quote()">Soạn tin hỏi giá</button>':'<p>Túi hàng đang trống.</p>')+'<div class="line"><button class="link" onclick="browse()">Tiếp tục chọn mẫu</button></div>')}
function quote(){modal('<h2>Tin nhắn hỏi giá</h2><p>Sao chép nội dung bên dưới và gửi cho cửa hàng để xác nhận giá, màu và size.</p><textarea id="msg" aria-label="Nội dung"></textarea><button class="primary" id="copy">Sao chép tin nhắn</button><div class="line"><button class="link" onclick="bagView()">Quay lại túi hàng</button></div>');get('msg').value='Shop báo giá giúp mình các mẫu sau nhé!\n'+cart.map(r=>products[r.i].name+' (ảnh '+r.pic+') · size '+r.size+' · '+r.n+' đôi').join('\n');get('copy').onclick=async()=>{let m=get('msg');m.select();try{await navigator.clipboard.writeText(m.value);get('copy').textContent='Đã sao chép'}catch{get('copy').textContent='Nhấn giữ hoặc Ctrl+C để sao chép'}}}
get('bag').onclick=bagView
showSlide(0);render()
