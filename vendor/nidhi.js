// Made by a script from the Nidhi app. Do not edit.
function S(e,t,n){let s=BigInt(e)*BigInt(t),a=BigInt(n);return Number((s*2n+a)/(a*2n))}var D=(e,t=!0)=>{let n=new Intl.NumberFormat("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Math.abs(e)/100);return`${e<0?"-":""}${t?"₹":""}${n}`},E=e=>new Intl.NumberFormat("en-IN",{maximumFractionDigits:3}).format(e/1e3),T=e=>`${e/100}%`;function J(e,t){let n=/^(\d*)(?:\.(\d*))?$/.exec(e.replace(/[,₹\s]/g,""));if(!n||!n[1]&&!n[2]||(n[2]??"").length>t)return null;let s=Number((n[1]||"0")+(n[2]??"").padEnd(t,"0"));return Number.isSafeInteger(s)?s:null}var L=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],X=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];function C(e){if(e<20)return L[e];if(e<100)return`${X[Math.floor(e/10)]} ${L[e%10]}`.trim();for(let[t,n]of[[1e7,"Crore"],[1e5,"Lakh"],[1e3,"Thousand"],[100,"Hundred"]])if(e>=t)return`${C(Math.floor(e/t))} ${n} ${C(e%t)}`.trim();return""}function G(e){let t=Math.floor(e/100),n=e%100;return`Rupees ${t?C(t):"Zero"}${n?` and ${C(n)} Paise`:""} Only`}function M(e){let t=e.kind==="invoice"&&e.gstRegistered,n=e.sellerState===e.placeOfSupply,s=e.lines.map(d=>{let g=S(d.qtyMilli,d.pricePaise,1e3),h=S(g,d.discountBp,1e4),x=g-h,w=t&&n?S(x,d.gstBp,2e4):0,O=t&&!n?S(x,d.gstBp,1e4):0;return{gross:g,discount:h,taxable:x,cgst:w,sgst:w,igst:O,total:x+w*2+O}}),a=d=>s.reduce((g,h)=>g+h[d],0),o=a("taxable"),r=a("cgst"),i=a("sgst"),c=a("igst"),u=r+i+c,b=e.roundOff?Math.round((o+u)/100)*100:o+u,p=new Map;return t&&e.lines.forEach((d,g)=>{let h=`${d.hsn}|${d.gstBp}`,x=s[g],w=p.get(h)??{hsn:d.hsn,gstBp:d.gstBp,taxable:0,cgst:0,sgst:0,igst:0};w.taxable+=x.taxable,w.cgst+=x.cgst,w.sgst+=x.sgst,w.igst+=x.igst,p.set(h,w)}),{lines:s,subtotal:a("gross"),discount:a("discount"),taxable:o,cgst:r,sgst:i,igst:c,tax:u,roundOff:b-o-u,total:b,hsnSummary:[...p.values()]}}var F=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ee={quotation:"Quotations",purchase_order:"Purchase Orders",invoice:"Invoices"};var v=e=>String(e).padStart(2,"0");function y(e){let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(!t)throw new Error(`Not a date: ${e}`);let[n,s,a]=[Number(t[1]),Number(t[2]),Number(t[3])];if(s<1||s>12||a<1||a>z(n,s))throw new Error(`Not a date: ${e}`);return{y:n,m:s,d:a}}var z=(e,t)=>new Date(Date.UTC(e,t,0)).getUTCDate(),m=(e,t,n)=>{let s=new Date(Date.UTC(e,t-1,n));return`${s.getUTCFullYear()}-${v(s.getUTCMonth()+1)}-${v(s.getUTCDate())}`},te=(e,t)=>{let{y:n,m:s,d:a}=y(e);return m(n,s,a+t)},H=(e,t)=>{let n=y(e),s=y(t);return Math.round((Date.UTC(s.y,s.m-1,s.d)-Date.UTC(n.y,n.m-1,n.d))/864e5)},ne=(e=new Date)=>`${e.getFullYear()}-${v(e.getMonth()+1)}-${v(e.getDate())}`,R=e=>{let{y:t,m:n,d:s}=y(e);return`${v(s)} ${F[n-1]} ${t}`},q=e=>F[e-1];function se(e){let{y:t,m:n}=y(e);return N(n>=4?t:t-1)}var N=e=>({startYear:e,label:`${e}-${v((e+1)%100)}`,start:`${e}-04-01`,end:`${e+1}-03-31`});function re(e,t){let{y:n,m:s,d:a}=y(t),o=Math.ceil(a/7),r=(o-1)*7+1,i=Math.min(o*7,z(n,s));return[`FY ${se(t).label}`,ee[e],`${v((s+8)%12+1)} ${F[s-1]} ${n}`,`Week ${o} (${r}-${i})`]}var ae=[["01","Jammu and Kashmir",0,0],["02","Himachal Pradesh",0,0],["03","Punjab",0,0],["04","Chandigarh",1,0],["05","Uttarakhand",0,0],["06","Haryana",0,0],["07","Delhi",0,0],["08","Rajasthan",0,0],["09","Uttar Pradesh",0,0],["10","Bihar",0,0],["11","Sikkim",0,0],["12","Arunachal Pradesh",0,0],["13","Nagaland",0,0],["14","Manipur",0,0],["15","Mizoram",0,0],["16","Tripura",0,0],["17","Meghalaya",0,0],["18","Assam",0,0],["19","West Bengal",0,0],["20","Jharkhand",0,0],["21","Odisha",0,0],["22","Chhattisgarh",0,1],["23","Madhya Pradesh",0,1],["24","Gujarat",0,1],["26","Dadra and Nagar Haveli and Daman and Diu",1,1],["27","Maharashtra",0,1],["29","Karnataka",0,1],["30","Goa",0,1],["31","Lakshadweep",1,1],["32","Kerala",0,1],["33","Tamil Nadu",0,1],["34","Puducherry",0,1],["35","Andaman and Nicobar Islands",1,1],["36","Telangana",0,1],["37","Andhra Pradesh",0,1],["38","Ladakh",1,0]],U=ae.map(([e,t,n,s])=>({code:e,name:t,utgst:!!n,quarterly22:!!s})),$=e=>U.find(t=>t.code===e),B=e=>$(e)?.name??"",A=e=>$(e)?.utgst?"UTGST":"SGST";function oe(e){let t=[],n=(r,i,c,u,b,p)=>{let d=H(e.today,b);d<=(e.aheadDays??60)&&t.push({id:`${r}:${c}`,form:r,title:i,period:u,due:b,daysLeft:d,...p?{optional:p}:{}})},s=y(e.since),a=y(e.today),o=$(e.stateCode)?.quarterly22?22:24;for(let r=s.y,i=s.m;r<a.y||r===a.y&&i<=a.m;i===12?(r++,i=1):i++){let c=`${r}-${String(i).padStart(2,"0")}`,u=`${q(i)} ${r}`,b=i%3===0,p=i>=4?r:r-1,d=Math.floor((i+8)%12/3)+1,g=`${p}-Q${d}`,h=`Q${d} of FY ${N(p).label}`;e.frequency==="monthly"?(n("GSTR-1","Sales details",c,u,m(r,i+1,11)),n("GSTR-3B","Summary and tax payment",c,u,m(r,i+1,20))):e.frequency==="quarterly"?b?(n("GSTR-1","Sales details",g,h,m(r,i+1,13)),n("GSTR-3B","Summary and tax payment",g,h,m(r,i+1,o))):(n("IFF","Business client invoices",c,u,m(r,i+1,13),!0),n("PMT-06","Monthly tax payment",c,u,m(r,i+1,25))):b&&n("CMP-08","Quarterly tax payment",g,h,m(r,i+1,18))}for(let r=a.y-2;r<=a.y;r++){let i=N(r);if(i.end>=e.today)continue;let c=e.frequency==="composition"?m(r+1,6,30):m(r+1,12,31);c<e.since||(e.frequency==="composition"?n("GSTR-4","Yearly return",i.label,`FY ${i.label}`,c):n("GSTR-9","Yearly return (small businesses are often exempt)",i.label,`FY ${i.label}`,c,!0))}return t.sort((r,i)=>r.due.localeCompare(i.due))}var ie=`0401|Fresh milk and cream|0|dairy
0402|Milk powder and condensed milk|5|dairy
0405|Butter, ghee and dairy spreads|5|dairy
0406|Cheese and paneer|-|dairy
0713|Dried pulses|-|dal lentils gram
0801|Coconuts, cashew nuts|-|dry fruit
0901|Coffee|5|beans
0902|Tea|5|chai leaves
0904|Pepper and chilli|5|spices masala
0910|Ginger, turmeric and other spices|5|masala haldi
1006|Rice|-|grain basmati
1101|Wheat flour|-|atta
1512|Sunflower and cotton seed oil|5|edible cooking oil
1701|Sugar|5|
1704|Sugar sweets|5|candy confectionery
1806|Chocolate|5|cocoa
1905|Biscuits, cakes and pastry|-|bakery bread
2106|Other prepared foods|-|namkeen snacks mix
2201|Packaged drinking water|5|mineral bottle
2202|Sweetened aerated drinks|40|soda cola soft drink
2523|Cement|18|construction
2710|Petroleum oils and lubricants|18|engine oil grease
3004|Medicines|5|tablet pharma drug
3208|Paints and varnishes (non water)|18|enamel
3209|Paints and varnishes (water based)|18|emulsion
3304|Beauty and skin care products|18|cosmetics makeup cream
3305|Hair products|5|shampoo hair oil
3306|Toothpaste and oral care|5|dental
3401|Soap|-|bar bath
3402|Detergents and cleaning products|18|washing powder
3506|Glue and adhesives|18|gum fevicol
3917|Plastic pipes and fittings|18|pvc tube
3923|Plastic packing goods|18|bottle bag container
3924|Plastic tableware and kitchenware|-|household
3926|Other plastic articles|18|
4011|New rubber tyres|-|tyre vehicle
4202|Bags, suitcases and wallets|18|luggage handbag purse
4412|Plywood and laminated wood|18|board
4418|Wood joinery and doors|18|carpentry window
4802|Uncoated paper|-|a4 printing copier
4819|Cartons and paper boxes|-|packaging corrugated
4820|Registers, notebooks and diaries|-|stationery exercise book
4901|Printed books|0|textbook
4911|Other printed matter|18|brochure flyer poster catalogue
6109|T-shirts and vests, knitted|-|garment clothing apparel
6203|Men's suits, jackets and trousers|-|garment clothing pants
6204|Women's suits, dresses and skirts|-|garment clothing
6205|Men's shirts|-|garment clothing
6302|Bed, table and kitchen linen|-|bedsheet towel
6403|Leather footwear|-|shoes
6802|Worked marble and granite|18|stone slab
6907|Ceramic tiles|18|floor wall
7010|Glass bottles and jars|18|container
7108|Gold|3|bullion
7113|Jewellery of precious metal|3|gold silver ornament
7214|Steel bars and rods|18|tmt iron
7306|Steel tubes and pipes|18|iron
7318|Screws, bolts and nuts|18|fastener hardware
7323|Steel kitchen articles|-|utensil
7326|Other articles of steel|18|fabrication
7604|Aluminium bars and profiles|18|section
8205|Hand tools|18|hammer spanner
8302|Metal fittings for doors and furniture|18|hinge handle hardware
8413|Pumps for liquids|18|water motor
8414|Fans and air pumps|18|ceiling exhaust compressor
8415|Air conditioners|18|ac cooling
8418|Refrigerators and freezers|18|fridge
8421|Filters and purifiers|-|water ro centrifuge
8422|Dish washing and packing machines|18|
8443|Printers, copiers and parts|18|ink toner cartridge
8450|Washing machines|18|laundry
8471|Computers, laptops and storage units|18|laptop desktop server pc keyboard mouse
8473|Computer parts and accessories|18|ram motherboard
8501|Electric motors and generators|18|
8504|Transformers, chargers and UPS|18|adapter inverter power supply
8507|Batteries|18|lithium cell power bank
8517|Phones, routers and network equipment|18|mobile smartphone wifi modem
8518|Speakers, microphones and headphones|18|audio earphone
8523|Storage media, pen drives, cards|18|usb software media
8525|Cameras and transmitters|18|cctv webcam video
8528|Monitors, projectors and televisions|18|tv display screen led
8534|Printed circuit boards|18|pcb electronics
8536|Switches, sockets and connectors|18|electrical plug relay
8537|Control panels and boards|18|electrical distribution
8539|LED and other lamps|18|bulb light
8541|Diodes, transistors and solar cells|-|semiconductor sensor led
8542|Electronic integrated circuits|18|ic chip microcontroller
8543|Other electrical machines|18|electronics iot device
8544|Wires and cables|18|optical fibre
8701|Tractors|5|farm
8703|Cars|-|vehicle motor
8708|Motor vehicle parts|18|auto spare
8711|Motorcycles and scooters|-|bike two wheeler
8712|Bicycles|5|cycle
8806|Drones|5|unmanned uav
9018|Medical and surgical instruments|5|hospital equipment
9026|Flow, level and pressure instruments|18|sensor meter
9031|Measuring and checking instruments|18|test sensor
9032|Automatic control instruments|18|thermostat controller
9401|Chairs and seats|18|furniture sofa
9403|Furniture|18|table desk cupboard
9404|Mattresses and bedding|18|pillow quilt
9405|Lamps and light fittings|18|fixture
9503|Toys|5|game
9506|Sports and gym equipment|5|fitness cricket
9608|Pens and markers|18|stationery
9609|Pencils and crayons|0|stationery
995411|Building construction, homes|18|contractor civil
9954|Construction services|18|contractor civil works
995461|Electrical installation|18|wiring electrician
995462|Plumbing and water installation|18|plumber
996311|Hotel room and accommodation|-|lodging stay
996331|Restaurant and food service|5|catering cafe
9964|Passenger transport|-|cab taxi bus
9965|Goods transport|-|freight truck lorry logistics
9967|Transport support and warehousing|18|storage cargo handling
996812|Courier services|18|parcel delivery
9971|Financial and insurance services|18|bank loan
997212|Rent of commercial property|18|office shop lease
997331|Software licensing rights|18|saas subscription licence
998221|Financial auditing|18|audit ca
998222|Accounting and bookkeeping|18|accounts ca
998231|Corporate tax consulting|18|gst filing ca
998311|Management consulting|18|strategy advisory
998312|Business consulting|18|advisory
998313|IT consulting and support|18|technical support amc
998314|IT design and software development|18|website app programming web mobile
998315|Hosting and IT infrastructure|18|cloud server domain
998316|IT network management|18|system administration
998319|Other IT services|18|data entry
998331|Engineering advisory|18|design consultant
998361|Advertising services|18|marketing campaign seo social media
998365|Internet advertising space|18|online ads
998391|Specialty design|18|interior graphic logo fashion
998399|Other professional and technical services|18|
998513|Contract staffing|18|manpower hr
998525|Security guard services|18|
998533|General cleaning|18|housekeeping
998596|Events and exhibitions|18|conference organiser
998599|Other support services|18|office admin
998713|Computer repair and maintenance|18|laptop service amc
998714|Vehicle repair and maintenance|18|car bike garage service
998717|Machine repair and maintenance|18|industrial amc
998912|Printing services|-|press offset
998422|Internet access services|18|broadband wifi
998434|Software downloads|18|digital
9992|Education services|-|school college tuition
999293|Commercial training and coaching|18|course class workshop
9993|Health care services|-|doctor clinic hospital
999721|Hair and beauty services|-|salon parlour
999723|Gym and wellness services|-|fitness yoga spa`,le=ie.split(`
`).map(e=>{let[t,n,s,a]=e.split("|");return{code:t,description:n,gstBp:s==="-"?null:Number(s)*100,words:a}});function ce(e,t,n=20){let s=e.trim().toLowerCase();if(!s)return[];if(/^\d+$/.test(s))return t.filter(o=>o.code.startsWith(s)||s.startsWith(o.code)).sort((o,r)=>+(r.code===s)-+(o.code===s)||o.code.length-r.code.length||o.code.localeCompare(r.code)).slice(0,n);let a=s.split(/\s+/);return t.map(o=>{let r=o.description.toLowerCase(),i=` ${r} ${o.words}`;if(!a.every(p=>i.includes(p)))return{c:o,score:0};let c=r.split(" (")[0],u=a.every(p=>c.includes(p))?3+(c.startsWith(s)?2:0):0,b=a.filter(p=>i.includes(` ${p}`)).length;return{c:o,score:1+u+b*2+(r.includes(s)?3:0)+(o.words.startsWith(s)?2:0)+(o.custom?5:o.words?4:0)}}).filter(o=>o.score>0).sort((o,r)=>r.score-o.score||o.c.code.length-r.c.code.length||o.c.code.localeCompare(r.c.code)).slice(0,n).map(o=>o.c)}var j={title:{label:"Title",hint:"Tax Invoice, Quotation or Purchase Order"},logo:{label:"Logo",hint:"From your media"},company:{label:"Your company",hint:"Name, address, GSTIN"},meta:{label:"Bill details",hint:"Number, dates, place of supply"},client:{label:"Client",hint:"Name, address, GSTIN"},shipTo:{label:"Delivery address",hint:"Shown only when filled"},items:{label:"Items table",hint:"Products and services"},totals:{label:"Totals",hint:"Subtotal, GST, total"},words:{label:"Amount in words",hint:"Rupees ... Only"},hsn:{label:"HSN summary",hint:"Tax by code. Invoices only"},bank:{label:"Bank details",hint:"Account, IFSC, UPI"},terms:{label:"Terms",hint:"Payment terms"},notes:{label:"Note",hint:"Shown only when filled"},signature:{label:"Signature",hint:"From your media"},seal:{label:"Seal",hint:"From your media"},text:{label:"Own text",hint:"Anything you type",many:!0},image:{label:"Picture",hint:"Any image from media",many:!0},divider:{label:"Line",hint:"Thin separator",many:!0},spacer:{label:"Space",hint:"Empty gap",many:!0}},de=e=>e==="invoice"?["title","company","meta","client","items","totals","signature"]:["title","company","meta","client","items","totals"],K=["hsn","qty","unit","price","discount","gst","amount"],ue={title:12,logo:4,company:8,meta:6,client:6,shipTo:6,items:12,totals:5,words:7,hsn:12,bank:6,terms:6,notes:12,signature:4,seal:3,text:12,image:4,divider:12,spacer:12};function Y(e,t={}){return{id:`${e}-${Math.random().toString(36).slice(2,9)}`,type:e,span:ue[e],align:"left",size:"md",...e==="items"?{columns:["hsn","qty","price","gst","amount"]}:{},...e==="logo"||e==="signature"||e==="seal"||e==="image"?{height:e==="seal"?90:60}:{},...e==="spacer"?{height:16}:{},...e==="text"?{text:"Type your text"}:{},...t}}function _(e,t){let n=new Set,s=e.blocks.filter(a=>a.type in j?j[a.type].many?!0:n.has(a.type)?!1:(n.add(a.type),!0):!1).map(a=>({...a,span:Math.min(12,Math.max(3,Math.round(Number(a.span)||12))),align:["left","center","right"].includes(a.align)?a.align:"left",size:["sm","md","lg"].includes(a.size)?a.size:"md",...a.height===void 0?{}:{height:Math.min(240,Math.max(4,Math.round(Number(a.height)||60)))},...a.type==="items"?{columns:pe(a.columns,t)}:{}}));for(let a of de(t))n.has(a)||s.push(Y(a));return{...e,blocks:s,accent:/^#[0-9a-f]{6}$/i.test(e.accent)?e.accent:"#0f5c4a",font:["sans","serif","mono"].includes(e.font)?e.font:"sans",table:["lines","grid","striped"].includes(e.table)?e.table:"lines",margin:Math.min(25,Math.max(6,Number(e.margin)||12))}}function pe(e,t){let n=new Set(e??K);for(let s of["qty","price","amount"])n.add(s);return t==="invoice"?(n.add("hsn"),n.add("gst")):n.delete("gst"),K.filter(s=>n.has(s))}function me(){let e=Y;return[{id:"starter-classic",name:"Classic",accent:"#1a1a1a",font:"sans",table:"lines",margin:12,blocks:[e("logo",{span:3}),e("company",{span:5}),e("title",{span:4,align:"right",size:"lg"}),e("divider"),e("client",{span:7}),e("meta",{span:5,align:"right"}),e("shipTo"),e("items"),e("words",{span:7}),e("totals",{span:5}),e("hsn",{size:"sm"}),e("notes"),e("bank",{span:5}),e("seal",{span:3,align:"center"}),e("signature",{span:4,align:"right"}),e("terms",{span:12,size:"sm"})]},{id:"starter-bold",name:"Bold",accent:"#1d3f8f",font:"sans",table:"striped",margin:12,blocks:[e("title",{span:8,size:"lg"}),e("logo",{span:4,align:"right"}),e("company",{span:12,size:"sm"}),e("divider"),e("meta",{span:5,boxed:!0}),e("client",{span:7,boxed:!0}),e("shipTo"),e("items"),e("bank",{span:7,boxed:!0}),e("totals",{span:5}),e("words",{span:12}),e("hsn",{size:"sm"}),e("notes"),e("terms",{span:5,size:"sm"}),e("seal",{span:3,align:"center"}),e("signature",{span:4,align:"right"})]},{id:"starter-register",name:"Register",accent:"#7a2e1d",font:"serif",table:"grid",margin:10,blocks:[e("title",{span:12,align:"center"}),e("logo",{span:3,height:50}),e("company",{span:9,align:"right"}),e("client",{span:6,boxed:!0}),e("meta",{span:6,boxed:!0}),e("shipTo"),e("items",{columns:["hsn","qty","unit","price","discount","gst","amount"]}),e("words",{span:7}),e("totals",{span:5}),e("hsn",{size:"sm"}),e("notes"),e("bank",{span:6}),e("terms",{span:6,size:"sm"}),e("seal",{span:6}),e("signature",{span:6,align:"right"})]}]}function ge(e){let t=[{description:"Website design",hsn:"998314",unit:"NOS",qtyMilli:1e3,pricePaise:25e5,discountBp:0,gstBp:1800},{description:"Laptop, 16 GB",hsn:"8471",unit:"NOS",qtyMilli:2e3,pricePaise:52e5,discountBp:500,gstBp:1800}];return{kind:e,number:{invoice:"INV/26-27/0001",quotation:"QT/26-27/0001",purchase_order:"PO/26-27/0001"}[e],date:"2026-12-22",dueDate:"2027-01-06",reference:"",company:{name:"Your Company",gstin:"29AAAAA0000A1Z5",pan:"AAAAA0000A",registration:"regular",address:"12, Main Road",city:"Bengaluru",pincode:"560001",stateCode:"29",phone:"98000 00000",email:"hello@example.com",signatory:"Authorised signatory",bank:{name:"Example Bank",account:"000000000000",ifsc:"EXMP0000000",branch:"Main Road",upi:"example@upi"}},party:{name:"Example Client",gstin:"",address:"4, Market Street",city:"Mysuru",pincode:"570001",stateCode:"29",phone:"",email:""},placeOfSupply:"29",lines:t,totals:M({kind:e,lines:t,sellerState:"29",placeOfSupply:"29",gstRegistered:!0,roundOff:!0}),notes:"",terms:"Payment due within 15 days."}}var l=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),k=e=>l(e.trim()).replace(/\r?\n/g,"<br>"),f=e=>D(e,!1),he={sans:'"Helvetica Neue", "Segoe UI", Arial, "Noto Sans", "Nirmala UI", sans-serif',serif:'Georgia, "Times New Roman", "Noto Serif", "Nirmala UI", serif',mono:'"SF Mono", Consolas, Menlo, "Nirmala UI", monospace'};function fe(e){return e.kind==="quotation"?"Quotation":e.kind==="purchase_order"?"Purchase Order":e.company.registration==="regular"?"Tax Invoice":e.company.registration==="composition"?"Bill of Supply":"Invoice"}var I=e=>e.kind==="invoice"&&e.company.registration==="regular";function P(e,t,n,s){return e&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(e)?`<img src="${e}" alt="${l(n)}" style="height:${t}px">`:s?`<span class="ph" style="height:${t}px">${l(n)}</span>`:""}var W=e=>`<table class="kv">${e.filter(([,t])=>t).map(([t,n])=>`<tr><th>${t}</th><td>${n}</td></tr>`).join("")}</table>`,Q=e=>[k(e.address),l([e.city,e.pincode].filter(Boolean).join(" ")),e.stateCode?`${l(B(e.stateCode))} (${l(e.stateCode)})`:""].filter(Boolean).join("<br>");function be(e,t){let n=I(t),s=(e.columns??[]).filter(r=>(r!=="gst"||n)&&(r!=="hsn"||n||t.lines.some(i=>i.hsn))),a={hsn:"HSN/SAC",qty:"Qty",unit:"Unit",price:"Rate",discount:"Disc.",gst:"GST",amount:n?"Taxable value":"Amount"},o=t.lines.map((r,i)=>{let c={hsn:l(r.hsn),qty:`${E(r.qtyMilli)}${s.includes("unit")?"":` <small>${l(r.unit)}</small>`}`,unit:l(r.unit),price:f(r.pricePaise),discount:r.discountBp?T(r.discountBp):"-",gst:T(r.gstBp),amount:f(t.totals.lines[i]?.taxable??0)};return`<tr><td class="n">${i+1}</td><td class="desc">${k(r.description)}</td>${s.map(u=>`<td class="${u==="hsn"||u==="unit"?"":"num"}">${c[u]}</td>`).join("")}</tr>`}).join("");return`<table class="items"><thead><tr><th class="n">#</th><th class="desc">Description</th>${s.map(r=>`<th class="${r==="hsn"||r==="unit"?"":"num"}">${a[r]}</th>`).join("")}</tr></thead><tbody>${o}</tbody></table>`}function ye(e){let t=e.totals,n=[];t.discount&&n.push(["Subtotal",f(t.subtotal)],["Discount",`-${f(t.discount)}`]),I(e)&&(n.push(["Taxable value",f(t.taxable)]),t.igst||e.company.stateCode!==e.placeOfSupply?n.push(["IGST",f(t.igst)]):n.push(["CGST",f(t.cgst)],[A(e.placeOfSupply),f(t.sgst)])),t.roundOff&&n.push(["Round off",f(t.roundOff)]);let s=e.kind!=="invoice"&&e.company.registration==="regular"?'<p class="extra">GST extra as applicable</p>':"";return`<table class="totals">${n.map(([a,o])=>`<tr><th>${a}</th><td>${o}</td></tr>`).join("")}<tr class="grand"><th>Total</th><td>${D(t.total)}</td></tr></table>${s}`}function xe(e){if(!I(e))return"";let t=e.company.stateCode!==e.placeOfSupply;return`<table class="items hsn"><thead><tr><th>HSN/SAC</th><th class="num">GST</th><th class="num">Taxable value</th>${(t?["IGST"]:["CGST",A(e.placeOfSupply)]).map(s=>`<th class="num">${s}</th>`).join("")}</tr></thead><tbody>${e.totals.hsnSummary.map(s=>`<tr><td>${l(s.hsn)}</td><td class="num">${T(s.gstBp)}</td><td class="num">${f(s.taxable)}</td>${(t?[s.igst]:[s.cgst,s.sgst]).map(a=>`<td class="num">${f(a)}</td>`).join("")}</tr>`).join("")}</tbody></table>`}function V(e,t,n,s=!1){let a=e.height??60,o=t.company,r=t.party;switch(e.type){case"title":return`<div class="title">${fe(t)}</div>`;case"logo":return P(n.logo,a,"Logo",s);case"company":return`<strong class="name">${l(o.name)}</strong><br>${Q(o)}${o.registration!=="unregistered"&&o.gstin?`<br>GSTIN: ${l(o.gstin)}`:""}${[o.phone,o.email].some(Boolean)?`<br>${l([o.phone,o.email].filter(Boolean).join(" · "))}`:""}${t.kind==="invoice"&&o.registration==="composition"?"<br><em>Composition taxable person, not eligible to collect tax on supplies</em>":""}`;case"meta":return W([[{invoice:"Invoice no.",quotation:"Quotation no.",purchase_order:"PO no."}[t.kind],`<strong>${l(t.number||"Draft")}</strong>`],["Date",R(t.date)],[{invoice:"Due date",quotation:"Valid until",purchase_order:"Deliver by"}[t.kind],t.dueDate?R(t.dueDate):""],["Reference",l(t.reference)],...t.kind==="invoice"?[["Place of supply",t.placeOfSupply?`${l(B(t.placeOfSupply))} (${l(t.placeOfSupply)})`:""],...I(t)?[["Reverse charge","No"]]:[]]:[]]);case"client":return`<span class="label">${t.kind==="purchase_order"?"Supplier":t.kind==="quotation"?"Quotation for":"Bill to"}</span><strong class="name">${l(r.name||"Client name")}</strong><br>${Q(r)}${r.gstin?`<br>GSTIN: ${l(r.gstin)}`:""}${[r.phone,r.email].some(Boolean)?`<br>${l([r.phone,r.email].filter(Boolean).join(" · "))}`:""}`;case"shipTo":return r.shipTo?`<span class="label">Deliver to</span>${k(r.shipTo)}`:s?'<span class="label">Deliver to</span><span class="muted">Shown when a delivery address is filled</span>':"";case"items":return be(e,t);case"totals":return ye(t);case"words":return`<span class="label">Amount in words</span>${G(t.totals.total)}`;case"hsn":return xe(t);case"bank":return o.bank.account||o.bank.upi?`<span class="label">Bank details</span>${W([["Bank",l(o.bank.name)],["Account",l(o.bank.account)],["IFSC",l(o.bank.ifsc)],["Branch",l(o.bank.branch)],["UPI",l(o.bank.upi)]])}`:s?'<span class="label">Bank details</span><span class="muted">Add them in Settings</span>':"";case"terms":return t.terms?`<span class="label">Terms</span>${k(t.terms)}`:"";case"notes":return t.notes?`<span class="label">Note</span>${k(t.notes)}`:s?'<span class="muted">Your note appears here</span>':"";case"signature":return`<div class="sign">For <strong>${l(o.name)}</strong><div class="signimg" style="min-height:${a}px">${P(n.signature,a,"Signature",s)}</div>${l(o.signatory||"Authorised signatory")}</div>`;case"seal":return P(n.seal,a,"Seal",s);case"text":return k(e.text??"");case"image":return P(e.imageId?n.images?.[e.imageId]:void 0,a,"Picture",s);case"divider":return"<hr>";case"spacer":return`<div style="height:${a}px"></div>`}}var we=e=>`b b-${e.type} s-${e.size} a-${e.align}${e.boxed?" boxed":""}`;function Z(e){return`.doc{--accent:${e.accent};font:12px/1.5 ${he[e.font]};color:#1a1a1a;background:#fff;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px;align-items:start;align-content:start}
.doc *{box-sizing:border-box}.doc .b{min-width:0;overflow-wrap:anywhere}.doc .s-sm{font-size:10.5px}.doc .s-lg{font-size:14px}
.doc .a-center{text-align:center}.doc .a-right{text-align:right}.doc .boxed{border:1px solid #d4d4d0;border-radius:4px;padding:10px}
.doc .title{color:var(--accent);font-weight:700;font-size:18px;line-height:1.2}.doc .s-lg .title{font-size:26px}.doc .s-sm .title{font-size:14px}
.doc .name{font-size:1.15em}.doc .label{display:block;color:var(--accent);font-weight:600;font-size:.88em}.doc .muted,.doc .extra{color:#6b6b67}.doc .extra{margin:4px 0 0;text-align:right;font-size:.9em}
.doc table{border-collapse:collapse;font:inherit;color:inherit}.doc th{text-align:left;font-weight:600}.doc img{max-width:100%;object-fit:contain;vertical-align:top}
.doc .kv th{font-weight:400;color:#5f5f5a;padding:0 12px 1px 0;white-space:nowrap;vertical-align:top;text-align:left}.doc .kv td{padding:0;text-align:left}.doc .a-right .kv{margin-left:auto}.doc .a-right .kv td{text-align:right}.doc .a-center .kv{margin:auto}
.doc .items{width:100%}.doc .items th,.doc .items td{padding:6px 7px;vertical-align:top;border-bottom:1px solid #dededa}.doc .items thead th{background:var(--accent);color:#fff;border-bottom:0;font-size:.92em}
.doc .items thead{display:table-header-group}.doc .items tr{break-inside:avoid}.doc .items .n{width:28px}.doc .items .desc{width:auto}.doc .num{text-align:right!important;white-space:nowrap;font-variant-numeric:tabular-nums}.doc small{color:#5f5f5a}
.doc.t-grid .items th,.doc.t-grid .items td{border:1px solid #bdbdb8}.doc.t-striped .items tbody tr:nth-child(even){background:#f5f5f3}
.doc .items.hsn thead th{background:none;color:var(--accent);border-bottom:1px solid var(--accent)}.doc .items.hsn th,.doc .items.hsn td{padding:3px 7px}
.doc .totals{width:100%}.doc .totals th{font-weight:400;padding:3px 7px}.doc .totals td{text-align:right;padding:3px 7px;font-variant-numeric:tabular-nums;white-space:nowrap}
.doc .totals .grand th,.doc .totals .grand td{font-weight:700;font-size:1.2em;color:var(--accent);border-top:2px solid var(--accent);padding-top:6px}
.doc .signimg{padding:4px 0}.doc hr{border:0;border-top:1.5px solid var(--accent);margin:0}.doc .b-words,.doc .b-totals,.doc .b-signature,.doc .b-seal,.doc .b-bank{break-inside:avoid}
.doc .ph{display:inline-flex;align-items:center;justify-content:center;min-width:90px;padding:0 12px;border:1px dashed #9a9a95;border-radius:4px;color:#6b6b67;font-size:11px}`}function ve(e){let t=[],n=13;for(let s of e)n+s.span>12&&(t.push([]),n=0),t.at(-1).push(s),n+=s.span;return t}function ke(e,t,n){let s=_(t,e.kind),a=ve(s.blocks).map(o=>{let r=o.map(i=>({b:i,span:i.span,html:V(i,e,n)}));return r.every(i=>!i.html)?"":(!r[0].html&&r[1]?.html&&r[1].b.align==="left"&&(r[1].span+=r[0].span,r.shift()),r.map(i=>`<div class="${we(i.b)}" style="grid-column:span ${i.span}">${i.html}</div>`).join(""))}).join("");return{css:`${Z(s)}.stamp{position:absolute;top:400px;left:0;right:0;text-align:center;font:700 72px Arial;color:rgba(190,30,30,.22);transform:rotate(-24deg)}.page{position:relative}`,html:`<div class="page"><div class="doc t-${s.table}">${a}</div>${e.cancelled?'<div class="stamp">CANCELLED</div>':""}</div>`}}var Se=(e,t,n)=>[...e.slice(0,n),t,...e.slice(n)];function Te(e,t,n){let s=e.findIndex(a=>a.id===t);return s<0?e:Se(e.filter(a=>a.id!==t),e[s],n>s?n-1:n)}export{le as HSN_STARTER,U as STATES,te as addDays,M as calcDocument,Z as documentCss,oe as filingDueDates,D as formatINR,T as formatRate,m as isoDate,ne as localToday,q as monthName,Te as moveBlock,J as parseDecimal,V as renderBlock,ke as renderBody,ge as sampleDocument,ce as searchHsn,y as splitDate,me as starterTemplates,B as stateName,A as stateTaxLabel,re as storagePath};
