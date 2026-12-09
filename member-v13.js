/* CARATZON My Orders UI V2 — 20261209. CARATZON V13: real Supabase auth. Checkout is deliberately disabled unless verified server endpoint is ready. */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const overlay=$('memberOverlay'),form=$('memberForm'),checkout=$('checkout'),button=$('memberBtn');
if(!overlay||!form||!checkout)return;
const copy={
ru:{login:'Войти',register:'Регистрация',reset:'Восстановить пароль',account:'Аккаунт',lead:'Войдите, чтобы оформить заказ.',create:'Создать аккаунт',signin:'Уже есть аккаунт?',forgot:'Забыли пароль?',logout:'Выйти',send:'Отправить ссылку',submit:'Войти',signup:'Зарегистрироваться',confirm:'Проверьте вашу почту и подтвердите адрес.',sent:'Ссылка отправлена, проверьте почту.',locked:'Войдите в аккаунт, чтобы оформить заказ.',backend:'Оформление заказов будет доступно после подключения защищённого сервера.',unconfigured:'Система входа ещё не настроена.',orderok:'Заказ получен. Ожидает подтверждения, оплата не произведена.',unpaid:'Оплата не производится на сайте.'},
en:{login:'Sign in',register:'Create account',reset:'Reset password',account:'Account',lead:'Sign in to place an order.',create:'Create account',signin:'Already have an account?',forgot:'Forgot password?',logout:'Sign out',send:'Send reset link',submit:'Sign in',signup:'Sign up',confirm:'Check your inbox and verify your email address.',sent:'A reset link has been sent. Check your email.',locked:'Sign in before placing your order.',backend:'Checkout will be available when the secure order server is connected.',unconfigured:'Member sign-in has not been configured yet.',orderok:'Order received, pending confirmation. No payment taken.',unpaid:'No payment will be charged on this site.'},
zh:{login:'登录',register:'注册账户',reset:'重置密码',account:'会员账户',lead:'登录后才能提交订单。',create:'创建账户',signin:'已有账户？',forgot:'忘记密码？',logout:'退出登录',send:'发送重置邮件',submit:'登录',signup:'注册',confirm:'请检查邮箱并完成验证。',sent:'重置链接已发送，请检查邮箱。',locked:'请先登录会员账户，再提交订单。',backend:'安全订单服务器尚未连接，暂时不能提交订单。',unconfigured:'会员登录服务尚未配置。',orderok:'订单已收到，待确认，未扣款。',unpaid:'本网站不会即时扣款。'}};
const language=()=>{let x=document.documentElement.lang||'ru';return x.startsWith('zh')?'zh':x.startsWith('en')?'en':'ru'};
const tr=k=>copy[language()][k];
// CARATZON · ISO shipping country selector (labels follow site language).
const czCountryData = [["AD","Andorra"],["AE","United Arab Emirates"],["AF","Afghanistan"],["AG","Antigua and Barbuda"],["AI","Anguilla"],["AL","Albania"],["AM","Armenia"],["AO","Angola"],["AQ","Antarctica"],["AR","Argentina"],["AS","American Samoa"],["AT","Austria"],["AU","Australia"],["AW","Aruba"],["AX","Åland Islands"],["AZ","Azerbaijan"],["BA","Bosnia and Herzegovina"],["BB","Barbados"],["BD","Bangladesh"],["BE","Belgium"],["BF","Burkina Faso"],["BG","Bulgaria"],["BH","Bahrain"],["BI","Burundi"],["BJ","Benin"],["BL","Saint Barthélemy"],["BM","Bermuda"],["BN","Brunei Darussalam"],["BO","Bolivia, Plurinational State of"],["BQ","Bonaire, Sint Eustatius and Saba"],["BR","Brazil"],["BS","Bahamas"],["BT","Bhutan"],["BV","Bouvet Island"],["BW","Botswana"],["BY","Belarus"],["BZ","Belize"],["CA","Canada"],["CC","Cocos (Keeling) Islands"],["CD","Congo, The Democratic Republic of the"],["CF","Central African Republic"],["CG","Congo"],["CH","Switzerland"],["CI","Côte d'Ivoire"],["CK","Cook Islands"],["CL","Chile"],["CM","Cameroon"],["CN","China"],["CO","Colombia"],["CR","Costa Rica"],["CU","Cuba"],["CV","Cabo Verde"],["CW","Curaçao"],["CX","Christmas Island"],["CY","Cyprus"],["CZ","Czechia"],["DE","Germany"],["DJ","Djibouti"],["DK","Denmark"],["DM","Dominica"],["DO","Dominican Republic"],["DZ","Algeria"],["EC","Ecuador"],["EE","Estonia"],["EG","Egypt"],["EH","Western Sahara"],["ER","Eritrea"],["ES","Spain"],["ET","Ethiopia"],["FI","Finland"],["FJ","Fiji"],["FK","Falkland Islands (Malvinas)"],["FM","Micronesia, Federated States of"],["FO","Faroe Islands"],["FR","France"],["GA","Gabon"],["GB","United Kingdom"],["GD","Grenada"],["GE","Georgia"],["GF","French Guiana"],["GG","Guernsey"],["GH","Ghana"],["GI","Gibraltar"],["GL","Greenland"],["GM","Gambia"],["GN","Guinea"],["GP","Guadeloupe"],["GQ","Equatorial Guinea"],["GR","Greece"],["GS","South Georgia and the South Sandwich Islands"],["GT","Guatemala"],["GU","Guam"],["GW","Guinea-Bissau"],["GY","Guyana"],["HK","Hong Kong"],["HM","Heard Island and McDonald Islands"],["HN","Honduras"],["HR","Croatia"],["HT","Haiti"],["HU","Hungary"],["ID","Indonesia"],["IE","Ireland"],["IL","Israel"],["IM","Isle of Man"],["IN","India"],["IO","British Indian Ocean Territory"],["IQ","Iraq"],["IR","Iran, Islamic Republic of"],["IS","Iceland"],["IT","Italy"],["JE","Jersey"],["JM","Jamaica"],["JO","Jordan"],["JP","Japan"],["KE","Kenya"],["KG","Kyrgyzstan"],["KH","Cambodia"],["KI","Kiribati"],["KM","Comoros"],["KN","Saint Kitts and Nevis"],["KP","Korea, Democratic People's Republic of"],["KR","Korea, Republic of"],["KW","Kuwait"],["KY","Cayman Islands"],["KZ","Kazakhstan"],["LA","Lao People's Democratic Republic"],["LB","Lebanon"],["LC","Saint Lucia"],["LI","Liechtenstein"],["LK","Sri Lanka"],["LR","Liberia"],["LS","Lesotho"],["LT","Lithuania"],["LU","Luxembourg"],["LV","Latvia"],["LY","Libya"],["MA","Morocco"],["MC","Monaco"],["MD","Moldova, Republic of"],["ME","Montenegro"],["MF","Saint Martin (French part)"],["MG","Madagascar"],["MH","Marshall Islands"],["MK","North Macedonia"],["ML","Mali"],["MM","Myanmar"],["MN","Mongolia"],["MO","Macao"],["MP","Northern Mariana Islands"],["MQ","Martinique"],["MR","Mauritania"],["MS","Montserrat"],["MT","Malta"],["MU","Mauritius"],["MV","Maldives"],["MW","Malawi"],["MX","Mexico"],["MY","Malaysia"],["MZ","Mozambique"],["NA","Namibia"],["NC","New Caledonia"],["NE","Niger"],["NF","Norfolk Island"],["NG","Nigeria"],["NI","Nicaragua"],["NL","Netherlands"],["NO","Norway"],["NP","Nepal"],["NR","Nauru"],["NU","Niue"],["NZ","New Zealand"],["OM","Oman"],["PA","Panama"],["PE","Peru"],["PF","French Polynesia"],["PG","Papua New Guinea"],["PH","Philippines"],["PK","Pakistan"],["PL","Poland"],["PM","Saint Pierre and Miquelon"],["PN","Pitcairn"],["PR","Puerto Rico"],["PS","Palestine, State of"],["PT","Portugal"],["PW","Palau"],["PY","Paraguay"],["QA","Qatar"],["RE","Réunion"],["RO","Romania"],["RS","Serbia"],["RU","Russian Federation"],["RW","Rwanda"],["SA","Saudi Arabia"],["SB","Solomon Islands"],["SC","Seychelles"],["SD","Sudan"],["SE","Sweden"],["SG","Singapore"],["SH","Saint Helena, Ascension and Tristan da Cunha"],["SI","Slovenia"],["SJ","Svalbard and Jan Mayen"],["SK","Slovakia"],["SL","Sierra Leone"],["SM","San Marino"],["SN","Senegal"],["SO","Somalia"],["SR","Suriname"],["SS","South Sudan"],["ST","Sao Tome and Principe"],["SV","El Salvador"],["SX","Sint Maarten (Dutch part)"],["SY","Syrian Arab Republic"],["SZ","Eswatini"],["TC","Turks and Caicos Islands"],["TD","Chad"],["TF","French Southern Territories"],["TG","Togo"],["TH","Thailand"],["TJ","Tajikistan"],["TK","Tokelau"],["TL","Timor-Leste"],["TM","Turkmenistan"],["TN","Tunisia"],["TO","Tonga"],["TR","Türkiye"],["TT","Trinidad and Tobago"],["TV","Tuvalu"],["TW","Taiwan, Province of China"],["TZ","Tanzania, United Republic of"],["UA","Ukraine"],["UG","Uganda"],["UM","United States Minor Outlying Islands"],["US","United States"],["UY","Uruguay"],["UZ","Uzbekistan"],["VA","Holy See (Vatican City State)"],["VC","Saint Vincent and the Grenadines"],["VE","Venezuela, Bolivarian Republic of"],["VG","Virgin Islands, British"],["VI","Virgin Islands, U.S."],["VN","Viet Nam"],["VU","Vanuatu"],["WF","Wallis and Futuna"],["WS","Samoa"],["YE","Yemen"],["YT","Mayotte"],["ZA","South Africa"],["ZM","Zambia"],["ZW","Zimbabwe"]];
const czCountrySelect=$('storeCountry');
let czCountryLastLang='';
function czCountryRender(){
  if(!czCountrySelect)return;
  const lang=language();
  if(czCountryLastLang===lang)return;
  const saved=czCountrySelect.value;
  const previous=saved==='Russia'?'RU':saved;
  let names;try{names=new Intl.DisplayNames([lang==='zh'?'zh-Hans':lang],{type:'region'});}catch{}
  const rows=czCountryData.map(([code,fallback])=>[code,names?.of(code)||fallback]);
  rows.sort((a,b)=>a[1].localeCompare(b[1],lang));
  const placeholder={zh:'请选择配送国家／地区',en:'Select shipping country / region',ru:'Выберите страну / регион доставки'}[lang];
  const opts=[new Option(placeholder,'',true,true),...rows.map(([code,label])=>new Option(label,code))];
  opts[0].disabled=true;czCountrySelect.replaceChildren(...opts);
  if(rows.some(([code])=>code===previous))czCountrySelect.value=previous;
  else czCountrySelect.value='';
  czCountryLastLang=lang;
}
czCountryRender();
new MutationObserver(czCountryRender).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

const cfg=window.CARATZON_AUTH_CONFIG||{};
const ready=typeof cfg.url==='string'&&/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(cfg.url)&&typeof cfg.publishableKey==='string'&&cfg.publishableKey.length>20&&window.supabase?.createClient;
const client=ready?window.supabase.createClient(cfg.url,cfg.publishableKey,{auth:{detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}}):null;
let current=null,mode='login',busy=false,czB2B=null;
const showMessage=(msg,isError=false)=>{const el=$('memberMessage');el.textContent=msg;el.style.color=isError?'#a44738':'#6f5a4f'};

// CARATZON · My Orders V1 · account-scoped read-only history
const czHistoryCopy={
zh:{title:'我的订单',lead:'查看您通过此会员账户提交的订单。',date:'下单日期',id:'订单编号',status:'订单状态',qty:'数量',empty:'您暂时没有订单记录。',loading:'正在加载订单…',error:'暂时无法加载订单，请稍后重试。',refresh:'刷新',contact:'如您对订单有任何疑问，欢迎通过微信或 WhatsApp 联系我们，并提供订单编号。',close:'关闭',more:'加载更多',copy:'复制编号',copied:'已复制',unknown:'未记录',note:'订单金额及付款安排以客服最终确认为准。商品图片及名称为当前目录资料。',pending_confirmation:'待确认',new:'待处理',contacted:'已联系',confirmed:'已确认',processing:'处理中',shipped:'已发货',completed:'已完成',cancelled:'已取消'},
en:{title:'My Orders',lead:'View orders submitted through this member account.',date:'Order date',id:'Order ID',status:'Status',qty:'Qty',empty:'You have no orders yet.',loading:'Loading orders…',error:'Unable to load orders. Please try again.',refresh:'Refresh',contact:'If you have any questions, please contact us via WeChat or WhatsApp and quote your order ID.',close:'Close',more:'Load more',copy:'Copy ID',copied:'Copied',unknown:'Not recorded',note:'Final totals and payment arrangements are subject to confirmation by our team. Product names and photos reflect the current catalogue.',pending_confirmation:'Pending confirmation',new:'New',contacted:'Contacted',confirmed:'Confirmed',processing:'Processing',shipped:'Shipped',completed:'Completed',cancelled:'Cancelled'},
ru:{title:'Мои заказы',lead:'Просматривайте заказы, оформленные через ваш аккаунт.',date:'Дата заказа',id:'Номер заказа',status:'Статус',qty:'Кол-во',empty:'У вас пока нет заказов.',loading:'Загружаем заказы…',error:'Не удалось загрузить заказы. Попробуйте ещё раз.',refresh:'Обновить',contact:'Если у вас есть вопросы, свяжитесь с нами через WeChat или WhatsApp и укажите номер заказа.',close:'Закрыть',more:'Загрузить ещё',copy:'Копировать номер',copied:'Скопировано',unknown:'Не указано',note:'Итоговую сумму и условия оплаты подтвердит наш менеджер. Названия и фотографии соответствуют текущему каталогу.',pending_confirmation:'Ожидает подтверждения',new:'Новый',contacted:'Связались с клиентом',confirmed:'Подтверждён',processing:'В обработке',shipped:'Отправлен',completed:'Завершён',cancelled:'Отменён'}};
const czHistoryButton=document.createElement('button');
czHistoryButton.type='button';czHistoryButton.id='czMyOrdersBtn';czHistoryButton.className='member-primary';
czHistoryButton.style.cssText='width:100%;margin:12px 0;padding:12px;';czHistoryButton.hidden=true;
($('memberLogout').closest('.member-inline')||$('memberLogout')).before(czHistoryButton);
let czHistoryDialog=null,czHistoryTicket=0,czHistoryOwner=null;
function czHistoryClose(){
 czHistoryTicket++;
 if(czHistoryDialog){const d=czHistoryDialog;czHistoryDialog=null;czHistoryOwner=null;if(d.open&&typeof d.close==='function')d.close();d.remove();}
}
function czHistorySync(){
 const show=!!current&&!!client&&mode!=='recovery';
 czHistoryButton.hidden=!show;czHistoryButton.style.display=show?'block':'none';czHistoryButton.textContent=czHistoryCopy[language()].title;
 if(czHistoryDialog&&(!show||current.id!==czHistoryOwner))czHistoryClose();
}
function czHistoryNode(tag,content,cls){const n=document.createElement(tag);if(content!=null)n.textContent=String(content);if(cls)n.className=cls;return n;}

const czV2Labels={
zh:{detail:'查看产品详情',material:'材质',finish:'工艺',size:'规格',retail:'零售价',wholesale:'批发价',close:'关闭',address:'使用上次收货资料',noAddress:'暂无可用收货资料',addressConfirm:'使用上次订单的收货资料？',history:'订单进度',submitted:'订单已提交',unknownTime:'历史时间未记录',loading:'正在读取…',error:'暂时无法读取，请重试',signIn:'登录后查看价格',backend:'会员服务暂时不可用，请刷新后重试'},
en:{detail:'Product details',material:'Material',finish:'Finish',size:'Size / specifications',retail:'Retail price',wholesale:'Wholesale price',close:'Close',address:'Use last shipping details',noAddress:'No saved shipping details',addressConfirm:'Use shipping details from your last order?',history:'Order history',submitted:'Order submitted',unknownTime:'Historical time not recorded',loading:'Loading…',error:'Unable to load. Try again.',signIn:'Sign in to view prices',backend:'Member service unavailable. Refresh and try again.'},
ru:{detail:'Подробнее об изделии',material:'Материал',finish:'Покрытие',size:'Размер / характеристики',retail:'Розничная цена',wholesale:'Оптовая цена',close:'Закрыть',address:'Использовать последний адрес',noAddress:'Нет сохранённых данных доставки',addressConfirm:'Использовать данные последнего заказа?',history:'История заказа',submitted:'Заказ отправлен',unknownTime:'Время не зафиксировано',loading:'Загрузка…',error:'Не удалось загрузить. Повторите попытку.',signIn:'Войдите, чтобы увидеть цены',backend:'Сервис входа недоступен. Обновите страницу.'}};
const czV2L=()=>czV2Labels[language()]||czV2Labels.en;
let czV2ProductDialog=null;
function czV2Product(sku){
 const p=typeof products!=='undefined'&&Array.isArray(products)?products.find(x=>x.sku===sku):null;
 if(!p)return;const c=czV2L(),l=language();
 if(czV2ProductDialog){czV2ProductDialog.close();czV2ProductDialog.remove();}
 const d=czHistoryNode('dialog',null,'czv2-product');czV2ProductDialog=d;
 const closeBtn=czHistoryNode('button',c.close);closeBtn.type='button';
 closeBtn.onclick=()=>d.close();d.addEventListener('close',()=>{d.remove();if(czV2ProductDialog===d)czV2ProductDialog=null});
 d.append(closeBtn,czHistoryNode('h2',p[l]||p.en||sku),czHistoryNode('p',sku));
 const images=[p.image,p.original_image,...(Array.isArray(p.gallery)?p.gallery:[]),...(Array.isArray(p.images)?p.images:[])];
 const gallery=czHistoryNode('div',null,'czv2-gallery');
 for(const path of [...new Set(images)].slice(0,8)){if(typeof path!=='string'||!path)continue;try{const u=new URL(path,location.href);if(u.origin!==location.origin||!/^https?:$/.test(u.protocol))continue;const a=czHistoryNode('a');a.href=u.href;a.target='_blank';a.rel='noopener';const im=czHistoryNode('img');im.src=u.href;im.alt=sku;im.loading='lazy';im.onerror=()=>a.remove();a.append(im);gallery.append(a);}catch{}}
 d.append(gallery);
 const localized=k=>p[k+'_'+l]||p[k]||'';
 for(const [key,val] of [[c.material,localized('material')],[c.finish,localized('finish')||localized('craft')||localized('plating')],[c.size,localized('size')||localized('spec')]]){if(typeof val==='string'||typeof val==='number'){if(val)d.append(czHistoryNode('p',key+' · '+val));}}
 if(current&&mode!=='recovery'){for(const [k,v] of [[c.retail,p.retail],[c.wholesale,p.wholesale]])if(Number(v)>0)d.append(czHistoryNode('p',k+' · CNY '+Number(v).toFixed(2)));}else d.append(czHistoryNode('p',c.signIn));
 document.body.append(d);d.showModal();
}
function czV2Link(row,sku){if(!sku)return;row.tabIndex=0;row.setAttribute('role','button');row.setAttribute('aria-label',czV2L().detail+' '+sku);row.classList.add('czv2-link');row.addEventListener('click',()=>czV2Product(sku));row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();czV2Product(sku);}});}
function czV2Timeline(card,o,c){const events=Array.isArray(o.timeline)?o.timeline:[],box=czHistoryNode('details',null,'czv2-timeline');box.append(czHistoryNode('summary',czV2L().history));const fmt=t=>t&&!Number.isNaN(+new Date(t))?new Date(t).toLocaleString(language()):czV2L().unknownTime;
 const add=(name,t)=>box.append(czHistoryNode('div','● '+name+' · '+fmt(t)));
 add(czV2L().submitted,o.created_at);let last='pending_confirmation';
 for(const e of events){if(e.old_status&&e.old_status!==last){add(c[e.old_status]||e.old_status,null);}add(e.actor==='customer'&&e.status==='cancelled'?({zh:'客户已取消订单',en:'Cancelled by customer',ru:'Отменено клиентом'})[language()]:(c[e.status]||e.status),e.at);last=e.status;}
 if(o.status&&o.status!==last)add(c[o.status]||o.status,null);
 box.open=true;card.append(box);
}
const czV2Style=czHistoryNode('style');czV2Style.textContent=`.czv2-link{cursor:pointer}.czv2-link:hover{background:#faf6ef;text-decoration:underline}.czv2-link:focus-visible{outline:2px solid #806847}.czv2-product{width:min(640px,calc(100% - 24px));max-height:90vh;overflow:auto;padding:24px;border:1px solid #d8cbc0;background:#fdfbf7;color:#382d27;box-sizing:border-box}.czv2-product::backdrop{background:#211a1699}.czv2-product button{float:right;padding:8px;background:white;border:1px solid #bbaa99;cursor:pointer}.czv2-gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.czv2-gallery img{width:100%;aspect-ratio:1;object-fit:contain;background:white}.czv2-timeline{background:#f8f5f0;padding:10px;margin:8px 0;font-size:13px}.czv2-timeline div{padding:5px;color:#526a53}.czv2-timeline summary{cursor:pointer;font-weight:bold}#memberCheckoutLock[hidden],#memberCheckoutLock button[hidden]{display:none!important}#czLastShipV2[hidden]{display:none!important}`;
document.head.append(czV2Style);

function czHistoryOpen(){
 if(!current||!client)return;
 czHistoryClose();close();
 const c=czHistoryCopy[language()], owner=current.id;czHistoryOwner=owner;
 const styleId='cz-my-orders-style';
 if(!$(styleId)){const st=document.createElement('style');st.id=styleId;st.textContent=`
 #cz-my-orders{box-sizing:border-box;width:min(680px,calc(100vw - 24px));max-height:90vh;max-height:90dvh;overflow:auto;border:1px solid #e0d8cf;background:#fdfbf7;color:#382d27;padding:24px;border-radius:8px;box-shadow:0 18px 70px #0004;z-index:100000}
 #cz-my-orders::backdrop{background:#211a16a0}#cz-my-orders.czmo-fallback{position:fixed;inset:4vh auto auto 50%;transform:translateX(-50%)}
 #cz-my-orders h2{font-size:26px;margin:0 0 8px}#cz-my-orders p{margin:8px 0;overflow-wrap:anywhere}
 #cz-my-orders button{font:inherit;cursor:pointer;border:1px solid #a89587;background:#fdfbf7;color:#382d27;padding:8px 12px;border-radius:3px}
 #cz-my-orders button:disabled{opacity:.5;cursor:wait}#cz-my-orders .czmo-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
 #cz-my-orders .czmo-order{background:white;border:1px solid #e3dcd4;padding:15px;margin:12px 0;overflow-wrap:anywhere}
 #cz-my-orders .czmo-meta{font-size:13px;color:#74665d}#cz-my-orders .czmo-line{display:flex;align-items:center;gap:12px;border-top:1px solid #eee8e2;padding:10px 0;font-size:14px}
 #cz-my-orders .czmo-line img{width:58px;height:58px;object-fit:contain;background:#fff;flex:none}#cz-my-orders .czmo-line-text{flex:1;min-width:0}
 #cz-my-orders .czmo-actions{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}#cz-my-orders .czmo-note{font-size:12px;color:#74665d}
 @media(max-width:480px){#cz-my-orders{padding:14px}#cz-my-orders .czmo-order{padding:10px}}`;document.head.append(st);}
 const d=document.createElement('dialog');d.id='cz-my-orders';d.setAttribute('aria-labelledby','czmo-title');d.setAttribute('aria-modal','true');
 const header=czHistoryNode('div',null,'czmo-head'), title=czHistoryNode('h2',c.title);title.id='czmo-title';
 const closeBtn=czHistoryNode('button',c.close);closeBtn.type='button';closeBtn.onclick=()=>{czHistoryClose();button.focus();};header.append(title,closeBtn);
 const lead=czHistoryNode('p',c.lead), email=czHistoryNode('p',current.email||'','czmo-meta'), status=czHistoryNode('p','','czmo-meta');status.setAttribute('role','status');
 const list=czHistoryNode('div'), controls=czHistoryNode('div',null,'czmo-actions'), refresh=czHistoryNode('button',c.refresh), more=czHistoryNode('button',c.more);
 refresh.type=more.type='button';more.hidden=true;controls.append(refresh,more);
 d.append(header,lead,email,status,list,controls,czHistoryNode('p',c.note,'czmo-note'));
 const contact=czHistoryNode('details');contact.append(czHistoryNode('summary',c.contact));
 const qrRow=czHistoryNode('div');qrRow.style.cssText='display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin:12px 0;';
 for(const [label,path] of [['WeChat','caratzon-wechat-qr.png'],['WhatsApp','caratzon-whatsapp-qr.png']]){
   const figure=czHistoryNode('figure');figure.style.cssText='margin:0;text-align:center;';
   const img=document.createElement('img');img.src=path;img.alt=label+' QR code';img.style.cssText='width:130px;max-width:100%;height:auto;display:block;';
   figure.append(img,czHistoryNode('figcaption',label));qrRow.append(figure);
 }
 contact.append(qrRow);d.append(contact);
 d.addEventListener('cancel',e=>{e.preventDefault();czHistoryClose();button.focus();});document.body.append(d);czHistoryDialog=d;
 if(typeof d.showModal==='function')d.showModal();else{d.setAttribute('open','');d.classList.add('czmo-fallback');d.setAttribute('role','dialog');}
 let offset=0,loading=false;
 function renderOrder(o){
   const card=czHistoryNode('article',null,'czmo-order'),id=String(o.order_reference||o.id||'');
   card.append(czHistoryNode('p',c.id,'czmo-meta'),czHistoryNode('strong',id||c.unknown));
   const cp=czHistoryNode('button',c.copy);cp.type='button';cp.style.margin='8px 0';cp.disabled=!id;cp.onclick=async()=>{try{await navigator.clipboard.writeText(id);cp.textContent=c.copied;}catch{const sel=window.getSelection();const range=document.createRange();range.selectNodeContents(card.querySelector('strong'));sel.removeAllRanges();sel.addRange(range);}};card.append(document.createElement('br'),cp);
   let date=c.unknown;if(o.created_at){const dt=new Date(o.created_at);if(!isNaN(dt))date=dt.toLocaleString(language()==='zh'?'zh-CN':language()==='ru'?'ru-RU':'en-GB');}
   const raw=String(o.status??'');card.append(czHistoryNode('p',c.date+' · '+date,'czmo-meta'),czHistoryNode('p',c.status+' · '+(Object.hasOwn(c,raw)?c[raw]:raw||c.unknown)));
   for(const item of Array.isArray(o.items)?o.items:[]){
     const sku=String(item?.sku??''), product=typeof products!=='undefined'&&Array.isArray(products)?products.find(p=>p.sku===sku):null;
     const line=czHistoryNode('div',null,'czmo-line'), desc=czHistoryNode('div',null,'czmo-line-text');
     if(product){const path=product.image||product.original_image;if(typeof path==='string'&&path){try{const url=new URL(path,location.href);if(url.origin===location.origin&&/^https?:$/.test(url.protocol)){const img=document.createElement('img');img.src=url.href;img.alt='';img.loading='lazy';img.onerror=()=>img.remove();line.append(img);}}catch{}}}
     desc.append(czHistoryNode('strong',product?.[language()]||sku),czHistoryNode('div',sku,'czmo-meta'));line.append(desc,czHistoryNode('span',c.qty+' × '+String(item?.quantity??'')));if(product)czV2Link(line,sku);card.append(line);
   }
   czV2Timeline(card,o,c);czB2B?.addOrder(card,o);
   const cancelText={
     zh:{button:'取消订单',ask:'确定取消此订单吗？取消后不可恢复，如需购买请再次订购。',busy:'正在取消…',done:'订单已取消。',fail:'暂时无法取消。订单可能已确认或已签发 PI，请刷新订单或联系客服。',help:'订单已确认或已签发 PI。如需取消，请联系客服。'},
     en:{button:'Cancel order',ask:'Cancel this order? It cannot be restored. You may reorder if needed.',busy:'Cancelling…',done:'Order cancelled.',fail:'Unable to cancel. The order may have been confirmed or a PI issued. Refresh your orders or contact us.',help:'For confirmed orders or issued PIs, please contact our team to request cancellation.'},
     ru:{button:'Отменить заказ',ask:'Отменить заказ? Восстановить его нельзя, но можно оформить новый.',busy:'Отмена…',done:'Заказ отменён.',fail:'Не удалось отменить заказ. Возможно, он уже подтверждён или выпущена проформа. Обновите список или свяжитесь с нами.',help:'Для отмены подтверждённого заказа или заказа с проформой свяжитесь с нами.'}
   }[language()];
   if(o.can_cancel===true){
     const cancelBtn=czHistoryNode('button',cancelText.button);
     cancelBtn.type='button';cancelBtn.style.cssText='border:1px solid #a34639;color:#a34639;background:#fffaf7;padding:9px 14px;margin:8px 0;cursor:pointer';
     const cancelMsg=czHistoryNode('p','','czmo-meta');cancelMsg.setAttribute('role','status');
     cancelBtn.onclick=async()=>{
       if(czHistoryDialog!==d||current?.id!==owner||loading||cancelBtn.disabled)return;
       if(!confirm(cancelText.ask))return;
       cancelBtn.disabled=true;cancelBtn.textContent=cancelText.busy;cancelMsg.textContent='';
       try{
         const {data,error}=await client.rpc('cz_my_order_cancel_v1',{p_order_id:String(o.id)});
         if(error||data!=='cancelled')throw error||new Error('Invalid cancellation response');
         if(czHistoryDialog!==d||current?.id!==owner)return;
         cancelBtn.textContent=cancelText.done;cancelMsg.textContent=cancelText.done;
         if(!loading){await load(true);if(czHistoryDialog===d&&current?.id===owner&&status.textContent!==c.error)status.textContent=cancelText.done;}
       }catch(e){
         if(czHistoryDialog===d&&current?.id===owner){cancelBtn.disabled=false;cancelBtn.textContent=cancelText.button;cancelMsg.textContent=cancelText.fail;}
       }
     };
     card.append(cancelBtn,cancelMsg);
   }else if(o.can_cancel===false&&!['cancelled','canceled','completed'].includes(raw)){
     card.append(czHistoryNode('p',cancelText.help,'czmo-meta'));
   }
   list.append(card);
 }
 async function load(reset=false){
   if(loading||czHistoryDialog!==d)return;
   loading=true;refresh.disabled=more.disabled=true;const ticket=++czHistoryTicket;
   if(reset){offset=0;list.replaceChildren();more.hidden=true;}
   status.textContent=c.loading;
   try{
     const {data,error}=await client.rpc('cz_my_orders_v1',{p_offset:offset});
     if(czHistoryDialog!==d||ticket!==czHistoryTicket||current?.id!==owner)return;
     if(error||!Array.isArray(data))throw error||new Error('Invalid response');
     const rows=data.slice(0,20);rows.forEach(renderOrder);offset+=rows.length;more.hidden=data.length<=20;
     status.textContent=offset===0?c.empty:'';
   }catch(err){if(czHistoryDialog===d&&ticket===czHistoryTicket&&current?.id===owner){status.textContent=c.error;console.warn('My Orders request failed',err?.code||'');}}
   finally{if(czHistoryDialog===d&&ticket===czHistoryTicket){loading=false;refresh.disabled=more.disabled=false;}}
 }
 czHistoryButton.onclick=czHistoryOpen;refresh.onclick=()=>load(true);more.onclick=()=>load();load(true);
}
czHistoryButton.onclick=czHistoryOpen;


// CARATZON Staff Orders V1: server-authorized, no client-side privilege decisions.
const czStaffButton=document.createElement('button');
czStaffButton.type='button';czStaffButton.id='czStaffOrdersBtn';czStaffButton.className='member-primary';
czStaffButton.style.cssText='display:none;width:100%;margin:12px 0;padding:12px';czStaffButton.hidden=true;
($('memberLogout').closest('.member-inline')||$('memberLogout')).before(czStaffButton);
const czStaffText={
 zh:{title:'员工订单管理',lead:'查看及跟进所有客户订单。订单金额以业务确认报价为准。',close:'关闭',search:'搜索订单编号、邮箱、姓名或 SKU',all:'全部状态',go:'搜索 / 刷新',prev:'上一页',next:'下一页',empty:'没有符合条件的订单。',loading:'正在读取订单…',error:'无法读取订单，请确认员工权限后重试。',date:'下单时间',email:'客户邮箱',name:'客户姓名',contact:'联系方式',shipping:'配送地址',notes:'客户备注',status:'订单状态',qty:'数量',copy:'复制编号',copied:'已复制',update:'更新状态',confirm:'确认更新此订单状态？',saved:'订单状态已更新。',failed:'无法更新，订单可能已被其他员工修改，请刷新。',page:'页码',pending_confirmation:'待确认',new:'待处理',contacted:'已联系',confirmed:'已确认',processing:'处理中',shipped:'已发货',completed:'已完成',cancelled:'已取消'},
 en:{title:'Staff Orders',lead:'View and follow up on customer orders. Final amounts are subject to confirmed quotations.',close:'Close',search:'Search order ID, email, name or SKU',all:'All statuses',go:'Search / Refresh',prev:'Previous',next:'Next',empty:'No matching orders.',loading:'Loading orders…',error:'Unable to load orders. Check staff permission and try again.',date:'Order date',email:'Customer email',name:'Customer name',contact:'Contact',shipping:'Shipping address',notes:'Customer notes',status:'Status',qty:'Qty',copy:'Copy ID',copied:'Copied',update:'Update status',confirm:'Confirm this order status change?',saved:'Order status updated.',failed:'Update failed. The order may have changed; please refresh.',page:'Page',pending_confirmation:'Pending confirmation',new:'New',contacted:'Contacted',confirmed:'Confirmed',processing:'Processing',shipped:'Shipped',completed:'Completed',cancelled:'Cancelled'},
 ru:{title:'Заказы клиентов',lead:'Просматривайте и обрабатывайте заказы клиентов. Итоговые суммы определяются согласованным предложением.',close:'Закрыть',search:'Поиск по номеру, email, имени или SKU',all:'Все статусы',go:'Поиск / обновить',prev:'Назад',next:'Далее',empty:'Заказы не найдены.',loading:'Загрузка заказов…',error:'Не удалось загрузить заказы. Проверьте права сотрудника.',date:'Дата заказа',email:'Email клиента',name:'Имя клиента',contact:'Контакты',shipping:'Адрес доставки',notes:'Примечания клиента',status:'Статус',qty:'Кол-во',copy:'Копировать номер',copied:'Скопировано',update:'Изменить статус',confirm:'Подтвердить изменение статуса заказа?',saved:'Статус обновлён.',failed:'Не удалось обновить статус. Обновите список заказов.',page:'Страница',pending_confirmation:'Ожидает подтверждения',new:'Новый',contacted:'Связались с клиентом',confirmed:'Подтверждён',processing:'В обработке',shipped:'Отправлен',completed:'Завершён',cancelled:'Отменён'}
};
const czStaffStatuses=['pending_confirmation','contacted','confirmed','processing','shipped','completed','cancelled'];
let czStaffDialog=null,czStaffOwner=null,czStaffTicket=0,czStaffProbe=0,czStaffTimer=null,czStaffLastUser=null,czStaffGranted=false;
const czSN=(tag,txt,cls)=>{const el=document.createElement(tag);if(txt!=null)el.textContent=String(txt);if(cls)el.className=cls;return el};
function czStaffClose(){czStaffTicket++;const d=czStaffDialog;czStaffDialog=null;czStaffOwner=null;if(d){if(d.open&&d.close)d.close();d.remove();}}
function czStaffShowButton(yes){czStaffButton.hidden=!yes;czStaffButton.style.display=yes?'block':'none';czStaffButton.textContent=czStaffText[language()].title;}
function czStaffSync(){
 const uid=current?.id||null, eligible=!!uid&&!!client&&mode!=='recovery';
 if(!eligible||uid!==czStaffLastUser){czStaffGranted=false;czStaffShowButton(false);czStaffClose();}
 czStaffLastUser=eligible?uid:null;
 if(!eligible){czStaffProbe++;clearTimeout(czStaffTimer);return;}
 czStaffShowButton(czStaffGranted);
 const ticket=++czStaffProbe;clearTimeout(czStaffTimer);
 // Run after auth callback returns, avoiding Supabase auth lock.
 czStaffTimer=setTimeout(async()=>{
  try{
   const {data,error}=await client.rpc('cz_order_staff_allowed_v1');
   if(ticket!==czStaffProbe||current?.id!==uid||mode==='recovery')return;
   czStaffGranted=!error&&data===true;czStaffShowButton(czStaffGranted);
   if(!czStaffGranted)czStaffClose();
  }catch{if(ticket===czStaffProbe){czStaffGranted=false;czStaffShowButton(false);czStaffClose();}}
 },0);
}
const czStaffStyle=czSN('style');
czStaffStyle.textContent=`
#czStaffOrdersDialog{width:min(900px,calc(100% - 24px));max-height:90vh;max-height:90dvh;box-sizing:border-box;overflow:auto;border:1px solid #d7cbc2;background:#faf7f3;color:#392d27;padding:clamp(14px,3vw,28px);font:14px/1.5 Arial,sans-serif}
#czStaffOrdersDialog::backdrop{background:rgba(26,20,17,.62)}
#czStaffOrdersDialog .czs-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
#czStaffOrdersDialog h2{font:normal clamp(23px,5vw,34px) Georgia,serif;margin:0}
#czStaffOrdersDialog .czs-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:14px 0}
#czStaffOrdersDialog input,#czStaffOrdersDialog select,#czStaffOrdersDialog button{box-sizing:border-box;max-width:100%;min-height:40px;border:1px solid #c9bcb2;background:white;color:#392d27;padding:8px;font:inherit}
#czStaffOrdersDialog button{cursor:pointer}
#czStaffOrdersDialog button:disabled{opacity:.45;cursor:default}
#czStaffOrdersDialog input{flex:1 1 230px}
#czStaffOrdersDialog .czs-card{background:white;border:1px solid #e0d7cf;padding:14px;margin:12px 0;overflow-wrap:anywhere}
#czStaffOrdersDialog .czs-ref{font-size:19px;font-weight:bold}
#czStaffOrdersDialog .czs-muted{color:#77665c;font-size:12px}
#czStaffOrdersDialog .czs-detail{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:7px 14px;margin:10px 0}
#czStaffOrdersDialog .czs-detail p{margin:0;white-space:pre-wrap}
#czStaffOrdersDialog .czs-item{display:flex;gap:12px;align-items:center;border-top:1px solid #eee6e0;padding:9px 0}
#czStaffOrdersDialog .czs-item img{width:58px;height:58px;object-fit:contain;background:white}
#czStaffOrdersDialog .czs-item .czs-desc{flex:1;min-width:0}
#czStaffOrdersDialog .czs-primary{background:#392d27;color:white}
@media(max-width:550px){#czStaffOrdersDialog .czs-detail{grid-template-columns:1fr}#czStaffOrdersDialog .czs-ref{font-size:16px}}
`;
document.head.append(czStaffStyle);
czStaffButton.addEventListener('click',async()=>{
 if(!current||!client||mode==='recovery')return;
 czStaffClose();
 const uid=current.id,c=czStaffText[language()],d=czSN('dialog');d.id='czStaffOrdersDialog';d.setAttribute('aria-label',c.title);
 const head=czSN('div',null,'czs-head'),close=czSN('button',c.close);close.type='button';head.append(czSN('h2',c.title),close);
 const bar=czSN('div',null,'czs-bar'),search=czSN('input'),filter=czSN('select'),go=czSN('button',c.go);
 search.type='search';search.placeholder=c.search;search.setAttribute('aria-label',c.search);search.maxLength=200;
 filter.setAttribute('aria-label',c.status);filter.append(new Option(c.all,''),...['new',...czStaffStatuses].map(v=>new Option(c[v],v)));
 go.type='button';go.className='czs-primary';bar.append(search,filter,go);
 const notice=czSN('p',c.loading);notice.setAttribute('role','status');
 const list=czSN('div'),nav=czSN('div',null,'czs-bar'),prev=czSN('button',c.prev),next=czSN('button',c.next),page=czSN('span');
 prev.type=next.type='button';prev.disabled=next.disabled=true;nav.append(prev,page,next);
 d.append(head,czSN('p',c.lead,'czs-muted'),bar,notice,list,nav);
 czStaffDialog=d;czStaffOwner=uid;document.body.append(d);
 close.onclick=()=>czStaffClose();d.addEventListener('cancel',e=>{e.preventDefault();czStaffClose()});
 d.addEventListener('close',()=>{if(czStaffDialog===d)czStaffClose()});
 if(typeof d.showModal==='function')d.showModal();else{d.open=true;d.style.cssText='position:fixed;inset:5vh auto auto 50%;transform:translateX(-50%);z-index:2147483000;box-shadow:0 0 0 100vmax rgba(0,0,0,.55)';}
 let offset=0,activeQuery='',activeStatus='',fetchBusy=false;
 const stillOpen=()=>czStaffDialog===d&&current?.id===uid&&czStaffOwner===uid&&mode!=='recovery';
 const labelStatus=v=>Object.hasOwn(c,v)?c[v]:String(v||'—');
 function render(o){
  const card=czSN('article',null,'czs-card'),id=String(o.order_reference||o.id||''),top=czSN('div',null,'czs-bar');
  const cp=czSN('button',c.copy);cp.type='button';cp.onclick=async()=>{if(!stillOpen())return;try{await navigator.clipboard.writeText(id);if(stillOpen())cp.textContent=c.copied;}catch{if(stillOpen()){const r=document.createRange();r.selectNodeContents(ref);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);}}};
  const ref=czSN('strong',id,'czs-ref');top.append(ref,cp);card.append(top);
  const date=new Date(o.created_at);card.append(czSN('p',c.date+' · '+(Number.isNaN(+date)?String(o.created_at||''):date.toLocaleString(language())),'czs-muted'));
  const details=czSN('div',null,'czs-detail');
  const shipping=o.shipping&&typeof o.shipping==='object'?o.shipping:{};
  let country=String(shipping.country||'');if(/^[A-Z]{2}$/.test(country)){try{country=new Intl.DisplayNames([language()],{type:'region'}).of(country)||country}catch{}}
  const pairs=[[c.name,o.customer_name],[c.email,o.customer_email],[c.contact,o.customer_contact],[c.shipping,[country,shipping.region,shipping.city,shipping.address,shipping.postal].filter(Boolean).join(', ')],[c.notes,o.customer_notes]];
  for(const [k,v] of pairs){const p=czSN('p');p.append(czSN('span',k+' · ','czs-muted'),document.createTextNode(String(v||'—')));details.append(p);}card.append(details);
  const actions=czSN('div',null,'czs-bar'),state=czSN('select'),save=czSN('button',c.update);
  state.setAttribute('aria-label',c.status);const old=o.status==null?null:String(o.status);
  if(!czStaffStatuses.includes(old))state.append(new Option(labelStatus(old),'',true,true));
  state.append(...czStaffStatuses.map(v=>new Option(c[v],v,false,v===old)));save.type='button';save.className='czs-primary';
  const terminal=['cancelled','canceled'].includes(old);state.disabled=terminal;
  save.disabled=terminal||!state.value||state.value===old;state.onchange=()=>{save.disabled=terminal||!state.value||state.value===old};
  save.onclick=async()=>{if(!stillOpen()||!state.value||state.value===old||!confirm(c.confirm))return;
    save.disabled=true;state.disabled=true;
    try{const {error}=await client.rpc('cz_staff_order_status_v1',{p_order_id:String(o.id),p_status:state.value,p_expected_status:old});if(error)throw error;if(stillOpen()){await load();if(stillOpen())notice.textContent=c.saved;}}catch{if(stillOpen())notice.textContent=c.failed;}
    finally{if(stillOpen()){state.disabled=false;save.disabled=!state.value||state.value===old;}}
  };
  actions.append(czSN('span',c.status+':'),state,save);card.append(actions);
  for(const i of Array.isArray(o.items)?o.items:[]){
    const sku=String(i?.sku||''),p=typeof products!=='undefined'&&Array.isArray(products)?products.find(x=>x.sku===sku):null;
    const row=czSN('div',null,'czs-item'),desc=czSN('div',null,'czs-desc');
    if(p){try{const path=p.image||p.original_image;if(typeof path==='string'&&path){const url=new URL(path,location.href);if(url.origin===location.origin&&/^https?:$/.test(url.protocol)){const img=czSN('img');img.alt='';img.loading='lazy';img.src=url.href;img.onerror=()=>img.remove();row.append(img);}}}catch{}}
    desc.append(czSN('strong',p?.[language()]||sku),czSN('div',sku,'czs-muted'));row.append(desc,czSN('span',c.qty+' × '+String(i?.quantity??'')));if(p)czV2Link(row,sku);card.append(row);
  }
  if(czB2B){const piBtn=czSN('button',({zh:'报价 / PI',en:'Quotation / PI',ru:'Предложение / PI'})[language()]);piBtn.type='button';piBtn.onclick=()=>{czStaffClose();czB2B.openAdmin(String(o.order_reference||o.id));};card.append(piBtn);}
  list.append(card);
 }
 async function load(){
   if(!stillOpen()||fetchBusy)return;fetchBusy=true;
   const ticket=++czStaffTicket;go.disabled=prev.disabled=next.disabled=true;notice.textContent=c.loading;list.replaceChildren();
   try{
     const {data,error}=await client.rpc('cz_staff_orders_list_v1',{p_search:activeQuery,p_status:activeStatus,p_offset:offset});
     if(error)throw error;if(!stillOpen()||ticket!==czStaffTicket)return;
     if(!Array.isArray(data))throw Error('Invalid response');
     data.slice(0,20).forEach(render);notice.textContent=data.length?'':c.empty;
     page.textContent=c.page+' '+(Math.floor(offset/20)+1);prev.disabled=offset===0;next.disabled=data.length<=20;
   }catch{if(stillOpen()&&ticket===czStaffTicket){list.replaceChildren();notice.textContent=c.error;prev.disabled=offset===0;next.disabled=true;}}
   finally{fetchBusy=false;if(stillOpen()&&ticket===czStaffTicket)go.disabled=false;}
 }
 go.onclick=()=>{offset=0;activeQuery=search.value.trim();activeStatus=filter.value;load()};
 search.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!go.disabled)go.click()}};
 prev.onclick=()=>{if(offset>=20){offset-=20;load()}};
 next.onclick=()=>{offset+=20;load()};
 await load();
});

function paint(){const signed=!!current;window.CARATZON_PRICE_ACCESS=signed;window.dispatchEvent(new CustomEvent('caratzon:auth',{detail:{signedIn:signed}}));button.textContent=signed?(current.email||tr('account')):tr('login');$('memberTitle').textContent=signed?tr('account'):(mode==='register'?tr('register'):mode==='reset'?tr('reset'):tr('login'));
 $('memberLead').textContent=signed?(current.email||''):tr('lead');form.hidden=signed&&mode!=='recovery';form.style.display=form.hidden?'none':'';$('memberPasswordLabel').hidden=mode==='reset';$('memberPassword').hidden=mode==='reset';$('memberPassword').required=mode!=='reset';$('memberSubmit').textContent=mode==='register'?tr('signup'):mode==='reset'?tr('send'):mode==='recovery'?'Update password':tr('submit');$('memberSwitch').textContent=mode==='login'?tr('create'):tr('signin');$('memberReset').textContent=tr('forgot');$('memberReset').hidden=mode==='reset'||signed;$('memberSwitch').hidden=signed;$('memberLogout').hidden=!signed;$('memberLogout').textContent=tr('logout');
 czHistorySync();czStaffSync();if(!signed&&czV2ProductDialog)czV2ProductDialog.close();
 if(!client&&!signed)showMessage(tr('unconfigured'),true);
 // Never trust the browser alone for checkout permission: backend must re-check JWT.
 const panel=$('memberCheckoutLock');if(panel){const usable=!!client&&signed&&mode!=='recovery';panel.hidden=usable;panel.querySelector('span').textContent=!client?czV2L().backend:tr('locked');panel.querySelector('button').hidden=usable||!client;panel.querySelector('button').textContent=tr('login');}
 if(typeof czLastShipV2!=='undefined'){czLastShipV2.hidden=!client||!signed||mode==='recovery';czLastShipV2.textContent=czV2L().address;}
}
function open(modeWanted){mode=modeWanted||'login';overlay.hidden=false;document.body.style.overflow='hidden';paint();if(!form.hidden)$('memberEmail').focus();else if(!czHistoryButton.hidden)czHistoryButton.focus();else $('memberClose').focus()}
function close(){overlay.hidden=true;document.body.style.overflow=''}
button.addEventListener('click',()=>open());$('memberClose').onclick=close;overlay.addEventListener('click',e=>{if(e.target===overlay)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden)close()});
$('memberSwitch').onclick=()=>{mode=mode==='login'?'register':'login';showMessage('');paint()};$('memberReset').onclick=()=>{mode='reset';showMessage('');paint()};
$('memberLogout').onclick=async()=>{if(client){const {error}=await client.auth.signOut();if(error){showMessage(error.message,true);return}}current=null;mode='login';paint();close()};
form.onsubmit=async e=>{e.preventDefault();if(busy)return;if(!client){showMessage(tr('unconfigured'),true);return}busy=true;$('memberSubmit').disabled=true;try{
 const email=$('memberEmail').value.trim(),password=$('memberPassword').value;let result;
 if(mode==='recovery'){result=await client.auth.updateUser({password});if(!result.error){showMessage('Password updated. You can now sign in.');mode='login'}}
 else if(mode==='register'){result=await client.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}});if(!result.error)showMessage(tr('confirm'))}
 else if(mode==='reset'){result=await client.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(!result.error)showMessage(tr('sent'))}
 else{result=await client.auth.signInWithPassword({email,password});if(!result.error){current=result.data.user;close()}}
 if(result.error)showMessage(result.error.message,true);
 }catch(err){showMessage(err.message||String(err),true)}finally{busy=false;$('memberSubmit').disabled=false;paint()}};
const lock=document.createElement('div');lock.className='member-order-lock';lock.id='memberCheckoutLock';lock.innerHTML='<span></span><button type="button"></button>';lock.querySelector('button').onclick=()=>open();
checkout.prepend(lock);

const czLastShipV2=czHistoryNode('button',czV2L().address);czLastShipV2.id='czLastShipV2';czLastShipV2.type='button';czLastShipV2.hidden=true;czLastShipV2.style.cssText='margin:8px 0;padding:10px;border:1px solid #b6a69a;background:white;cursor:pointer';
const countryField=checkout.elements.shipping_country;
(countryField?.closest('label')||countryField||lock).before(czLastShipV2);
czLastShipV2.onclick=async()=>{if(!current||!client||mode==='recovery')return;const uid=current.id,c=czV2L();if(!confirm(c.addressConfirm))return;czLastShipV2.disabled=true;try{const {data,error}=await client.rpc('cz_my_last_shipping_v2');if(error)throw error;if(current?.id!==uid)return;if(!data){alert(c.noAddress);return;}const f=checkout.elements,sh=data.shipping||{};for(const [key,val] of Object.entries({customer_name:data.name,contact:data.contact,shipping_city:sh.city,shipping_region:sh.region,shipping_address:sh.address,shipping_postal:sh.postal})){if(f[key])f[key].value=String(val||'');}const country=String(sh.country||'');const code=country.toLowerCase()==='russia'?'RU':country.toUpperCase();f.shipping_country.value=Array.from(f.shipping_country.options).some(o=>o.value===code)?code:'';}catch{alert(c.error);}finally{czLastShipV2.disabled=false;}};

const submitButton=$('submitBtn');
if(submitButton)submitButton.disabled=true;
// Override legacy FormSubmit handler. This is a UX control only; the Edge Function enforces auth independently.

// CARATZON order confirmation: only called following a confirmed server response.
function showOrderConfirmation(orderId){
 const translations={
 zh:{title:'订单已成功提交',lead:'感谢您选择 Caratzon.com！我们已收到您的订单，将尽快与您联系，确认商品库存、最终金额、配送及付款安排。',id:'您的订单编号',copy:'复制编号',copied:'已复制',manual:'请选中编号进行复制',missing:'订单编号暂未返回，请联系客服核实。',contact:'如您对订单有任何疑问，欢迎通过微信或 WhatsApp 联系我们。为便于查询，敬请提供您的订单编号。我们将竭诚为您服务。',scan:'扫码添加或长按保存二维码',done:'继续浏览',close:'关闭',note:'订单待确认，尚未扣款。'},
 en:{title:'Order submitted successfully',lead:'Thank you for choosing Caratzon.com. We have received your order and will be in touch shortly to confirm availability, the final total, shipping and payment arrangements.',id:'Your order ID',copy:'Copy ID',copied:'Copied',manual:'Please select the ID to copy it.',missing:'The order ID was not returned. Please contact our team for assistance.',contact:'Should you have any questions about your order, please feel free to contact us via WeChat or WhatsApp. Kindly quote your order ID so we can assist you more efficiently. We look forward to helping you.',scan:'Scan or press and hold to save the QR code',done:'Continue browsing',close:'Close',note:'Pending confirmation. No payment has been taken.'},
 ru:{title:'Заказ успешно отправлен',lead:'Благодарим вас за выбор Caratzon.com! Мы получили ваш заказ и в ближайшее время свяжемся с вами, чтобы подтвердить наличие товаров, итоговую сумму, условия доставки и оплаты.',id:'Номер вашего заказа',copy:'Копировать номер',copied:'Скопировано',manual:'Выделите номер, чтобы скопировать его.',missing:'Номер заказа не был получен. Пожалуйста, обратитесь в службу поддержки.',contact:'Если у вас возникнут вопросы по заказу, пожалуйста, свяжитесь с нами через WeChat или WhatsApp. Укажите номер вашего заказа, чтобы мы могли быстрее вам помочь. Будем рады вам помочь!',scan:'Отсканируйте QR-код или сохраните его долгим нажатием',done:'Продолжить просмотр',close:'Закрыть',note:'Заказ ожидает подтверждения. Оплата не списана.'}
 };
 const c=translations[language()];
 const id=typeof orderId==='string'||typeof orderId==='number'?String(orderId).trim():'';
 document.getElementById('cz-order-confirmation')?.remove();
 if(!document.getElementById('cz-order-confirmation-style')){
   const style=document.createElement('style');style.id='cz-order-confirmation-style';
   style.textContent=`
   #cz-order-confirmation{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(540px,calc(100% - 24px));max-width:calc(100% - 24px);max-height:calc(100% - 24px);max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;border:1px solid #ded4ca;padding:0;border-radius:12px;background:#fdfbf7;color:#342a25;z-index:2147483647;font:15px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:center;box-shadow:0 18px 70px #0004;}
   #cz-order-confirmation:not([open]){display:none}
   #cz-order-confirmation::backdrop{background:rgba(30,23,19,.62)}
   #cz-order-confirmation.cz-order-fallback{box-shadow:0 0 0 100vmax #1e1713a0}
   #cz-order-confirmation *{box-sizing:border-box}
   #cz-order-confirmation .czoc-body{position:relative;padding:28px 24px 24px}
   #cz-order-confirmation .czoc-close{position:absolute;top:12px;right:12px;border:1px solid #dfd6cc;border-radius:50%;width:34px;height:34px;background:#fff;color:#342a25;cursor:pointer;font:21px/1 system-ui}
   #cz-order-confirmation .czoc-mark{display:grid;place-items:center;margin:0 auto 10px;width:48px;height:48px;border:1px solid #b8c4af;border-radius:50%;color:#42633c;background:#edf2e9;font-size:27px}
   #cz-order-confirmation h2{margin:0 16px 10px;color:#342a25;font:500 clamp(22px,4.5vw,30px)/1.2 Georgia,"Times New Roman",serif;letter-spacing:0}
   #cz-order-confirmation p{margin:8px 0;color:#665950;font-size:14px;line-height:1.6}
   #cz-order-confirmation .czoc-order{margin:17px 0 13px;padding:12px;border:1px solid #e4dad0;background:#f3eee8;border-radius:6px}
   #cz-order-confirmation .czoc-label{color:#665950;font-size:12px}
   #cz-order-confirmation .czoc-id{display:block;user-select:all;overflow-wrap:anywhere;font-size:17px;font-weight:650;color:#342a25;margin:5px 0 8px}
   #cz-order-confirmation .czoc-copy{padding:6px 12px;background:#fff;border:1px solid #b9a99a;border-radius:4px;color:#342a25;font:13px system-ui;cursor:pointer}
   #cz-order-confirmation .czoc-note{font-size:12px;color:#76665c}
   #cz-order-confirmation .czoc-qr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:15px auto 8px;max-width:360px}
   #cz-order-confirmation .czoc-qr figure{margin:0;padding:8px;background:white;border:1px solid #e7e0d8;border-radius:6px;min-width:0}
   #cz-order-confirmation .czoc-qr img{display:block;width:100%;max-width:155px;height:auto;aspect-ratio:1;object-fit:contain;margin:0 auto}
   #cz-order-confirmation figcaption{margin-top:5px;color:#342a25;font:600 13px system-ui}
   #cz-order-confirmation .czoc-done{width:100%;margin-top:14px;padding:12px 10px;border:0;border-radius:4px;background:#352923;color:white;font:600 14px system-ui;cursor:pointer}
   @media(max-width:380px){#cz-order-confirmation .czoc-body{padding:22px 13px 16px}#cz-order-confirmation .czoc-qr{gap:8px}#cz-order-confirmation .czoc-qr figure{padding:5px}}
   `;
   document.head.append(style);
 }
 const dialog=document.createElement('dialog');dialog.id='cz-order-confirmation';
 dialog.setAttribute('aria-labelledby','czoc-title');dialog.setAttribute('aria-modal','true');
 dialog.innerHTML='<div class="czoc-body"><button type="button" class="czoc-close">×</button><div class="czoc-mark" aria-hidden="true">✓</div><h2 id="czoc-title"></h2><p class="czoc-lead"></p><div class="czoc-order"><div class="czoc-label"></div><strong class="czoc-id"></strong><button class="czoc-copy" type="button"></button><div class="czoc-copy-status" role="status"></div></div><p class="czoc-note"></p><p class="czoc-contact"></p><div class="czoc-qr"><figure><img src="caratzon-wechat-qr.png" alt="WeChat QR code"><figcaption>WeChat</figcaption></figure><figure><img src="caratzon-whatsapp-qr.png" alt="WhatsApp QR code"><figcaption>WhatsApp</figcaption></figure></div><p class="czoc-scan czoc-note"></p><button type="button" class="czoc-done"></button></div>';
 const q=sel=>dialog.querySelector(sel);
 q('h2').textContent=c.title;q('.czoc-lead').textContent=c.lead;
 q('.czoc-label').textContent=c.id;q('.czoc-id').textContent=id||c.missing;
 q('.czoc-note').textContent=c.note;q('.czoc-contact').textContent=c.contact;
 q('.czoc-scan').textContent=c.scan;q('.czoc-done').textContent=c.done;
 q('.czoc-close').setAttribute('aria-label',c.close);
 const copyButton=q('.czoc-copy');copyButton.textContent=c.copy;copyButton.hidden=!id;
 if(!id)copyButton.style.display='none';
 copyButton.addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(id);copyButton.textContent=c.copied;q('.czoc-copy-status').textContent='';}
   catch(e){const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(q('.czoc-id'));selection.removeAllRanges();selection.addRange(range);q('.czoc-copy-status').textContent=c.manual;}
 });
 const previousFocus=$('cartBtn');
 const dispose=()=>{dialog.remove();previousFocus?.focus();};
 const close=()=>{if(typeof dialog.close==='function'&&dialog.open){dialog.close();}dispose();};
 q('.czoc-close').addEventListener('click',close);q('.czoc-done').addEventListener('click',close);
 dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
 document.body.append(dialog);
 if(typeof dialog.showModal==='function'){dialog.showModal();}else{dialog.setAttribute('open','');dialog.classList.add('cz-order-fallback');dialog.setAttribute('role','dialog');}
 q('.czoc-done').focus({preventScroll:true});
}

checkout.onsubmit=async e=>{
 e.preventDefault();e.stopImmediatePropagation();
 if(!current||mode==='recovery'){open();$('submitMsg').textContent=tr('locked');return}
 if(!client){$('submitMsg').textContent=tr('unconfigured');return}
 if(!checkout.reportValidity())return;
 const session=(await client.auth.getSession()).data.session;
 if(!session){current=null;paint();open();return}
 if(typeof products==='undefined'||!Array.isArray(products)){$('submitMsg').textContent=tr('backend');return}
 const lines=products.filter(p=>cart[p.sku]>0).map(p=>({sku:p.sku,quantity:cart[p.sku]}));if(!lines.length)return;
 const f=checkout.elements;
 const payload={items:lines,name:f.customer_name.value.trim(),contact:f.contact.value.trim(),notes:f.notes.value.trim(),shipping:{country:f.shipping_country.value,city:f.shipping_city.value,region:f.shipping_region.value,address:f.shipping_address.value,postal:f.shipping_postal.value}};
 try{$('submitMsg').textContent='...';const {data,error}=await client.functions.invoke('place-order',{body:payload});if(error)throw error;if(!data?.success)throw Error(data?.error||'Order not accepted');const confirmedId=data.order_reference||data.order_id||data.id;$('submitMsg').textContent=tr('orderok')+(confirmedId!=null?' #'+confirmedId:'');$('submitMsg').style.color='#38734e';cart={};saveCart();checkout.reset();try{if(typeof showCart==='function')showCart(false);showOrderConfirmation(confirmedId)}catch(uiError){console.warn('Order accepted; confirmation dialog could not open',uiError)}}
 catch(err){$('submitMsg').textContent=tr('backend')+' '+(err?.message||'');$('submitMsg').style.color='#a44738'}
};
// Older app.js periodically disables button based on cart content. Preserve hard lock until backend and sign-in configured.
const unlockWhenReady=()=>{const backendReady=!!client&&!!current&&mode!=='recovery';if(submitButton)submitButton.disabled=!backendReady||!products.some(p=>cart[p.sku]>0)};
const obs=new MutationObserver(()=>{if(submitButton&&!client&& !submitButton.disabled)submitButton.disabled=true});if(submitButton)obs.observe(submitButton,{attributes:true,attributeFilter:['disabled']});
$('cartItems')&&new MutationObserver(()=>{if(client)unlockWhenReady()}).observe($('cartItems'),{childList:true,subtree:false});
// Allow signed-in checkout only when auth configured and signed in; backend still authenticates request.
if(client){client.auth.onAuthStateChange((event,session)=>{current=session?.user||null;if(event==='PASSWORD_RECOVERY'){mode='recovery';open('recovery')}paint();unlockWhenReady()});client.auth.getUser().then(({data,error})=>{current=error?null:data.user;paint();unlockWhenReady()}).catch(()=>{current=null;paint()});}
window.initProductEnquiries?.(client, () => open());
try{
 if(window.CZB2B)czB2B=window.CZB2B.init({
  client,lang:language,user:()=>mode==='recovery'?null:current,login:()=>open(),closeMember:close,closeHistory:czHistoryClose,
  products:()=>typeof products!=='undefined'&&Array.isArray(products)?products:[],
  cart:()=>typeof cart!=='undefined'?cart:{},
  setCart:next=>{cart=next;saveCart();},showCart:()=>showCart(true),memberButton:button,historyButton:czHistoryButton,productDetail:czV2Product
 });
}catch(e){console.warn('B2B tools unavailable; core checkout retained',e);}

$('langBtn')?.addEventListener('change',()=>setTimeout(paint,0));
new MutationObserver(()=>{czHistorySync();czStaffSync();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
paint();
const czDeepSku=new URLSearchParams(location.search).get('sku');if(czDeepSku){let tries=0;const timer=setInterval(()=>{if(typeof products!=='undefined'&&Array.isArray(products)&&products.some(p=>p.sku===czDeepSku)){clearInterval(timer);czV2Product(czDeepSku);}else if(++tries>=40)clearInterval(timer);},250);}
})();
