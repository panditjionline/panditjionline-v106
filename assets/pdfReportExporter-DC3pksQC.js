const Kt=(t,n=Kt,e=n.f||(n.f=["assets/pdf-vendor-jspdf-DeTVSY1J.js","assets/vendor-react-DR07V_Ts.js"]))=>t.map(a=>e[a]);import{_ as Qt}from"./vendor-react-DR07V_Ts.js";import{a as Zt,v as nt,t as pt,w as ct,s as oi}from"./panchang-core-daV_6tNT.js";import"./boot-core-tSZF6JZc.js";import{translateVedicHindiToEnglish as yt}from"./vedicTranslatorEngine-DwKdxyvx.js";import{B as gt,k as tt}from"./index-B1uLev_j.js";import{P as ni,s as ri}from"./phalitDeduplicator-BGvyKkly.js";import{Q as te}from"./browser-BZ-Q3f7R.js";const N={saffron:"#FF6F00",saffronDeep:"#C2410C",saffronSoft:"#FFF3E0",templeGold:"#D4AF37",templeGoldDark:"#9A6B11",templeGoldSoft:"#FDF5DF",cosmicNavy:"#0F172A",cosmicNavySoft:"#1E293B",warmIvory:"#FFF9ED",pureIvory:"#FFFDF8",inkPrimary:"#1E293B",inkMuted:"#475569",emerald:"#047857",emeraldSoft:"#ECFDF5",crimson:"#B91C1C",crimsonSoft:"#FEF2F2",borderGold:"#D4AF37",borderMuted:"#E7D5AE"},F={website:"https://www.panditjionline.online",websiteDisplay:"www.panditjionline.online",youtube:gt.youtubeUrl,youtubeHandle:gt.youtubeHandle,whatsapp:`https://wa.me/${gt.whatsappNumber}?text=${encodeURIComponent("नमस्ते आचार्य पण्डित शशांक शर्मा जी, मैंने पण्डित जी ऑनलाइन की बृहत् जन्म कुंडली पुस्तक PDF डाउनलोड की है। कृपया मार्गदर्शन प्रदान करें।")}`,phoneDisplay:gt.displayPhone,founderHi:"आचार्य पण्डित शशांक शर्मा",locationHi:gt.location,email:gt.email},Ht="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="50%" stop-color="#D4AF37"/>
          <stop offset="100%" stop-color="#FF6F00"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="57" fill="#0F172A" stroke="url(#g)" stroke-width="5"/>
      <circle cx="60" cy="60" r="47" fill="none" stroke="#D4AF37" stroke-opacity="0.45" stroke-width="1.5"/>
      <text x="60" y="68" text-anchor="middle" fill="#FDE68A" font-size="46" font-weight="800" font-family="serif">ॐ</text>
    </svg>`);let Bt=null;async function di(){return tt.startsWith("data:image/")?tt:typeof window>"u"||typeof fetch!="function"?Ht:(Bt||(Bt=(async()=>{const t=["/pandit-shashank-sharma.jpg","/pandit-photo.jpg","/pwa-192x192.png","/apple-touch-icon.png"];for(const n of t)try{const e=new AbortController,a=window.setTimeout(()=>e.abort(),1600),i=await fetch(n,{signal:e.signal,cache:"force-cache"});if(window.clearTimeout(a),!i.ok)continue;const o=await i.blob(),d=await new Promise(p=>{const l=new FileReader;l.onloadend=()=>p(typeof l.result=="string"?l.result:""),l.onerror=()=>p(""),l.readAsDataURL(o)});if(d.startsWith("data:image/"))return d}catch{}return Ht})()),Bt)}function ee(t){return t&&(t.startsWith("data:image/")||t.startsWith("/"))?t:tt.length>0&&(tt.startsWith("data:image/")||typeof window<"u")?tt:Ht}function Ut(t,n,e=2){const a=ee(n),i=a.startsWith("data:")?"":` onerror="this.onerror=null;this.src='/pandit-photo.jpg';"`;return`
    <div style="width: ${t}px; height: ${t}px; border-radius: 50%; padding: ${e}px; background: linear-gradient(135deg, #FDE047 0%, ${N.templeGold} 52%, ${N.saffron} 100%); box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35); flex-shrink: 0; align-self: center; display: flex; align-items: center; justify-content: center; overflow: hidden; box-sizing: border-box;">
      <img src="${a}"${i} alt="पण्डित जी ऑनलाइन (Pandit Ji Online)" width="${t-e*2}" height="${t-e*2}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover; object-position: center; display: block; background: ${N.cosmicNavy};" />
    </div>
  `}function ht(t,n=68,e="#0F172A",a="#FFFFFF"){const i=(t||F.website).trim()||F.website,o=te.create(i,{errorCorrectionLevel:"M"}),d=o.modules.size,p=2,l=d+p*2,c=[];for(let g=0;g<d;g++)for(let u=0;u<d;u++)o.modules.get(g,u)&&c.push(`M${u+p} ${g+p}h1v1h-1z`);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l} ${l}" width="${n}" height="${n}" shape-rendering="crispEdges" role="img" aria-label="QR Code for ${E(i)}" style="width:${n}px;height:${n}px;display:block;margin:0 auto;"><rect width="${l}" height="${l}" fill="${a}"/><path d="${c.join("")}" fill="${e}"/></svg>`}let It=null;async function _t(t,n=N.cosmicNavy,e="#FFFFFF"){try{return await te.toDataURL(t,{errorCorrectionLevel:"M",margin:1,width:220,color:{dark:n,light:e}})}catch{const a=ht(t,220,n,e);return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(a)}`}}async function li(){return It||(It=(async()=>{const[t,n,e,a]=await Promise.all([_t(F.website,"#0F172A","#FFFDF8"),_t(F.youtube,"#0F172A","#FFFDF8"),_t(F.whatsapp,"#0F172A","#FFFDF8"),di()]);return{websiteQrDataUrl:t,youtubeQrDataUrl:n,whatsappQrDataUrl:e,appLogoDataUrl:a}})()),It}const si={after_charts_b:{slot:"after_charts_b",badgeHi:"PANDIT JI ONLINE • निःशुल्क वैदिक सेवाएँ",titleHi:"दैनिक दृक् गणित पंचांग, चौघड़िया एवं सटीक राशिफल — प्रतिदिन प्रातः",bodyHi:"तिथि, नक्षत्र, योग, करण, अभिजीत मुहूर्त, राहुकाल और चंद्र-आधारित दैनिक, साप्ताहिक व मासिक राशिफल अपने मोबाइल पर बिल्कुल निःशुल्क देखें।",highlightsHi:["दृक् गणित लाहिड़ी पंचांग","दैनिक/मासिक राशिफल","शुभ मुहूर्त व व्रत-त्योहार"],ctaHi:"QR स्कैन करें या विज़िट करें:",urlLabel:F.websiteDisplay,qrUrl:F.website,qrKey:"websiteQrDataUrl",accentColor:N.saffron},after_vargas_c:{slot:"after_vargas_c",badgeHi:"PANDIT JI ONLINE • पारिवारिक ज्योतिष मंच",titleHi:"निःशुल्क सम्पूर्ण जन्म कुंडली पुस्तक एवं 36 गुण विवाह मिलान",bodyHi:"परिवार के किसी भी सदस्य की वैदिक जन्म कुंडली, 16 षोडशवर्ग, मांगलिक परीक्षण और अष्टकूट 36 गुण विवाह मिलान कुछ ही सेकंड में तैयार करें।",highlightsHi:["निःशुल्क जन्म कुंडली पुस्तक","36 गुण अष्टकूट मिलान","भारत व विदेश टाइमज़ोन समर्थन"],ctaHi:"ऑनलाइन सेवा खोलें:",urlLabel:F.websiteDisplay,qrUrl:F.website,qrKey:"websiteQrDataUrl",accentColor:N.templeGoldDark},after_ashtakavarga_e:{slot:"after_ashtakavarga_e",badgeHi:"PANDIT JI ONLINE • डिजिटल सनातन मंदिर",titleHi:"डिजिटल मंदिर, आरती-चालीसा संग्रह एवं 108 रुद्राक्ष मंत्र जप",bodyHi:"अपने इष्टदेव की प्रतिदिन आरती, प्रामाणिक चालीसा, स्तोत्र पाठ और 108 मनकों वाला डिजिटल मंत्र जप काउंटर — घर या यात्रा में कहीं भी भक्ति का साथ।",highlightsHi:["डिजिटल आरती व दर्शन","108 रुद्राक्ष जप काउंटर","संपूर्ण चालीसा एवं स्तोत्र"],ctaHi:"डिजिटल मंदिर में प्रवेश करें:",urlLabel:F.websiteDisplay,qrUrl:F.website,qrKey:"websiteQrDataUrl",accentColor:N.saffron},after_gochar_g:{slot:"after_gochar_g",badgeHi:"PANDIT JI ONLINE OFFICIAL • वैदिक मंच एवं YOUTUBE",titleHi:"आचार्य पण्डित शशांक शर्मा से जुड़ें — लाइव पंचांग, गोचर एवं धर्म चैनल",bodyHi:"ग्रह गोचर विश्लेषण, प्रमुख व्रत-त्योहारों के सटीक मुहूर्त, वैदिक पूजन विधि और सरल ज्योतिष ज्ञान हेतु हमारी आधिकारिक वेबसाइट एवं चैनल से जुड़ें।",highlightsHi:["दैनिक पंचांग व व्रत विधि","ग्रह गोचर मार्गदर्शन","सरल सात्विक वैदिक उपाय"],ctaHi:"ऑनलाइन मंच स्कैन करें:",urlLabel:`${F.websiteDisplay} • YouTube: ${F.youtubeHandle}`,qrUrl:F.website,qrKey:"websiteQrDataUrl",accentColor:N.crimson},back_cover_i:{slot:"back_cover_i",badgeHi:"प्रामाणिक वैदिक परामर्श • PANDIT JI ONLINE",titleHi:"व्यक्तिगत कुंडली विश्लेषण, विवाह मिलान एवं वैदिक अनुष्ठान परामर्श",bodyHi:"यदि आप विवाह, संतान, व्यवसाय, सरकारी नौकरी, ग्रह-शांति पूजा या रत्न चयन पर प्रत्यक्ष ज्योतिषीय मार्गदर्शन चाहते हैं, तो आचार्य पण्डित शशांक शर्मा जी से सीधे संपर्क करें।",highlightsHi:[`सम्पर्क / WhatsApp: ${F.phoneDisplay}`,F.locationHi,F.websiteDisplay],ctaHi:"वेबसाइट / WhatsApp स्कैन करें:",urlLabel:F.websiteDisplay,qrUrl:F.website,qrKey:"websiteQrDataUrl",accentColor:N.saffron}};function E(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ie(t,n,e){if(e&&t!=="back_cover_i")return"";const a=si[t],i=ht(a.qrUrl||F.website,68,"#0F172A","#FFFFFF"),o=ht(F.website,62,"#0F172A","#FFFFFF"),d=Ut(42,n.appLogoDataUrl,2);return e&&t==="back_cover_i"?`
      <div class="book-banner-slot">
        <div class="book-banner" style="margin: 0; width: 100%; background: ${N.pureIvory}; border: 1.8px solid ${N.templeGold}; border-radius: 11px; padding: 12px 15px; display: flex; align-items: center; justify-content: space-between; gap: 14px;">
          <div style="display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0;">
            ${d}
            <div style="display: flex; flex-direction: column; justify-content: center; flex: 1; min-width: 0;">
              <div style="font-size: 8.8px; font-weight: 800; letter-spacing: 0; color: ${N.saffronDeep}; line-height: 1.3;">
                पण्डित जी ऑनलाइन (PANDIT JI ONLINE) • सत्यापित वैदिक जन्म पत्रिका
              </div>
              <div style="font-size: 11.5px; font-weight: 800; color: ${N.cosmicNavy}; margin-top: 2px; line-height: 1.3;">
                ${E(F.founderHi)} • ${E(F.locationHi)}
              </div>
              <div style="font-size: 9.2px; color: ${N.inkMuted}; margin-top: 3px; line-height: 1.45;">
                सम्पर्क / WhatsApp: <b style="color:${N.cosmicNavy};">${E(F.phoneDisplay)}</b> &nbsp;|&nbsp; वेबसाइट: <b style="color:${N.saffronDeep};">${E(F.websiteDisplay)}</b>
              </div>
            </div>
          </div>
          <div style="flex-shrink: 0; align-self: center; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; background: #ffffff; border: 1.2px solid ${N.templeGold}; border-radius: 8px; padding: 4px; width: 78px;">
            ${o}
            <div style="font-size: 6.8px; font-weight: 800; color: ${N.cosmicNavy}; margin-top: 3px; line-height: 1.2;">स्कैन करें</div>
          </div>
        </div>
      </div>
    `:`
    <div class="book-banner-slot">
      <div class="book-banner" style="margin: 0; width: 100%; background: linear-gradient(135deg, ${N.cosmicNavy} 0%, #17243D 72%, #241910 100%); border: 2px solid ${N.templeGold}; border-radius: 12px; padding: 12px 15px; color: ${N.warmIvory}; display: flex; align-items: center; justify-content: space-between; gap: 14px; box-shadow: 0 3px 12px rgba(15, 23, 42, 0.16);">
        <div style="display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0;">
          ${d}
          <div style="display: flex; flex-direction: column; justify-content: center; flex: 1; min-width: 0;">
            <div class="book-banner-badge" data-badge-bg="${a.accentColor}" style="display: inline-flex; align-items: center; justify-content: center; align-self: flex-start; min-height: 18px; padding: 2px 10px; line-height: 1.15; background: ${a.accentColor}; color: #FFFFFF; font-size: 8px; font-weight: 800; letter-spacing: 0; border-radius: 999px; margin-bottom: 5px; box-sizing: border-box; text-align: center;"><span class="book-banner-badge-text" style="display: inline-block; line-height: 1.15;">${E(a.badgeHi)}</span></div>
            <div style="font-size: 11.8px; font-weight: 800; color: #FDE68A; line-height: 1.35;">
              ${E(a.titleHi)}
            </div>
            <div style="font-size: 8.8px; color: #F1F5F9; line-height: 1.48; margin-top: 3px;">
              ${E(a.bodyHi)}
            </div>
            <div class="book-banner-pills" style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 6px;">
              ${a.highlightsHi.map(p=>`<span class="book-banner-pill" style="display: inline-flex; align-items: center; justify-content: center; font-size: 7.9px; font-weight: 700; line-height: 1.2; color: #FFF9ED; background: rgba(212, 175, 55, 0.18); border: 1px solid rgba(212, 175, 55, 0.55); padding: 4px 8px; border-radius: 4px; box-sizing: border-box; vertical-align: middle;">✦ ${E(p)}</span>`).join("")}
            </div>
            <div style="font-size: 8.2px; color: #FCD34D; margin-top: 5px; font-weight: 700; line-height: 1.3;">
              ${E(a.ctaHi)} <span style="color: #FFFFFF; font-variant-numeric: tabular-nums;">${E(a.urlLabel)}</span>
            </div>
          </div>
        </div>

        <div style="flex-shrink: 0; align-self: center; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #FFFFFF; border: 2px solid ${N.templeGold}; border-radius: 8px; padding: 5px; text-align: center; width: 84px;">
          ${i}
          <div style="font-size: 7px; font-weight: 800; color: ${N.cosmicNavy}; margin-top: 3px; line-height: 1.2;">स्कैन करें</div>
        </div>
      </div>
    </div>
  `}function pi(t,n){if(n)return ie("back_cover_i",t,!0);const e=Ut(54,t.appLogoDataUrl,2.5),a=ht(F.website,64,"#0F172A","#FFFFFF"),i=ht(F.whatsapp,64,"#064E3B","#FFFFFF");return`
    <div class="book-banner-slot">
      <div class="book-banner" style="margin: 0; width: 100%; background: linear-gradient(135deg, ${N.cosmicNavy} 0%, #16223A 65%, #2B170A 100%); border: 2px solid ${N.templeGold}; border-radius: 13px; padding: 15px 17px; color: ${N.warmIvory}; display: flex; align-items: center; justify-content: space-between; gap: 14px;">
        <div style="display: flex; align-items: center; gap: 13px; flex: 1; min-width: 0;">
          ${e}
          <div style="display: flex; flex-direction: column; justify-content: center; flex: 1; min-width: 0;">
            <div style="font-size: 8.6px; font-weight: 800; color: ${N.templeGold}; letter-spacing: 0; line-height: 1.3;">
              ॥ सही समय, सटीक ज्ञान — पण्डित जी ऑनलाइन की पहचान ॥
            </div>
            <div style="font-size: 13.5px; font-weight: 800; color: #FFFFFF; margin-top: 3px; line-height: 1.3;">
              ${E(F.founderHi)} • वैदिक ज्योतिष एवं पूजन परामर्श
            </div>
            <div style="font-size: 9px; color: #E2E8F0; line-height: 1.5; margin-top: 4px;">
              विवाह, करियर, संतान, व्यवसाय, ग्रह-शांति पूजा, रत्न-रुद्राक्ष चयन अथवा जन्म कुंडली के किसी भी विशेष प्रश्न पर प्रामाणिक शास्त्रीय परामर्श के लिए संपर्क करें।
            </div>
            <div style="margin-top: 7px; font-size: 8.8px; color: #FDE68A; line-height: 1.55;">
              <div><b>वेबसाइट:</b> ${E(F.websiteDisplay)} &nbsp;|&nbsp; <b>YouTube:</b> ${E(F.youtubeHandle)}</div>
              <div><b>फ़ोन / WhatsApp:</b> ${E(F.phoneDisplay)} &nbsp;|&nbsp; <b>स्थान:</b> ${E(F.locationHi)}</div>
            </div>
          </div>
        </div>

        <div style="display: flex; align-items: center; justify-content: center; gap: 8px; flex-shrink: 0; align-self: center;">
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; background: #FFFFFF; border: 1.8px solid ${N.templeGold}; border-radius: 8px; padding: 4px; text-align: center; width: 78px;">
            ${a}
            <div style="font-size: 7px; font-weight: 800; color: ${N.cosmicNavy}; margin-top: 3px; line-height: 1.2;">वेबसाइट खोलें</div>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; background: #FFFFFF; border: 1.8px solid #10B981; border-radius: 8px; padding: 4px; text-align: center; width: 78px;">
            ${i}
            <div style="font-size: 7px; font-weight: 800; color: #047857; margin-top: 3px; line-height: 1.2;">WhatsApp परामर्श</div>
          </div>
        </div>
      </div>
    </div>
  `}function ae(t){const n=String(t||"").trim();if(!n)return"—";const e=n.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);if(e)return`${e[3].padStart(2,"0")}-${e[2].padStart(2,"0")}-${e[1]}`;const a=n.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);return a?`${a[1].padStart(2,"0")}-${a[2].padStart(2,"0")}-${a[3]}`:n}function oe(t,n){const e=String(t??"").normalize("NFC").replace(/\s+/g," ").trim();return e?e.split(" ").map(a=>a.replace(/(^|[-'/])([A-Za-z])([A-Za-z]*)/g,(i,o,d,p)=>`${o}${d.toUpperCase()}${p.toLowerCase()}`)).join(" "):n}function ci(t){return String(t??"").normalize("NFC").replace(/\$([^$]+)\$/g,"$1").replace(/\^?\{\\circ\}|\^\\circ|\\circ|\\degree|\\deg\b|º|˚/g,"°").replace(/\^?\{\\prime\\prime\}|\\prime\\prime|″|”|“/g,'"').replace(/\^?\{\\prime\}|\\prime|′|’|‘|`/g,"'").replace(/(\d{1,3})\s*°\s*(\d{1,2})\s*'\s*(\d{1,2})\s*"/g,`$1° $2' $3"`).replace(/(\d{1,3})\s*°\s*(\d{1,2})\s*'/g,"$1° $2'").replace(/[^\d°'"\s.:-]/g,"").replace(/\s+/g," ").trim()}function L(t){return String(t??"").normalize("NFC").replace(/परिहार\s+परिहार/gu,"परिहार").replace(/ॐ\s*(?:केम्|स्?त्रां\s*स्?त्रीं\s*स्?त्रौं\s*सः|स्रां\s*स्रीं\s*स्रौं\s*सः)\s*केतवे\s*नमः/gu,"ॐ कें केतवे नमः")}const T="'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', 'Kohinoor Devanagari', 'Noto Sans', Arial, sans-serif",gi="'Noto Sans', 'Segoe UI', 'Liberation Sans', Arial, sans-serif";function ne(t,n){const e=String(t||"").split(" ")[0].normalize("NFC").trim(),a=e==="कन्"||e==="कन्."?"कन्या":e,i=ci(n);return`<div class="pj-h2c-no-lift" style="font-family: ${T}; font-synthesis: none; font-weight: 700; font-size: 9.2px; line-height: 1.46; letter-spacing: 0; font-variant-ligatures: normal; direction: ltr; unicode-bidi: isolate; overflow: visible;">${r(a)}</div><div class="pj-h2c-no-lift milan-dms-num" style="font-family: ${gi}; font-synthesis: none; font-weight: 700; font-size: 8.0px; line-height: 1.36; margin-top: 1px; font-variant-numeric: tabular-nums; letter-spacing: 0; white-space: nowrap; direction: ltr; unicode-bidi: isolate; overflow: visible;">(${r(i)})</div>`}function hi(t,n,e){const a=[1,4,7,8,12],i=[],o=[],d=(p,l,c,g)=>{const u=l.planets.find(v=>v.id==="mars"),b=l.planets.find(v=>v.id==="saturn");if(u&&b&&(u.rashiNumber===b.rashiNumber||u.houseInLagna===b.houseInLagna)){const v=b.rashiNumber===1||b.isDebilitated||b.dignity.includes("नीच"),y=u.rashiName.split(" ")[0].normalize("NFC").trim(),S=nt(u.houseInLagna);i.push(v?`${p} की कुंडली के ${S} (${y} राशि) में मंगल एवं नीचस्थ शनि की युति है`:`${p} की कुंडली के ${S} (${y} राशि) में मंगल एवं शनि की युति है`);return}g&&a.includes(c)&&o.push(`${p} की कुंडली के संवेदनशील ${nt(c)} में मंगल स्थित है`)};return d("वर",t,e.boyMarsHouseLagna,e.boyRawManglik),d("वधू",n,e.girlMarsHouseLagna,e.girlRawManglik),i.length>0?{page5Note:`शास्त्रोक्त परिहार के बावजूद ${i.join(" तथा ")}, जिससे कभी-कभी अधीरता, हठ या त्वरित प्रतिक्रिया की प्रवृत्ति उभर सकती है — अतः वैदिक उपायों के साथ दांपत्य में धैर्य, शांत संवाद एवं क्रोध प्रबंधन (Anger Management) का अभ्यास विशेष लाभकारी रहेगा।`,page6RemedyNote:"व्यावहारिक दांपत्य अनुशासन (मंगल-शनि संतुलन): वैदिक उपायों के साथ-साथ मतभेद के समय धैर्य, शांत एवं विनम्र संवाद तथा क्रोध प्रबंधन अपनाएं; मंगलवार-शनिवार को हनुमान चालीसा पाठ मानसिक संयम बढ़ाता है।"}:o.length>0?{page5Note:`शास्त्रोक्त परिहार से मांगलिक दोष शांत है, तथापि ${o.join(" एवं ")} — इसलिए वैदिक उपायों के साथ आपसी धैर्य, शांत संवाद और क्रोध नियंत्रण बनाए रखना गृहस्थ सुख को और सुदृढ़ करेगा।`,page6RemedyNote:"व्यावहारिक मांगलिक संतुलन: परिहार के उपरांत भी संवेदनशील भाव के मंगल की ऊर्जा को सकारात्मक रखने हेतु धैर्य, शांत संवाद व क्रोध प्रबंधन का नियमित अभ्यास करें।"}:{page5Note:null,page6RemedyNote:null}}function re(t,n){const e=String(t||"").split(" ")[0].normalize("NFC").trim(),a=e==="कन्"||e==="कन्."?"कन्या":e,i=String(n||"").normalize("NFC").trim(),o=i.match(/^([^(]+?)\s*(\([^)]+\))$/),d=o?`<span style="display:inline-block; font-weight:700; letter-spacing:0; margin-left:3px;">${r(o[1].trim())}</span><span style="display:inline-block; font-weight:700; letter-spacing:0; margin-left:2.5px;">${r(o[2].trim())}</span>`:`<span style="display:inline-block; font-weight:700; letter-spacing:0; margin-left:3px;">${r(i)}</span>`;return`<div class="pj-h2c-no-lift" style="font-weight:800; font-size:8.2px; line-height:1.38; letter-spacing:0; overflow:visible; white-space:nowrap; direction:ltr; unicode-bidi:isolate;">${r(a)}</div><div class="pj-h2c-no-lift" style="font-size:7.65px; line-height:1.38; letter-spacing:0; margin-top:1.5px; white-space:nowrap; direction:ltr; unicode-bidi:isolate;"><span style="display:inline-block; margin-right:1.5px;">(</span><span style="display:inline-block; letter-spacing:0;">स्वामी:</span>${d}<span style="display:inline-block; margin-left:1.5px;">)</span></div>`}const de={सूर्य:{friends:["चन्द्र","चंद्र","मंगल","गुरु"],neutral:["बुध"],enemies:["शुक्र","शनि","राहु","केतु"]},चन्द्र:{friends:["सूर्य","बुध"],neutral:["मंगल","गुरु","शुक्र","शनि"],enemies:["राहु","केतु"]},चंद्र:{friends:["सूर्य","बुध"],neutral:["मंगल","गुरु","शुक्र","शनि"],enemies:["राहु","केतु"]},मंगल:{friends:["सूर्य","चन्द्र","चंद्र","गुरु"],neutral:["शुक्र","शनि"],enemies:["बुध","राहु","केतु"]},बुध:{friends:["सूर्य","शुक्र","राहु"],neutral:["मंगल","गुरु","शनि"],enemies:["चन्द्र","चंद्र","केतु"]},गुरु:{friends:["सूर्य","चन्द्र","चंद्र","मंगल"],neutral:["शनि","केतु"],enemies:["बुध","शुक्र","राहु"]},शुक्र:{friends:["बुध","शनि","राहु"],neutral:["मंगल","गुरु"],enemies:["सूर्य","चन्द्र","चंद्र","केतु"]},शनि:{friends:["बुध","शुक्र","राहु"],neutral:["गुरु"],enemies:["सूर्य","चन्द्र","चंद्र","मंगल","केतु"]},राहु:{friends:["बुध","शुक्र","शनि"],neutral:["गुरु"],enemies:["सूर्य","चन्द्र","चंद्र","मंगल"]},केतु:{friends:["मंगल","गुरु"],neutral:["बुध","शुक्र","शनि"],enemies:["सूर्य","चन्द्र","चंद्र"]}},le={1:"मंगल",2:"शुक्र",3:"बुध",4:"चन्द्र",5:"सूर्य",6:"बुध",7:"शुक्र",8:"मंगल",9:"गुरु",10:"शनि",11:"शनि",12:"गुरु"},xi={1:"mars",2:"venus",3:"mercury",4:"moon",5:"sun",6:"mercury",7:"venus",8:"mars",9:"jupiter",10:"saturn",11:"saturn",12:"jupiter"},bi=["केतु","शुक्र","सूर्य","चन्द्र","मंगल","राहु","गुरु","शनि","बुध"];function xt(t){const n=String(t||"गुरु").split(" ")[0].trim();return n==="चंद्र"?"चन्द्र":n}function vt(t,n){const e=xt(t),a=xt(n);if(e===a)return{relation:"स्वग्रह / एक ही स्वामी (अति उत्तम मित्र)",color:"#047857",harmonyNote:"दोनों राशियों/ग्रहों का स्वामी एक ही होने से पूर्ण वैचारिक एवं आत्मिक एकरूपता।",score:2};const i=de[e],o=de[a],d=i?.friends.includes(a)?1:i?.enemies.includes(a)?-1:0,p=o?.friends.includes(e)?1:o?.enemies.includes(e)?-1:0,l=d+p;return l>=2?{relation:"नैसर्गिक मित्र (Natural Friends — परस्पर मित्र)",color:"#047857",harmonyNote:"परस्पर घनिष्ठ नैसर्गिक मित्रता — दांपत्य में सहज प्रेम, सम्मान व सहयोग।",score:l}:l===1?{relation:"मित्र + सम (Mitra — शुभ समन्वय)",color:"#047857",harmonyNote:"एक पक्ष मित्र व दूसरा सम होने से गृहस्थ जीवन में उत्तम सामंजस्य।",score:l}:l===0?{relation:"सम भाव (Neutral — संतुलित संबंध)",color:"#b45309",harmonyNote:"मध्यम/सम संबंध — आपसी संवाद एवं समझदारी से सुखद निर्वाह।",score:l}:{relation:"वैचारिक भिन्नता (शांति उपाय कल्पनीय)",color:"#be123c",harmonyNote:"स्वाभाविक दृष्टिकोण में अंतर — धैर्य एवं इष्ट आराधना से सामंजस्य स्थापित करें।",score:l}}function Pt(t,n){const e=String(t||"").trim();return e?e.includes(n)?e:`${e} ${n}`:n}function se(t,n){const e=t.navamsaChart?.[0],a=e?.rashiNumber||t.panchang.lagnaNumber||1,i=e?.rashiName||t.phase1Astronomy?.shodashavarga?.find(d=>d.spec.id==="D9")?.ascendantRashiNameHi||n,o=le[a]||"गुरु";return{rashiName:i,rashiNumber:a,lordHi:o}}function pe(t){const n=oi.findIndex(e=>e===t||t.includes(e.split(" ")[0]));return bi[(n>=0?n:0)%9]}function ce(t,n){const e=ct(t.id,n),a=`font-family: ${T}; font-synthesis: none; font-size: 7.45px; line-height: 1.4; letter-spacing: 0; font-variant-ligatures: normal; unicode-bidi: isolate; margin-top: 1.5px;`;if(e.isDebilitated&&e.isCancelled)return`<div class="pj-h2c-no-lift" style="${a} color:#047857; font-weight:700;">अवस्था: नीचभंग युक्त (सबल)</div>`;if(e.isDebilitated)return`<div class="pj-h2c-no-lift" style="${a} color:#be123c; font-weight:700;">अवस्था: नीचस्थ (उपाय अपेक्षित)</div>`;const i=L(t.dignity).replace(/\([^)]*[A-Za-z][^)]*\)/g,"").trim()||"सम राशि";return t.isExalted||i.includes("स्वगृही")?`<div class="pj-h2c-no-lift" style="${a} color:#047857; font-weight:700;">अवस्था: ${r(i)}</div>`:`<div class="pj-h2c-no-lift" style="${a} color:#475569; font-weight:600;">अवस्था: ${r(i)}</div>`}function wt(t,n){if(!t)return"संतुलित";const e=ct(t.id,n);return e.isDebilitated&&e.isCancelled?"नीचभंग युक्त (सबल)":e.isDebilitated?"नीचस्थ (उपाय अपेक्षित)":t.isExalted?"उच्चस्थ (अति बली)":t.dignity.includes("स्वगृही")?"स्वगृही (बली)":t.dignity.includes("मित्र")?"मित्र राशि में शुभ":"मध्यम/सम बल"}function Q(t,n){const e=t.lagnaChart?.[n-1],a=e?.rashiNumber||(t.panchang.lagnaNumber+n-2)%12+1,i=e?.rashiName?.split(" ")[0]||"मेष",o=le[a]||"गुरु",d=xi[a]||"jupiter",p=t.planets.find(b=>b.id===d),l=p?ct(p.id,t):{isDebilitated:!1,isCancelled:!1},c=p?[1,2,4,5,7,9,10,11].includes(p.houseInLagna):!1,g=!!(p&&(p.isExalted||p.dignity.includes("स्वगृही")||p.dignity.includes("मित्र")||l.isCancelled||c)&&!(l.isDebilitated&&!l.isCancelled)),u=p?`${o} (${nt(p.houseInLagna)}, ${wt(p,t)})`:`${o}`;return{rashiName:i,lordHi:o,lordPlanet:p,isStrong:g,label:u}}function fi(t,n){const e=new Date().getFullYear(),a=h=>{const m=h.mahadashas||[],$=m.filter(z=>z.endYear>=e&&z.startYear<=e+12);if($.length>0)return $.slice(0,2);const j=m.find(z=>z.isCurrent);return j?[j]:m.slice(0,2)},i=(h,m)=>{const $=xt(h.planet),j=m.planets.find(_=>xt(_.hindiName)===$);let z=0;if(["गुरु","शुक्र","बुध","चन्द्र"].includes($)&&(z+=2),j){const _=ct(j.id,m);(j.isExalted||j.dignity.includes("स्वगृही")||_.isCancelled)&&(z+=2),[1,2,4,5,7,9,10,11].includes(j.houseInLagna)&&(z+=2),_.isDebilitated&&!_.isCancelled&&(z-=2)}return z},o=a(t),d=a(n),p=t.mahadashas.find(h=>h.isCurrent)||o[0],l=n.mahadashas.find(h=>h.isCurrent)||d[0],c=o.find(h=>h!==p),g=d.find(h=>h!==l),u=p?i(p,t):1,b=l?i(l,n):1,v=c?i(c,t):-1,y=g?i(g,n):-1,S=p?`${p.planet.split(" ")[0]}${p.currentAntardasha?`–${p.currentAntardasha.split(" ")[0]}`:""} (${Math.floor(p.startYear)}–${Math.floor(p.endYear)})`:"शुभ महादशा",D=l?`${l.planet.split(" ")[0]}${l.currentAntardasha?`–${l.currentAntardasha.split(" ")[0]}`:""} (${Math.floor(l.startYear)}–${Math.floor(l.endYear)})`:"शुभ महादशा",k=u+b,f=Math.min(c?Math.ceil(c.startYear):e+3,g?Math.ceil(g.startYear):e+3);if(k>=5){const h=Math.min(Math.max(e+4,Math.floor(Math.min(p?.endYear||e+5,l?.endYear||e+5))),e+6);return{windowText:`${e}–${h} (तत्काल प्रभाव से शुभ स्वर्ण काल)`,detailText:`वर की वर्तमान ${S} तथा वधू की ${D} दोनों सकारात्मक हैं — वर्तमान एवं आगामी १–४ वर्षों में ही करियर, गृहस्थ स्थायित्व व भाग्योदय की स्पष्ट गति दिखेगी।`}}if(v>u||y>b){const h=Math.max(e+1,Math.min(f,e+4)),m=h+4,$=c&&v>u?`वर की आगामी ${c.planet.split(" ")[0]} महादशा (${Math.ceil(c.startYear)} से)`:g?`वधू की आगामी ${g.planet.split(" ")[0]} महादशा (${Math.ceil(g.startYear)} से)`:`${h} से आगामी अंतरदशा`;return{windowText:`${h}–${m} (दशा परिवर्तन उपरांत विशेष भाग्योदय)`,detailText:`वर्तमान में वर (${S}) व वधू (${D}) की दशाएं नींव तैयार कर रही हैं; ${$} प्रारंभ होते ही आर्थिक उन्नति, संतान सुख व गृहस्थ समृद्धि में तीव्र उछाल आएगा।`}}const w=e+1,x=e+5;return{windowText:`${w}–${x} (क्रमिक उन्नति व स्थिर भाग्योदय)`,detailText:`वर की ${S} एवं वधू की ${D} में शुभ अंतरदशाओं (गुरु/शुक्र/बुध) के संयोग से विवाह के १२–१८ माह बाद से निरंतर प्रगति, गृह-वाहन सुख व पारिवारिक स्थायित्व प्राप्त होगा।`}}function ge(t){const n=oe(t.boyName,"वर"),e=oe(t.girlName,"वधू"),a=t.boyKundali||Zt(n,t.boyDob||"1996-03-10",t.boyTime||"10:55",t.boyPlace||"रुद्रपुर, उत्तराखण्ड"),i=t.girlKundali||Zt(e,t.girlDob||"1998-11-15",t.girlTime||"14:15",t.girlPlace||"रुद्रपुर, उत्तराखण्ड"),o=t.deepMatchInsights,d=se(a,t.boyRashi),p=se(i,t.girlRashi),l=`वर: <b style="color:#7c2d12;">${r(n)}</b> (${r(t.boyRashi)}) &nbsp;&bull;&nbsp; वधू: <b style="color:#7c2d12;">${r(e)}</b> (${r(t.girlRashi)})`,c=t.koots[0],g=t.koots[1],u=t.koots[2],b=t.koots[3],v=t.koots.find(s=>s.hindiName.includes("मैत्री")||s.name.includes("Maitri"))||t.koots[4],y=t.koots.find(s=>s.hindiName.includes("गण")||s.name.includes("Gana"))||t.koots[5],S=t.koots.find(s=>s.hindiName.includes("भकूट")||s.name.includes("Bhakoot"))||t.koots[6],D=t.koots.find(s=>s.hindiName.includes("नाड़ी")||s.name.includes("Nadi"))||t.koots[7],k=c?.obtainedPoints??0,f=g?.obtainedPoints??0,w=u?.obtainedPoints??0,x=b?.obtainedPoints??0,h=v?.obtainedPoints??0,m=y?.obtainedPoints??0,$=S?.obtainedPoints??0,j=D?.obtainedPoints??0,z=j===0,_=$===0,X=m<5,et=t.boyRashi===t.girlRashi&&t.boyNakshatra!==t.girlNakshatra,it=t.boyNakshatra===t.girlNakshatra&&t.boyPada!==t.girlPada,W=z&&(et||it),J=xt(t.boyRashiLord)===xt(t.girlRashiLord)||h>=4,kt=vt(t.boyRashiLord,t.girlRashiLord),K=vt(a.panchang.lagnaLord,i.panchang.lagnaLord),Y=vt(d.lordHi,p.lordHi),at=pe(t.boyNakshatra),q=pe(t.girlNakshatra),P=vt(at,q),ot=t.manglikStatus.boyManglik?"#be123c":t.manglikStatus.boyRawManglik?"#b45309":"#047857",Ft=t.manglikStatus.girlManglik?"#be123c":t.manglikStatus.girlRawManglik?"#b45309":"#047857",St=t.manglikStatus.boyMarsHouseVenus??t.manglikStatus.boyMarsHouseMoon,U=t.manglikStatus.girlMarsHouseVenus??t.manglikStatus.girlMarsHouseMoon,V=Pt(y?.boyValue,"गण"),G=Pt(y?.girlValue,"गण"),I=Pt(D?.boyValue,"नाड़ी"),Nt=Pt(D?.girlValue,"नाड़ी"),Z=`
    ${rt("बृहत् ३६ गुण मिलान एवं वैदिक विवाह मेलापक महा-पत्रिका (7-Page Report)","दृक् गणित, लाहिड़ी चित्रापक्ष अयनांश एवं बृहत् पाराशर होरा शास्त्र पर आधारित",l)}

    <div style="background: linear-gradient(90deg, #fff6e0 0%, #fde8bf 100%); border: 2px solid #b45309; border-radius: 6px; padding: 5px 10px 6px 10px; margin-bottom: 5px; width: 100%; box-sizing: border-box;">
      <table style="width: 100%; table-layout: fixed; border-collapse: collapse;">
        <tr>
          <td style="width: 72%; vertical-align: middle; text-align: left; padding-right: 10px;">
            <div style="font-size: 8.6px; color: #9a3412; font-weight: 800; letter-spacing: 0.3px;">अष्टकूट ३६ गुण मिलान सर्वोच्च निर्णय (Overall Matchmaking Verdict)</div>
            <div style="font-size: 12.2px; font-weight: 900; color: #7c2d12; margin-top: 1.5px; line-height: 1.25;">
              ${r(t.overallVerdict)} &bull; <span style="color: #047857;">${t.compatibilityPercentage}% वैवाहिक अनुकूलता</span>
            </div>
            <div style="font-size: 8.1px; color: #1e293b; margin-top: 2px; line-height: 1.3;">
              ${r(t.verdictDescription)}
            </div>
          </td>
          <td style="width: 28%; vertical-align: middle; text-align: right;">
            <div style="background: #fffdf9; border: 2px solid #b45309; border-radius: 6px; padding: 4px 7px 6px 7px; text-align: center;">
              <div style="font-size: 16.5px; font-weight: 900; color: #7c2d12; line-height: 1.12;">${t.totalScore} / 36</div>
              <div style="font-size: 8px; color: #047857; font-weight: 800; margin-top: 1.5px;">प्राप्त अष्टकूट गुण (${t.compatibilityPercentage}%)</div>
              <div style="font-size: 7.4px; color: #334155; margin-top: 1px;">शास्त्रोक्त न्यूनतम मानक: 18 गुण</div>
            </div>
          </td>
        </tr>
      </table>
    </div>

    ${B("१. वर एवं वधू का संपूर्ण जन्म पंचांग व ज्योतिषीय विवरण (Groom & Bride Astro Profile)","पृष्ठ १ : मुख्य विवरण")}
    <div style="display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; align-items: stretch; width: 100%; margin-bottom: 5px; box-sizing: border-box;">
      <div style="min-width: 0; width: 100%; height: 100%; background: #fffdf9; border: 1.5px solid #d97706; border-radius: 6px; padding: 5px 9px 6px 9px; box-sizing: border-box; display: flex; flex-direction: column;">
        <div style="font-size: 9.4px; font-weight: 900; color: #7c2d12; border-bottom: 1px solid #d97706; padding-bottom: 3px; margin-bottom: 3.5px;">
          वर पत्रिका विवरण (Groom): ${r(n)}
        </div>
        <table style="width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 7.9px; font-family: 'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', sans-serif;">
          <colgroup>
            <col style="width: 40%;" />
            <col style="width: 60%;" />
          </colgroup>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">जन्म तिथि व समय:</td><td style="padding: 1.3px 0; color: #1e293b; font-variant-numeric: tabular-nums; vertical-align: top;">${r(ae(t.boyDob||a.input.formattedDob))} &bull; ${r(t.boyTime||a.input.formattedTime)}</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">जन्म स्थान:</td><td style="padding: 1.3px 0; color: #1e293b; vertical-align: top;">${r(t.boyPlace||a.input.birthPlace)}</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">जन्म लग्न व स्वामी:</td><td style="padding: 1.3px 0; color: #047857; font-weight: 700; vertical-align: top;">${r(t.boyLagna)} (${r(a.panchang.lagnaLord)})</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">चन्द्र राशि व राशिपति:</td><td style="padding: 1.3px 0; color: #7c2d12; font-weight: 700; vertical-align: top;">${r(t.boyRashi)} (${r(t.boyRashiLord)})</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">जन्म नक्षत्र व चरण:</td><td style="padding: 1.3px 0; color: #1e293b; vertical-align: top;">${r(t.boyNakshatra)} (चरण ${t.boyPada})</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">वर्ण / वश्य / योनि:</td><td style="padding: 1.3px 0; color: #334155; vertical-align: top;">${r(c?.boyValue)} / ${r(g?.boyValue)} / ${r(b?.boyValue)}</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">गण एवं नाड़ी:</td><td style="padding: 1.3px 0; color: #7c2d12; font-weight: 600; vertical-align: top;">${r(V)} &bull; ${r(I)}</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">मांगलिक विचार:</td><td class="pj-h2c-no-lift" style="padding: 1.3px 0; color: ${ot}; font-weight: 700; line-height: 1.24; vertical-align: top;">${r(L(t.manglikStatus.boySeverity))} <span style="color:#475569;font-weight:600;">(लग्न से ${nt(t.manglikStatus.boyMarsHouseLagna)})</span></td></tr>
        </table>
      </div>
      <div style="min-width: 0; width: 100%; height: 100%; background: #fffdf9; border: 1.5px solid #d97706; border-radius: 6px; padding: 5px 9px 6px 9px; box-sizing: border-box; display: flex; flex-direction: column;">
        <div style="font-size: 9.4px; font-weight: 800; color: #7c2d12; border-bottom: 1px solid #d97706; padding-bottom: 3px; margin-bottom: 3.5px;">
          वधू पत्रिका विवरण (Bride): ${r(e)}
        </div>
        <table style="width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 7.9px; font-family: 'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', sans-serif;">
          <colgroup>
            <col style="width: 40%;" />
            <col style="width: 60%;" />
          </colgroup>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">जन्म तिथि व समय:</td><td style="padding: 1.3px 0; color: #1e293b; font-variant-numeric: tabular-nums; vertical-align: top;">${r(ae(t.girlDob||i.input.formattedDob))} &bull; ${r(t.girlTime||i.input.formattedTime)}</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">जन्म स्थान:</td><td style="padding: 1.3px 0; color: #1e293b; vertical-align: top;">${r(t.girlPlace||i.input.birthPlace)}</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">जन्म लग्न व स्वामी:</td><td style="padding: 1.3px 0; color: #047857; font-weight: 700; vertical-align: top;">${r(t.girlLagna)} (${r(i.panchang.lagnaLord)})</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">चन्द्र राशि व राशिपति:</td><td style="padding: 1.3px 0; color: #7c2d12; font-weight: 700; vertical-align: top;">${r(t.girlRashi)} (${r(t.girlRashiLord)})</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">जन्म नक्षत्र व चरण:</td><td style="padding: 1.3px 0; color: #1e293b; vertical-align: top;">${r(t.girlNakshatra)} (चरण ${t.girlPada})</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">वर्ण / वश्य / योनि:</td><td style="padding: 1.3px 0; color: #334155; vertical-align: top;">${r(c?.girlValue)} / ${r(g?.girlValue)} / ${r(b?.girlValue)}</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">गण एवं नाड़ी:</td><td style="padding: 1.3px 0; color: #7c2d12; font-weight: 600; vertical-align: top;">${r(G)} &bull; ${r(Nt)}</td></tr>
          <tr><td style="padding: 1.3px 4px 1.3px 0; color: #9a3412; font-weight: 700; vertical-align: top;">मांगलिक विचार:</td><td class="pj-h2c-no-lift" style="padding: 1.3px 0; color: ${Ft}; font-weight: 700; line-height: 1.24; vertical-align: top;">${r(L(t.manglikStatus.girlSeverity))} <span style="color:#475569;font-weight:600;">(लग्न से ${nt(t.manglikStatus.girlMarsHouseLagna)})</span></td></tr>
        </table>
      </div>
    </div>

    ${B("२. वर एवं वधू की लग्न (D-1) एवं नवमांश (D-9) कुंडली चक्र","स्पष्ट 2×2 उत्तर भारतीय हीरक शैली")}
    <table style="width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 8px 6px; margin: 2px 0 4px 0; box-sizing: border-box;">
      <tr>
        <td style="width: 50%; padding: 0; vertical-align: top;">
          ${Tt(a.lagnaChart,"वर लग्न (D-1)",`${n} (${t.boyLagna})`,154)}
        </td>
        <td style="width: 50%; padding: 0; vertical-align: top;">
          ${Tt(a.navamsaChart,"वर नवमांश (D-9)",`नवांश लग्न: ${d.rashiName}`,154)}
        </td>
      </tr>
      <tr>
        <td style="width: 50%; padding: 0; vertical-align: top;">
          ${Tt(i.lagnaChart,"वधू लग्न (D-1)",`${e} (${t.girlLagna})`,154)}
        </td>
        <td style="width: 50%; padding: 0; vertical-align: top;">
          ${Tt(i.navamsaChart,"वधू नवमांश (D-9)",`नवांश लग्न: ${p.rashiName}`,154)}
        </td>
      </tr>
    </table>

    ${B("३. मेलापक महा-पत्रिका कार्यकारी सारांश (Executive Matchmaking Summary)","शास्त्रोक्त निष्कर्ष")}
    <div style="background: #fef8ec; border: 1.5px solid #b45309; border-radius: 6px; padding: 5px 10px 7px 10px; font-size: 8px; color: #1e293b; line-height: 1.38;">
      <div><b style="color: #7c2d12;">&bull; अष्टकूट गुण एवं अनुकूलता:</b> कुल ३६ गुणों में से <b style="color:#047857;">${t.totalScore} गुण (${t.compatibilityPercentage}% — ${r(t.overallVerdict)})</b> प्राप्त हैं। ${r(t.planetaryHarmony.rashiLordRelation)}।</div>
      <div class="pj-h2c-no-lift" style="margin-top: 3px;"><b style="color: #7c2d12;">&bull; मांगलिक (कुज) व परिहार निर्णय:</b> ${r((()=>{const s=L(t.manglikStatus.boySeverity||"").split("(")[0].trim(),R=L(t.manglikStatus.girlSeverity||"").split("(")[0].trim();return t.manglikStatus.manglikMatch?`वर (${s||"संतुलित"}) व वधू (${R||"संतुलित"}) का मांगलिक समन्वय शास्त्रसम्मत एवं अनुकूल है (विस्तृत प्रमाण पृष्ठ ५ पर देखें)।`:`वर (${s||"विचारणीय"}) व वधू (${R||"विचारणीय"}) में मांगलिक अंतर है — शास्त्रोक्त परिहार व मंगल शांति अनुशंसित है (विस्तृत प्रमाण पृष्ठ ५ पर देखें)।`})())}</div>
    </div>
  `,$e=t.koots.map((s,R)=>{const M=s.status==="favorable"?"शुभ / उत्तम":s.status==="moderate"?"मध्यम / परिहार्य":"दोष / विचारणीय",A=s.status==="favorable"?"#047857":s.status==="moderate"?"#b45309":"#be123c",Et=s.status==="favorable"?"#ecfdf5":s.status==="moderate"?"#fffbeb":"#fff1f2",ut=s.hindiName?s.hindiName.replace(/^\d+\.\s*/,`${R+1}. `):`${R+1}. ${s.name}`;return`
        <tr style="background: ${R%2===0?"#fffdf9":"#fef7e6"};">
          <td style="padding: 5px 7px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800; font-size: 8.8px; line-height: 1.34; width: 18%; vertical-align: middle;">
            ${r(ut)}<br/>
            <span style="font-size: 7.7px; color: #475569; font-weight: 600;">${r(s.meaning)}</span>
          </td>
          <td style="padding: 5px 7px; border: 1px solid #d97706; color: #1e293b; font-weight: 700; font-size: 8.6px; line-height: 1.34; width: 12%; vertical-align: middle;">${r(s.boyValue)}</td>
          <td style="padding: 5px 7px; border: 1px solid #d97706; color: #9a3412; font-weight: 700; font-size: 8.6px; line-height: 1.34; width: 12%; vertical-align: middle;">${r(s.girlValue)}</td>
          <td style="padding: 5px 6px; border: 1px solid #d97706; color: #334155; text-align: center; font-weight: 700; font-size: 8.8px; width: 7.5%; vertical-align: middle;">${s.maxPoints}</td>
          <td style="padding: 5px 6px; border: 1px solid #d97706; color: #7c2d12; text-align: center; font-weight: 900; font-size: 9.6px; width: 7.5%; vertical-align: middle;">${s.obtainedPoints}</td>
          <td style="padding: 5px 4px; border: 1px solid #d97706; text-align: center; width: 13%; vertical-align: middle;">
            <span class="milan-status-pill pj-h2c-no-lift" style="display: inline-flex; align-items: center; justify-content: center; line-height: 1.15; vertical-align: middle; background: ${Et}; border: 1px solid ${A}; color: ${A}; border-radius: 4px; padding: 3.5px 6px; font-size: 7.6px; font-weight: 800; white-space: nowrap; box-sizing: border-box;">${r(M)}</span>
          </td>
          <td style="padding: 5px 7px; border: 1px solid #d97706; color: #1e293b; font-size: 8.3px; line-height: 1.34; width: 30%; vertical-align: middle;">
            ${r(s.verdict)}
            ${s.remedy?`<div style="color:#9a3412;font-size:7.8px;margin-top:2px;"><b>उपाय:</b> ${r(s.remedy)}</div>`:""}
          </td>
        </tr>
      `}).join(""),ke=`
    ${rt("अष्टकूट ३६ गुणों की प्रमाणिक गणना एवं शास्त्रोक्त फल सारणी","पृष्ठ २ : अष्टकूट सारणी",l,!0)}

    ${B("४. अष्टकूट (वर्ण, वश्य, तारा, योनि, मैत्री, गण, भकूट, नाड़ी) ३६ गुण सारणी",`प्राप्त गुण: ${t.totalScore} / 36`)}
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 8px; table-layout: fixed;">
      <thead>
        <tr style="background: #fdecc8;">
          <th style="padding: 5px 7px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.6px; text-align: left; width: 18%; vertical-align: middle;">कूट एवं कारक क्षेत्र</th>
          <th style="padding: 5px 7px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.6px; text-align: left; width: 12%; vertical-align: middle;">वर (${r(n)})</th>
          <th style="padding: 5px 7px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.6px; text-align: left; width: 12%; vertical-align: middle;">वधू (${r(e)})</th>
          <th style="padding: 5px 6px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.6px; text-align: center; width: 7.5%; vertical-align: middle;">पूर्णांक</th>
          <th style="padding: 5px 6px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.6px; text-align: center; width: 7.5%; vertical-align: middle;">प्राप्तांक</th>
          <th style="padding: 5px 4px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.6px; text-align: center; width: 13%; vertical-align: middle;">निर्णय</th>
          <th style="padding: 5px 7px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.6px; text-align: left; width: 30%; vertical-align: middle;">शास्त्रोक्त फल एवं जीवन पर प्रभाव</th>
        </tr>
      </thead>
      <tbody>
        ${$e}
        <tr style="background: #fef0c7;">
          <td colspan="3" style="padding: 5px 7px 7px 7px; border: 1px solid #b45309; color: #7c2d12; font-weight: 900; font-size: 9px; text-align: right;">कुल अष्टकूट गुण मिलान योग (Total Ashtakoot Score):</td>
          <td style="padding: 5px 7px 7px 7px; border: 1px solid #b45309; color: #1e293b; font-weight: 900; font-size: 9.2px; text-align: center;">36</td>
          <td style="padding: 5px 7px 7px 7px; border: 1px solid #b45309; color: #7c2d12; font-weight: 900; font-size: 10.2px; text-align: center;">${t.totalScore}</td>
          <td colspan="2" style="padding: 5px 7px 7px 7px; border: 1px solid #b45309; color: #047857; font-weight: 900; font-size: 9px;">${r(t.overallVerdict)} (${t.compatibilityPercentage}% अनुकूलता)</td>
        </tr>
      </tbody>
    </table>

    ${B("५. अष्टकूट श्रेणी वर्गीकरण एवं मुहूर्त चिंतामणि प्रमाण","शास्त्रीय मानदंड")}
    <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 6px; font-size: 8.4px;">
      <thead>
        <tr style="background: #fdecc8;">
          <th style="padding: 3.5px 6px 6px 6px; border: 1px solid #b45309; color: #7c2d12; text-align: left; width: 22%;">गुण श्रेणी (Score Range)</th>
          <th style="padding: 3.5px 6px 6px 6px; border: 1px solid #b45309; color: #7c2d12; text-align: left; width: 23%;">शास्त्रीय कोटि</th>
          <th style="padding: 3.5px 6px 6px 6px; border: 1px solid #b45309; color: #7c2d12; text-align: left; width: 55%;">दांपत्य फलित एवं शास्त्र सम्मत निर्देश</th>
        </tr>
      </thead>
      <tbody>
        <tr style="background: ${t.totalScore>=28?"#ecfdf5":"#fffdf9"};">
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #047857; font-weight: 800;">28 से 36 गुण (78%–100%)</td>
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #1e293b; font-weight: 700;">सर्वोत्तम (Uttam Melapak)</td>
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #334155;">अखंड सौभाग्य, उत्तम संतान, प्रगाढ़ मानसिक व आध्यात्मिक सामंजस्य।</td>
        </tr>
        <tr style="background: ${t.totalScore>=24&&t.totalScore<28?"#ecfdf5":"#fef7e6"};">
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #047857; font-weight: 800;">24 से 27.5 गुण (66%–77%)</td>
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #1e293b; font-weight: 700;">अति शुभ (Shreshtha)</td>
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #334155;">सुखद गृहस्थ जीवन, विवाह पश्चात् भाग्योदय एवं पारिवारिक समृद्धि।</td>
        </tr>
        <tr style="background: ${t.totalScore>=18&&t.totalScore<24?"#fffbeb":"#fffdf9"};">
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #b45309; font-weight: 800;">18 से 23.5 गुण (50%–65%)</td>
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #1e293b; font-weight: 700;">मध्यम शुभ (Madhyam)</td>
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #334155;">शास्त्र सम्मत विवाह योग्य; ग्रह मैत्री व परिहार के साथ शुभ फलदायी।</td>
        </tr>
        <tr style="background: ${t.totalScore<18?"#fff1f2":"#fef7e6"};">
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #be123c; font-weight: 800;">18 गुण से कम (&lt;50%)</td>
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #1e293b; font-weight: 700;">परिहार एवं शांति अपेक्षित</td>
          <td style="padding: 3.5px 6px 6px 6px; border: 1px solid #d97706; color: #334155;">राशिपति मैत्री, नवांश बल एवं विशेष वैदिक शांति अनुष्ठान के उपरांत ही विचारणीय।</td>
        </tr>
      </tbody>
    </table>
  `,Fe=(()=>{if(!X)return`
        <div style="margin-top: 3px; background: #ecfdf5; border-left: 3px solid #047857; padding: 4px 7px; color: #1e293b;">
          <b style="color:#047857;">गण कूट स्थिति (दोष-मुक्त):</b> वर (${r(V)}) एवं वधू (${r(G)}) में ${m}/6 गुण प्राप्त हैं। गण दोष अनुपस्थित होने से किसी विशेष गण परिहार की आवश्यकता नहीं है।
        </div>
      `;if(J)return`
        <div style="margin-top: 3px; background: #ecfdf5; border-left: 3px solid #047857; padding: 4px 7px; color: #334155;">
          <b style="color:#047857;">शास्त्रोक्त गण दोष परिहार सिद्ध:</b> <i>“ग्रहमैत्री च राशीनां ताराभकूटशुद्धितः। गणदोषो न वक्तव्यः॥”</i> — राशिपति <b>${r(t.boyRashiLord)}</b> व <b>${r(t.girlRashiLord)}</b> के मध्य <b>${r(kt.relation)}</b> संबंध (मैत्री अंक: <b>${h}/5</b>) होने से गण दोष का शास्त्रसम्मत परिहार पूर्णतः लागू होता है।
        </div>
      `;const s=[];return P.score>=1&&s.push(`नक्षत्रेश मैत्री (${at}–${q}: शुभ)`),K.score>=1&&s.push(`लग्नेश मैत्री (${a.panchang.lagnaLord}–${i.panchang.lagnaLord}: शुभ)`),Y.score>=1&&s.push(`नवांश लग्नेश समन्वय (${d.lordHi}–${p.lordHi})`),$===7&&j===8&&s.push("भकूट (7/7) व नाड़ी (8/8) पूर्ण शुद्ध"),`
      <div style="margin-top: 3px; background: #fff7ed; border-left: 3px solid #b45309; padding: 4px 7px; color: #334155;">
        <b style="color:#9a3412;">गण दोष मूल्यांकन एवं सामंजस्य मार्गदर्शिका:</b> राशिपति मैत्री (<b>${h}/5</b> — ${r(kt.relation)}) न्यून होने से राशिपति-मैत्री आधारित गण परिहार लागू नहीं होता। ${s.length>0?`हालांकि सहायक सकारात्मक तत्व (<b>${r(s.join(", "))}</b>) दीर्घकालिक स्थायित्व में सहयोगी हैं। `:""}स्वभाव व निर्णय-शैली में अंतर के सामंजस्य हेतु शांत संवाद, धैर्य तथा विवाह पूर्व गणपति अथर्वशीर्ष पाठ एवं शिव-पार्वती अभिषेक श्रेयस्कर रहेगा।
      </div>
    `})(),Se=_?J?`
        <div style="margin-top: 3px; background: #ecfdf5; border-left: 3px solid #047857; padding: 4px 7px; color: #334155;">
          <b style="color:#047857;">शास्त्रोक्त भकूट परिहार सिद्ध:</b> <i>“एकराश्यधिपत्ये तु मित्रत्वे राश्यधीशयोः। खेटमैत्र्यां भकूटस्थो दोषो नश्यति निश्चितम्॥”</i><br/>
          &bull; <b>निर्णय:</b> वर राशिपति (<b>${r(t.boyRashiLord)}</b>) व वधू राशिपति (<b>${r(t.girlRashiLord)}</b>) परस्पर मित्र/एक (मैत्री: <b>${h}/5</b>) होने से भकूट दोष का पूर्ण परिहार सिद्ध है।
        </div>
      `:`
      <div style="margin-top: 3px; background: #fff1f2; border-left: 3px solid #be123c; padding: 4px 7px; color: #334155;">
        <b style="color:#be123c;">भकूट दोष शांति निर्देश:</b> राशि स्वामियों (<b>${r(t.boyRashiLord)}</b> व <b>${r(t.girlRashiLord)}</b>) में मैत्री न्यून (<b>${h}/5</b>) होने से राशिपति भकूट परिहार लागू नहीं होता। ${Y.score>=1?`नवांश लग्नेश (${r(d.lordHi)}–${r(p.lordHi)}) आंशिक सहयोग दे रहे हैं; `:""}विवाह पूर्व श्री लक्ष्मीनारायण हवन, गौरी-शंकर अभिषेक एवं राशिपति शांति जप अवश्य कराएं।
      </div>
    `:`
        <div style="margin-top: 3px; background: #ecfdf5; border-left: 3px solid #047857; padding: 4px 7px; color: #1e293b;">
          <b style="color:#047857;">भकूट निर्णय (पूर्णतः शुद्ध):</b> वर (${r(t.boyRashi.split(" ")[0])}) एवं वधू (${r(t.girlRashi.split(" ")[0])}) के मध्य शुभ राशि अंतराल होने से <b>7/7 पूर्ण गुण</b> प्राप्त हैं — कोई भकूट दोष उपस्थित नहीं है।
        </div>
      `,Ne=o?.extendedKoots?.length?o.extendedKoots.map((s,R)=>{const M=s.status==="शुभ"?"#047857":s.status==="मध्यम"?"#b45309":"#be123c",A=s.status==="शुभ"?"#ecfdf5":s.status==="मध्यम"?"#fffbeb":"#fff1f2";return`
            <tr style="background: ${R%2===0?"#fffdf9":"#fef7e6"};">
              <td style="padding: 4.5px 6px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800; width: 22%; vertical-align: middle;">${r(s.name)}</td>
              <td style="padding: 4.5px 6px; border: 1px solid #d97706; color: #1e293b; width: 21%; vertical-align: middle;">${r(s.boyDetail)} / ${r(s.girlDetail)}</td>
              <td style="padding: 4.5px 4px; border: 1px solid #d97706; text-align: center; width: 12%; vertical-align: middle;">
                <span class="milan-status-pill pj-h2c-no-lift" style="display: inline-flex; align-items: center; justify-content: center; line-height: 1.15; vertical-align: middle; background: ${A}; border: 1px solid ${M}; color: ${M}; border-radius: 4px; padding: 3.5px 8px; font-size: 7.7px; font-weight: 800; white-space: nowrap; box-sizing: border-box;">${r(s.status)}</span>
              </td>
              <td style="padding: 4.5px 6px; border: 1px solid #d97706; color: #334155; width: 45%; vertical-align: middle;">${r(s.detail)}</td>
            </tr>
          `}).join(""):`
      <tr style="background: #fffdf9;">
        <td style="padding: 3px 6px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800; width: 22%;">१. वर्ण कूट (${k}/1)</td>
        <td colspan="3" style="padding: 3px 6px; border: 1px solid #d97706; color: #1e293b;">वर (${r(c?.boyValue)}) एवं वधू (${r(c?.girlValue)}) — ${r(c?.verdict)}</td>
      </tr>
      <tr style="background: #fef7e6;">
        <td style="padding: 3px 6px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800;">२. वश्य व योनि कूट</td>
        <td colspan="3" style="padding: 3px 6px; border: 1px solid #d97706; color: #1e293b;">वश्य (${f}/2) &bull; तारा (${w}/3) &bull; योनि (${x}/4)</td>
      </tr>
    `,De=`
    ${rt("गण-भकूट परिहार मीमांसा एवं रज्जु, वेध, महेन्द्र, स्त्री-दीर्घ विशेष परीक्षण","पृष्ठ ३ : गण, भकूट व विशेष कूट",l,!0)}

    ${B("६. गण कूट (6 गुण) का विस्तृत स्वभाव एवं परिहार विश्लेषण",`प्राप्त गुण: ${m} / 6`)}
    <div style="background: #fffdf9; border: 1.5px solid #d97706; border-radius: 6px; padding: 6px 10px 8px 10px; margin-bottom: 6px; font-size: 8.2px; color: #1e293b; line-height: 1.38;">
      <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 4px;">
        <tr style="background: #fef7e6;">
          <td style="padding: 3px 7px; border: 1px solid #d97706; width: 34%;"><b style="color:#7c2d12;">वर का गण:</b> ${r(V)}</td>
          <td style="padding: 3px 7px; border: 1px solid #d97706; width: 34%;"><b style="color:#7c2d12;">वधू का गण:</b> ${r(G)}</td>
          <td style="padding: 3px 7px; border: 1px solid #d97706; width: 32%;"><b style="color:#7c2d12;">गण अंक:</b> <span style="color:${X?"#be123c":"#047857"};font-weight:900;">${m} / 6 गुण</span></td>
        </tr>
      </table>
      <div><b style="color: #7c2d12;">&bull; गण फलित:</b> ${r(y?.verdict)}</div>
      ${Fe}
    </div>

    ${B("७. भकूट कूट (7 गुण) एवं द्वादश राशि संबंध व परिहार निर्णय",`प्राप्त गुण: ${$} / 7`)}
    <div style="background: #fffdf9; border: 1.5px solid #d97706; border-radius: 6px; padding: 6px 10px 8px 10px; margin-bottom: 6px; font-size: 8.2px; color: #1e293b; line-height: 1.38;">
      <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 4px;">
        <tr style="background: #fef7e6;">
          <td style="padding: 3px 7px; border: 1px solid #d97706; width: 35%;"><b style="color:#7c2d12;">वर चन्द्र राशि:</b> ${r(t.boyRashi)} (${r(t.boyRashiLord)})</td>
          <td style="padding: 3px 7px; border: 1px solid #d97706; width: 35%;"><b style="color:#7c2d12;">वधू चन्द्र राशि:</b> ${r(t.girlRashi)} (${r(t.girlRashiLord)})</td>
          <td style="padding: 3px 7px; border: 1px solid #d97706; width: 30%;"><b style="color:#7c2d12;">भकूट अंक:</b> <span style="color:${_?"#be123c":"#047857"};font-weight:900;">${$} / 7 गुण</span></td>
        </tr>
      </table>
      <div><b style="color: #7c2d12;">&bull; भकूट कूट फलित:</b> ${r(S?.verdict)}</div>
      ${Se}
    </div>

    ${B("८. दक्षिण-उत्तर विशेष मेलापक: रज्जु, वेध, महेन्द्र एवं स्त्री-दीर्घ कूट परीक्षा","३६ गुण से आगे सूक्ष्म जांच")}
    <table style="width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 8px;">
      <thead>
        <tr style="background: #fdecc8;">
          <th style="padding: 4.5px 6px; border: 1px solid #b45309; color: #7c2d12; text-align: left; width: 22%; vertical-align: middle;">विशेष कूट परीक्षा</th>
          <th style="padding: 4.5px 6px; border: 1px solid #b45309; color: #7c2d12; text-align: left; width: 21%; vertical-align: middle;">वर / वधू स्थिति</th>
          <th style="padding: 4.5px 4px; border: 1px solid #b45309; color: #7c2d12; text-align: center; width: 12%; vertical-align: middle;">निर्णय</th>
          <th style="padding: 4.5px 6px; border: 1px solid #b45309; color: #7c2d12; text-align: left; width: 45%; vertical-align: middle;">दाम्पत्य व दीर्घायु प्रभाव</th>
        </tr>
      </thead>
      <tbody>
        ${Ne}
      </tbody>
    </table>
  `,je=a.planets.map((s,R)=>{const M=i.planets[R],A=vt(s.rashiLord,M?.rashiLord||"गुरु");return`
        <tr style="background: ${R%2===0?"#fffdf9":"#fef7e6"};">
          <td class="pj-h2c-no-lift" style="padding: 4px 5px 6px 5px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800; font-size: 8.2px; width: 13%; line-height: 1.44; direction: ltr; unicode-bidi: isolate;">${r(s.hindiName.normalize("NFC"))}</td>
          <td class="pj-h2c-no-lift" style="padding: 4px 5px 6px 5px; border: 1px solid #d97706; color: #1e293b; font-size: 7.9px; width: 23.5%; line-height: 1.46; direction: ltr; unicode-bidi: isolate;">
            ${re(s.rashiName,s.rashiLord)}
          </td>
          <td class="pj-h2c-no-lift" style="padding: 4px 5px 6px 5px; border: 1px solid #d97706; color: #9a3412; font-size: 7.9px; width: 23.5%; line-height: 1.46; direction: ltr; unicode-bidi: isolate;">
            ${M?re(M.rashiName,M.rashiLord):"—"}
          </td>
          <td class="pj-h2c-no-lift" style="padding: 4px 5px 6px 5px; border: 1px solid #d97706; color: ${A.color}; font-weight: 800; font-size: 8px; width: 20%; line-height: 1.44;">${r(A.relation)}</td>
          <td class="pj-h2c-no-lift" style="padding: 4px 5px 6px 5px; border: 1px solid #d97706; color: #334155; font-size: 7.9px; width: 20%; line-height: 1.44;">${r(A.harmonyNote)}</td>
        </tr>
      `}).join(""),Me=`
    ${rt("नाड़ी दोष सूक्ष्म मीमांसा एवं नवग्रह मैत्री (9-Planet Graha Maitri) तुलना","पृष्ठ ४ : नाड़ी एवं ग्रह मैत्री",l,!0)}

    ${B("९. नाड़ी कूट (Nadi Koot — 8 गुण) का विस्तृत आयुर्वेदिक व ज्योतिषीय विश्लेषण",`प्राप्त गुण: ${j} / 8`)}
    <div style="background: #fffdf9; border: 1.5px solid #d97706; border-radius: 6px; padding: 6px 10px 9px 10px; margin-bottom: 8px; font-size: 8.4px; color: #1e293b; line-height: 1.42;">
      <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 5px;">
        <tr style="background: #fef7e6;">
          <td style="padding: 4px 8px; border: 1px solid #d97706; width: 33%;"><b style="color:#7c2d12;">वर की नाड़ी:</b> ${r(I)}</td>
          <td style="padding: 4px 8px; border: 1px solid #d97706; width: 33%;"><b style="color:#7c2d12;">वधू की नाड़ी:</b> ${r(Nt)}</td>
          <td style="padding: 4px 8px; border: 1px solid #d97706; width: 34%;"><b style="color:#7c2d12;">नाड़ी प्राप्तांक:</b> <span style="color:${z?"#be123c":"#047857"};font-weight:900;">${j} / 8 गुण</span></td>
        </tr>
      </table>
      <div><b style="color: #7c2d12;">&bull; त्रि-नाड़ी विज्ञान:</b> अष्टकूट में सर्वाधिक ८ गुण नाड़ी कूट के होते हैं। <b>आदि नाड़ी (वात प्रकृति)</b>, <b>मध्य नाड़ी (पित्त प्रकृति)</b> एवं <b>अन्त्य नाड़ी (कफ प्रकृति)</b> वर-वधू के शारीरिक त्रिदोष संतुलन, आनुवंशिक स्वास्थ्य एवं संतान सुख का निर्धारण करती हैं।</div>
      <div style="margin-top: 4px; background: #fef8ec; border-left: 3px solid #b45309; padding: 5px 8px; color: #334155;">
        ${z?`<b style="color:#7c2d12;">पीयूषधारा एवं मुहूर्त चिंतामणि के प्रामाणिक नाड़ी परिहार सूत्र:</b><br/>
               <i>“एकराशिः पृथक् तारा एकतारा पृथग्गृहम्। एकर्क्षं भिन्नपादं च नाड़ीदोषो न विद्यते॥”</i><br/>
               १. <b>एक राशि - भिन्न नक्षत्र</b>, २. <b>एक नक्षत्र - भिन्न राशि</b> अथवा ३. <b>एक नक्षत्र - भिन्न चरण (Pada)</b> होने पर नाड़ी दोष निरस्त होता है।<br/>
               &bull; <b style="color:#7c2d12;">अंतिम नाड़ी निर्णय:</b> ${et?"वर और वधू की राशि एक किंतु नक्षत्र भिन्न होने से शास्त्रोक्त नाड़ी दोष परिहार पूर्णतः मान्य है।":it?"वर और वधू का नक्षत्र एक किंतु चरण भिन्न होने से शास्त्रोक्त नाड़ी दोष परिहार मान्य है।":"एक ही नाड़ी होने से विवाह पूर्व स्वर्ण-नाड़ी दान, गोदान, अन्नदान एवं सवा लाख महामृत्युंजय मंत्र जाप कराना अनिवार्य है।"}`:'<b style="color:#047857;">अंतिम नाड़ी निर्णय (पूर्णतः शुद्ध):</b> वर एवं वधू की नाड़ी भिन्न होने से <b>८/८ पूर्ण गुण</b> प्राप्त हैं — नाड़ी दोष पूर्णतः अनुपस्थित है तथा श्रेष्ठ संतान व आरोग्य योग है।'}
      </div>
    </div>

    <div style="margin-top: 4px; margin-bottom: 7px;">
      ${B("१०. नवग्रह राशि-स्वामी मैत्री तुलना सारणी (9-Planet Graha Maitri)",`चन्द्र मैत्री: ${h} / 5`)}
    </div>
    <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-top: 2px;">
      <thead>
        <tr style="background: #fdecc8;">
          <th style="padding: 3.5px 5px 6px 5px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.2px; text-align: left; width: 13%;">ग्रह (Planet)</th>
          <th style="padding: 3.5px 5px 6px 5px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.2px; text-align: left; width: 23.5%;">वर राशि एवं राशिपति</th>
          <th style="padding: 3.5px 5px 6px 5px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.2px; text-align: left; width: 23.5%;">वधू राशि एवं राशिपति</th>
          <th style="padding: 3.5px 5px 6px 5px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.2px; text-align: left; width: 20%;">परस्पर ग्रह मैत्री संबंध</th>
          <th style="padding: 3.5px 5px 6px 5px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.2px; text-align: left; width: 20%;">दांपत्य समन्वय प्रभाव</th>
        </tr>
      </thead>
      <tbody>
        ${je}
      </tbody>
    </table>
  `,ze=a.planets.map((s,R)=>{const M=i.planets[R],A=a.kpSystem?.planets?.find(ut=>ut.planet===s.hindiName)?.starLord||s.rashiLord,Et=i.kpSystem?.planets?.find(ut=>ut.planet===M?.hindiName)?.starLord||M?.rashiLord||"—";return`
        <tr style="background: ${R%2===0?"#fffdf9":"#fef7e6"}; font-family: ${T}; font-synthesis: none;">
          <td class="pj-h2c-no-lift" style="padding: 3.5px 5.5px 4.5px 5.5px; border: 1px solid #d97706; color: #7c2d12; font-weight: 700; font-size: 8.2px; width: 13%; line-height: 1.42; font-family: ${T}; font-synthesis: none; letter-spacing: 0; font-variant-ligatures: normal; unicode-bidi: isolate; overflow: visible;">
            ${r(L(s.hindiName))}
          </td>
          <td class="pj-h2c-no-lift" style="padding: 3.5px 5.5px 4.5px 5.5px; border: 1px solid #d97706; color: #1e293b; font-size: 8.0px; font-weight: 700; width: 22%; line-height: 1.4; font-family: ${T}; font-synthesis: none; letter-spacing: 0; font-variant-ligatures: normal; unicode-bidi: isolate; overflow: visible;">
            ${ne(s.rashiName,s.fullDegreeDMS)}
            ${ce(s,a)}
          </td>
          <td class="pj-h2c-no-lift" style="padding: 3.5px 5.5px 4.5px 5.5px; border: 1px solid #d97706; color: #047857; font-size: 8.0px; font-weight: 700; width: 21.5%; line-height: 1.4; font-family: ${T}; font-synthesis: none; letter-spacing: 0; font-variant-ligatures: normal; unicode-bidi: isolate; overflow: visible;">
            <div style="font-family: ${T}; font-weight: 700;">${r(L(nt(s.houseInLagna)))} | ${r(L(s.nakshatra.split(" ")[0]))} (चरण ${s.pada})</div>
            <div style="font-family: ${T}; color:#334155; font-size:7.4px; font-weight:600; margin-top:1px;">नक्षत्रेश: ${r(L(A))}</div>
          </td>
          <td class="pj-h2c-no-lift" style="padding: 3.5px 5.5px 4.5px 5.5px; border: 1px solid #d97706; color: #9a3412; font-size: 8.0px; font-weight: 700; width: 22%; line-height: 1.4; font-family: ${T}; font-synthesis: none; letter-spacing: 0; font-variant-ligatures: normal; unicode-bidi: isolate; overflow: visible;">
            ${M?`${ne(M.rashiName,M.fullDegreeDMS)}${ce(M,i)}`:"—"}
          </td>
          <td class="pj-h2c-no-lift" style="padding: 3.5px 5.5px 4.5px 5.5px; border: 1px solid #d97706; color: #be123c; font-size: 8.0px; font-weight: 700; width: 21.5%; line-height: 1.4; font-family: ${T}; font-synthesis: none; letter-spacing: 0; font-variant-ligatures: normal; unicode-bidi: isolate; overflow: visible;">
            ${M?`<div style="font-family: ${T}; font-weight: 700;">${r(L(nt(M.houseInLagna)))} | ${r(L(M.nakshatra.split(" ")[0]))} (चरण ${M.pada})</div><div style="font-family: ${T}; color:#334155; font-size:7.4px; font-weight:600; margin-top:1px;">नक्षत्रेश: ${r(L(Et))}</div>`:"—"}
          </td>
        </tr>
      `}).join(""),Dt=hi(a,i,t.manglikStatus),Ot=o?.pariharChecks?.length?o.pariharChecks.map(s=>`<b>${r(L(s.doshaName))}:</b> ${r(L(s.status))}`).join(" &nbsp;|&nbsp; "):"",Pe=`
    ${rt("वर एवं वधू की नवग्रह स्पष्ट स्थिति, मांगलिक परिहार व नवांश (D-9) तुलना","पृष्ठ ५ : नवग्रह एवं कुज तुलना",l,!0)}

    ${B("११. वर एवं वधू की संपूर्ण नवग्रह स्थिति तुलना सारणी (Groom vs Bride Planetary Placements)","नवग्रह भाव व नीचभंग जांच")}
    <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 6px; font-family: ${T}; font-variant-ligatures: normal; letter-spacing: 0;">
      <thead>
        <tr style="background: #fdecc8; font-family: ${T};">
          <th style="padding: 3.5px 6px 6px 6px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.3px; font-weight: 800; font-family: ${T}; text-align: left; width: 13%;">ग्रह (Planet)</th>
          <th style="padding: 3.5px 6px 6px 6px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.3px; font-weight: 800; font-family: ${T}; text-align: left; width: 22%;">वर राशि, स्पष्ट अंश व बल</th>
          <th style="padding: 3.5px 6px 6px 6px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.3px; font-weight: 800; font-family: ${T}; text-align: left; width: 21.5%;">वर भाव एवं नक्षत्र (चरण)</th>
          <th style="padding: 3.5px 6px 6px 6px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.3px; font-weight: 800; font-family: ${T}; text-align: left; width: 22%;">वधू राशि, स्पष्ट अंश व बल</th>
          <th style="padding: 3.5px 6px 6px 6px; border: 1px solid #b45309; color: #7c2d12; font-size: 8.3px; font-weight: 800; font-family: ${T}; text-align: left; width: 21.5%;">वधू भाव एवं नक्षत्र (चरण)</th>
        </tr>
      </thead>
      <tbody>
        ${ze}
      </tbody>
    </table>

    ${B("१२. द्विपक्षीय मांगलिक (कुज) दोष, शास्त्रोक्त परिहार एवं नवांश (D-9) क्रॉस-चेक",t.manglikStatus.manglikMatch?"कुज समन्वय शुभ":"मंगल परिहार विचारणीय")}
    <div style="background: #fffdf9; border: 1.5px solid #d97706; border-radius: 6px; padding: 6px 10px 8px 10px; font-size: 8px; color: #1e293b; line-height: 1.38;">
      <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 4px;">
        <tr style="background: #fef7e6;">
          <td class="pj-h2c-no-lift" style="padding: 3.5px 8px; border: 1px solid #d97706; width: 50%; vertical-align: top;">
            <b style="color:#7c2d12;">वर मांगलिक स्थिति:</b> <span style="color:${ot};font-weight:800;">${r(L(t.manglikStatus.boySeverity))}</span><br/>
            <span style="color:#475569;font-size:7.6px;">लग्न: ${pt(t.manglikStatus.boyMarsHouseLagna)}, चन्द्र: ${pt(t.manglikStatus.boyMarsHouseMoon)}, शुक्र: ${pt(St)} भाव</span>
          </td>
          <td class="pj-h2c-no-lift" style="padding: 3.5px 8px; border: 1px solid #d97706; width: 50%; vertical-align: top;">
            <b style="color:#7c2d12;">वधू मांगलिक स्थिति:</b> <span style="color:${Ft};font-weight:800;">${r(L(t.manglikStatus.girlSeverity))}</span><br/>
            <span style="color:#475569;font-size:7.6px;">लग्न: ${pt(t.manglikStatus.girlMarsHouseLagna)}, चन्द्र: ${pt(t.manglikStatus.girlMarsHouseMoon)}, शुक्र: ${pt(U)} भाव</span>
          </td>
        </tr>
      </table>
      <div class="pj-h2c-no-lift"><b style="color: #7c2d12;">&bull; मांगलिक व परिहार निर्णय:</b> ${r(L(t.manglikStatus.description))}</div>
      <div style="margin-top: 2px;"><b style="color: #7c2d12;">&bull; सप्तम भाव व गुरु-शुक्र बल:</b> ${r(t.planetaryHarmony.seventhHouseSummary)} &bull; ${r(t.planetaryHarmony.jupiterVenusSummary)}</div>
      ${Ot?`<div style="margin-top: 3px; background: #fef8ec; border-left: 3px solid #b45309; padding: 3px 6px; color: #7c2d12;"><b>शास्त्रोक्त परिहार सार:</b> ${Ot}</div>`:""}
      ${o?.navamshaCrossCheck?`<div style="margin-top: 2.5px;"><b style="color: #047857;">&bull; नवांश (D-9) व दशा संधि परीक्षण:</b> ${r(o.navamshaCrossCheck)}</div>`:""}
      ${Dt.page5Note?`<div class="pj-h2c-no-lift" style="margin-top: 3px; background: #fff7ed; border-left: 3px solid #c2410c; padding: 3.5px 7px; color: #7c2d12; line-height: 1.36;"><b>व्यावहारिक दांपत्य परामर्श (धैर्य व संवाद):</b> ${r(Dt.page5Note)}</div>`:""}
    </div>
  `,lt=a.planets.find(s=>s.id==="jupiter"),st=i.planets.find(s=>s.id==="jupiter");a.planets.find(s=>s.id==="venus"),i.planets.find(s=>s.id==="venus");const Ct=Q(a,7),At=Q(i,7),jt=Q(a,2),Wt=Q(i,2),qt=Q(a,4),Vt=Q(i,4),Re=Q(a,5),Te=Q(i,5),Mt=Q(a,11),zt=Q(i,11),Le=!!lt&&(lt.isExalted||lt.dignity.includes("स्वगृही")||lt.dignity.includes("मित्र")||ct("jupiter",a).isCancelled),Ce=!!st&&(st.isExalted||st.dignity.includes("स्वगृही")||st.dignity.includes("मित्र")||ct("jupiter",i).isCancelled),bt=Number((k+h+m).toFixed(1)),ft=Number((f+x).toFixed(1)),mt=Number((w+$).toFixed(1)),O=[];$===7&&O.push("भकूट (7/7 पूर्ण शुभ)"),j===8&&O.push("नाड़ी (8/8 पूर्ण शुद्ध)"),w>=3&&O.push("तारा (3/3 श्रेष्ठ)"),(Le||Ce)&&O.push("बली गुरु का शुभ संरक्षण"),Y.score>=1&&O.push(`नवांश (D-9) समन्वय (${d.rashiName.split(" ")[0]}–${p.rashiName.split(" ")[0]})`),K.score>=1&&O.push("लग्नेश मैत्री");const Ae=bt>=9?`वर्ण (${k}/1), ग्रह मैत्री (${h}/5) एवं गण (${m}/6) का कुल योग श्रेष्ठ (${bt}/12) है। वर-वधू के विचारों, जीवन-दृष्टि एवं निर्णय-शैली में सहज तालमेल, आदर व प्रगाढ़ मानसिक संतुलन रहेगा।`:bt>=4?`वर्ण (${k}/1), ग्रह मैत्री (${h}/5) एवं गण (${m}/6) का योग मध्यम (${bt}/12) है। कुछ विषयों में दृष्टिकोण भिन्न हो सकता है, किंतु शांत संवाद, आपसी सम्मान और ${O.length>0?O.slice(0,2).join(" व "):"धैर्य"} के सहारे सुदृढ़ समझ विकसित होगी।`:`वर्ण (${k}/1), ग्रह मैत्री (${h}/5) एवं गण (${m}/6) का योग न्यून (${bt}/12) होने से विवाह के प्रारंभिक वर्षों में स्वभाव, प्राथमिकताओं व निर्णय-शैली में वैचारिक भिन्नता स्पष्ट रूप से रह सकती है। ${O.length>0?`सकारात्मक पक्ष यह है कि ${O.slice(0,3).join(", ")} इस रिश्ते को दीर्घकालिक स्थिरता प्रदान कर रहे हैं। `:""}अहंकार व त्वरित प्रतिक्रिया से बचकर खुले संवाद को प्राथमिकता देना इस विवाह की कुंजी रहेगी।`,Ee=ft>=4.5?`वश्य (${f}/2) व योनि (${x}/4) का योग प्रबल (${ft}/6) है तथा वर सप्तमेश ${Ct.label} व वधू सप्तमेश ${At.label} से दांपत्य में गहरा आकर्षण, भावनात्मक जुड़ाव एवं निष्ठा रहेगी।`:ft>=2.5?`वश्य (${f}/2) व योनि (${x}/4) का योग संतुलित (${ft}/6) है। वर सप्तमेश ${Ct.lordHi} व वधू सप्तमेश ${At.lordHi} के समन्वय से समय के साथ स्नेह, विश्वास व दांपत्य सहजता उत्तरोत्तर बढ़ेगी।`:`वश्य (${f}/2) व योनि (${x}/4) का योग न्यून (${ft}/6) है, अतः भावनात्मक व शारीरिक सामंजस्य विकसित होने में प्रारंभिक धैर्य आवश्यक रहेगा। नवांश लग्न (${d.rashiName.split(" ")[0]}–${p.rashiName.split(" ")[0]}) और एक-दूसरे की भावनाओं के प्रति संवेदनशीलता से दांपत्य सुदृढ़ होगा।`,He=mt>=8.5?`तारा (${w}/3) व भकूट (${$}/7) का प्रभाव अत्यंत शुभ (${mt}/10) है। विवाह पश्चात् संयुक्त भाग्योदय, आय में वृद्धि, संपत्ति-वाहन सुख तथा करियर में उल्लेखनीय उन्नति के प्रबल योग हैं।`:mt>=5?`तारा (${w}/3) व भकूट (${$}/7) का योग मध्यम-शुभ (${mt}/10) है। अनुशासित आर्थिक नियोजन और ${Mt.isStrong||zt.isStrong?"मजबूत एकादश भाव":"परस्पर सहयोग"} से विवाह उपरांत क्रमिक समृद्धि व स्थिरता प्राप्त होगी।`:`तारा (${w}/3) व भकूट (${$}/7) का योग न्यून (${mt}/10) होने से आर्थिक निर्णयों व निवेश में जल्दबाजी से बचें। संयुक्त बजट अनुशासन तथा श्री लक्ष्मीनारायण पूजन से आर्थिक स्थिरता सुनिश्चित होगी।`,Be=h>=4?`राशि स्वामियों (${t.boyRashiLord} एवं ${t.girlRashiLord}, मैत्री ${h}/5) में उत्तम मित्रता से दोनों परिवारों के मध्य सहज सौहार्द, मान-सम्मान एवं मांगलिक वातावरण बना रहेगा।`:h>=2.5||K.score>=1?`राशि मैत्री (${h}/5) मध्यम है, किंतु ${K.score>=1?`लग्नेश (${a.panchang.lagnaLord}–${i.panchang.lagnaLord}) की शुभ मित्रता`:"वर-वधू के चतुर्थ भाव संतुलन"} से ससुराल व पारिवारिक संबंध संतुलित एवं सम्मानजनक रहेंगे।`:`राशि स्वामियों (${t.boyRashiLord}–${t.girlRashiLord}, मैत्री ${h}/5) में वैचारिक अंतर होने से दोनों परिवारों की जीवनशैली व अपेक्षाओं में प्रारंभिक भिन्नता संभव है। विनम्र वाणी, बड़ों के सम्मान और पारिवारिक मामलों में संतुलित सीमाओं से घर में शांति बनी रहेगी।`,Gt=o?.extendedKoots?.find(s=>s.name.includes("महेन्द्र"))?.status==="शुभ",Ue=j===8?`नाड़ी कूट पूर्णतः शुद्ध (8/8)${Gt?" एवं महेन्द्र कूट सिद्ध":""} होने के साथ वर के गुरु (${wt(lt,a)}) व वधू के गुरु (${wt(st,i)}) की स्थिति स्वस्थ, तेजस्वी संतान सुख एवं दीर्घायु आरोग्य का प्रबल संकेत देती है।`:W?"नाड़ी अंक 0/8 होने पर भी शास्त्रोक्त नाड़ी परिहार लागू है। संतान व आरोग्य पक्ष संतुलित रहेगा; सामान्य स्वास्थ्य सतर्कता, गुरु कृपा एवं गौरी-शंकर आराधना से उत्तम संतान सुख प्राप्त होगा।":"समान नाड़ी दोष (0/8) सक्रिय होने से संतान व स्वास्थ्य पक्ष के प्रति विशेष सजगता आवश्यक है। विवाह पूर्व शास्त्रोक्त नाड़ी शांति, महामृत्युंजय अनुष्ठान तथा आधुनिक चिकित्सकीय परामर्श अवश्य लें।",C=new ni(`milan|${t.boyDob}|${t.girlDob}|${t.totalScore}`);C.register(t.manglikStatus.description||""),C.register(t.verdictDescription||"");const Ie=[["१. मानसिक एवं वैचारिक सामंजस्य (Mental & Temperament Harmony)",C.deduplicateParagraph(Ae,"milan","p1")],["२. दांपत्य प्रेम एवं सप्तम भाव/नवांश बल (Marital Intimacy & Bond)",C.deduplicateParagraph(Ee,"milan","p2")],["३. विवाहोपरांत भाग्योदय एवं आर्थिक समृद्धि (Post-Marriage Fortune)",C.deduplicateParagraph(He,"milan","p3")],["४. पारिवारिक समरसता एवं कुटुम्ब सौख्य (Family & In-Laws Harmony)",C.deduplicateParagraph(Be,"milan","p4")],["५. संतान सुख, वंश वृद्धि एवं आरोग्य (Progeny & Vitality)",C.deduplicateParagraph(Ue,"milan","p5")]].map(s=>`
      <div style="background: #fffdf9; border: 1px solid #d97706; border-radius: 5px; padding: 4px 8px 6px 8px; margin-bottom: 4.5px;">
        <div style="font-size: 8.5px; font-weight: 800; color: #7c2d12;">${r(s[0])}</div>
        <div style="font-size: 8px; color: #1e293b; line-height: 1.34;">${r(s[1])}</div>
      </div>
    `).join("");C.register("विवाह पूर्व वर-वधू के नाम से भगवान शिव-पार्वती का रुद्राभिषेक एवं श्री लक्ष्मीनारायण पूजन कराने से अखंड सौभाग्य प्राप्त होता है।");const Xt=(()=>{const s=[];return z&&!W&&s.push("नाड़ी दोष शांति हेतु महामृत्युंजय मंत्र जाप व स्वर्ण-नाड़ी दान कराएं।"),_&&!J&&s.push("भकूट शांति हेतु श्री लक्ष्मीनारायण हवन एवं राशि स्वामियों का जप कराएं।"),X&&!J&&s.push("गण भिन्नता के सामंजस्य हेतु गणपति अथर्वशीर्ष पाठ एवं शिव-पार्वती पूजन करें।"),t.manglikStatus.manglikMatch||s.push("सक्रिय मांगलिक प्रभाव हेतु कुंभ/पीपल विवाह व मंगल चंडिका शांति कराएं।"),s.length===0?"सभी प्रमुख कूट एवं मांगलिक परिहार अनुकूल हैं; विवाह पूर्व गणपति एवं कुलदेवता पूजन पर्याप्त है।":s.join(" ")})();C.register(Xt);const _e=(()=>{const s=(o?.practicalRemedies||[]).filter(M=>{const A=M.trim();return!(!A||A.includes("रुद्राभिषेक")||z&&!W&&A.includes("नाड़ी दोष")||_&&!J&&A.includes("भकूट दोष")||X&&!J&&A.includes("गण भिन्नता")||!t.manglikStatus.manglikMatch&&A.includes("कुंभ विवाह"))}),R=C.deduplicateBullets(s,"milan","sec15");return R.length===1&&R.push(C.claimFromBank("milan",Math.round(t.totalScore)%12,"sec15-extra")),Dt.page6RemedyNote?[Dt.page6RemedyNote,...R].slice(0,3):R.slice(0,3)})().map((s,R)=>`<div><b style="color:#7c2d12;">${R+1}.</b> ${r(s)}</div>`).join(""),Ye=`
    ${rt("वैवाहिक भविष्यफल, शुभ विवाह मुहूर्त मार्गदर्शिका एवं वैदिक पूजा विधान","पृष्ठ ६ : फलित, मुहूर्त व उपाय",l,!0)}

    ${B("१३. पंच-स्तरीय यथार्थ वैवाहिक जीवन भविष्यफल (5-Pillar Matrimonial Predictions)","अंक व ग्रह बल आधारित फलित")}
    <div style="margin-bottom: 6px;">
      ${Ie}
    </div>

    ${B("१४. शुभ विवाह मुहूर्त एवं दीर्घायु निष्कर्ष (Marriage Timing & Muhurat Guidelines)","लग्न एवं तारा शुद्धि")}
    <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 6px; font-size: 8.1px;">
      <tbody>
        <tr style="background: #fffdf9;">
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800; width: 26%;">शुभ सौर मास एवं नक्षत्र</td>
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #1e293b; width: 74%;">रोहिणी, मृगशिरा, मघा, उत्तराफाल्गुनी, हस्त, स्वाति, अनुराधा, मूल, उत्तराषाढ़ा, उत्तराभाद्रपद एवं रेवती नक्षत्र विवाह हेतु सर्वश्रेष्ठ हैं।</td>
        </tr>
        <tr style="background: #fef7e6;">
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800;">त्रिबल शुद्धि व विवाह लग्न</td>
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #047857; font-weight: 700;">वर लग्न (${r(t.boyLagna)}) व वधू लग्न (${r(t.girlLagna)}) से अष्टम शुद्धि सहित शुभ गोधूलि/अभिजित लग्न चुनें।</td>
        </tr>
        ${o?.marriageTimingAndLongevity?`<tr style="background: #fffdf9;">
                <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800;">संबंध स्थिरता व समय सार</td>
                <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #1e293b;">${r(o.marriageTimingAndLongevity)}</td>
              </tr>`:""}
      </tbody>
    </table>

    ${B("१५. सुखी दांपत्य हेतु शास्त्रोक्त वैदिक पूजा एवं सरल उपाय (Remedial Suggestions)","मंगलमय गृहस्थ कवच")}
    <table style="width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 8.1px;">
      <tbody>
        <tr style="background: #fffdf9;">
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800; width: 26%;">१. गौरी-शंकर एवं रुद्राभिषेक</td>
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #1e293b; width: 74%;">विवाह पूर्व वर-वधू के नाम से भगवान शिव-पार्वती का रुद्राभिषेक एवं श्री लक्ष्मीनारायण पूजन कराने से अखंड सौभाग्य प्राप्त होता है।</td>
        </tr>
        <tr style="background: #fef7e6;">
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800;">२. विशेष दोष निवारण विधान</td>
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #9a3412; font-weight: 600;">${r(Xt)}</td>
        </tr>
        <tr style="background: #fffdf9;">
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #7c2d12; font-weight: 800;">३. व्यावहारिक व वैदिक उपाय</td>
          <td style="padding: 3.5px 7px 5.5px 7px; border: 1px solid #d97706; color: #047857; font-weight: 600; line-height: 1.35;">${_e}</td>
        </tr>
      </tbody>
    </table>
  `,Jt=fi(a,i),Oe=h+m+f>=9?{badge:"अत्यंत शुभ तालमेल",color:"#047857",bg:"#ecfdf5"}:h+m+f>=5?{badge:"संतुलित — संवाद से श्रेष्ठ",color:"#b45309",bg:"#fffbeb"}:{badge:"प्रारंभिक प्रयास व धैर्य अपेक्षित",color:"#be123c",bg:"#fff1f2"},We=h+m+f>=9?`वर की चन्द्र राशि ${t.boyRashi.split(" ")[0]} व वधू की ${t.girlRashi.split(" ")[0]} है; ग्रह मैत्री (${h}/5), गण (${m}/6) व वश्य (${f}/2) तीनों प्रबल हैं। दोनों के बीच सहज भावनात्मक समझ, प्रेम और विचारों की स्पष्ट एकरूपता रहेगी।`:h+m+f>=5?`ग्रह मैत्री (${h}/5), गण (${m}/6) व वश्य (${f}/2) का योग मध्यम है। कुछ निर्णयों में दृष्टिकोण भिन्न हो सकते हैं, किंतु सम्मानजनक संवाद और धैर्य से समय के साथ मजबूत मानसिक जुड़ाव स्थापित होगा।`:`वर (${t.boyRashi.split(" ")[0]}) व वधू (${t.girlRashi.split(" ")[0]}) की ग्रह मैत्री (${h}/5), गण (${m}/6) व वश्य (${f}/2) न्यून होने से प्रारंभिक वर्षों में स्वभाव व सोचने के ढंग में अंतर स्पष्ट रहेगा। ${O.length>0?`${O.slice(0,2).join(" व ")} इस रिश्ते को मजबूत आधार दे रहे हैं — `:""}अहंकार छोड़ने और शांत संवाद रखने से गृहस्थ जीवन सुखमय बनेगा।`,qe=$===7&&(jt.isStrong||Wt.isStrong||Mt.isStrong||zt.isStrong)?{badge:"उत्तम आर्थिक भाग्योदय",color:"#047857",bg:"#ecfdf5"}:$===7||Mt.isStrong||zt.isStrong?{badge:"क्रमिक व स्थिर उन्नति",color:"#b45309",bg:"#fffbeb"}:{badge:"नियोजित प्रबंधन आवश्यक",color:"#be123c",bg:"#fff1f2"},Ve=`भकूट कूट (${$}/7), वर के द्वितीयेश ${jt.lordHi} (${jt.lordPlanet?nt(jt.lordPlanet.houseInLagna):"शुभ"}) व एकादशेश ${Mt.lordHi} तथा वधू के द्वितीयेश ${Wt.lordHi} व एकादशेश ${zt.lordHi} के अनुसार ${$===7?"विवाह के पश्चात् संयुक्त आय, करियर स्थायित्व और बचत-संपत्ति में स्पष्ट वृद्धि होगी। दोनों के सहयोग से आर्थिक लक्ष्य आसानी से पूर्ण होंगे।":"धन-संचय व निवेश में पारदर्शी संयुक्त योजना बनाना आवश्यक रहेगा; भकूट परिहार/लक्ष्मीनारायण पूजन से आर्थिक स्थिरता दृढ़ होगी।"}`,Ge=j===8?{badge:"पूर्ण अनुकूल व आरोग्यप्रद",color:"#047857",bg:"#ecfdf5"}:W?{badge:"परिहार सहित संतुलित",color:"#b45309",bg:"#fffbeb"}:{badge:"नाड़ी शांति अनिवार्य",color:"#be123c",bg:"#fff1f2"},Xe=`नाड़ी कूट (${j}/8), महेन्द्र कूट (${Gt?"शुभ/सिद्ध":"सामान्य"}), वर पंचमेश ${Re.lordHi} व वधू पंचमेश ${Te.lordHi} तथा गुरु बल (वर: ${wt(lt,a)}, वधू: ${wt(st,i)}) से स्पष्ट है कि ${j===8?"जैविक अनुकूलता, स्वास्थ्य रक्षा एवं स्वस्थ-बुद्धिमान संतान सुख के श्रेष्ठ योग बने हुए हैं।":W?"नाड़ी परिहार उपलब्ध होने से स्वास्थ्य व संतान पक्ष सुरक्षित रहेगा; गुरु कृपा से सुखद संतान प्राप्ति होगी।":"एक नाड़ी दोष होने से विवाह पूर्व महामृत्युंजय जप, स्वर्ण-नाड़ी दान और स्वास्थ्य जांच कराना अनिवार्य है।"}`,Je=t.manglikStatus.manglikMatch?{badge:"मांगलिक सुरक्षित व स्थायी",color:"#047857",bg:"#ecfdf5"}:{badge:"मंगल शांति अपेक्षित",color:"#be123c",bg:"#fff1f2"},Ke=L(`वर (${t.manglikStatus.boySeverity}) एवं वधू (${t.manglikStatus.girlSeverity}) के साथ वर सप्तमेश ${Ct.label}, वधू सप्तमेश ${At.label} तथा नवांश लग्न (${d.rashiName.split(" ")[0]} व ${p.rashiName.split(" ")[0]} — ${Y.relation.split("(")[0].trim()}) के परीक्षण से ${t.manglikStatus.manglikMatch?"मांगलिक दोष की कोई बाधा नहीं है (परिहार सिद्ध/दोष-मुक्त) तथा दीर्घकालिक वैवाहिक स्थायित्व सुदृढ़ है।":"एकपक्षीय सक्रिय मंगल हेतु विवाह पूर्व कुंभ/पीपल विवाह व मंगल शांति कराने के पश्चात् वैवाहिक स्थायित्व सुरक्षित होगा।"}`),Qe=K.score>=1&&(qt.isStrong||Vt.isStrong)?{badge:"मधुर व सम्मानजनक संबंध",color:"#047857",bg:"#ecfdf5"}:K.score>=0||h>=3?{badge:"संतुलित पारिवारिक तालमेल",color:"#b45309",bg:"#fffbeb"}:{badge:"संवेदनशील संवाद अपेक्षित",color:"#be123c",bg:"#fff1f2"},Ze=`वर लग्नेश ${a.panchang.lagnaLord} व वधू लग्नेश ${i.panchang.lagnaLord} (${K.relation.split("(")[0].trim()}), चतुर्थ भाव स्वामी (${qt.lordHi}/${Vt.lordHi}) एवं द्वितीय भाव कुटुम्ब योग के अनुसार ${K.score>=1?"ससुराल पक्ष व दोनों परिवारों में परस्पर सम्मान, आत्मीयता और सुखद पारिवारिक सहयोग बना रहेगा।":"दोनों परिवारों की परंपरा व स्वभाव में हल्का अंतर रह सकता है; मधुर वाणी, बड़ों के आदर और स्पष्ट संवाद से पारिवारिक सौहार्द सदैव बना रहेगा।"}`,ti={badge:Jt.windowText,color:"#047857",bg:"#ecfdf5"},ei=Jt.detailText,ii=[{q:"प्रश्न 1: आपसी तालमेल और मानसिक समझ कैसी रहेगी?",status:Oe,a:C.deduplicateParagraph(We,"milan","qa1")},{q:"प्रश्न 2: करियर और आर्थिक भाग्योदय कैसा रहेगा?",status:qe,a:C.deduplicateParagraph(Ve,"finance","qa2")},{q:"प्रश्न 3: संतान सुख और स्वास्थ्य अनुकूलता कैसी है?",status:Ge,a:C.deduplicateParagraph(Xe,"health","qa3")},{q:"प्रश्न 4: मांगलिक स्थिति और वैवाहिक स्थायित्व कैसा है?",status:Je,a:C.deduplicateParagraph(Ke,"milan","qa4")},{q:"प्रश्न 5: ससुराल व पारिवारिक संबंध कैसे रहेंगे?",status:Qe,a:C.deduplicateParagraph(Ze,"family","qa5")},{q:"प्रश्न 6: विवाह के बाद सबसे शुभ समय कब शुरू होगा?",status:ti,a:C.deduplicateParagraph(ei,"dasha","qa6")}].map(s=>`
      <div style="background: #fffdf9; border: 1.4px solid #d97706; border-radius: 6px; padding: 6px 10px 7.5px 10px; margin-bottom: 6.5px;">
        <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-bottom: 3px;">
          <tr>
            <td style="width: 63%; font-size: 9px; font-weight: 900; color: #7c2d12; vertical-align: middle;">${r(s.q)}</td>
            <td style="width: 37%; text-align: right; vertical-align: middle;">
              <span class="milan-status-pill pj-h2c-no-lift" style="display: inline-flex; align-items: center; justify-content: center; line-height: 1.15; vertical-align: middle; text-align: center; background: ${s.status.bg}; border: 1px solid ${s.status.color}; color: ${s.status.color}; border-radius: 4px; padding: 4px 10px; font-size: 7.7px; font-weight: 800; white-space: nowrap; box-sizing: border-box;">${r(s.status.badge)}</span>
            </td>
          </tr>
        </table>
        <div style="font-size: 8.2px; color: #1e293b; line-height: 1.42;">${r(s.a)}</div>
      </div>
    `).join(""),ai=`
    ${rt("वर-वधू के 6 प्रमुख वैवाहिक सवालों के सीधे, सरल एवं शास्त्रोक्त जवाब","पृष्ठ 7 : वैवाहिक प्रश्नोत्तरी (Q&A)",l,!0)}

    ${B("16. वर-वधू के 6 प्रमुख वैवाहिक सवालों के सीधे जवाब (Direct Marriage Q&A)","कुंडली व दशा आधारित सटीक उत्तर")}
    <div style="margin-bottom: 10px;">
      ${ii}
    </div>

    <div style="background: linear-gradient(90deg, #fff6e0 0%, #fde8bf 100%); border: 2px double #b45309; border-radius: 7px; padding: 8px 12px; display: flex; align-items: center; justify-content: space-between; gap: 12px;">
      <div style="flex: 1; min-width: 0; text-align: left;">
        <div style="font-size: 10px; font-weight: 900; color: #7c2d12; margin-bottom: 2.5px;">
          ॥ शुभं भवतु ॥ &bull; ${r(H.appName)} &bull; ${r(H.guideName)}
        </div>
        <div style="font-size: 8.1px; color: #1e293b; line-height: 1.4; font-weight: 600;">
          शुद्ध विवाह मुहूर्त निर्धारण, कुम्भ/विष्णु विवाह, नाड़ी-भकूट शांति अनुष्ठान व वैदिक विवाह संस्कार हेतु संपर्क करें — स्थान: ${r(H.guideAddress)}
        </div>
        <div style="font-size: 8.7px; font-weight: 900; color: #047857; margin-top: 3px;">
          संपर्क / WhatsApp: ${r(H.contactPhone)} &bull; वेबसाइट: ${r(H.websiteFull)} &bull; Email: ${r(H.email)}
        </div>
      </div>
      <div style="flex-shrink: 0; display: block; background: #FFFFFF; border: 1.6px solid #b45309; border-radius: 7px; padding: 5px 6px 5px 6px; width: 90px; box-sizing: border-box; text-align: center; overflow: visible;">
        <div style="width: 62px; height: 62px; margin: 0 auto;">
          ${ht(F.website,62,"#0F172A","#FFFFFF")}
        </div>
        <div class="pj-h2c-no-lift" style="font-size: 7.8px; font-weight: 800; color: #7c2d12; margin-top: 3px; line-height: 1.4; white-space: nowrap; text-align: center; width: 100%; overflow: visible;">स्कैन करें</div>
      </div>
    </div>
  `;return[Z,ke,De,Me,Pe,Ye,ai]}let Rt=null;function he(t,n=5e3){return new Promise((e,a)=>{const i=document.querySelector(`script[src="${t}"]`);if(i){if(i.__loaded){e();return}if(i.__failed)i.remove();else{const p=window.setTimeout(()=>{a(new Error(`Timeout loading ${t}`))},n);i.addEventListener("load",()=>{window.clearTimeout(p),e()},{once:!0}),i.addEventListener("error",()=>{window.clearTimeout(p),a(new Error(`Failed to load ${t}`))},{once:!0});return}}const o=document.createElement("script");o.src=t,o.async=!0;const d=window.setTimeout(()=>{o.__failed=!0,o.remove(),a(new Error(`Timeout loading ${t}`))},n);o.onload=()=>{window.clearTimeout(d),o.__loaded=!0,e()},o.onerror=()=>{window.clearTimeout(d),o.__failed=!0,o.remove(),a(new Error(`Failed to load ${t}`))},document.head.appendChild(o)})}async function xe(){const t=window;return(t.jspdf?.jsPDF||t.jsPDF)&&t.html2canvas?{jsPDF:t.jspdf?.jsPDF||t.jsPDF,html2canvas:t.html2canvas}:(Rt||(Rt=(async()=>{try{try{const[e,a]=await Promise.all([Qt(()=>import("./pdf-vendor-jspdf-DeTVSY1J.js"),Kt([0,1])),Qt(()=>import("./pdf-vendor-html2canvas-B0tyYwQk.js"),[])]),i=e?.jsPDF||e?.default?.jsPDF||e?.default,o=a?.default||a;if(typeof i=="function"&&typeof o=="function")return{jsPDF:i,html2canvas:o}}catch{}const n=[["https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js","https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"],["https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"],["https://unpkg.com/jspdf@2.5.2/dist/jspdf.umd.min.js","https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js"]];for(const[e,a]of n)try{const i=[];t.jspdf?.jsPDF||t.jsPDF||i.push(he(e)),t.html2canvas||i.push(he(a)),i.length>0&&await Promise.all(i);const o=t.jspdf?.jsPDF||t.jsPDF,d=t.html2canvas;if(typeof o=="function"&&typeof d=="function")return{jsPDF:o,html2canvas:d}}catch{}throw new Error("PDF libraries did not initialize")}catch(n){throw Rt=null,n}})()),Rt)}const H={appName:"पण्डित जी ऑनलाइन (Pandit Ji Online)",guideTitle:"मुख्य ज्योतिषाचार्य एवं संस्थापक:",guideName:"ज्योतिषाचार्य पण्डित शशांक शर्मा (वैदिक पुरोहित)",guideAddress:"रुद्रपुर, ऊधम सिंह नगर, उत्तराखण्ड (भारत)",contactPhone:"+91 7017279043",website:"www.panditjionline.online",websiteFull:"https://www.panditjionline.online",email:"internetwebhelp24@gmail.com"};function r(t){return ri(String(t??"")).normalize("NFC").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const be={अ:"a",आ:"aa",इ:"i",ई:"ee",उ:"u",ऊ:"oo",ऋ:"ri",ए:"e",ऐ:"ai",ओ:"o",औ:"au",क:"k",ख:"kh",ग:"g",घ:"gh",च:"ch",छ:"chh",ज:"j",झ:"jh",ट:"t",ठ:"th",ड:"d",ढ:"dh",ण:"n",त:"t",थ:"th",द:"d",ध:"dh",न:"n",प:"p",फ:"ph",ब:"b",भ:"bh",म:"m",य:"y",र:"r",ल:"l",व:"v",श:"sh",ष:"sh",स:"s",ह:"h","ा":"a","ि":"i","ी":"ee","ु":"u","ू":"oo","ृ":"ri","े":"e","ै":"ai","ो":"o","ौ":"au","ं":"n","ँ":"n","ः":"h","्":"","०":"0","१":"1","२":"2","३":"3","४":"4","५":"5","६":"6","७":"7","८":"8","९":"9"};function $t(t){const n=String(t||"Yajman").trim();let e="";for(const a of n)be[a]!==void 0?e+=be[a]:/[A-Za-z0-9_.-]/.test(a)?e+=a:/\s/.test(a)&&(e+="_");return e.replace(/_+/g,"_").replace(/^_+|_+$/g,"")||"Yajman"}const fe=[{name:"प्रथम (तनु/लग्न भाव)",karaka:"सूर्य (देह, व्यक्तित्व, आयु, यश)"},{name:"द्वितीय (धन/कुटुम्ब भाव)",karaka:"गुरु (संचित धन, वाणी, परिवार)"},{name:"तृतीय (सहज/पराक्रम भाव)",karaka:"मंगल (साहस, छोटे भाई-बहन, पुरुषार्थ)"},{name:"चतुर्थ (सुख/मातृ भाव)",karaka:"चन्द्र/बुध (माता, भूमि, भवन, वाहन)"},{name:"पंचम (संतान/विद्या भाव)",karaka:"गुरु (शिक्षा, बुद्धि, संतान, पूर्वपुण्य)"},{name:"षष्ठ (रिपु/रोग भाव)",karaka:"मंगल/शनि (रोग, ऋण, शत्रु, प्रतिस्पर्धा)"},{name:"सप्तम (जाया/विवाह भाव)",karaka:"शुक्र (जीवनसाथी, वैवाहिक सुख, व्यापार)"},{name:"अष्टम (आयु/मृत्यु भाव)",karaka:"शनि (दीर्घायु, गुप्त विद्या, आकस्मिक घटना)"},{name:"नवम (भाग्य/धर्म भाव)",karaka:"गुरु/सूर्य (भाग्य, धर्म, गुरु, तीर्थयात्रा)"},{name:"दशम (कर्म/राज्य भाव)",karaka:"सूर्य/बुध/गुरु/शनि (आजीविका, पद-प्रतिष्ठा, पिता)"},{name:"एकादश (लाभ/आय भाव)",karaka:"गुरु (आय, मनोकामना पूर्ति, ज्येष्ठ भ्राता)"},{name:"द्वादश (व्यय/मोक्ष भाव)",karaka:"शनि/केतु (व्यय, विदेश यात्रा, मोक्ष, शैया सुख)"}],me={1:"मंगल",2:"शुक्र",3:"बुध",4:"चन्द्र",5:"सूर्य",6:"बुध",7:"शुक्र",8:"मंगल",9:"गुरु",10:"शनि",11:"शनि",12:"गुरु"};function Yt(t){const n=(t%30+30)%30,e=Math.floor(n),a=(n-e)*60,i=Math.floor(a),o=Math.round((a-i)*60);return`${String(e).padStart(2,"0")}° ${String(i).padStart(2,"0")}′ ${String(Math.min(59,o)).padStart(2,"0")}″`}function mi(t){const n=t.phase1Astronomy?.sripatiBhavas;if(n&&n.length===12)return n.map((i,o)=>{const d=fe[o]||{name:`भाव ${i.houseNumber}`,karaka:"सामान्य"},p=t.planets.filter(c=>i.occupantIds.includes(c.id)),l=p.length>0?p.map(c=>`${c.hindiName} (${c.degInt}°)`).join(", "):"— (भाव रिक्त)";return{houseNumber:i.houseNumber,bhavaName:d.name,significator:d.karaka,rashiName:`${i.madhyaRashiNameHi} (${i.madhyaRashiNumber})`,rashiLord:me[i.madhyaRashiNumber]||"गुरु",madhyaDMS:i.madhyaDMS,sandhiStartDMS:i.sandhiStartDMS,sandhiEndDMS:i.sandhiEndDMS,planets:l}});const e=t.panchang.lagnaDegreeDMS.match(/(\d+)°\s*(\d+)/),a=e?parseInt(e[1],10)+parseInt(e[2],10)/60:t.panchang.lagnaDegInt||15.25;return t.lagnaChart.map((i,o)=>{const d=fe[o]||{name:`भाव ${i.houseNumber}`,karaka:"सामान्य"},p=(a%30+30)%30,l=((p-15)%30+30)%30,c=((p+15)%30+30)%30,g=i.planets&&i.planets.length>0?i.planets.map(u=>`${u.hindiName} (${u.degInt}°)`).join(", "):"— (भाव रिक्त)";return{houseNumber:i.houseNumber,bhavaName:d.name,significator:d.karaka,rashiName:`${i.rashiName} (${i.rashiNumber})`,rashiLord:me[i.rashiNumber]||"गुरु",madhyaDMS:Yt(p),sandhiStartDMS:Yt(l),sandhiEndDMS:Yt(c),planets:g}})}function ui(t,n){if(n)return n.planets.map(o=>{const d=t.find(l=>l.id===o.id);let p="बली (Strong)";return o.gradeHi.includes("अति बली")?p="अति बली (Exalted/Strong)":o.gradeHi.includes("बली")?p="बली (Strong)":o.gradeHi.includes("मध्यम")?p="मध्यम (Moderate)":p="निर्बल (Needs Remedy)",{planet:d?.hindiName||o.hindiName,englishName:o.englishName,sthanaBala:Math.round(o.sthanaBala.total),digBala:Math.round(o.digBala),cheshtaBala:Math.round(o.cheshtaBala),naisargikaBala:Math.round(o.naisargikaBala),kalaBala:Math.round(o.kalaBala.total),drikBala:Math.round(o.drikBala),totalVirupas:Math.round(o.totalVirupas),totalRupas:`${o.totalRupas.toFixed(2)} रूप`,requiredRupas:`${o.requiredRupas.toFixed(2)} रूप`,strengthPct:Math.min(100,o.strengthPct),grade:p,remedyHint:o.remedyHintHi}});const e={सूर्य:60,चंद्र:51.4,चन्द्र:51.4,शुक्र:42.9,गुरु:34.3,बुध:25.7,मंगल:17.1,शनि:8.6,राहु:30,केतु:30},a={सूर्य:"6.50 रूप",चंद्र:"6.00 रूप",चन्द्र:"6.00 रूप",मंगल:"5.00 रूप",बुध:"7.00 रूप",गुरु:"6.50 रूप",शुक्र:"5.50 रूप",शनि:"5.00 रूप",राहु:"5.00 रूप",केतु:"5.00 रूप"},i={गुरु:1,बुध:1,सूर्य:10,मंगल:10,शनि:7,चंद्र:4,चन्द्र:4,शुक्र:4,राहु:10,केतु:4};return t.map(o=>{let d=135;o.dignity.includes("उच्च")?d=195:o.dignity.includes("स्वगृही")?d=176:o.dignity.includes("मित्र")?d=154:o.dignity.includes("सम")?d=132:o.dignity.includes("शत्रु")?d=108:o.dignity.includes("नीच")&&(d=86);const p=i[o.hindiName]||1,l=Math.min(Math.abs(o.houseInLagna-p),12-Math.abs(o.houseInLagna-p)),c=Math.round(60-l*8.5),g=o.isRetrograde?54:o.isCombust?22:42,u=e[o.hindiName]||30,b=92+o.pada*6,v=[1,4,5,7,9,10,11].includes(o.houseInLagna)?24:14,y=Math.round(d+c+g+u+b+v),S=(y/60).toFixed(2),D=Math.min(99,Math.max(42,Math.round(y/440*100)));let k="बली (Strong)",f="शुभ फलप्रद स्थिति — नित्य इष्ट स्मरण पर्याप्त";return D>=84?(k="अति बली (Exalted/Strong)",f="पूर्ण राजयोगकारी बल — श्रेष्ठ नेतृत्व एवं उन्नति"):D>=68?(k="बली (Strong)",f="अनुकूल ग्रह बल — कार्यसिद्धि एवं स्थिर प्रगति"):D>=55?(k="मध्यम (Moderate)",f=`${o.hindiName} के बीज मंत्र का नित्य १०८ जप शुभदायी`):(k="निर्बल (Needs Remedy)",f=`${o.hindiName} शांति दान एवं वैदिक जप अनुष्ठान आवश्यक`),{planet:o.hindiName,englishName:o.name,sthanaBala:d,digBala:c,cheshtaBala:g,naisargikaBala:Math.round(u),kalaBala:b,drikBala:v,totalVirupas:y,totalRupas:`${S} रूप`,requiredRupas:a[o.hindiName]||"5.50 रूप",strengthPct:D,grade:k,remedyHint:f}})}function yi(t){const n=t.panchang.lagnaName.split(" ")[0],e=t.lucky,a={मेष:{jeevanRatna:"मूंगा (Red Coral) — लग्नेश मंगल हेतु",bhagyaRatna:"पुखराज (Yellow Sapphire) — भाग्येश गुरु हेतु",ishtaRatna:"माणिक्य (Ruby) — पंचमेश सूर्य हेतु",avoidStones:"नीलम, पन्ना एवं हीरा बिना परामर्श न पहनें",primaryRudraksha:"३ मुखी रुद्राक्ष (अग्नि देव स्वरूप — मंगल बलवर्धक)",secondaryRudraksha:"५ मुखी + १ मुखी रुद्राक्ष (गुरु एवं सूर्य कृपा हेतु)",rudrakshaMantra:"ॐ क्लीं नमः ॥ ॐ अं अङ्गारकाय नमः ॥",rudrakshaBenefits:"आत्मविश्वास, भूमि-भवन लाभ, रक्तचाप संतुलन एवं मंगल दोष शांति।"},वृषभ:{jeevanRatna:"हीरा / ओपल (Diamond / White Fire Opal) — लग्नेश शुक्र हेतु",bhagyaRatna:"नीलम (Blue Sapphire) — भाग्येश एवं कर्मेश शनि हेतु",ishtaRatna:"पन्ना (Emerald) — पंचमेश बुध हेतु",avoidStones:"पुखराज, मूंगा एवं मोती धारण न करें",primaryRudraksha:"६ मुखी रुद्राक्ष (भगवान कार्तिकेय एवं शुक्र कृपा हेतु)",secondaryRudraksha:"७ मुखी + ४ मुखी रुद्राक्ष (लक्ष्मी-शनि एवं बुध बल हेतु)",rudrakshaMantra:"ॐ ह्रीं हुं नमः ॥ ॐ शुं शुक्राय नमः ॥",rudrakshaBenefits:"वैवाहिक सुख, ऐश्वर्य, व्यापारिक उन्नति एवं कला/धन वृद्धि।"},मिथुन:{jeevanRatna:"पन्ना (Natural Emerald) — लग्नेश बुध हेतु",bhagyaRatna:"नीलम (Blue Sapphire) — भाग्येश शनि हेतु",ishtaRatna:"हीरा / ओपल (Diamond / Opal) — पंचमेश शुक्र हेतु",avoidStones:"मूंगा, माणिक्य एवं पुखराज से परहेज करें",primaryRudraksha:"४ मुखी रुद्राक्ष (ब्रह्मा देव स्वरूप — बुध प्रज्ञा वर्धक)",secondaryRudraksha:"६ मुखी + गणेश रुद्राक्ष (विद्या, वाणी एवं व्यापार सिद्धि)",rudrakshaMantra:"ॐ ह्रीं नमः ॥ ॐ बुं बुधाय नमः ॥",rudrakshaBenefits:"तीव्र बुद्धि, वाणी प्रभाव, व्यापारिक निर्णय क्षमता एवं नसों की मजबूती।"},कर्क:{jeevanRatna:"सच्चा मोती (Natural South Sea Pearl) — लग्नेश चन्द्र हेतु",bhagyaRatna:"पुखराज (Yellow Sapphire) — भाग्येश गुरु हेतु",ishtaRatna:"मूंगा (Red Coral) — दशमेश/पंचमेश योगकारक मंगल हेतु",avoidStones:"नीलम, हीरा एवं पन्ना धारण न करें",primaryRudraksha:"२ मुखी रुद्राक्ष (अर्धनारीश्वर स्वरूप — चन्द्र मानसिक शांति हेतु)",secondaryRudraksha:"३ मुखी + ५ मुखी रुद्राक्ष (योगकारक मंगल एवं गुरु बल हेतु)",rudrakshaMantra:"ॐ नमः ॥ ॐ सों सोमाय नमः ॥",rudrakshaBenefits:"मानसिक शांति, पारिवारिक सामंजस्य, राज्यकृपा एवं अचल संपत्ति लाभ।"},सिंह:{jeevanRatna:"माणिक्य (Burmese Ruby) — लग्नेश सूर्य हेतु",bhagyaRatna:"मूंगा (Red Coral) — भाग्येश व चतुर्थेश योगकारक मंगल हेतु",ishtaRatna:"पुखराज (Yellow Sapphire) — पंचमेश गुरु हेतु",avoidStones:"नीलम एवं हीरा कभी धारण न करें",primaryRudraksha:"१ मुखी अथवा १२ मुखी रुद्राक्ष (भगवान सूर्य एवं शिव तेज हेतु)",secondaryRudraksha:"३ मुखी + ५ मुखी रुद्राक्ष (मंगल-गुरु राजयोग बल हेतु)",rudrakshaMantra:"ॐ ह्रीं नमः ॥ ॐ घृणि सूर्याय नमः ॥",rudrakshaBenefits:"प्रशासनिक तेज, राजकीय सम्मान, उच्च पद प्राप्ति एवं हृदय/नेत्र बल।"},कन्या:{jeevanRatna:"पन्ना (Emerald) — लग्नेश एवं कर्मेश बुध हेतु",bhagyaRatna:"हीरा / ओपल (Diamond / Opal) — भाग्येश शुक्र हेतु",ishtaRatna:"नीलम (Blue Sapphire) — पंचमेश शनि हेतु",avoidStones:"मूंगा, मोती एवं माणिक्य धारण न करें",primaryRudraksha:"४ मुखी रुद्राक्ष (बुध-ब्रह्मा कृपा एवं बौद्धिक तेज हेतु)",secondaryRudraksha:"६ मुखी + ७ मुखी रुद्राक्ष (भाग्येश शुक्र एवं पंचमेश शनि हेतु)",rudrakshaMantra:"ॐ ह्रीं नमः ॥ ॐ बुं बुधाय नमः ॥",rudrakshaBenefits:"वाणिज्य-व्यापार में अपार लाभ, शिक्षा में श्रेष्ठता एवं धन संचय।"},तुला:{jeevanRatna:"हीरा / सफेद पुखराज / ओपल — लग्नेश शुक्र हेतु",bhagyaRatna:"पन्ना (Emerald) — भाग्येश बुध हेतु",ishtaRatna:"नीलम (Blue Sapphire) — चतुर्थेश/पंचमेश योगकारक शनि हेतु",avoidStones:"माणिक्य, मूंगा एवं पुखराज से परहेज करें",primaryRudraksha:"६ मुखी रुद्राक्ष (शुक्र एवं कार्तिकेय कृपा हेतु)",secondaryRudraksha:"७ मुखी + ४ मुखी रुद्राक्ष (योगकारक शनि एवं भाग्येश बुध हेतु)",rudrakshaMantra:"ॐ ह्रीं हुं नमः ॥ ॐ शुं शुक्राय नमः ॥",rudrakshaBenefits:"दाम्पत्य सुख, भौतिक वैभव, न्यायिक विजय एवं शनि-शुक्र राजयोग।"},वृश्चिक:{jeevanRatna:"मूंगा (Red Coral) — लग्नेश मंगल हेतु",bhagyaRatna:"सच्चा मोती (Natural Pearl) — भाग्येश चन्द्र हेतु",ishtaRatna:"पुखराज (Yellow Sapphire) एवं माणिक्य (Ruby) — गुरु व सूर्य हेतु",avoidStones:"पन्ना, हीरा एवं नीलम धारण न करें",primaryRudraksha:"३ मुखी रुद्राक्ष (मंगल तेज एवं साहस वृद्धि हेतु)",secondaryRudraksha:"२ मुखी + ५ मुखी रुद्राक्ष (भाग्येश चन्द्र एवं धनेश गुरु हेतु)",rudrakshaMantra:"ॐ क्लीं नमः ॥ ॐ अं अङ्गारकाय नमः ॥",rudrakshaBenefits:"शत्रु विजय, आकस्मिक धन लाभ, साहस एवं गूढ़ विद्या में सिद्धि।"},धनु:{jeevanRatna:"पुखराज (Ceylon Yellow Sapphire) — लग्नेश गुरु हेतु",bhagyaRatna:"माणिक्य (Ruby) — भाग्येश सूर्य हेतु",ishtaRatna:"मूंगा (Red Coral) — पंचमेश मंगल हेतु",avoidStones:"नीलम एवं हीरा धारण न करें",primaryRudraksha:"५ मुखी रुद्राक्ष (कालाग्नि रुद्र स्वरूप — बृहस्पति कृपा हेतु)",secondaryRudraksha:"१२ मुखी + ३ मुखी रुद्राक्ष (सूर्य एवं मंगल राजयोग बल हेतु)",rudrakshaMantra:"ॐ ह्रीं नमः ॥ ॐ बृं बृहस्पतये नमः ॥",rudrakshaBenefits:"आध्यात्मिक तेज, उच्च शिक्षा, राज्य सम्मान एवं संतान सुख।"},मकर:{jeevanRatna:"नीलम (Ceylon Blue Sapphire) — लग्नेश शनि हेतु",bhagyaRatna:"पन्ना (Emerald) — भाग्येश बुध हेतु",ishtaRatna:"हीरा / ओपल (Diamond / Opal) — योगकारक शुक्र हेतु",avoidStones:"मूंगा, मोती एवं माणिक्य धारण न करें",primaryRudraksha:"७ मुखी रुद्राक्ष (महालक्ष्मी एवं शनि कृपा हेतु)",secondaryRudraksha:"६ मुखी + ४ मुखी रुद्राक्ष (योगकारक शुक्र एवं भाग्येश बुध हेतु)",rudrakshaMantra:"ॐ हुं नमः ॥ ॐ शं शनैश्चराय नमः ॥",rudrakshaBenefits:"स्थायी संपत्ति, उद्योग-व्यापार में सफलता, शनि पीड़ा मुक्ति एवं दीर्घायु।"},कुंभ:{jeevanRatna:"नीलम (Blue Sapphire) — लग्नेश शनि हेतु",bhagyaRatna:"हीरा / ओपल (Diamond / Opal) — चतुर्थेश/भाग्येश योगकारक शुक्र हेतु",ishtaRatna:"पन्ना (Emerald) — पंचमेश बुध हेतु",avoidStones:"मूंगा, मोती एवं पुखराज बिना परामर्श न पहनें",primaryRudraksha:"७ मुखी रुद्राक्ष (लग्नेश शनि एवं सप्तमातृका कृपा हेतु)",secondaryRudraksha:"६ मुखी + ४ मुखी रुद्राक्ष (भाग्येश शुक्र एवं पंचमेश बुध हेतु)",rudrakshaMantra:"ॐ हुं नमः ॥ ॐ शं शनैश्चराय नमः ॥",rudrakshaBenefits:"नवाचार, शोध, राजयोग प्राप्ति, आर्थिक स्थिरता एवं मानसिक एकाग्रता।"},कुम्भ:{jeevanRatna:"नीलम (Blue Sapphire) — लग्नेश शनि हेतु",bhagyaRatna:"हीरा / ओपल (Diamond / Opal) — चतुर्थेश/भाग्येश योगकारक शुक्र हेतु",ishtaRatna:"पन्ना (Emerald) — पंचमेश बुध हेतु",avoidStones:"मूंगा, मोती एवं पुखराज बिना परामर्श न पहनें",primaryRudraksha:"७ मुखी रुद्राक्ष (लग्नेश शनि एवं सप्तमातृका कृपा हेतु)",secondaryRudraksha:"६ मुखी + ४ मुखी रुद्राक्ष (भाग्येश शुक्र एवं पंचमेश बुध हेतु)",rudrakshaMantra:"ॐ हुं नमः ॥ ॐ शं शनैश्चराय नमः ॥",rudrakshaBenefits:"नवाचार, शोध, राजयोग प्राप्ति, आर्थिक स्थिरता एवं मानसिक एकाग्रता।"},मीन:{jeevanRatna:"पुखराज (Yellow Sapphire) — लग्नेश एवं कर्मेश गुरु हेतु",bhagyaRatna:"मूंगा (Red Coral) — भाग्येश व धनेश मंगल हेतु",ishtaRatna:"सच्चा मोती (Natural Pearl) — पंचमेश चन्द्र हेतु",avoidStones:"पन्ना, हीरा एवं नीलम धारण न करें",primaryRudraksha:"५ मुखी रुद्राक्ष (देवगुरु बृहस्पति एवं शिव कृपा हेतु)",secondaryRudraksha:"३ मुखी + २ मुखी रुद्राक्ष (भाग्येश मंगल एवं पंचमेश चन्द्र हेतु)",rudrakshaMantra:"ॐ ह्रीं नमः ॥ ॐ बृं बृहस्पतये नमः ॥",rudrakshaBenefits:"सुख-शांति, ज्ञान-विज्ञान, प्रचुर धन-धान्य एवं आध्यात्मिक उन्नति।"}},i=a[n]||a.मेष;return{jeevanRatna:i.jeevanRatna||e.ratnaName,bhagyaRatna:i.bhagyaRatna||"पुखराज (Yellow Sapphire)",ishtaRatna:i.ishtaRatna||e.uparatnaName,uparatna:e.uparatnaName,weightRatti:"५.२५ से ६.२५ रत्ती (शरीर के वजन के १०वें भाग के अनुसार)",metalAndFinger:e.ratnaMetalAndFinger,wearingDayAndTime:`${e.luckyDays} को प्रातः शुक्ल पक्ष में सूर्योदय के १ घंटे के भीतर (शुभ होरा में)`,pranaPratishthaMantra:e.beejMantra,avoidStones:i.avoidStones||"नीलम व गोमेद बिना कुंडली सूक्ष्म परीक्षण न पहनें",primaryRudraksha:i.primaryRudraksha||e.rudraksha,secondaryRudraksha:i.secondaryRudraksha||"३ मुखी + ७ मुखी रुद्राक्ष",rudrakshaMantra:i.rudrakshaMantra||"ॐ नमः शिवाय ॥",rudrakshaBenefits:i.rudrakshaBenefits||"नवग्रह संतुलन, आरोग्य एवं मानसिक शांति।"}}function Tt(t,n,e,a=200){const i="'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', sans-serif",o={1:{rashiX:50,rashiY:43.2,pX:50,pY:25.5,maxPerLine:2,maxWidthU:27,maxHeightU:17},2:{rashiX:25,rashiY:20.8,pX:25,pY:9.6,maxPerLine:2,isOuterTriangle:!0,maxWidthU:23,maxHeightU:11.2},3:{rashiX:20.8,rashiY:25.5,pX:9.4,pY:25.5,maxPerLine:1,isSideTriangle:!0,isOuterTriangle:!0,maxWidthU:13,maxHeightU:15.5},4:{rashiX:43.2,rashiY:50,pX:24,pY:50,maxPerLine:2,maxWidthU:27,maxHeightU:17},5:{rashiX:20.8,rashiY:74.5,pX:9.4,pY:74.5,maxPerLine:1,isSideTriangle:!0,isOuterTriangle:!0,maxWidthU:13,maxHeightU:15.5},6:{rashiX:25,rashiY:79.2,pX:25,pY:90.4,maxPerLine:2,isOuterTriangle:!0,maxWidthU:23,maxHeightU:11.2},7:{rashiX:50,rashiY:56.8,pX:50,pY:74.5,maxPerLine:2,maxWidthU:27,maxHeightU:17},8:{rashiX:75,rashiY:79.2,pX:75,pY:90.4,maxPerLine:2,isOuterTriangle:!0,maxWidthU:23,maxHeightU:11.2},9:{rashiX:79.2,rashiY:74.5,pX:90.6,pY:74.5,maxPerLine:1,isSideTriangle:!0,isOuterTriangle:!0,maxWidthU:13,maxHeightU:15.5},10:{rashiX:56.8,rashiY:50,pX:76,pY:50,maxPerLine:2,maxWidthU:27,maxHeightU:17},11:{rashiX:79.2,rashiY:25.5,pX:90.6,pY:25.5,maxPerLine:1,isSideTriangle:!0,isOuterTriangle:!0,maxWidthU:13,maxHeightU:15.5},12:{rashiX:75,rashiY:20.8,pX:75,pY:9.6,maxPerLine:2,isOuterTriangle:!0,maxWidthU:23,maxHeightU:11.2}};let d="";for(const p of t){const l=o[p.houseNumber];if(!l)continue;const c=p.planets||[],g=c.length>=3,u=l.isSideTriangle?c.length>=4?2:1:c.length>=5?3:g?2:l.maxPerLine,b=c.map(x=>l.isSideTriangle||g?`${x.shortHindi||x.chartLabel}`:`${x.chartLabel||x.shortHindi}`),v=[];for(let x=0;x<b.length;x+=u)v.push(b.slice(x,x+u).join(" "));d+=`
      <text x="${l.rashiX}" y="${l.rashiY}" text-anchor="middle" dominant-baseline="central" fill="#b45309" font-size="3.1" font-weight="800" font-family="${i}">${p.rashiNumber}</text>
    `;const y=Math.max(1,...v.map(x=>Array.from(x).length)),S=l.isSideTriangle?v.length>=3?2.15:2.55:l.isOuterTriangle?v.length>=2?2.35:2.8:b.length>3?2.45:2.95,D=l.maxWidthU/Math.max(4,y*.66),k=l.maxHeightU/Math.max(1,v.length*1.24),f=Number(Math.max(1.85,Math.min(S,D,k)).toFixed(2)),w=Number((f*1.18).toFixed(2));v.forEach((x,h)=>{const m=(h-(v.length-1)/2)*w;d+=`
        <text x="${l.pX}" y="${(l.pY+m).toFixed(2)}" dy="-0.05em" text-anchor="middle" dominant-baseline="central" fill="${h===0?"#7c2d12":"#1e293b"}" font-size="${f}" font-weight="800" font-family="${i}">${r(x)}</text>
      `})}return`
    <div style="width: 100%; background: #fffdf9; border: 1.5px solid #b45309; border-radius: 6px; padding: 7px 7px 6px 7px; text-align: center; box-sizing: border-box; font-family: ${i}; overflow: visible;">
      <div class="pj-h2c-no-lift" style="font-size: 9px; font-weight: 800; color: #7c2d12; padding-top: 1px; margin-bottom: 1.5px; line-height: 1.42; overflow: visible;">${r(n)}</div>
      <div class="pj-h2c-no-lift" style="font-size: 7.7px; color: #475569; padding-top: 1px; padding-bottom: 1px; margin-bottom: 5px; line-height: 1.42; font-weight: 600; overflow: visible;">${r(e)}</div>
      <div style="width: ${a}px; height: ${a}px; max-width: 100%; margin: 0 auto; box-sizing: border-box; overflow: hidden;">
        <svg class="vedic-chart-svg" data-chart-size="${a}" viewBox="0 0 100 100" width="${a}" height="${a}" preserveAspectRatio="xMidYMid meet" style="display: block; width: ${a}px; height: ${a}px; margin: 0 auto; background: #fffbeb; border: 1.5px solid #9a3412; border-radius: 4px; box-sizing: border-box;">
          <rect x="1.5" y="1.5" width="97" height="97" fill="none" stroke="#9a3412" stroke-width="0.8" />
          <rect x="3" y="3" width="94" height="94" fill="none" stroke="#d97706" stroke-opacity="0.38" stroke-width="0.35" />
          <line x1="1.5" y1="1.5" x2="98.5" y2="98.5" stroke="#b45309" stroke-width="0.6" />
          <line x1="98.5" y1="1.5" x2="1.5" y2="98.5" stroke="#b45309" stroke-width="0.6" />
          <polygon points="50,1.5 98.5,50 50,98.5 1.5,50" fill="none" stroke="#9a3412" stroke-width="0.7" />
          <text x="50" y="50.4" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="#b45309" fill-opacity="0.14" font-size="5.6" font-weight="bold" font-family="${i}">ॐ</text>
          ${d}
        </svg>
      </div>
    </div>
  `}function rt(t,n,e,a=!1){const i=`<img src="${tt}" alt="Pandit Ji Online" style="width: 30px; height: 30px; min-width: 30px; max-width: 30px; border-radius: 50%; object-fit: cover; border: 1.5px solid #D4AF37; background: #0F172A; display: block;" />`,o=`<img src="${tt}" alt="Pandit Ji Online" style="width: 40px; height: 40px; min-width: 40px; max-width: 40px; border-radius: 50%; object-fit: cover; border: 2px solid #D4AF37; background: #0F172A; display: block; margin: 0 auto;" />`,d='पण्डित जी ऑनलाइन <span class="milan-dms-num" style="display: inline-block; margin-left: 2px; font-weight: 800; letter-spacing: 0.2px;">(Pandit&nbsp;Ji&nbsp;Online)</span>';return a?`
      <table style="width: 100%; table-layout: fixed; border-collapse: collapse; background: linear-gradient(90deg, #fff6e0 0%, #fde8bf 100%); border: 1.5px solid #b45309; border-radius: 6px; margin-bottom: 6px; box-sizing: border-box;">
        <tr>
          <td style="padding: 4px 4px 4px 8px; vertical-align: middle; width: 38px;">
            ${i}
          </td>
          <td style="padding: 3.5px 6px 7px 4px; vertical-align: middle; text-align: left; width: 53%;">
            <div class="pj-h2c-no-lift" style="font-size: 8.7px; font-weight: 800; color: #9a3412; line-height: 1.36;">॥ श्री गणेशाय नमः ॥ &bull; ${d} (${r(n)})</div>
            <div class="pj-h2c-no-lift" style="font-size: 10.8px; font-weight: 900; color: #7c2d12; line-height: 1.36; margin-top: 1.5px;">${r(t)}</div>
          </td>
          <td style="padding: 3.5px 9px 7px 6px; vertical-align: middle; text-align: right; width: 41%;">
            <div class="pj-h2c-no-lift" style="font-size: 8.5px; color: #1e293b; font-weight: 700; line-height: 1.36;">${e}</div>
            <div class="pj-h2c-no-lift" style="font-size: 7.8px; color: #78350f; margin-top: 1.5px; line-height: 1.32; font-weight: 600;">ज्योतिषाचार्य पण्डित शशांक शर्मा &bull; ${r(H.contactPhone)} &bull; ${r(H.website)}</div>
          </td>
        </tr>
      </table>
    `:`
    <div style="background: linear-gradient(135deg, #fff9ec 0%, #fdecc8 100%); border: 2.5px double #b45309; border-radius: 6px; padding: 7px 10px 8px 10px; margin-bottom: 6px; text-align: center; box-sizing: border-box; width: 100%;">
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 4px;">
        <tr>
          <td style="width: 48px; vertical-align: middle; text-align: left;">${o}</td>
          <td style="vertical-align: middle; text-align: center;">
            <div class="pj-h2c-no-lift" style="font-size: 9.4px; font-weight: 800; color: #7c2d12; margin-bottom: 3.5px; line-height: 1.42; overflow: visible;">
              ॥ ॐ श्री गणेशाय नमः ॥ &bull; ॥ श्री गुरुभ्यो नमः ॥ &bull; ${d}
            </div>
            <div style="margin-bottom: 4px;">
              <span class="milan-status-pill pj-h2c-no-lift" style="display: inline-flex; align-items: center; justify-content: center; line-height: 1.15; vertical-align: middle; background: #fffdf6; border: 1.2px solid #b45309; color: #7c2d12; font-size: 8.2px; font-weight: 700; padding: 4px 11px; border-radius: 4px; box-sizing: border-box; white-space: nowrap;">
                ${r(n)}
              </span>
            </div>
            <div class="pj-h2c-no-lift" style="font-size: 13.4px; font-weight: 900; color: #7c2d12; margin-bottom: 4.5px; line-height: 1.42; overflow: visible;">
              ${r(t)}
            </div>
            <div class="pj-h2c-no-lift" style="font-size: 9.2px; color: #1e293b; font-weight: 700; line-height: 1.4; overflow: visible;">
              ${e}
            </div>
          </td>
          <td style="width: 48px; vertical-align: middle;"></td>
        </tr>
      </table>
      <div class="pj-h2c-no-lift" style="border-top: 1px solid #d97706; padding-top: 3.5px; font-size: 8.2px; color: #334155; line-height: 1.38;">
        <b style="color: #7c2d12;">${r(H.guideTitle)}</b> <b style="color:#1e293b;">${r(H.guideName)}</b> &bull;
        <span>स्थान: ${r(H.guideAddress)} &bull; संपर्क/WhatsApp: <b style="color: #7c2d12;">${r(H.contactPhone)}</b> &bull; <b style="color:#9a3412;">${r(H.website)}</b></span>
      </div>
    </div>
  `}function vi(t,n){return`
    <table style="width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 8.2px; color: #334155; box-sizing: border-box; line-height: 1.32;">
      <tr>
        <td style="padding: 0 0 3px 0; text-align: left; vertical-align: middle; width: 82%; white-space: nowrap;">
          <b style="color: #7c2d12;">पण्डित जी ऑनलाइन (${r(H.website)})</b> &bull; ज्योतिषाचार्य पण्डित शशांक शर्मा &bull; WhatsApp: <b style="color:#1e293b;">${r(H.contactPhone)}</b> &bull; ${r(H.email)}
        </td>
        <td style="padding: 0 0 3px 0; text-align: right; vertical-align: middle; width: 18%; color: #7c2d12; font-weight: 800; white-space: nowrap;">
          पृष्ठ ${t} / ${n}
        </td>
      </tr>
    </table>
  `}function B(t,n){return`
    <table style="width: 100%; table-layout: fixed; border-collapse: collapse; margin-top: 2px; margin-bottom: 5px; background: linear-gradient(90deg, #fff3d6 0%, #fde9c4 100%); border-left: 4px solid #9a3412; border-top: 1px solid #d97706; border-right: 1px solid #d97706; border-bottom: 1px solid #d97706; border-radius: 4px; box-sizing: border-box;">
      <tr>
        <td style="padding: 4.5px 8px; font-size: 9.2px; font-weight: 800; color: #7c2d12; vertical-align: middle; text-align: left; width: ${n?"64%":"100%"}; line-height: 1.3;">
          ${r(t)}
        </td>
        ${n?`
        <td style="padding: 4.5px 8px 4.5px 4px; text-align: right; vertical-align: middle; width: 36%; white-space: nowrap;">
          <span class="milan-status-pill pj-h2c-no-lift" style="display: inline-flex; align-items: center; justify-content: center; line-height: 1.15; vertical-align: middle; font-size: 7.8px; color: #7c2d12; background: #fffdf9; padding: 3.5px 9px; border-radius: 4px; border: 1px solid #b45309; white-space: nowrap; font-weight: 700; box-sizing: border-box;">
            ${r(n)}
          </span>
        </td>`:""}
      </tr>
    </table>
  `}const dt="'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', 'Kohinoor Devanagari', 'Noto Sans Bengali', 'Noto Sans Gujarati', 'Noto Sans Tamil', 'Noto Sans Telugu', 'Noto Sans Kannada', 'Noto Sans Malayalam', 'Noto Sans Gurmukhi', 'Noto Sans', Arial, sans-serif";function wi(t){if(typeof document>"u"||!["bn","pa","ta","te","kn","ml","gu"].includes(t))return;const n="vedic-pdf-regional-fonts";if(document.getElementById(n))return;const e=document.createElement("link");e.id=n,e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;700&family=Noto+Sans+Gujarati:wght@400;700&family=Noto+Sans+Gurmukhi:wght@400;700&family=Noto+Sans+Tamil:wght@400;700&family=Noto+Sans+Telugu:wght@400;700&family=Noto+Sans+Kannada:wght@400;700&family=Noto+Sans+Malayalam:wght@400;700&display=swap",document.head.appendChild(e)}const $i=[["सू","Su"],["चं","Mo"],["मं","Ma"],["बु","Me"],["गु","Ju"],["शु","Ve"],["श","Sa"],["रा","Ra"],["के","Ke"],["च","Mo"],["(व*)","(R)"],["(अ^)","(C)"]];function ue(t,n){if(n==="hi")return;const e=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),a=[];let i=e.nextNode();for(;i;)a.push(i),i=e.nextNode();for(const o of a){const d=o.nodeValue||"";if(!d.trim()||d.trim()==="ॐ")continue;const p=o.parentElement;if(p&&p.closest("svg.vedic-chart-svg")){if(n==="en"||n==="hinglish"){let l=d;for(const[c,g]of $i)l.includes(c)&&(l=l.split(c).join(g));o.nodeValue=yt(l,n)}else o.nodeValue=yt(d,n);continue}o.nodeValue=yt(d,n)}}function ye(t,n,e){return`
    <div class="vedic-pdf-page" style="width: 794px; min-width: 794px; max-width: 794px; height: 1123px; min-height: 1123px; max-height: 1123px; background: #faf4e8; color: #1e293b; padding: 15px 18px 16px 18px; box-sizing: border-box; overflow: hidden; font-family: ${dt}; position: relative;">
      <div class="vedic-pdf-frame" style="width: 758px; height: 1090px; max-height: 1090px; border: 2.5px double #b45309; border-radius: 8px; padding: 9px 12px 36px 12px; background: #fffdf9; box-sizing: border-box; overflow: hidden; position: relative;">
        <div class="vedic-pdf-body" style="width: 100%; height: 1036px; max-height: 1036px; box-sizing: border-box; overflow: hidden;">
          ${t}
        </div>
        <div class="vedic-pdf-footer" style="position: absolute; bottom: 6px; left: 14px; right: 14px; height: 26px; box-sizing: border-box; border-top: 1px solid #d97706; padding: 3px 2px 3px 2px; background: #fff9ee;">
          ${vi(n,e)}
        </div>
      </div>
    </div>
  `}async function ki(t,n){const e=Array.from(t.querySelectorAll("svg"));if(e.length===0)return;const a=[];for(const i of e)try{const o=i.classList.contains("vedic-chart-svg"),d=Number(i.getAttribute("data-chart-size")||"0"),p=i.getBoundingClientRect(),l=Number(i.getAttribute("width")||"0"),c=Number(i.getAttribute("height")||"0");i.setAttribute("xmlns","http://www.w3.org/2000/svg");const g=(i.getAttribute("viewBox")||"0 0 100 100").trim().split(/[\s,]+/).map(Number),u=g[2]&&g[2]>0?g[2]:100,b=g[3]&&g[3]>0?g[3]:100,v=o?680:Math.max(180,l>0?l*3:240),y=Math.round(v*b/u);i.setAttribute("width",String(v)),i.setAttribute("height",String(y));const S=Array.from(i.querySelectorAll("text"));for(const x of S)x.getAttribute("font-family")||x.setAttribute("font-family","'Noto Sans Devanagari', 'Noto Sans', Arial, sans-serif");const D=new XMLSerializer().serializeToString(i),k=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(D)}`,f=n.createElement("img");if(o){const x=d>0?d:Math.round(p.width)||168;f.className="vedic-chart-img",f.width=x,f.height=x,f.style.cssText=`display: block !important; width: ${x}px !important; height: ${x}px !important; max-width: 100% !important; margin: 0 auto !important; background: #fffbeb !important; border: 1.5px solid #9a3412 !important; border-radius: 4px !important; box-sizing: border-box !important; object-fit: contain !important;`}else{const x=l>0?l:Math.round(p.width)||62,h=c>0?c:Math.round(x*b/u);f.width=x,f.height=h,f.style.cssText=`display: block !important; width: ${x}px !important; height: ${h}px !important; margin: 0 auto !important; box-sizing: border-box !important;`}const w=new Promise(x=>{const h=setTimeout(()=>x(),280);f.onload=()=>{clearTimeout(h),x()},f.onerror=()=>{clearTimeout(h),x()}});f.src=k,a.push(w),i.parentNode?.replaceChild(f,i)}catch{}await Promise.all(a)}function Fi(t,n,e,a,i,o){const d=Math.max(0,Math.min(o,a/2,i/2));t.beginPath(),t.moveTo(n+d,e),t.lineTo(n+a-d,e),t.quadraticCurveTo(n+a,e,n+a,e+d),t.lineTo(n+a,e+i-d),t.quadraticCurveTo(n+a,e+i,n+a-d,e+i),t.lineTo(n+d,e+i),t.quadraticCurveTo(n,e+i,n,e+i-d),t.lineTo(n,e+d),t.quadraticCurveTo(n,e,n+d,e),t.closePath()}function Si(t){const n=t.ownerDocument||document,e=Array.from(t.querySelectorAll(".milan-status-pill"));if(!e.length)return;const a=4;for(const i of e)try{const o=(i.textContent||"").replace(/\s+/g," ").trim();if(!o)continue;const d=n.defaultView?.getComputedStyle(i),p=i.getBoundingClientRect(),l=i.parentElement?.getBoundingClientRect();let c=Math.max(6.8,parseFloat(d?.fontSize||"8")||8);const g=d?.fontWeight||"700",u=d?.color||"#7c2d12",b=d?.backgroundColor&&d.backgroundColor!=="rgba(0, 0, 0, 0)"?d.backgroundColor:"#fffdf9",v=parseFloat(d?.borderTopWidth||"1")||1,y=d?.borderTopColor||"#b45309",S=parseFloat(d?.borderTopLeftRadius||"4")||4,D=Math.max(5,Math.round(parseFloat(d?.paddingLeft||"9")||9)),k=Math.max(3.5,parseFloat(d?.paddingTop||"3.5")||3.5),f=l&&l.width>40?Math.floor(l.width-8):680,w=n.createElement("canvas"),x=w.getContext("2d");if(!x)continue;const h=U=>{const V=`${g} ${U}px ${dt}`;x.font=V;const G=x.measureText(o),I=Math.ceil(Math.max(G.width,(G.actualBoundingBoxLeft||0)+(G.actualBoundingBoxRight||0)));return{fontStr:V,w:I}};let m=h(c);for(;m.w+D*2+v*2>f&&c>6.4;)c=Number((c-.35).toFixed(2)),m=h(c);const $=m.w,j=Math.max(18,Math.round(p.height||c+k*2+v*2)),z=Math.max(36,$+24),_=j+18;w.width=Math.round(z*a),w.height=Math.round(_*a),x.save(),x.scale(a,a),x.font=m.fontStr,x.fillStyle=u,x.textAlign="center",x.textBaseline="middle",x.fillText(o,z/2,_/2),x.restore();let X=w.width,et=-1,it=w.height,W=-1;try{const U=x.getImageData(0,0,w.width,w.height).data,V=w.width,G=w.height;for(let I=0;I<G;I++){const Nt=I*V*4;for(let Z=0;Z<V;Z++)U[Nt+Z*4+3]>20&&(Z<X&&(X=Z),Z>et&&(et=Z),I<it&&(it=I),I>W&&(W=I))}}catch{}const J=et>=X&&W>=it,kt=J?(et-X+1)/a:$,K=J?(W-it+1)/a:c*1.25,Y=Math.ceil(Math.max(18,K+k*2+v*2)),at=Math.min(f,Math.ceil(kt+D*2+v*2)),q=n.createElement("canvas");q.width=Math.round(at*a),q.height=Math.round(Y*a);const P=q.getContext("2d");if(!P){w.width=0,w.height=0;continue}P.save(),P.scale(a,a);const ot=v>0?v/2:0,Ft=S>=Y/2?Y/2:S;if(Fi(P,ot,ot,at-ot*2,Y-ot*2,Math.max(0,Ft-ot)),P.fillStyle=b,P.fill(),v>0&&y&&y!=="transparent"&&y!=="rgba(0, 0, 0, 0)"&&(P.lineWidth=v,P.strokeStyle=y,P.stroke()),P.restore(),J){const U=(X+et)/2,V=(it+W)/2,G=Math.round((q.width-1)/2-U),I=Math.round((q.height-1)/2-V);P.drawImage(w,G,I)}else P.save(),P.scale(a,a),P.font=m.fontStr,P.fillStyle=u,P.textAlign="center",P.textBaseline="middle",P.fillText(o,at/2,Y/2),P.restore();const St=q.toDataURL("image/png");if(w.width=0,w.height=0,q.width=0,q.height=0,St){const U=n.createElement("img");U.className="milan-pill-img",U.src=St,U.alt=o,U.width=at,U.height=Y,U.style.cssText=`display: inline-block !important; width: ${at}px !important; height: ${Y}px !important; vertical-align: middle !important; box-sizing: border-box !important;`,i.parentNode?.replaceChild(U,i)}}catch{}}function Lt(t,n,e="hi"){if(typeof document>"u")return;const a=document.getElementById("vedic-direct-print-iframe");a&&a.parentNode&&a.parentNode.removeChild(a);const i=document.createElement("iframe");i.id="vedic-direct-print-iframe",i.style.cssText="position: fixed; right: 0; bottom: 0; width: 1px; height: 1px; border: 0; opacity: 0.01; pointer-events: none; z-index: -1;",document.body.appendChild(i);const o=i.contentDocument||i.contentWindow?.document;if(!o)return;const d=t.map((p,l)=>`<div class="vedic-print-page-sheet" style="page-break-after: ${l<t.length-1?"always":"auto"}; break-after: ${l<t.length-1?"page":"auto"}; margin: 0 auto;">${ye(p,l+1,t.length)}</div>`).join(`
`);o.open(),o.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${r(n.replace(/\.pdf$/i,""))}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&family=Noto+Sans:wght@400;600;700;800&display=swap" />
  <style>
    @page { size: A4 portrait; margin: 0; }
    html, body { margin: 0; padding: 0; background: #faf4e8; color: #1e293b; font-family: ${dt}; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .vedic-pdf-page, .vedic-pdf-page * { box-sizing: border-box !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .vedic-pdf-page .milan-dms-num { font-family: 'Noto Sans', 'Segoe UI', 'Liberation Sans', Arial, sans-serif !important; font-variant-numeric: tabular-nums !important; letter-spacing: 0 !important; white-space: nowrap !important; }
    .vedic-pdf-page table { width: 100%; max-width: 100%; table-layout: fixed; }
    .vedic-pdf-page th, .vedic-pdf-page td { word-wrap: break-word; overflow-wrap: anywhere; vertical-align: middle; }
  </style>
</head>
<body>${d}</body>
</html>`),o.close(),e!=="hi"&&o.body&&ue(o.body,e),setTimeout(()=>{try{i.contentWindow?.focus(),i.contentWindow?.print()}catch{window.print()}},350)}function Ni(t){const n=new Uint8Array(t),e=32768,a=[];for(let i=0;i<n.length;i+=e){const o=n.subarray(i,i+e);a.push(String.fromCharCode.apply(null,o))}return btoa(a.join(""))}function Di(t,n,e,a,i,o){if(typeof document>"u")return;const d=document.getElementById("vedic-pdf-ready-modal");d&&d.parentNode&&d.parentNode.removeChild(d);const p=(()=>{try{return window.self!==window.top}catch{return!0}})(),l=($,j,z)=>o==="hi"?$:o==="en"?j:o==="hinglish"?z:yt($,o),c=document.createElement("div");c.id="vedic-pdf-ready-modal",c.style.cssText="position: fixed; inset: 0; z-index: 999999; background: rgba(5, 8, 17, 0.82); backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; padding: 16px; font-family: "+dt+";";const g=(t.size/(1024*1024)).toFixed(2),u=/milan|36_gun/i.test(a),b=document.createElement("div");b.className="pj-velvet-glass-modal",b.style.cssText="width: 100%; max-width: 440px; background: linear-gradient(135deg, rgba(255,255,255,0.095) 0%, rgba(255,253,247,0.02) 34%, transparent 60%), linear-gradient(155deg, var(--theme-velvet-modal-top, rgba(24,20,38,0.88)) 0%, var(--theme-velvet-modal-bottom, rgba(14,16,30,0.92)) 100%) !important; backdrop-filter: blur(12px) saturate(135%); -webkit-backdrop-filter: blur(12px) saturate(135%); border: 1px solid var(--theme-velvet-border, rgba(255,223,140,0.36)) !important; border-radius: 20px; padding: 22px 20px; box-shadow: 0 22px 54px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.18); text-align: center; color: #FFFDF7; position: relative; box-sizing: border-box;";const v=document.createElement("button");v.type="button",v.setAttribute("aria-label","Close"),v.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',v.style.cssText="position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; border-radius: 999px; border: 1px solid color-mix(in srgb, var(--theme-primary, #D97706) 48%, #F59E0B 30%); background: color-mix(in srgb, var(--theme-bg, #0F172A) 68%, var(--theme-primary, #B45309) 32%); color: #FFFDF7; display: flex; align-items: center; justify-content: center; cursor: pointer;";const y=()=>{c.parentNode&&c.parentNode.removeChild(c),setTimeout(()=>{URL.revokeObjectURL(n)},6e4)};v.onclick=y,c.onclick=$=>{$.target===c&&y()};const S=document.createElement("div");S.style.cssText="display: flex; justify-content: center; margin-bottom: 10px;",S.innerHTML=`
    <div style="width:54px;height:54px;border-radius:50%;padding:2.5px;background:linear-gradient(135deg,#FDE047 0%,#D4AF37 52%,#FF6F00 100%);box-shadow:0 4px 14px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;overflow:hidden;box-sizing:border-box;">
      <img src="${tt}" onerror="this.onerror=null;this.src='/pandit-photo.jpg';" alt="पण्डित जी ऑनलाइन (Pandit Ji Online)" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:#0F172A;" />
    </div>
  `;const D=document.createElement("h3");D.style.cssText="margin: 0 0 6px 0; font-size: 16.5px; font-weight: 900; color: #FFFDF7; line-height: 1.35; text-shadow: 0 1px 2px rgba(0,0,0,0.35);",D.innerText=u?l("36-गुण मिलान PDF तैयार है","36-Gun Milan PDF is Ready","36-Gun Milan PDF Taiyar Hai"):l("पण्डित जी ऑनलाइन • वैदिक महा-पत्रिका PDF तैयार है","Pandit Ji Online • Vedic Maha-Patrika PDF Ready","Pandit Ji Online • Vedic Maha-Patrika PDF Taiyar Hai");const k=document.createElement("div");k.style.cssText="display: inline-block; background: var(--theme-velvet-subcard, #1d1a2f); border: 1px solid var(--theme-velvet-subborder, rgba(255,223,140,0.26)); color: var(--theme-label-safe, #FDE68A); font-size: 11.5px; font-weight: 800; padding: 4px 12px; border-radius: 999px; margin-bottom: 10px;",k.innerText=l(`${i.length} पृष्ठ • ${g} MB • शाही प्रिंट-रेडी PDF`,`${i.length} Pages • ${g} MB • Royal Print-Ready PDF`,`${i.length} Pages • ${g} MB • Print-Ready PDF`);const f=document.createElement("p");f.style.cssText="margin: 0 0 14px 0; font-size: 11.5px; color: #F1F5F9; line-height: 1.55;",f.innerText=l("आपकी PDF फाइल फोन के Downloads में सेव हो रही है। दोबारा सेव करने के लिए नीचे बटन पर टैप करें या सीधे WhatsApp पर शेयर करें:","Your PDF file is saving to your Downloads folder. Tap below to save again or share directly on WhatsApp:","Aapki PDF file phone ke Downloads me save ho rahi hai. Dobara save karne ke liye neeche button par tap karein ya WhatsApp par share karein:");const w=document.createElement("a");w.href=e||n,p&&e&&(w.target="_blank",w.rel="noopener noreferrer"),w.download=a,w.style.cssText="display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 12px 16px; border-radius: 12px; background: linear-gradient(135deg, color-mix(in srgb, var(--theme-primary, #D97706) 80%, #F59E0B 20%) 0%, color-mix(in srgb, var(--theme-accent, #F59E0B) 68%, var(--theme-primary, #B45309) 32%) 100%); color: #FFFDF7; font-weight: 900; font-size: 13.5px; text-decoration: none; border: 1px solid color-mix(in srgb, var(--theme-accent, #FDE68A) 52%, #FFFDF7 24%); box-shadow: 0 8px 22px rgba(0,0,0,0.4); text-shadow: 0 1px 2px rgba(0,0,0,0.45); margin-bottom: 9px; box-sizing: border-box; cursor: pointer;",w.innerText=l(`⬇ अभी PDF फाइल डाउनलोड / सेव करें (${g} MB)`,`⬇ Download / Save PDF File Now (${g} MB)`,`⬇ Abhi PDF File Download / Save Karein (${g} MB)`),w.onclick=()=>{setTimeout(()=>{c.parentNode&&c.parentNode.removeChild(c)},1800)};const x=document.createElement("button");x.type="button",x.style.cssText="display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 11px 16px; border-radius: 12px; background: linear-gradient(135deg, #047857 0%, #059669 100%); color: #FFFDF7; font-weight: 800; font-size: 12.5px; border: 1px solid rgba(110, 231, 183, 0.42); box-shadow: 0 6px 16px rgba(4, 120, 87, 0.35); margin-bottom: 9px; box-sizing: border-box; cursor: pointer;",x.innerText=l("📲 WhatsApp / फोन पर सीधे PDF शेयर करें","📲 Share PDF directly on WhatsApp / Phone","📲 WhatsApp / Phone par seedhe PDF Share karein"),x.onclick=async()=>{try{const $=new File([t],a,{type:"application/pdf"});if(navigator.canShare&&navigator.canShare({files:[$]})){await navigator.share({files:[$],title:a.replace(/\.pdf$/i,""),text:"पण्डित जी ऑनलाइन — वैदिक ज्योतिष महा-पत्रिका PDF (www.panditjionline.online • +91 7017279043)"}),y();return}}catch{}w.click()};const h=document.createElement("button");h.type="button",h.style.cssText="display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; padding: 9.5px 14px; border-radius: 12px; background: color-mix(in srgb, var(--theme-bg, #0F172A) 66%, var(--theme-primary, #B45309) 34%); color: color-mix(in srgb, var(--theme-accent, #FDE68A) 52%, #FFFDF7 48%); font-weight: 800; font-size: 12px; border: 1px solid color-mix(in srgb, var(--theme-primary, #D97706) 48%, #F59E0B 30%); margin-bottom: 9px; box-sizing: border-box; cursor: pointer;",h.innerText=l("🖨 सीधे प्रिंट करें (Print / Save as PDF)","🖨 Direct Print / Save as PDF","🖨 Seedhe Print / Save as PDF karein"),h.onclick=()=>{y(),Lt(i,a,o)};const m=document.createElement("button");m.type="button",m.style.cssText="display: flex; align-items: center; justify-content: center; width: 100%; padding: 9px 14px; border-radius: 12px; background: color-mix(in srgb, var(--theme-bg, #0F172A) 74%, var(--theme-primary, #B45309) 26%); color: #F1F5F9; font-weight: 700; font-size: 12px; border: 1px solid color-mix(in srgb, var(--theme-primary, #D97706) 40%, rgba(255,253,247,0.22)); box-sizing: border-box; cursor: pointer;",m.innerText=l("बंद करें","Close","Band Karein"),m.onclick=y,b.appendChild(v),b.appendChild(S),b.appendChild(D),b.appendChild(k),b.appendChild(f),b.appendChild(w),b.appendChild(x),b.appendChild(h),b.appendChild(m),c.appendChild(b),document.body.appendChild(c)}async function ji(t,n,e,a="hi"){const i=n.endsWith(".pdf")?n:`${n}.pdf`;try{const o=t.output("arraybuffer"),d=new Blob([o],{type:"application/pdf"}),p=URL.createObjectURL(d),l=(()=>{try{return window.self!==window.top}catch{return!0}})();let c=null;if(l&&o.byteLength<28e5)try{const g=Ni(o),u=await fetch("/api/pdf-download",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:i,base64:g})});if(u.ok){const b=await u.json();b?.ok&&typeof b.downloadUrl=="string"&&(c=b.downloadUrl)}}catch{}try{if(c){const g=document.createElement("iframe");g.style.display="none",g.src=c,document.body.appendChild(g),setTimeout(()=>{document.body.contains(g)&&document.body.removeChild(g)},15e3)}else{const g=document.createElement("a");g.href=p,g.download=i,g.style.display="none",document.body.appendChild(g),g.click(),setTimeout(()=>{document.body.contains(g)&&document.body.removeChild(g)},2e3)}}catch{}Di(d,p,c,i,e,a)}catch{try{t.save(i)}catch{Lt(e,i,a)}}}async function ve(t,n=3500){const e=[],a=i=>{const o=i?.fonts;if(o){if(typeof o.load=="function"){const d="ॐ ह्रां ह्रीं ह्रौं श्रां श्रीं श्रौं क्रां क्रीं क्रौं ब्रां ब्रीं ब्रौं ग्रां ग्रीं ग्रौं द्रां द्रीं द्रौं प्रां प्रीं प्रौं भ्रां भ्रीं भ्रौं स्रां स्रीं स्रौं मं रा मंगल राहु चन्द्रमसे शनैश्चराय नमः लग्न राशि नक्षत्र मेष वृषभ मिथुन कर्क सिंह कन्या तुला वृश्चिक धनु मकर कुंभ कुम्भ मीन दिन ०१२३४५६७८९ 0123456789 (Libra Pisces Virgo Aquarius)";for(const p of["400","500","600","700","800","900"])e.push(o.load(`${p} 12px "Noto Sans Devanagari"`,d).catch(()=>{}));for(const p of["400","600","700","800"])e.push(o.load(`${p} 11px "Noto Sans"`,`0123456789°'"()/-: ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`).catch(()=>{}));e.push(o.load('400 13px "Noto Sans Symbols 2"',"★☆✦•°′″").catch(()=>{}))}o.ready&&e.push(o.ready.catch(()=>{}))}};typeof document<"u"&&a(document),t&&t!==document&&a(t),e.length>0&&await Promise.race([Promise.all(e),new Promise(i=>setTimeout(i,n))])}function we(t,n=".vedic-book-a4-page, .vedic-pdf-page"){try{const e="pj-h2c-devanagari-root-fix";if(!t.getElementById(e)){const o=t.createElement("style");o.id=e,o.textContent=`
        html, body, ${n}, ${n} * {
          font-synthesis: none !important;
          letter-spacing: 0 !important;
          font-variant-ligatures: normal !important;
          font-feature-settings: "liga" 1, "clig" 1, "kern" 1 !important;
          text-rendering: optimizeLegibility !important;
          -webkit-font-smoothing: antialiased !important;
        }
        table th,
        table td,
        .book-table th,
        .book-table td,
        .vedic-pdf-page th,
        .vedic-pdf-page td,
        .book-section-bar,
        .book-section-bar > div,
        .book-pill,
        .book-banner-badge,
        .book-banner-pill,
        .milan-status-pill {
          vertical-align: middle !important;
        }
        /* Guarantee zero top-edge clipping of upper Devanagari matras when lifting text by -2px */
        table th,
        table td,
        .book-table th,
        .book-table td,
        .vedic-pdf-page th,
        .vedic-pdf-page td,
        .vedic-pdf-body,
        .vedic-book-a4-body,
        .vedic-book-a4-body--cover,
        .book-pill,
        .book-banner-badge,
        .book-banner-pill,
        .milan-status-pill,
        .book-section-bar,
        .book-section-bar > div,
        .book-cover-pillar-card,
        .book-cover-meta-card,
        .book-card,
        .book-chart-box {
          overflow: visible !important;
        }
        .pj-h2c-devanagari-lift {
          position: relative !important;
          top: -2px !important;
          vertical-align: baseline !important;
        }
      `,(t.head||t.documentElement).appendChild(o)}const a=Array.from(t.querySelectorAll(n));if(a.length===0)return;const i=new Set(["STYLE","SCRIPT","NOSCRIPT","SVG","TITLE","TEXTAREA","OPTION"]);for(const o of a){const d=[],p=t.createTreeWalker(o,NodeFilter.SHOW_TEXT);let l;for(;l=p.nextNode();){const c=l;if(!c.nodeValue||!c.nodeValue.trim())continue;const g=c.parentElement;g&&(i.has(g.tagName)||g.closest("svg, .pj-h2c-devanagari-lift, .pj-h2c-no-lift")||d.push(c))}for(const c of d){const g=c.parentElement;if(!g)continue;const u=t.createElement("span");u.className="pj-h2c-devanagari-lift",u.style.position="relative",u.style.top="-2px",g.insertBefore(u,c),u.appendChild(c)}}}catch{}}async function Mi(t,n,e="hi"){wi(e);const{jsPDF:a,html2canvas:i}=await xe(),o=new a({orientation:"portrait",unit:"mm",format:"a4",compress:!0}),d=210,p=297,l=`
    <style id="vedic-pdf-scoped-style">
      @page {
        size: A4 portrait;
        margin: 0;
      }
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        background-color: #faf4e8 !important;
        color: #1e293b !important;
        font-family: ${dt} !important;
        font-synthesis: none !important;
        line-height: 1.35;
      }
      .vedic-pdf-page,
      .vedic-pdf-page * {
        box-sizing: border-box !important;
        font-synthesis: none !important;
      }
      .vedic-pdf-page {
        width: 794px !important;
        min-width: 794px !important;
        max-width: 794px !important;
        height: 1123px !important;
        min-height: 1123px !important;
        max-height: 1123px !important;
        padding: 15px 18px 16px 18px !important;
        margin: 0 !important;
        background-color: #faf4e8 !important;
        color: #1e293b !important;
        font-family: ${dt};
        line-height: 1.35 !important;
        overflow: hidden !important;
      }
      .vedic-pdf-page .milan-dms-num {
        font-family: 'Noto Sans', 'Segoe UI', 'Liberation Sans', Arial, sans-serif !important;
        font-variant-numeric: tabular-nums !important;
        font-feature-settings: "tnum" 1 !important;
        letter-spacing: 0 !important;
        white-space: nowrap !important;
      }
      .vedic-pdf-page table {
        width: 100%;
        max-width: 100%;
        table-layout: fixed;
      }
      .vedic-pdf-page th,
      .vedic-pdf-page td {
        word-wrap: break-word;
        overflow-wrap: break-word;
        word-break: normal;
        vertical-align: middle !important;
        overflow: visible;
      }
      .vedic-pdf-page svg,
      .vedic-pdf-page img:not(.vedic-chart-img):not(.milan-pill-img) {
        max-width: 100% !important;
        height: auto !important;
        display: block !important;
      }
    </style>
  `,c=document.createElement("iframe");c.id="vedic-pdf-clean-iframe",c.style.cssText="position:fixed;left:-9999px;top:0;width:794px;height:1123px;border:0;margin:0;padding:0;z-index:-1;pointer-events:none;background:#faf4e8;";const g=y=>{const S=`पृष्ठ ${y} / ${t.length} तैयार हो रहा है...`;return e==="hi"?S:e==="en"?`Preparing Page ${y} / ${t.length}...`:e==="hinglish"?`Page ${y} / ${t.length} taiyar ho raha hai...`:yt(S,e)},u=/milan|36_gun/i.test(n)?e==="en"?"Preparing 36-Gun Vivah Milan PDF":"36 गुण विवाह मिलान तैयार हो रहा है":"PANDIT JI ONLINE • 4K वैदिक PDF",b=document.createElement("div");b.id="vedic-pdf-progress-badge",b.className="pj-velvet-glass-modal",b.style.cssText=`position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:999999;background:linear-gradient(135deg, rgba(255,255,255,0.09) 0%, transparent 55%), linear-gradient(155deg, var(--theme-velvet-modal-top, rgba(24,20,38,0.88)) 0%, var(--theme-velvet-modal-bottom, rgba(14,16,30,0.92)) 100%) !important;backdrop-filter:blur(12px) saturate(135%);-webkit-backdrop-filter:blur(12px) saturate(135%);border:1px solid var(--theme-velvet-border, rgba(255,223,140,0.36)) !important;color:#FFFDF7;padding:12px 16px;border-radius:16px;width:min(92vw,408px);box-shadow:0 18px 46px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.18);font-family:${dt};box-sizing:border-box;`,b.innerHTML=`
    <div style="display:flex;align-items:center;gap:11px;margin-bottom:9px;">
      <div style="width:36px;height:36px;border-radius:50%;padding:1.8px;background:linear-gradient(135deg,#FDE047 0%,#D4AF37 52%,#FF6F00 100%);box-shadow:0 2px 10px rgba(0,0,0,0.35);flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;box-sizing:border-box;">
        <img src="${tt}" onerror="this.onerror=null;this.src='/pandit-photo.jpg';" alt="पण्डित जी ऑनलाइन (Pandit Ji Online)" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:#0F172A;" />
      </div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:12px;font-weight:800;color:#FFFDF7;line-height:1.3;">${u}</div>
        <div id="vedic-pdf-progress-text" style="font-size:11px;font-weight:600;color:#F1F5F9;margin-top:2px;">${g(1)}</div>
      </div>
      <div id="vedic-pdf-progress-pct" style="font-size:12px;font-weight:900;color:color-mix(in srgb, var(--theme-accent, #FDE68A) 52%, #FFFDF7 48%);min-width:34px;text-align:right;font-family:monospace;">0%</div>
    </div>
    <div style="width:100%;height:7px;background:color-mix(in srgb, var(--theme-bg, #0F172A) 65%, rgba(255,253,247,0.16) 35%);border-radius:999px;overflow:hidden;border:1px solid color-mix(in srgb, var(--theme-primary, #D97706) 45%, #F59E0B 25%);">
      <div id="vedic-pdf-progress-fill" style="width:4%;height:100%;background:linear-gradient(90deg, var(--theme-primary, #FF6F00), var(--theme-accent, #D4AF37), #FDE68A);border-radius:999px;transition:width 0.18s ease-out;"></div>
    </div>
  `;const v=y=>{const S=Math.min(100,Math.round(y/Math.max(1,t.length)*100)),D=b.querySelector("#vedic-pdf-progress-text"),k=b.querySelector("#vedic-pdf-progress-pct"),f=b.querySelector("#vedic-pdf-progress-fill");D&&(D.innerText=g(y)),k&&(k.innerText=`${S}%`),f&&(f.style.width=`${Math.max(4,S)}%`)};document.body.appendChild(c),document.body.appendChild(b);try{const y=c.contentDocument||c.contentWindow?.document;if(!y)throw new Error("Could not initialize clean PDF iframe document");y.open(),y.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&family=Noto+Sans:wght@400;600;700;800&display=swap" />
  ${l}
</head>
<body style="margin:0;padding:0;background:#faf4e8;color:#1e293b;">
  <div id="vedic-pdf-render-host" style="width:794px;height:1123px;margin:0;padding:0;background:#faf4e8;overflow:hidden;"></div>
</body>
</html>`),y.close();const S=y.getElementById("vedic-pdf-render-host");if(!S)throw new Error("Could not find PDF render host in clean iframe");await ve(y,2800);const D=2.5;for(let k=0;k<t.length;k++){v(k+1),S.innerHTML=ye(t[k],k+1,t.length);const f=S.querySelector(".vedic-pdf-page");if(!f)continue;e!=="hi"&&ue(f,e),await ki(f,y),Si(f);const w=Array.from(f.querySelectorAll("img"));w.length>0&&await Promise.race([Promise.all(w.map(m=>m.complete?Promise.resolve():new Promise($=>{m.onload=()=>$(),m.onerror=()=>$()}))),new Promise(m=>setTimeout(m,350))]),await new Promise(m=>setTimeout(m,10)),k>0&&o.addPage("a4","portrait"),document.fonts?.ready&&await document.fonts.ready;const x=await i(f,{scale:D,useCORS:!0,allowTaint:!0,logging:!1,backgroundColor:"#faf4e8",x:0,y:0,scrollX:0,scrollY:0,width:794,height:1123,windowWidth:794,windowHeight:1123,onclone:m=>{we(m,".vedic-pdf-page")}});o.setFillColor(250,244,232),o.rect(0,0,d,p,"F");const h=x.toDataURL("image/jpeg",.93);o.addImage(h,"JPEG",0,0,d,p,void 0,"FAST"),x.width=0,x.height=0,S.innerHTML=""}return await ji(o,n,t,e),!0}catch(y){return console.error("Error rendering Vedic PDF, opening direct print fallback:",y),Lt(t,n,e),!0}finally{document.body.contains(b)&&document.body.removeChild(b),document.body.contains(c)&&document.body.removeChild(c)}}async function zi(t,n="kundali-milan-full-report-container",e="hi"){const a=ge(t),i=$t(t.boyName),o=$t(t.girlName),d=e==="hi"?"":`_${e.toUpperCase()}`,p=`Brihat_36_Gun_Milan_${i}_and_${o}${d}_PanditJiOnline`;return Mi(a,p,e)}function Pi(t,n="hi"){const e=ge(t),a=$t(t.boyName),i=$t(t.girlName),o=n==="hi"?"":`_${n.toUpperCase()}`,d=`Brihat_36_Gun_Milan_${a}_and_${i}${o}_PanditJiOnline`;Lt(e,d,n)}export{F as P,N as V,ui as a,Ut as b,mi as c,zi as d,ie as e,pi as f,yi as g,li as h,ee as i,xe as j,we as k,Pi as p,$t as s,ve as w};
