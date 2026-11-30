import{an as ue,aJ as be}from"./panchang-core-CHfGtnuU.js";import{g as xe,R as Tt,G as ye,C as It,T as $e,a as _t}from"./SampurnKundaliSection-DNOwnU_u.js";import{translateVedicHindiToEnglish as fe}from"./vedicTranslatorEngine-DwKdxyvx.js";import{V as t,P as yt,b as Et,e as Bt,c as ve,g as we,f as ke,h as At,i as Fe,j as ae,k as De,s as oe,w as Ne}from"./pdfReportExporter-BoKf6k-X.js";import{P as He,s as Se}from"./phalitDeduplicator-BGvyKkly.js";import"./vendor-astronomy-Dp-T7uki.js";import"./boot-core-hEe7Jkcb.js";import"./vendor-react-DwUEwgAQ.js";import"./VedicDateInput-C8hJa62i.js";import"./vendor-icons-B__DryKc.js";import"./index-D4rfWWtN.js";import"./VedicTripleCheckBadge-BS4jhPjg.js";import"./vedicTripleCheck-Bcnp35rY.js";import"./ShareableVedicCardButton-BwiusTPn.js";import"./rashifalCardThemeEngine-DYcbaJ4W.js";import"./BirthPlaceGpsButton-6XuPH0C_.js";import"./livePageCardResolver-BV_uL1xp.js";import"./extraUiTranslations-B90-qOwW.js";import"./browser-Ban-Atb5.js";const ze={1:"mars",2:"venus",3:"mercury",4:"moon",5:"sun",6:"mercury",7:"venus",8:"mars",9:"jupiter",10:"saturn",11:"saturn",12:"jupiter"},Kt=["मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुंभ","मीन"],ot={sun:"सूर्य",moon:"चंद्र",mars:"मंगल",mercury:"बुध",jupiter:"गुरु",venus:"शुक्र",saturn:"शनि",rahu:"राहु",ketu:"केतु"},zt={sun:"ॐ घृणि सूर्याय नमः",moon:"ॐ सों सोमाय नमः",mars:"ॐ अं अंगारकाय नमः",mercury:"ॐ बुं बुधाय नमः",jupiter:"ॐ बृं बृहस्पतये नमः",venus:"ॐ शुं शुक्राय नमः",saturn:"ॐ शं शनैश्चराय नमः",rahu:"ॐ रां राहवे नमः",ketu:"ॐ कें केतवे नमः"},ne={sun:{planetId:"sun",planetHi:"सूर्य",gemHi:"माणिक्य (Ruby)",uparatnaHi:"लाल गार्नेट / सूर्यकांत",rattiHi:"5.25 से 6.25 रत्ती",metalHi:"सोना या तांबा",fingerHi:"अनामिका (Ring Finger)",dayHi:"शुक्ल पक्ष का रविवार",timingHi:"सूर्योदय के 1 घंटे के भीतर (प्रातः 6:30–8:00)",mantraHi:zt.sun,purificationHi:"कच्चा दूध, गंगाजल एवं शहद से स्नान कर धूप-दीप दिखाएं",avoidWarnHi:"अहंकार, रक्तचाप, पिता/वरिष्ठों से तनाव और अनावश्यक सरकारी विवाद बढ़ सकते हैं।"},moon:{planetId:"moon",planetHi:"चंद्र",gemHi:"सच्चा मोती (Natural Pearl)",uparatnaHi:"मूनस्टोन (चंद्रमणि)",rattiHi:"5.25 से 7.25 रत्ती",metalHi:"चांदी (Silver)",fingerHi:"कनिष्ठा (Little Finger)",dayHi:"शुक्ल पक्ष का सोमवार",timingHi:"प्रातः सूर्योदय पश्चात या संध्या चंद्रोदय काल",mantraHi:zt.moon,purificationHi:"कच्चा गाय का दूध, गंगाजल एवं तुलसी दल/अक्षत से शुद्ध करें",avoidWarnHi:"मानसिक अस्थिरता, भावनात्मक उलझन, सर्दी-कफ एवं अनिर्णय की प्रवृत्ति बढ़ सकती है।"},mars:{planetId:"mars",planetHi:"मंगल",gemHi:"त्रिकोणीय/अंडाकार मूंगा (Red Coral)",uparatnaHi:"लाल हकीक / तांबा छल्ला",rattiHi:"6.25 से 8.25 रत्ती",metalHi:"तांबा या सोना",fingerHi:"अनामिका (Ring Finger)",dayHi:"शुक्ल पक्ष का मंगलवार",timingHi:"सूर्योदय के 1–2 घंटे के भीतर",mantraHi:zt.mars,purificationHi:"कच्चा दूध, गंगाजल एवं लाल पुष्प अर्पित कर शुद्ध करें",avoidWarnHi:"क्रोध, जल्दबाजी, रक्त/चोट संबंधी समस्या, कर्ज अथवा भूमि-विवाद की संभावना बढ़ सकती है।"},mercury:{planetId:"mercury",planetHi:"बुध",gemHi:"पन्ना (Emerald)",uparatnaHi:"पेरीडॉट / हरा ओनिक्स",rattiHi:"5.25 से 6.25 रत्ती",metalHi:"सोना या चांदी",fingerHi:"कनिष्ठा (Little Finger)",dayHi:"शुक्ल पक्ष का बुधवार",timingHi:"प्रातः सूर्योदय के 2 घंटे के भीतर",mantraHi:zt.mercury,purificationHi:"कच्चा दूध, गंगाजल एवं दूर्वा/तुलसी दल से शुद्ध करें",avoidWarnHi:"व्यापारिक निर्णय में भ्रम, त्वचा/स्नायु संवेदनशीलता और संवाद में अनावश्यक गलतफहमी हो सकती है।"},jupiter:{planetId:"jupiter",planetHi:"गुरु",gemHi:"पीला पुखराज (Yellow Sapphire)",uparatnaHi:"सुनहला (Citrine) / पीला टोपाज",rattiHi:"5.25 से 6.25 रत्ती",metalHi:"सोना या पीतल",fingerHi:"तर्जनी (Index Finger)",dayHi:"शुक्ल पक्ष का गुरुवार",timingHi:"प्रातः सूर्योदय के 1–2 घंटे के भीतर",mantraHi:zt.jupiter,purificationHi:"कच्चा दूध, गंगाजल, हल्दी व पीले पुष्प से शुद्ध करें",avoidWarnHi:"वजन/लिवर की समस्या, अत्यधिक आशावाद से आर्थिक चूक और अनावश्यक व्यय बढ़ सकते हैं।"},venus:{planetId:"venus",planetHi:"शुक्र",gemHi:"ओपल या सफेद जरकन / हीरा (Opal / Diamond)",uparatnaHi:"स्फटिक / सफेद पुखराज",rattiHi:"6.25 से 8.25 रत्ती (ओपल) / 0.5–1 कैरेट (हीरा)",metalHi:"चांदी या प्लैटिनम",fingerHi:"मध्यमा या अनामिका उंगली",dayHi:"शुक्ल पक्ष का शुक्रवार",timingHi:"प्रातः सूर्योदय के 1–2 घंटे के भीतर",mantraHi:zt.venus,purificationHi:"कच्चा दूध, गंगाजल, दही व श्वेत पुष्प से शुद्ध करें",avoidWarnHi:"विलासिता में अनावश्यक खर्च, शुगर/हार्मोन असंतुलन एवं संबंधों में अस्थिरता आ सकती है।"},saturn:{planetId:"saturn",planetHi:"शनि",gemHi:"नीलम (Blue Sapphire — 3 दिन परीक्षण उपरांत)",uparatnaHi:"नीली / जामुनिया (Amethyst)",rattiHi:"5.25 से 6.25 रत्ती",metalHi:"पंचधातु या चांदी",fingerHi:"मध्यमा (Middle Finger)",dayHi:"शुक्ल पक्ष का शनिवार",timingHi:"सूर्यास्त के पश्चात या प्रातः शनि होरा में",mantraHi:zt.saturn,purificationHi:"कच्चा दूध, गंगाजल एवं काले तिल के जल से शुद्ध करें",avoidWarnHi:"बिना अनुकूलता धारण करने पर कार्यों में विलंब, जोड़ों में दर्द, कर्ज या अचानक हानि हो सकती है।"}};function re(e,s){return(e-1+(s-1))%12+1}function it(e,s){return ze[re(e,s)]||"jupiter"}function Rt(e,s){const o=[];for(let r=1;r<=12;r++)it(e,r)===s&&o.push(r);return o}function K(e,s){return e.planets.find(o=>o.id===s)}function Dt(e,s){const o=e.ashtakavarga;if(!o)return 28;if(o.bhavaSarvashtakavarga&&typeof o.bhavaSarvashtakavarga[s-1]=="number")return o.bhavaSarvashtakavarga[s-1];const r=((e.panchang.lagnaNumber||1)-1+12)%12;return o.sarvashtakavarga[(r+(s-1))%12]??28}function Gt(e,s){const o=e.shadbalaBhava?.planets.find(r=>r.id===s);return o?o.strengthRatio:1}function Ct(e,s){if(s==="rahu"||s==="ketu")return"mixed";const o=Rt(e,s),r=o.some(u=>[4,7,10].includes(u)),c=o.some(u=>[5,9].includes(u));return r&&c?"yogakaraka":o.includes(1)?"lagna":c?"trikona":o.length>0&&o.every(u=>[6,8,12].includes(u))?"dusthana":r?"kendra":"mixed"}function je(e,s){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:c,personHeader:u,appLogo:i}=s,d=e.panchang.lagnaNumber||1,l=it(d,1),b=it(d,5),g=it(d,9),y=K(e,l),h=K(e,b),w=K(e,g),F=[];for(const f of e.rajYogas||[])F.push({title:f.name,line1:f.description,line2:`शास्त्रीय आधार: ${f.sanskritRule} — यह योग जीवन में सम्मान, प्रगति और स्थिरता को निरंतर बल देता है।`,score:f.strength==="प्रबल योग"?95:85});for(const f of e.planets){const P=Ct(d,f.id),E=Gt(e,f.id),C=f.hindiName.split(" ")[0];if(P==="yogakaraka"||f.isExalted||f.dignity.includes("स्वगृही")||E>=1.25){const X=(P==="yogakaraka"?35:0)+(f.isExalted?35:f.dignity.includes("स्वगृही")?28:0)+Math.round(E*20)+([1,4,5,7,9,10,11].includes(f.houseInLagna)?15:0);F.push({title:`${C} की ${f.isExalted?"उच्चस्थ":f.dignity.includes("स्वगृही")?"स्वगृही":P==="yogakaraka"?"योगकारक":"अति पुष्ट"} स्थिति (भाव ${f.houseInLagna})`,line1:`${C} आपकी कुंडली के ${f.houseInLagna}वें भाव में ${f.rashiName.split(" ")[0]} राशि (${f.dignity}) में बैठकर अत्यंत प्रबल बल दे रहे हैं।`,line2:"इनकी दशा-अंतर्दशा व गोचर के दौरान करियर, निर्णय क्षमता और आर्थिक स्थिरता में स्पष्ट उछाल देखने को मिलेगा।",score:X})}}const z=Array.from({length:12},(f,P)=>({house:P+1,pts:Dt(e,P+1)})).sort((f,P)=>P.pts-f.pts);if(z[0]&&z[0].pts>=30){const f=z[0],P=e.lagnaChart[f.house-1]?.bhavaTitle||`भाव ${f.house}`;F.push({title:`सर्वाष्टकवर्ग में ${f.house}वें भाव का सर्वाधिक बल (${f.pts} बिंदु)`,line1:`आपकी कुंडली के ${P} को 337-बिंदु अष्टकवर्ग में ${f.pts} शुभ बिंदु मिले हैं (28 से ऊपर अति शुभ माना जाता है)।`,line2:"इस भाव से जुड़े कार्यों में कम संघर्ष में भी स्थायी और संतोषजनक परिणाम प्राप्त होने के प्रबल संकेत हैं।",score:70+f.pts})}const I=[],j=new Set;for(const f of F.sort((P,E)=>E.score-P.score)){const P=f.title.slice(0,16);if(!j.has(P)&&(j.add(P),I.push(f),I.length===3))break}for(;I.length<3;)I.push({title:`${e.panchang.lagnaName} लग्न एवं ${e.panchang.moonRashiName} चंद्र राशि का संतुलन`,line1:`आपकी जन्मपत्री में लग्नेश ${e.panchang.lagnaLord} तथा चंद्र राशि स्वामी ${e.panchang.moonRashiLord} व्यक्तित्व को व्यावहारिक और धैर्यवान बनाते हैं।`,line2:"सही योजना, अनुशासन और निरंतर कर्म से जीवन के मध्य भाग में उल्लेखनीय उन्नति सुनिश्चित है।",score:60});const $=[],D=f=>{const P=f.hindiName.split(" ")[0],E=f.rashiName.split(" ")[0],C=f.houseInLagna;switch(f.id){case"mars":return{title:`मंगल का अस्त (^) प्रभाव — भाव ${C} (${E})`,line1:`मंगल ${E} राशि (${C}वें भाव) में सूर्य के निकट अस्त होने से ऊर्जा, साहस या भूमि-संपत्ति संबंधी निर्णयों में कभी-कभी भीतरी अधीरता अथवा परिणाम में विलंब अनुभव हो सकता है।`,line2:"सावधानी: आवेश में संपत्ति/कर्ज या तकनीकी निर्णय न लें; नियमित व्यायाम, मंगलवार को हनुमान चालीसा पाठ व मसूर दान से मंगल का शुभ पराक्रम जागृत रहेगा।"};case"saturn":return{title:`शनि का अस्त (^) प्रभाव — भाव ${C} (${E})`,line1:`शनि ${E} राशि (${C}वें भाव) में सूर्य-सान्निध्य से अस्त होने पर कठिन परिश्रम के बाद भी वरिष्ठों से श्रेय मिलने में समय लग सकता है तथा कार्यभार का दबाव बढ़ सकता है।`,line2:"सावधानी: पिता या उच्चाधिकारियों से अहं-टकराव से बचें, दीर्घकालिक अनुशासन बनाए रखें और शनिवार सायं पीपल के नीचे तिल के तेल का दीपक जलाएं।"};case"mercury":return{title:`बुध का अस्त (^) प्रभाव — भाव ${C} (${E})`,line1:`बुध ${E} राशि (${C}वें भाव) में सूर्य के अति समीप होने से विचारों में तीव्रता तो रहती है, पर जल्दबाजी में संवाद या लिखित अनुबंध में सूक्ष्म चूक की संभावना बनती है।`,line2:"सावधानी: किसी भी वित्तीय/व्यापारिक कागज पर हस्ताक्षर से पूर्व दो बार जांचें; बुधवार को हरी मूंग दान व श्री विष्णु सहस्रनाम श्रवण लाभकारी रहेगा।"};case"jupiter":return{title:`गुरु का अस्त (^) प्रभाव — भाव ${C} (${E})`,line1:`देवगुरु बृहस्पति ${E} राशि (${C}वें भाव) में अस्त होने से मार्गदर्शक निर्णय या आर्थिक विस्तार में स्पष्ट दृष्टि बनाए रखने हेतु अतिरिक्त विवेक आवश्यक होता है।`,line2:"सावधानी: बिना पूर्ण मूल्यांकन बड़ी वित्तीय गारंटी न दें; गुरुजनों का सम्मान करें तथा गुरुवार को हल्दी/चना दाल दान व गायत्री जप करें।"};case"venus":return{title:`शुक्र का अस्त (^) प्रभाव — भाव ${C} (${E})`,line1:`शुक्र ${E} राशि (${C}वें भाव) में सूर्य-समीप होने से पारिवारिक अपेक्षाओं, दांपत्य संवेदनशीलता या सुख-सुविधाओं के व्यय में असंतुलन आ सकता है।`,line2:"सावधानी: रिश्तों में विनम्र संवाद और बजट अनुशासन रखें; शुक्रवार को श्वेत वस्तु/खीर दान व महालक्ष्मी स्तुति से सुख-सौहार्द बढ़ेगा।"};case"moon":return{title:`चंद्र का अस्त (^) / अमावस्या सान्निध्य — भाव ${C} (${E})`,line1:`चंद्रमा ${E} राशि (${C}वें भाव) में सूर्य के निकट होने से मन अत्यधिक संवेदनशील रह सकता है तथा भावनात्मक उतार-चढ़ाव निर्णय को प्रभावित कर सकते हैं।`,line2:"सावधानी: प्रातः प्राणायाम, पर्याप्त नींद और सोमवार को शिवलिंग पर जल अर्पण से मानसिक एकाग्रता व शांति सुदृढ़ होगी।"};default:return{title:`${P} का अस्त (^) प्रभाव — भाव ${C} (${E})`,line1:`${P} ${E} राशि (${C}वें भाव) में सूर्य के अत्यंत निकट होने से इस भाव के फलों को पूर्ण रूप से प्रकट होने में संयमित प्रयास की आवश्यकता रहती है।`,line2:"सावधानी: इस भाव से जुड़े बड़े निर्णय शांत चिंतन व अनुभवी सलाह से लें और संबंधित ग्रह के सात्विक मंत्र का अभ्यास करें।"}}};for(const f of e.planets){const P=f.hindiName.split(" ")[0];if(f.isDebilitated)$.push({title:`${P} का नीच राशि प्रभाव (भाव ${f.houseInLagna})`,line1:`${P} ${f.rashiName.split(" ")[0]} राशि में संवेदनशील स्थिति में हैं, जिससे इस भाव के फल प्रारंभ में धीमे मिल सकते हैं।`,line2:"सावधानी: इस क्षेत्र में जल्दबाजी से बचें; धैर्यपूर्वक अभ्यास और संबंधित सात्विक दान से यही ग्रह शानदार परिपक्व फल देगा।",priority:95});else if(f.isCombust){const E=D(f);$.push({title:E.title,line1:E.line1,line2:E.line2,priority:85})}}const M=e.phase2Jyotish?.yogasAndDoshas.doshas.allList||[];for(const f of M)f.effectiveStatus!=="दोष मुक्त"&&$.push({title:`${f.nameHi} (${f.effectiveStatus})`,line1:`${f.explanationHi.slice(0,145)}${f.explanationHi.length>145?"...":""}`,line2:`सरल समाधान: ${f.remedyHi}`,priority:f.effectiveStatus==="प्रबल सक्रिय"?92:78});const N=e.phase2Jyotish?.liveGochar.sadeSatiPhase;N&&N!=="NONE"&&$.push({title:`शनि गोचर अनुशासन काल (${e.phase2Jyotish?.liveGochar.sadeSatiLabelHi})`,line1:"वर्तमान में शनि गोचर आपको अनुशासन, समय-प्रबंधन और यथार्थवादी योजना अपनाने की प्रेरणा दे रहा है।",line2:"सावधानी: उधार/जोखिम भरे निवेश से बचें; शनिवार को पीपल के नीचे दीपक व हनुमान चालीसा पाठ से मानसिक शांति रहेगी।",priority:88});const R=z[z.length-1];if(R&&R.pts<26){const f=e.lagnaChart[R.house-1]?.bhavaTitle||`भाव ${R.house}`;$.push({title:`${R.house}वें भाव में अतिरिक्त प्रयास संकेत (${R.pts} SAV बिंदु)`,line1:`अष्टकवर्ग में ${f} के बिंदु औसत (28) से कम हैं, जिसका अर्थ है कि इस विषय में व्यवस्थित योजना आवश्यक है।`,line2:"सावधानी: इस भाव से जुड़े बड़े कदम सोच-समझकर और शुभ दशा/गोचर में उठाने से परिणाम सहज व सकारात्मक रहेंगे।",priority:72})}const v=[],H=new Set;for(const f of $.sort((P,E)=>E.priority-P.priority)){const P=f.title.slice(0,16);if(!H.has(P)&&(H.add(P),v.push(f),v.length===3))break}const L=[{title:"भावनात्मक निर्णयों में संयम एवं धैर्य",line1:"किसी भी बड़े आर्थिक या पारिवारिक निर्णय को तात्कालिक आवेश के बजाय शांत मन और तथ्यों के आधार पर लें।",line2:"सावधानी: महत्वपूर्ण समझौतों से पूर्व लिखित स्पष्टता रखें और परिवार के वरिष्ठों का मार्गदर्शन लें।",priority:50},{title:"स्वास्थ्य व दिनचर्या में नियमितता",line1:"कार्य की व्यस्तता के बीच नियमित योग, प्राणायाम और संतुलित सात्विक भोजन आपकी ऊर्जा को दीर्घकाल तक बनाए रखेगा।",line2:"सावधानी: रात्रि जागरण और तनाव से बचें; प्रातःकाल का सूर्य प्रकाश आपके लग्न बल को स्वतः बढ़ाता है।",priority:45},{title:"दशा-गोचर के अनुरूप समय प्रबंधन",line1:"हर वर्ष एक जैसा नहीं होता — अनुकूल दशा में विस्तार करें और मध्यम समय में कौशल व बचत मजबूत करें।",line2:"सावधानी: इस पुस्तक के 5-वर्षीय रोडमैप को देखकर अपने प्रमुख लक्ष्यों की समय-सारणी तय करें।",priority:40}];for(const f of L){if(v.length>=3)break;v.push(f)}const k=ot[l]||e.panchang.lagnaLord.split(" ")[0],A=ot[b]||"पंचमेश",J=ot[g]||"नवमेश",O=`आपका व्यक्तित्व (${e.panchang.lagnaName} लग्न, लग्नेश ${k} — भाव ${y?.houseInLagna||1}), आपकी सृजनशील बुद्धि (पंचमेश ${A} — भाव ${h?.houseInLagna||5}) और आपका भाग्योदय (नवमेश ${J} — भाव ${w?.houseInLagna||9}) एक स्पष्ट सूत्र देते हैं: "${e.panchang.tatva} तत्व की अपनी स्वाभाविक शक्ति को अनुशासन और सत्यनिष्ठा से जोड़ें, ${e.lucky.ishtaDevta} के स्मरण से प्रत्येक शुभ कार्य प्रारंभ करें, और दूसरों की नकल के बजाय अपने मौलिक विवेक पर चलें — यही आपके जीवन की स्थायी समृद्धि और सम्मान का मूल मंत्र है।"`;return{sectionCode:"EX",sectionTag:"1-मिनट सार (Executive Summary)",html:`
    ${r("डिजिटल ज्योतिषाचार्य सार : कुंडली का 1-मिनट सार (Executive Summary)",u,i)}
    ${c("EX","कुंडली का 1-मिनट सार (Executive Summary) — एक दृष्टि में संपूर्ण जीवन-दिशा",`${e.panchang.lagnaName} लग्न • ${e.panchang.moonRashiName} राशि`)}

    <div class="book-card" style="background: ${t.emeraldSoft}; border: 1.5px solid #10B981; border-radius: 10px; padding: 10px 13px; margin-bottom: 10px; page-break-inside: avoid;">
      <div style="font-size: 10.2px; font-weight: 900; color: #065F46; margin-bottom: 6px; border-bottom: 1px dashed #34D399; padding-bottom: 4px;">
        ✦ आपकी कुंडली के शीर्ष 3 सबसे प्रबल योग एवं शुभ शक्तियाँ (Top 3 Strengths)
      </div>
      ${I.map((f,P)=>`
          <div style="background: #FFFFFF; border: 1px solid #A7F3D0; border-left: 4px solid #059669; border-radius: 7px; padding: 7px 10px; margin-top: ${P===0?0:7}px; page-break-inside: avoid;">
            <div style="font-size: 9.2px; font-weight: 900; color: ${t.cosmicNavy};">${P+1}. ${o(f.title)}</div>
            <div style="font-size: 8.3px; color: ${t.inkPrimary}; line-height: 1.48; margin-top: 2px;">${o(f.line1)}</div>
            <div style="font-size: 8.1px; color: #065F46; font-weight: 700; line-height: 1.45; margin-top: 2px;">${o(f.line2)}</div>
          </div>`).join("")}
    </div>

    <div class="book-card" style="background: ${t.saffronSoft}; border: 1.5px solid ${t.templeGold}; border-radius: 10px; padding: 10px 13px; margin-bottom: 10px; page-break-inside: avoid;">
      <div style="font-size: 10.2px; font-weight: 900; color: ${t.saffronDeep}; margin-bottom: 6px; border-bottom: 1px dashed ${t.templeGold}; padding-bottom: 4px;">
        ✦ शीर्ष 3 ध्यान देने योग्य विषय एवं व्यावहारिक सावधानियाँ (Top 3 Precautions)
      </div>
      ${v.map((f,P)=>`
          <div style="background: #FFFFFF; border: 1px solid ${t.borderMuted}; border-left: 4px solid ${t.saffron}; border-radius: 7px; padding: 7px 10px; margin-top: ${P===0?0:7}px; page-break-inside: avoid;">
            <div style="font-size: 9.2px; font-weight: 900; color: ${t.cosmicNavy};">${P+1}. ${o(f.title)}</div>
            <div style="font-size: 8.3px; color: ${t.inkPrimary}; line-height: 1.48; margin-top: 2px;">${o(f.line1)}</div>
            <div style="font-size: 8.1px; color: ${t.saffronDeep}; font-weight: 700; line-height: 1.45; margin-top: 2px;">${o(f.line2)}</div>
          </div>`).join("")}
    </div>

    <div class="book-card" style="background: linear-gradient(135deg, ${t.cosmicNavy} 0%, #1E293B 100%); border: 2px solid ${t.templeGold}; border-radius: 10px; padding: 11px 14px; color: ${t.warmIvory}; page-break-inside: avoid;">
      <div style="font-size: 10px; font-weight: 900; color: #FDE68A; margin-bottom: 5px;">
        ★ आपका व्यक्तिगत जीवन सफलता मंत्र (लग्नेश ${o(k)} + पंचमेश ${o(A)} + नवमेश ${o(J)} समन्वय)
      </div>
      <div style="font-size: 8.5px; color: #F8FAFC; line-height: 1.62;">
        ${o(O)}
      </div>
      <div style="margin-top: 6px; padding-top: 5px; border-top: 1px dashed rgba(212, 175, 55, 0.5); font-size: 7.8px; color: #FCD34D; font-weight: 700; text-align: right;">
        — ${o(yt.founderHi)} (पण्डित जी ऑनलाइन)
      </div>
    </div>
  `}}function Ce(e,s){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:c,personHeader:u,appLogo:i}=s,d=e.panchang.lagnaNumber||1,l=e.phase2Jyotish,b=l?.vimshottari,g=l?.liveGochar,y=b?.activeMahadasha,h=b?.activeAntardasha,w=y?.lordId||"jupiter",F=h?.lordId||"mercury",z=K(e,w),I=K(e,F),j=Ct(d,w),$=Ct(d,F),D=g?.grahaRows.find(k=>k.id==="saturn"),M=g?.grahaRows.find(k=>k.id==="jupiter"),N=j==="yogakaraka"||j==="lagna"||j==="trikona",R=$==="yogakaraka"||$==="lagna"||$==="trikona",v=!!M?.isFavorableFromMoon,H=!!D?.isFavorableFromMoon,L=[{title:"1. करियर एवं व्यापार (Career & Business)",icon:"◆",tone:N||v?"प्रगति एवं विस्तार का काल":"स्थिर कर्म व कौशल निर्माण काल",color:N||v?t.emerald:t.saffronDeep,outlook:`वर्तमान में ${y?.lordHindi||"मुख्य"} महादशा (भाव ${z?.houseInLagna||1}) और ${h?.lordHindi||"सक्रिय"} अंतर्दशा (भाव ${I?.houseInLagna||10}) के साथ गोचर गुरु आपकी चंद्र राशि से ${M?.houseFromNatalMoon||5}वें (लग्न से ${M?.houseFromNatalLagna||5}वें) और शनि चंद्र से ${D?.houseFromNatalMoon||10}वें (लग्न से ${D?.houseFromNatalLagna||10}वें) भाव में हैं। अगले 6–12 महीनों में ${N||R?"नई जिम्मेदारियां, पदोन्नति या व्यवसाय विस्तार के स्पष्ट अवसर बनेंगे; आपकी कार्यक्षमता की सराहना होगी।":"निरंतर परिश्रम और धैर्य से नींव मजबूत होगी; जल्दबाजी में नौकरी या बड़ा साझेदारी परिवर्तन टालना समझदारी होगी।"}`,action:v?"सलाह: नए प्रोजेक्ट या कौशल उन्नयन की शुरुआत करने के लिए यह 6–12 माह अत्यंत अनुकूल हैं।":"सलाह: वर्तमान कार्यस्थल पर गुणवत्ता व अनुशासन बढ़ाएं; कागजी अनुबंध ध्यानपूर्वक पढ़ें।"},{title:"2. धन-संपत्ति एवं निवेश (Finance & Wealth)",icon:"◆",tone:v&&H?"सुदृढ़ धनागमन एवं बचत योग":v||N?"संतुलित आय व क्रमिक वृद्धि":"बजट अनुशासन व सुरक्षित निवेश काल",color:v?t.emerald:t.saffronDeep,outlook:`आपकी कुंडली के धन भाव (SAV ${Dt(e,2)} बिंदु) व लाभ भाव (SAV ${Dt(e,11)} बिंदु) पर सक्रिय ${h?.lordHindi||""} अंतर्दशा व गुरु गोचर (${M?.currentRashiNameHi||""}) का सीधा प्रभाव है। ${v?"अटके हुए धन की प्राप्ति, आय के नए स्रोत और परिवार में शुभ निवेश के सुंदर संकेत बन रहे हैं।":"आय नियमित रहेगी, परंतु आकस्मिक घरेलू या व्यावसायिक व्यय बढ़ सकते हैं; सट्टेबाजी या उच्च जोखिम वाले निवेश से दूरी रखें।"}`,action:"सलाह: मासिक आय का कम से कम 20% सुरक्षित बचत में रखें और किसी को बिना लिखित सुरक्षा बड़ा कर्ज न दें।"},{title:"3. स्वास्थ्य एवं मानसिक ऊर्जा (Health & Vitality)",icon:"◆",tone:g?.sadeSatiPhase&&g.sadeSatiPhase!=="NONE"?"दिनचर्या व विश्राम पर विशेष ध्यान":"संतुलित ऊर्जा एवं उत्साह",color:g?.sadeSatiPhase&&g.sadeSatiPhase!=="NONE"?t.crimson:t.emerald,outlook:`शनि गोचर (${D?.currentRashiNameHi||""}, चंद्र से ${D?.houseFromNatalMoon||1}वां भाव — ${g?.sadeSatiLabelHi||"सामान्य"}) तथा जन्म नाड़ी (${e.panchang.nadi}) के अनुसार अगले 6–12 महीनों में ${H&&!z?.isDebilitated?"आपका मनोबल और शारीरिक स्फूर्ति अच्छी बनी रहेगी; पुरानी थकान से राहत मिलेगी।":"कार्यभार के कारण तनाव, नींद की कमी या पाचन/जोड़ों की थकान महसूस हो सकती है, जिसे नियमित व्यायाम से आसानी से नियंत्रित किया जा सकता है।"}`,action:"सलाह: प्रतिदिन 20 मिनट प्राणायाम/टहलना, पर्याप्त जल सेवन और समय पर रात्रि भोजन को अनिवार्य नियम बनाएं।"},{title:"4. परिवार एवं दांपत्य सुख (Family & Relationships)",icon:"◆",tone:v||F==="venus"||F==="jupiter"?"मधुर सामंजस्य व मांगलिक योग":"संवाद व धैर्य से मधुरता",color:v||F==="venus"||F==="jupiter"?t.emerald:t.saffronDeep,outlook:`देवगुरु बृहस्पति का ${M?.houseFromNatalLagna||5}वें लग्न भाव में गोचर तथा ${y?.lordHindi||""}–${h?.lordHindi||""} दशा अवधि परिवार में ${v||F==="venus"||F==="jupiter"?"आपसी स्नेह, शुभ उत्सव, तीर्थयात्रा और जीवनसाथी के साथ बेहतर तालमेल के योग बना रही है।":"व्यस्तता के कारण संवाद की कमी ला सकती है; छोटी बातों को तूल न दें और परिवार के साथ गुणवत्तापूर्ण समय बिताएं।"}`,action:"सलाह: सप्ताह में एक दिन परिवार के साथ शांत संवाद व सात्विक पूजन करें — इससे घर का वातावरण सकारात्मक रहेगा।"}];return{sectionCode:"DJ1",sectionTag:"वर्तमान समय विश्लेषण (दशा + गोचर)",html:`
    ${r("डिजिटल ज्योतिषाचार्य : वर्तमान समय का सटीक विश्लेषण",u,i)}
    ${c("DJ1","वर्तमान समय का सटीक विश्लेषण — सक्रिय दशा + लाइव गुरु/शनि गोचर समन्वय",`आकलन तिथि: ${g?.computedAtDateHi||"आज"}`)}

    <div class="book-card" style="background: ${t.cosmicNavy}; color: ${t.warmIvory}; border: 1.8px solid ${t.templeGold}; border-radius: 10px; padding: 9px 13px; margin-bottom: 10px; page-break-inside: avoid;">
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; font-size: 8px; text-align: center;">
        <div style="background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.45); border-radius: 7px; padding: 6px;">
          <div style="color:#FCD34D; font-weight:700;">सक्रिय महादशा</div>
          <div style="font-size: 10px; font-weight: 900; margin-top: 2px;">${o(y?.lordHindi||"—")}</div>
          <div style="color:#CBD5E1; font-size:7.2px; white-space:nowrap;">${o(y?.endDateHi||"")} तक</div>
        </div>
        <div style="background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.45); border-radius: 7px; padding: 6px;">
          <div style="color:#FCD34D; font-weight:700;">सक्रिय अंतर्दशा</div>
          <div style="font-size: 10px; font-weight: 900; margin-top: 2px;">${o(h?.lordHindi||"—")}</div>
          <div style="color:#CBD5E1; font-size:7.2px; white-space:nowrap;">${o(h?.endDateHi||"")} तक</div>
        </div>
        <div style="background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.45); border-radius: 7px; padding: 6px;">
          <div style="color:#FCD34D; font-weight:700;">लाइव गुरु गोचर</div>
          <div style="font-size: 9.5px; font-weight: 900; margin-top: 2px;">${o(M?.currentRashiNameHi||"—")}</div>
          <div style="color:#6EE7B7; font-size:7.2px;">चंद्र ${M?.houseFromNatalMoon||"-"}वां • लग्न ${M?.houseFromNatalLagna||"-"}वां</div>
        </div>
        <div style="background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.45); border-radius: 7px; padding: 6px;">
          <div style="color:#FCD34D; font-weight:700;">लाइव शनि गोचर</div>
          <div style="font-size: 9.5px; font-weight: 900; margin-top: 2px;">${o(D?.currentRashiNameHi||"—")}</div>
          <div style="color:#FDE68A; font-size:7.2px;">चंद्र ${D?.houseFromNatalMoon||"-"}वां • लग्न ${D?.houseFromNatalLagna||"-"}वां</div>
        </div>
      </div>
      <div style="margin-top: 7px; font-size: 8.1px; color: #E2E8F0; line-height: 1.48; text-align: center;">
        <b>द्वि-गोचर सक्रियता:</b> ${o(g?.doubleTransitSummaryHi||"गुरु एवं शनि का संयुक्त गोचर जीवन के प्रमुख लक्ष्यों को दिशा दे रहा है।")}
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 9px;">
      ${L.map(k=>`
          <div class="book-card" style="background: ${t.pureIvory}; border: 1.4px solid ${t.templeGold}; border-left: 4.5px solid ${k.color}; border-radius: 9px; padding: 9px 12px; page-break-inside: avoid;">
            <div style="display: table; width: 100%; margin-bottom: 4px;">
              <div style="display: table-cell; font-size: 9.8px; font-weight: 900; color: ${t.cosmicNavy};">${k.icon} ${o(k.title)}</div>
              <div style="display: table-cell; text-align: right; font-size: 8px; font-weight: 800; color: ${k.color}; white-space: nowrap;">${o(k.tone)}</div>
            </div>
            <div style="font-size: 8.4px; color: ${t.inkPrimary}; line-height: 1.54;">${o(k.outlook)}</div>
            <div style="margin-top: 5px; padding: 4px 8px; background: ${t.warmIvory}; border-radius: 5px; font-size: 8px; font-weight: 800; color: ${t.saffronDeep}; line-height: 1.45;">
              ${o(k.action)}
            </div>
          </div>`).join("")}
    </div>
  `}}function Me(e,s){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:c,personHeader:u,appLogo:i}=s,d=e.panchang.lagnaNumber||1,l=it(d,10),b=it(d,7),g=it(d,6),y=it(d,2),h=it(d,11),w=it(d,4),F=it(d,5),z=it(d,9),I=it(d,12),j=it(d,8),$=it(d,1),D=K(e,l),M=K(e,b),N=K(e,g),R=K(e,y),v=K(e,h),H=K(e,w),L=K(e,F),k=K(e,z),A=K(e,I),J=K(e,j),O=K(e,$),f=K(e,"mercury"),P=K(e,"saturn"),E=K(e,"venus"),C=K(e,"jupiter"),X=K(e,"mars"),at=K(e,"rahu"),q=K(e,"moon"),nt=(Gt(e,"mercury")>=1?2:0)+([1,2,7,10,11].includes(M?.houseInLagna||0)?2:0)+(Dt(e,7)>=28?1:0)+(f&&[1,2,7,10,11].includes(f.houseInLagna)?2:0),pt=(Gt(e,"saturn")>=1?2:0)+([1,6,10,11].includes(N?.houseInLagna||0)?2:0)+(Dt(e,6)>=28?1:0)+(P&&[1,6,10,11].includes(P.houseInLagna)?2:0),ct=nt>pt+1?"स्वतंत्र व्यापार, परामर्श या उद्यमिता में विशेष सफलता":pt>nt+1?"उच्च सेवा, कॉर्पोरेट/प्रशासनिक नौकरी व विशेषज्ञ पद अधिक अनुकूल":"नौकरी के साथ अनुभव लेकर आगे स्वतंत्र कार्य/व्यवसाय — दोनों में श्रेष्ठ संतुलन",_=Dt(e,2),st=Dt(e,11),tt=_>=28&&st>=28?"अत्यंत सुदृढ़ धन संचय एवं बहु-स्रोत आय योग":st>=28?"नियमित अच्छी आमदनी — व्यवस्थित बचत से स्थायी समृद्धि":"अनुशासित वित्तीय योजना व दीर्घकालिक निवेश से स्थिर संपत्ति निर्माण",Z=Dt(e,4),rt=e.phase1Astronomy?.shodashavarga.find(m=>m.spec.id==="D4")?.ascendantRashiNameHi||Kt[re(d,4)-1],Q=Z>=28||H&&[1,4,5,9,10,11].includes(H.houseInLagna),ut=e.deepAnalysis?.navamshaAndCareerDepth.d9Lagna||e.navamsaChart[0]?.rashiName||"",bt=e.doshaAnalysis.manglik.isManglik?"कुंडली में मंगल प्रभाव होने से विवाह पूर्व अष्टकूट व मंगल मिलान अवश्य कराएं।":"कुंडली मांगलिक बाधा से मुक्त/परिहार युक्त है, जो वैवाहिक सामंजस्य के लिए शुभ संकेत है।",Ht=e.phase1Astronomy?.shodashavarga.find(m=>m.spec.id==="D7"),$t=e.phase1Astronomy?.shodashavarga.find(m=>m.spec.id==="D24"),ft=Dt(e,5),vt=[k&&[9,12].includes(k.houseInLagna),A&&[1,9,10,12].includes(A.houseInLagna),at&&[1,4,7,9,10,12].includes(at.houseInLagna),q&&[7,9,12].includes(q.houseInLagna)].filter(Boolean).length,wt=vt>=2?"विदेश यात्रा, विदेशी कंपनी/आय या जन्मस्थान से दूर बड़ी सफलता के प्रबल योग":vt===1?"कार्य या तीर्थ हेतु विदेश/दूरस्थ यात्राओं के अच्छे अवसर":"स्वदेश अथवा अपने गृह-क्षेत्र में ही अधिक स्थिर और सम्मानजनक उन्नति के योग",Mt=e.panchang.nadi.includes("आदि")?"वात प्रकृति (आदि नाड़ी) — जोड़ों, गैस, अनिद्रा व त्वचा की नमी का ध्यान रखें":e.panchang.nadi.includes("मध्य")?"पित्त प्रकृति (मध्य नाड़ी) — एसिडिटी, अधिक गर्मी, रक्तचाप व नेत्र विश्राम का ध्यान रखें":"कफ प्रकृति (अन्त्य नाड़ी) — सर्दी-जुकाम, साइनस, श्वसन व वजन संतुलन का ध्यान रखें",kt=Date.now(),xt=e.phase1Astronomy?.spaceTime.utcEpochMs||kt-(e.input.ageYears||25)*365.2425*864e5,St=e.phase2Jyotish?.vimshottari;let jt="आगामी शुभ त्रिकोण/योगकारक दशा काल",lt="आपकी कुंडली के शुभ ग्रहों की आगामी दशा में करियर, धन और प्रतिष्ठा का उत्कर्ष होगा।";if(St){let m=-999,x=null;const S=B=>{const G=Ct(d,B),V=K(e,B),ht=Gt(e,B);let et=G==="yogakaraka"?40:G==="lagna"?32:G==="trikona"?30:G==="kendra"?20:G==="dusthana"?-15:8;return V?.isExalted?et+=20:V?.dignity.includes("स्वगृही")?et+=15:V?.isDebilitated&&(et-=15),V&&[1,4,5,9,10,11].includes(V.houseInLagna)&&(et+=10),et+=Math.round((ht-1)*15),et};for(const B of St.mahadashas){if(B.endUtcMs<kt)continue;const G=S(B.lordId);for(const V of B.antardashas){if(V.endUtcMs<kt||(V.startUtcMs-xt)/(365.2425*864e5)>82)continue;const ht=G*.6+S(V.lordId)*.4;if(ht>m){m=ht;const et=Math.max(0,Number(((V.startUtcMs-xt)/(365.2425*864e5)).toFixed(1))),Vt=Math.max(et,Number(((V.endUtcMs-xt)/(365.2425*864e5)).toFixed(1)));x={title:`${B.lordHindi} महादशा – ${V.lordHindi} अंतर्दशा`,startHi:V.startDateHi,endHi:V.endDateHi,ageStart:et,ageEnd:Vt,reason:`इस काल में महादशा स्वामी ${B.lordHindi} एवं अंतर्दशा स्वामी ${V.lordHindi} आपकी कुंडली के शुभ भावों को संयुक्त रूप से सक्रिय करेंगे`}}}}x&&(jt=`${x.title} (${x.startHi} → ${x.endHi} • आयु ${x.ageStart}–${x.ageEnd} वर्ष)`,lt=`${x.reason}। यह अवधि आपके जीवन में बड़ा पद, स्थायी संपत्ति, वित्तीय उछाल और सामाजिक सम्मान दिलाने वाला प्रमुख स्वर्णिम चरण सिद्ध होगी।`)}const Ft=g===$?`लग्नेश ${ot[$]} (भाव ${O?.houseInLagna||1})`:`षष्ठेश ${ot[g]} (भाव ${N?.houseInLagna||6})`,n=(()=>{const m=[`लग्नेश ${ot[$]} (${O?.dignity||"संतुलित"}, भाव ${O?.houseInLagna||1})`];return g!==$&&m.push(`षष्ठेश ${ot[g]} (भाव ${N?.houseInLagna||6})`),j!==$&&j!==g&&m.push(`अष्टमेश ${ot[j]} (भाव ${J?.houseInLagna||8})`),m.join(", ")})(),p=[{qNo:1,question:"नौकरी बेहतर है या स्वयं का व्यापार (Job vs Business)?",badge:ct,answer:`दशमेश ${ot[l]} (भाव ${D?.houseInLagna||10}, ${D?.dignity||"संतुलित"}), सप्तमेश ${ot[b]} (भाव ${M?.houseInLagna||7}), ${Ft} तथा बुध/शनि के षड्बल तुलना से स्पष्ट है कि आपके लिए "${ct}" सर्वाधिक लाभकारी रहेगा। दशमांश (D-10 लग्न: ${e.deepAnalysis?.navamshaAndCareerDepth.d10Lagna||e.panchang.lagnaName}) भी कर्म-क्षेत्र में निरंतर प्रतिष्ठा व नेतृत्व की पुष्टि करता है।`},{qNo:2,question:"धन संचय, आय और आर्थिक स्थिरता कैसी रहेगी?",badge:`धन भाव SAV: ${_} • लाभ भाव SAV: ${st}`,answer:`आपकी कुंडली में द्वितीय (धन) भाव में ${_} अष्टकवर्ग बिंदु व धनेश ${ot[y]} (भाव ${R?.houseInLagna||2}) तथा एकादश (लाभ) भाव में ${st} बिंदु व लाभेश ${ot[h]} (भाव ${v?.houseInLagna||11}) स्थित हैं। निष्कर्ष: ${tt}। आय बढ़ने के साथ व्यवस्थित बचत व स्थायी संपत्ति में निवेश आपको आर्थिक रूप से पूर्ण सुरक्षित बनाएगा।`},{qNo:3,question:"अपना घर (अचल संपत्ति) और वाहन सुख कैसा मिलेगा?",badge:`चतुर्थ भाव SAV: ${Z} • D-4 लग्न: ${rt}`,answer:`चतुर्थ (सुख-भवन) भाव में ${Z} बिंदु, चतुर्थेश ${ot[w]} (भाव ${H?.houseInLagna||4}), भूमि कारक मंगल (भाव ${X?.houseInLagna||1}) व वाहन कारक शुक्र (भाव ${E?.houseInLagna||1}) तथा चतुर्थांश (D-4 लग्न: ${rt}) के अनुसार ${Q?"स्वयं के सुंदर आवास, भूखंड और उत्तम वाहन सुख के प्रबल योग हैं। चतुर्थेश/शुक्र की दशा में संपत्ति निर्माण विशेष रूप से सफल होगा।":"परिश्रम और सुव्यवस्थित बचत के बल पर जीवन के मध्य चरण में स्थायी मकान व वाहन सुख अवश्य प्राप्त होगा; संपत्ति क्रय में कागजी जांच पूर्ण रखें।"}`},{qNo:4,question:"विवाह, जीवनसाथी का स्वभाव और दांपत्य सुख कैसा रहेगा?",badge:`सप्तमेश: ${ot[b]} • D-9 लग्न: ${ut.split(" ")[0]||""}`,answer:`सप्तम भाव के स्वामी ${ot[b]} (भाव ${M?.houseInLagna||7}, ${M?.dignity||""}), विवाह कारक शुक्र (भाव ${E?.houseInLagna||7}) व गुरु (भाव ${C?.houseInLagna||5}) और नवांश कुंडली (D-9 लग्न: ${ut}) से संकेत मिलता है कि जीवनसाथी समझदार, सहयोगी एवं परिवार-प्रेमी होंगे। ${bt}`},{qNo:5,question:"संतान सुख और उच्च शिक्षा की स्थिति कैसी रहेगी?",badge:`पंचम भाव SAV: ${ft} • D-7: ${Ht?.ascendantRashiNameHi||"शुभ"} • D-24: ${$t?.ascendantRashiNameHi||"शुभ"}`,answer:`पंचम भाव के स्वामी ${ot[F]} (भाव ${L?.houseInLagna||5}, SAV ${ft} बिंदु), संतान-ज्ञान कारक देवगुरु बृहस्पति (भाव ${C?.houseInLagna||5}), सप्तांश (D-7 लग्न: ${Ht?.ascendantRashiNameHi||"शुभ"}) व चतुर्विंशांश (D-24 लग्न: ${$t?.ascendantRashiNameHi||"शुभ"}) के समन्वय से आपकी ग्रहणशीलता, व्यावहारिक विद्या और संतान-संस्कार अत्यंत सकारात्मक रहेंगे।`},{qNo:6,question:"क्या विदेश यात्रा, विदेशी आय या दूर स्थान में बसने का योग है?",badge:vt>=2?"प्रबल विदेश / दूरस्थ योग":vt===1?"आंशिक यात्रा योग":"स्वदेश प्रधान उन्नति",answer:`नवमेश ${ot[z]} (भाव ${k?.houseInLagna||9}), द्वादशेश ${ot[I]} (भाव ${A?.houseInLagna||12}), राहु (भाव ${at?.houseInLagna||1}) तथा चंद्रमा (भाव ${q?.houseInLagna||1}) की स्थिति स्पष्ट करती है: "${wt}"। राहु या द्वादशेश/नवमेश की अंतर्दशा में दूरस्थ संपर्क व ऑनलाइन/वैश्विक मंच से विशेष लाभ मिलेगा।`},{qNo:7,question:"स्वास्थ्य की दृष्टि से किन बातों का विशेष ध्यान रखें?",badge:`${e.panchang.nadi} • लग्नेश भाव ${O?.houseInLagna||1}`,answer:`आपकी जन्म नाड़ी (${e.panchang.nadi}) के अनुसार: ${Mt}। ${n} बताते हैं कि नियमित योग, तनाव-नियंत्रण और मौसमी खानपान अनुशासन से आप दीर्घायु व स्वस्थ रहेंगे।`},{qNo:8,question:'मेरे जीवन का "स्वर्णिम काल (Golden Period)" कब आएगा?',badge:"दशा-बल आधारित सर्वोत्तम चरण",answer:`आपकी विंशोत्तरी दशा, ग्रहों के षड्बल और योगकारक/त्रिकोण स्वामित्व के समग्र विश्लेषण के अनुसार आपका प्रमुख स्वर्णिम काल है: ${jt}। ${lt}`}],T=(m,x,S,B)=>({sectionCode:m,sectionTag:x,html:`
      ${r(`डिजिटल ज्योतिषाचार्य : 8 बड़े सवालों के सीधे जवाब (${S})`,u,i)}
      ${c(m,`आपके जीवन के 8 बड़े सवालों के सीधे, सरल जवाब (${S})`,"जटिल शब्दावली से मुक्त स्पष्ट मार्गदर्शन")}
      <div style="display: flex; flex-direction: column; gap: 11px; margin-top: 4px;">
        ${B.map(G=>`
            <div class="book-card" style="background: ${t.pureIvory}; border: 1.5px solid ${t.templeGold}; border-left: 4.5px solid ${t.saffron}; border-radius: 10px; padding: 10px 13px; page-break-inside: avoid;">
              <div style="display: table; width: 100%; border-bottom: 1px dashed ${t.borderMuted}; padding-bottom: 5px; margin-bottom: 6px;">
                <div style="display: table-cell; vertical-align: middle; font-size: 10px; font-weight: 900; color: ${t.cosmicNavy}; padding-right: 8px;">
                  प्रश्न ${G.qNo}. ${o(G.question)}
                </div>
                <div style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;">
                  <span style="display: inline-block; background: ${t.emeraldSoft}; color: #065F46; border: 1px solid #34D399; border-radius: 999px; padding: 2.5px 9px; font-size: 7.4px; font-weight: 800; line-height: 1.25;">${o(G.badge)}</span>
                </div>
              </div>
              <div style="font-size: 8.6px; color: ${t.inkPrimary}; line-height: 1.58;">
                <b style="color:${t.saffronDeep};">सीधा उत्तर:</b> ${o(G.answer)}
              </div>
            </div>`).join("")}
      </div>
    `});return[T("DJ2","8 बड़े सवाल (प्रश्न 1–4)","भाग 1/2 : प्रश्न 1 से 4",p.slice(0,4)),T("DJ3","8 बड़े सवाल (प्रश्न 5–8)","भाग 2/2 : प्रश्न 5 से 8",p.slice(4,8))]}function Le(e,s){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:c,personHeader:u,appLogo:i}=s,d=Date.now(),l=new Date(d).getFullYear(),b=e.panchang.lagnaNumber||1,g=e.panchang.moonRashiNumber||1,y=e.phase2Jyotish?.vimshottari,h=e.phase2Jyotish?.liveGochar,w={1:"आत्मचिंतन, स्वास्थ्य नियम और दीर्घकालिक दिशा तय करने का समय बनता है",2:"धन-संचय, वाणी प्रभाव और परिवार में मांगलिक कार्यों के सुंदर योग बनते हैं",3:"नए संपर्क, छोटी यात्राओं और स्वप्रयास से कार्य विस्तार का योग बनता है",4:"गृह-सुख, वाहन/संपत्ति योजना और पारिवारिक स्थिरता पर ध्यान केंद्रित रहता है",5:"विद्या, संतान सुख, सृजनशील सफलता और विवेकपूर्ण निवेश में विशेष लाभ मिलता है",6:"प्रतिस्पर्धा में विजय, सेवा-अनुशासन और ऋण/विवाद समाधान के अवसर बनते हैं",7:"दांपत्य सौहार्द, व्यापारिक साझेदारी और सामाजिक प्रतिष्ठा में स्पष्ट वृद्धि होती है",8:"गहन शोध, आध्यात्मिक परिपक्वता और आर्थिक निर्णयों में सतर्कता की अपेक्षा रहती है",9:"भाग्योदय, वरिष्ठों का आशीर्वाद, तीर्थयात्रा और बड़े अवसरों की प्राप्ति होती है",10:"कर्म-क्षेत्र में पदोन्नति, नई जिम्मेदारी और व्यावसायिक पहचान सुदृढ़ होती है",11:"बहु-स्रोत आय, रुके धन की प्राप्ति और महत्वाकांक्षाओं की पूर्ति का प्रबल योग बनता है",12:"विदेश/बाहरी संपर्क, दान-पुण्य और व्यय के सुनियोजित प्रबंधन पर बल रहता है"},F={1:"जन्म-शनि (साढ़ेसाती मध्य) होने से स्वास्थ्य, धैर्य और समय-प्रबंधन को सर्वोच्च प्राथमिकता दें",2:"साढ़ेसाती उत्तरार्ध में वाणी-संयम, सुरक्षित बचत और पारिवारिक संवाद से स्थायी लाभ उठाएं",3:"तृतीय भाव के परम शुभ शनि गोचर का लाभ उठाकर साहसी विस्तार, नया प्रोजेक्ट व नेटवर्किंग आगे बढ़ाएं",4:"चतुर्थ ढैय्या में माता/गृह-संपत्ति व कार्यस्थल के कागजात की पूरी जांच के बाद ही बड़ा निर्णय लें",5:"पंचम शनि में सट्टेबाजी टालकर कौशल उन्नयन, शोध और संतान/शिक्षा योजना को सुव्यवस्थित करें",6:"षष्ठ भाव के अत्यंत शुभ शनि गोचर में करियर-लक्ष्य, प्रतिस्पर्धा व पुराने ऋण समाप्ति पर जोर दें",7:"सप्तम शनि में व्यापारिक साझेदारी व वैवाहिक संवाद में पारदर्शिता और लिखित स्पष्टता बनाए रखें",8:"अष्टम ढैय्या में जोखिम भरे निवेश व उधार से दूर रहें तथा नियमित योग-साधना को नियम बनाएं",9:"नवम शनि में दीर्घकालिक लक्ष्य, उच्च प्रशिक्षण व धर्मसम्मत कर्म से भाग्योदय की नींव मजबूत करें",10:"दशम शनि में कड़ी मेहनत, अनुशासन और प्रशासनिक कौशल से स्थायी पद-प्रतिष्ठा अर्जित करें",11:"एकादश भाव के श्रेष्ठ लाभकारी शनि गोचर में संपत्ति क्रय, आय विस्तार और बड़े निवेश साकार करें",12:"साढ़ेसाती प्रथम चरण में अनावश्यक व्यय पर नियंत्रण रखें और विदेश/ऑनलाइन अवसरों की योजना बनाएं"},z={sun:"नेतृत्व, राजकीय/प्रशासनिक कार्य व आत्मसम्मान",moon:"मानसिक शांति, जनसंपर्क, गृह-सुख व रचनात्मकता",mars:"पराक्रम, तकनीकी दक्षता, भूमि-संपत्ति व ऊर्जा",mercury:"व्यापार, संवाद, लेखन, वित्त व विश्लेषणात्मक कौशल",jupiter:"ज्ञान, धन-वृद्धि, संतान/शिक्षा व शुभ मांगलिक उन्नति",venus:"सुख-सुविधा, कला, वाहन-ऐश्वर्य व दांपत्य/साझेदारी सौहार्द",saturn:"दीर्घकालिक करियर निर्माण, अनुशासन, सेवा व स्थायी संपत्ति",rahu:"नवीन तकनीक, दूरस्थ/विदेशी संपर्क व तीव्र महत्वाकांक्षा",ketu:"गहन शोध, विशेषज्ञता, आध्यात्मिक एकाग्रता व सूक्ष्म विवेक"},I=(v,H)=>{const L=Rt(b,v),k=z[v]||"कर्म एवं व्यक्तिगत विकास";if(v==="rahu"||v==="ketu")return{houseClause:`${K(e,v)?.houseInLagna||1}वें भाव स्थित ${H} अंतर्दशा (${k})`,natureTone:v==="rahu"?"अप्रत्याशित अवसर, नवाचार और बाहरी नेटवर्क को सक्रिय करती है":"गहन एकाग्रता, शोध और अनावश्यक उलझनों से मुक्ति दिलाती है",actionFocus:v==="rahu"?"आधुनिक तकनीक व दूरस्थ संपर्क का लाभ लें, पर भ्रामक सौदों से बचें":"विशेषज्ञ कौशल निखारें और शांत विवेक से निर्णय लें"};const A=Ct(b,v),J=L.some(f=>f===2||f===7)&&!L.includes(1)&&!L.some(f=>f===5||f===9),O=L.length>0?`भाव ${L.join("/")}`:"प्रमुख भाव";return A==="yogakaraka"?{houseClause:`योगकारक ${H} अंतर्दशा (${O} स्वामी — ${k})`,natureTone:"राजयोगकारी उन्नति, पदोन्नति और स्थायी समृद्धि का मार्ग खोलती है",actionFocus:"इस उच्च फलदायी चरण में करियर विस्तार, संपत्ति या बड़े लक्ष्य प्राथमिकता से साधें"}:A==="lagna"?{houseClause:`लग्नेश ${H} अंतर्दशा (${O} स्वामी — ${k})`,natureTone:"व्यक्तिगत पहचान, आत्मविश्वास और स्वास्थ्य-स्फूर्ति को सीधे बल देती है",actionFocus:"स्वयं के नेतृत्व, ब्रांड/प्रतिष्ठा निर्माण और महत्वपूर्ण पहल को आगे बढ़ाएं"}:A==="trikona"?{houseClause:`त्रिकोणेश ${H} अंतर्दशा (${O} स्वामी — ${k})`,natureTone:"भाग्य-सहयोग, विद्या/संतान सुख और सृजनशील समृद्धि प्रदान करती है",actionFocus:"शिक्षा, सृजनशील निवेश और शुभ मांगलिक योजनाओं को गति दें"}:A==="dusthana"?{houseClause:`दुःस्थान स्वामी ${H} अंतर्दशा (${O} — ${k})`,natureTone:"सामान्य से अधिक परिश्रम, प्रतिस्पर्धा या बाहरी बदलाव के बाद परिपक्व लाभ देती है",actionFocus:"कर्ज/विवाद व आवेगी बदलाव से बचें; अनुशासित दिनचर्या और व्यय नियंत्रण रखें"}:J?{houseClause:`धन/साझेदारी (${O}) स्वामी ${H} अंतर्दशा (${k})`,natureTone:"आर्थिक लेन-देन व साझेदारी में सक्रियता के साथ स्वास्थ्य सजगता की मांग करती है",actionFocus:"वित्तीय अनुबंध स्पष्ट रखें, कुटुम्ब सौहार्द बढ़ाएं और नियमित स्वास्थ्य जांच कराएं"}:A==="kendra"?{houseClause:`केंद्रेश ${H} अंतर्दशा (${O} स्वामी — ${k})`,natureTone:"कार्यक्षेत्र, गृह-सुख और व्यावहारिक उत्तरदायित्वों को सुदृढ़ बनाती है",actionFocus:"व्यावसायिक ढांचे को मजबूत करें और निरंतर कर्म से स्थायी परिणाम पाएं"}:{houseClause:`उपचय/लाभ (${O}) स्वामी ${H} अंतर्दशा (${k})`,natureTone:"निरंतर प्रयास से आय, पराक्रम और व्यावहारिक नेटवर्क में क्रमिक वृद्धि करती है",actionFocus:"लगातार कौशल अभ्यास, नेटवर्किंग और अनुशासित बचत पर ध्यान केंद्रित करें"}},j=Array.from({length:5},(v,H)=>{const L=l+H,k=H===0,A=k?d:Date.UTC(L,5,15,6,30,0);let J="मुख्य",O="सक्रिय",f="jupiter",P="mercury";if(y)if(k)J=y.activeMahadasha.lordHindi,O=y.activeAntardasha.lordHindi,f=y.activeMahadasha.lordId,P=y.activeAntardasha.lordId;else{const lt=y.mahadashas.find(n=>A>=n.startUtcMs&&A<n.endUtcMs)||y.activeMahadasha,Ft=lt.antardashas.find(n=>A>=n.startUtcMs&&A<n.endUtcMs)||lt.antardashas[0];J=lt.lordHindi,O=Ft.lordHindi,f=lt.lordId,P=Ft.lordId}const E=k?h?.grahaRows.find(lt=>lt.id==="jupiter"):void 0,C=k?h?.grahaRows.find(lt=>lt.id==="saturn"):void 0,X=E&&C?null:ue(A),at=E?E.currentRashiNumber:X.grahas.jupiter.signNumber,q=C?C.currentRashiNumber:X.grahas.saturn.signNumber,nt=E?E.houseFromNatalMoon:(at-g+12)%12+1,pt=C?C.houseFromNatalMoon:(q-g+12)%12+1,ct=[2,5,7,9,11].includes(nt),_=[3,6,11].includes(pt),st=[1,2,4,8,12].includes(pt),tt=Ct(b,f),Z=Ct(b,P);let rt=3;tt==="yogakaraka"||tt==="lagna"||tt==="trikona"?rt+=.65:tt==="dusthana"&&(rt-=.55),Z==="yogakaraka"||Z==="lagna"||Z==="trikona"?rt+=.55:Z==="dusthana"&&(rt-=.45),ct&&(rt+=.7),_&&(rt+=.45),st&&(rt-=.45);const Q=Math.min(5,Math.max(2,Math.round(rt))),ut=Q>=4?"#059669":Q===3?"#D97706":"#C2410C",bt=`${"★".repeat(Q)}${"☆".repeat(5-Q)}`,Ht=Array.from({length:5},(lt,Ft)=>{const n=Ft<Q,p=8+Ft*17,T=[`${p},1.6`,`${(p+1.6).toFixed(1)},5.8`,`${(p+6.1).toFixed(1)},6.0`,`${(p+2.6).toFixed(1)},8.8`,`${(p+3.8).toFixed(1)},13.2`,`${p},10.7`,`${(p-3.8).toFixed(1)},13.2`,`${(p-2.6).toFixed(1)},8.8`,`${(p-6.1).toFixed(1)},6.0`,`${(p-1.6).toFixed(1)},5.8`].join(" ");return n?`<polygon points="${T}" fill="${ut}" stroke="${ut}" stroke-width="0.6" stroke-linejoin="round" />`:`<polygon points="${T}" fill="#FFFDF8" stroke="#64748B" stroke-width="1.35" stroke-linejoin="round" />`}).join(""),$t=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 16" width="84" height="16" role="img" aria-label="${bt}" style="display:inline-block; vertical-align:middle; width:84px; height:16px;">${Ht}</svg>`,ft=Kt[at-1],vt=Kt[q-1],wt=I(P,O),Mt=w[nt]||"संतुलित प्रगति व स्थिरता बनती है",kt=F[pt]||"धैर्यपूर्वक कर्म व अनुशासन बनाए रखें",xt=k?`वर्तमान सक्रिय ${J} महादशा में ${wt.houseClause} ${wt.natureTone}।`:`वर्ष ${L} में ${J} महादशा के अंतर्गत ${wt.houseClause} ${wt.natureTone}।`,St=`गोचर गुरु (${ft}, चंद्र से ${nt}वां) के प्रभाव से ${Mt}।`,jt=`कार्य-योजना: ${kt}; साथ ही ${wt.actionFocus}।`;return{year:L,dashaKey:`${f}-${P}`,dashaLabel:`${J} – ${O}`,jupRashiHi:ft,jupFromMoon:nt,satRashiHi:vt,satFromMoon:pt,jupFavorable:ct,satFavorable:_,transitNote:`गुरु: ${ft} (${nt}) • शनि: ${vt} (${pt})`,stars:Q,starHtml:$t,yearLead:xt,transitClause:St,actionClause:jt,summary:`${xt} ${St} ${jt}`}}),$=new Map,D=new Set,M=j.map(v=>{const H=$.get(v.dashaKey)||0;$.set(v.dashaKey,H+1);let L=v.actionClause;if(H>0||D.has(L)){const k=[`कार्य-योजना: वर्ष ${v.year} में गोचर गुरु के ${v.jupRashiHi} (${v.jupFromMoon}वां भाव) परिवर्तन के अनुरूप ${v.jupFavorable?"विस्तार, नए अनुबंध व दीर्घकालिक संपत्ति/करियर निवेश को प्राथमिकता दें":"नए जोखिम टालकर कौशल उन्नयन, वित्तीय समेकन और वर्तमान दायित्वों की गुणवत्ता बढ़ाएं"} तथा शनि (${v.satRashiHi}, ${v.satFromMoon}वां भाव) हेतु नियमित अनुशासन रखें।`,`कार्य-योजना: ${v.dashaLabel} के इस द्वितीय चरण (${v.year}) में पूर्व वर्ष की नींव को परिणाम में बदलें — गोचर गुरु (${v.jupRashiHi}, ${v.jupFromMoon}वां) व शनि (${v.satRashiHi}, ${v.satFromMoon}वां) के समन्वय से ${v.satFavorable?"टीम नेतृत्व, आय-स्रोत विविधीकरण व लक्षित बचत पर ध्यान दें":"खर्च-नियंत्रण, स्वास्थ्य अनुशासन और प्रमुख निर्णयों में वरिष्ठ सलाह को प्राथमिकता दें"}।`,`कार्य-योजना: वर्ष ${v.year} में ${v.jupRashiHi} के गुरु (${v.jupFromMoon}वां भाव) व ${v.satRashiHi} के शनि (${v.satFromMoon}वां भाव) की गति के अनुसार अधूरे लक्ष्यों को पूर्ण करें, पारिवारिक तालमेल बढ़ाएं और दीर्घकालिक सुरक्षा कोष सुदृढ़ करें।`];L=k[(H-1+v.jupFromMoon)%k.length]}return D.add(L),{...v,summary:`${v.yearLead} ${v.transitClause} ${L}`}}),N='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="10" height="10" role="img" aria-label="★" style="display:inline-block; vertical-align:-1px; width:10px; height:10px; margin-left:1px;"><polygon points="8,1.4 9.7,5.7 14.3,5.9 10.7,8.8 11.9,13.4 8,10.8 4.1,13.4 5.3,8.8 1.7,5.9 6.3,5.7" fill="#D97706" stroke="#D97706" stroke-width="0.5" stroke-linejoin="round" /></svg>',R=`
    ${r(`डिजिटल ज्योतिषाचार्य : 5-वर्षीय वार्षिक रोडमैप (${l}–${l+4})`,u,i)}
    ${c("DJ4",`आने वाले 5 वर्षों का वार्षिक रोडमैप (${l} से ${l+4})`,"विंशोत्तरी अंतर्दशा + गुरु/शनि गोचर आधारित")}

    <table class="book-table" style="font-size: 8.2px; width: 100%; table-layout: fixed;">
      <thead>
        <tr>
          <th style="width: 9%; text-align:center;">वर्ष</th>
          <th style="width: 19%;">सक्रिय अंतर्दशा व गोचर</th>
          <th style="width: 16%; text-align:center;">शुभता रेटिंग</th>
          <th style="width: 56%;">वार्षिक फलादेश एवं व्यावहारिक कार्य-योजना</th>
        </tr>
      </thead>
      <tbody>
        ${M.map((v,H)=>`
            <tr style="background:${H===0?t.emeraldSoft:H%2===0?"#FFFDF8":"#FEF6E4"}; page-break-inside: avoid;">
              <td style="text-align:center; font-weight:900; font-size: 9.8px; color:${t.cosmicNavy}; white-space: nowrap;">${v.year}${H===0?'<div style="font-size:6.8px; color:#059669;">वर्तमान</div>':""}</td>
              <td style="padding: 8px 7px;">
                <div style="font-weight:800; color:${t.saffronDeep};">${o(v.dashaLabel)}</div>
                <div style="font-size:7.3px; color:${t.inkMuted}; margin-top:2px;">${o(v.transitNote)}</div>
              </td>
              <td class="pj-h2c-no-lift" style="text-align:center; white-space: nowrap; padding: 7px 4px;">
                <div class="pj-h2c-no-lift" style="display:flex; align-items:center; justify-content:center; min-height:17px;">${v.starHtml}</div>
                <div style="font-size: 7.4px; font-weight: 800; color: ${t.cosmicNavy}; margin-top: 3px;">${v.stars} / 5 स्टार</div>
              </td>
              <td style="padding: 8px 8px; line-height: 1.52; color: ${t.inkPrimary};">${o(v.summary)}</td>
            </tr>`).join("")}
      </tbody>
    </table>

    <div class="book-card" style="margin-top: 10px; background: ${t.pureIvory}; border: 1.4px solid ${t.templeGold}; border-radius: 9px; padding: 10px 13px; font-size: 8.3px; line-height: 1.58; page-break-inside: avoid;">
      <div style="font-weight: 900; color: ${t.cosmicNavy}; font-size: 9.4px; margin-bottom: 4px;">
        <span class="pj-h2c-no-lift" style="font-family:'Noto Sans Symbols','Noto Sans Symbols 2','DejaVu Sans','Segoe UI Symbol','Arial Unicode MS',sans-serif; color:${t.saffronDeep};">✦</span> 5-वर्षीय रोडमैप का सही उपयोग कैसे करें?
      </div>
      <div>• <b>4${N} या 5${N} वाले वर्ष (विस्तार काल):</b> नया व्यवसाय, संपत्ति क्रय, विवाह, पदोन्नति या बड़ा निवेश इन वर्षों में प्राथमिकता से करें।</div>
      <div style="margin-top:3px;">• <b>3${N} वाले वर्ष (निर्माण काल):</b> शिक्षा, कौशल उन्नयन, टीम निर्माण और स्थिर बचत पर ध्यान केंद्रित करें।</div>
      <div style="margin-top:3px;">• <b>2${N} वाले वर्ष (संरक्षण काल):</b> किसी से विवाद या जोखिम भरे ऋण से दूर रहें, स्वास्थ्य व आध्यात्मिक साधना को मजबूत बनाएं।</div>
    </div>
  `;return{sectionCode:"DJ4",sectionTag:`5-वर्षीय रोडमैप (${l}–${l+4})`,html:R}}function Ie(e,s){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:c,personHeader:u,appLogo:i}=s,d=e.panchang.lagnaNumber||1,l=it(d,1),b=it(d,5),g=it(d,9),y=[],h=e.shadbalaBhava?.planets||[],w=new Set,F=[{id:l,role:"जीवन रत्न (लग्नेश — प्रथम भाव)",isLagna:!0},{id:b,role:"विद्या / बुद्धि रत्न (पंचमेश — पंचम भाव)",isLagna:!1},{id:g,role:"भाग्य रत्न (नवमेश — नवम भाव)",isLagna:!1}];for(const $ of F){if(w.has($.id))continue;const D=ne[$.id];if(!D)continue;const M=Rt(d,$.id),N=M.filter(X=>[6,8,12].includes(X));if(!$.isLagna&&M.every(X=>[6,8,12].includes(X)))continue;w.add($.id);const R=K(e,$.id),v=h.find(X=>X.id===$.id),H=v?Math.round((v.strengthRatio||v.totalRupas/Math.max(1,v.requiredRupas))*100):null,L=!!R?.isCombust,k=!!R?.isDebilitated,A=H!==null&&H>105&&!L&&!k,J=L||k||H!==null&&H<=105,O=[];L&&O.push(`जन्म कुंडली में ${D.planetHi} सूर्य से अस्त हैं${H!==null?` (षड्बल: ${H}%)`:""} — बलवर्धन हेतु रत्न धारण एवं बीज मंत्र जप विशेष लाभप्रद है`),k&&O.push(`जन्म कुंडली में ${D.planetHi} नीचस्थ हैं — रत्न धारण से पूर्व 3 दिन परीक्षण करें अथवा बीज मंत्र जप व सात्विक दान से बल संवर्धन करें`),A?O.push(`षड्बल में पहले से पूर्णतः बली (${H}% — आवश्यक न्यूनतम से अधिक, अ-अस्त व अ-नीचस्थ) होने के कारण ${D.gemHi} रत्न धारण अनावश्यक है; इसके स्थान पर ${D.planetHi} के मंत्र जप, इष्ट उपासना एवं सात्विक दान को प्राथमिकता देना शास्त्रसम्मत है`):!L&&!k&&H!==null&&O.push(`वर्तमान षड्बल ${H}% होने से शुभ फल वृद्धि हेतु विधिवत अभिमंत्रित ${D.gemHi} धारण करना सहायक रहेगा`),N.length>0&&!$.isLagna&&O.push(`भाव ${N.join("/")} का सह-स्वामित्व होने से पहले 3 दिन परीक्षण करें`);const f=L||k?`प्राथमिक रत्न / बलवर्धन (${L?"अस्त ग्रह":"नीचस्थ"}${H!==null?` • षड्बल ${H}%`:""})`:J?`अनुशंसित रत्न${H!==null?` • षड्बल ${H}%`:""}`:A?`धारण अनावश्यक • षड्बल बली (${H}%) — मंत्र जप व दान श्रेष्ठ`:"शुभ त्रिकोण रत्न",P=A?"#9A3412":"#065F46",E=A?"#FFF7ED":"#ECFDF5",C=L?0:k?1:J?2:A?4:3;y.push({roleLabel:$.role,spec:D,shadbalaPct:H,needsStrengthening:J,isWellFortified:A,priorityBadgeHi:f,priorityBadgeColor:P,priorityBadgeBg:E,cautionNote:O.length>0?O.join(" • "):void 0,sortRank:C})}y.sort(($,D)=>$.sortRank-D.sortRank);const z=[6,8,12],I=[],j=new Set;for(const $ of z){const D=it(d,$);if(j.has(D)||D===l||w.has(D))continue;const M=ne[D];if(!M)continue;j.add(D);const N=Rt(d,D).filter(R=>[6,8,12].includes(R));I.push({planetHi:M.planetHi,dusthanaHousesLabel:N.map(R=>`${R}वां भाव`).join(" व "),gemHi:M.gemHi,warningHi:M.avoidWarnHi})}return{sectionCode:"DJ5",sectionTag:"रत्न व उपाय व्यावहारिक विधि",html:`
    ${r("डिजिटल ज्योतिषाचार्य : रत्न एवं उपाय — पूर्ण व्यावहारिक विधि",u,i)}
    ${c("DJ5a",`शुभ त्रिकोण रत्न एवं षड्बल आधारित चयन (${e.panchang.lagnaName} लग्न)`,"षड्बल, अस्त/नीच एवं त्रिकोण स्वामित्व पर आधारित")}

    <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 10px;">
      ${y.map(($,D)=>`
          <div class="book-card" style="background: ${t.pureIvory}; border: 1.4px solid ${t.templeGold}; border-left: 4.5px solid ${$.needsStrengthening?"#059669":"#D97706"}; border-radius: 9px; padding: 7.5px 11px; page-break-inside: avoid;">
            <div style="display: table; width: 100%; border-bottom: 1px solid ${t.borderMuted}; padding-bottom: 4px; margin-bottom: 5px;">
              <div style="display: table-cell; font-size: 9.2px; font-weight: 900; color: ${t.cosmicNavy}; vertical-align: middle;">
                ${D+1}. ${o($.spec.gemHi)} — <span style="color:${t.saffronDeep};">${o($.roleLabel)}</span>
              </div>
              <div style="display: table-cell; text-align: right; vertical-align: middle; white-space: nowrap;">
                <span style="display: inline-block; background: ${$.priorityBadgeBg}; border: 1px solid ${$.priorityBadgeColor}; color: ${$.priorityBadgeColor}; border-radius: 4px; padding: 1.5px 6px; font-size: 7.1px; font-weight: 800;">${o($.priorityBadgeHi)}</span>
              </div>
            </div>
            ${$.isWellFortified?`<div style="font-size: 7.9px; line-height: 1.46; color: #9A3412; background: #FFF7ED; border: 1px solid #FDBA74; border-radius: 5px; padding: 4.5px 8px;">
                    <b>• धारण विधि:</b> लागू नहीं (ग्रह षड्बल में पहले से अति बली होने के कारण रत्न धारण वर्जित/अनावश्यक है)
                  </div>`:`<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5px 12px; font-size: 7.9px; line-height: 1.44; color: ${t.inkPrimary};">
                    <div><b>• वजन (रत्ती) व उपरत्न:</b> ${o($.spec.rattiHi)} • उपरत्न: ${o($.spec.uparatnaHi)}</div>
                    <div><b>• धातु एवं उंगली:</b> ${o($.spec.metalHi)} में ${o($.spec.fingerHi)}</div>
                    <div><b>• शुभ वार व समय:</b> ${o($.spec.dayHi)} • ${o($.spec.timingHi)}</div>
                    <div><b>• शुद्धिकरण विधि:</b> ${o($.spec.purificationHi)}</div>
                  </div>`}
            <div style="margin-top: 4.5px; padding: 4.5px 8px; background: ${t.emeraldSoft}; border: 1px solid #A7F3D0; border-radius: 6px; font-size: 8.1px; color: #065F46; font-weight: 700; line-height: 1.6; overflow: visible;">
              ${$.isWellFortified?"सप्तवार/दैनिक जप मंत्र (108 बार जप)":"प्राण-प्रतिष्ठा मंत्र (108 बार जप)"}: <span class="book-beej-mantra" style="font-weight: 700; color: #065F46;">${o(zt[$.spec.planetId]||$.spec.mantraHi)}</span>
            </div>
            ${$.cautionNote?`<div style="margin-top: 3.5px; font-size: 7.4px; color: ${$.needsStrengthening?"#065F46":t.saffronDeep}; font-weight: 700; line-height: 1.42;">शास्त्रीय विवेचन: ${o($.cautionNote)}</div>`:""}
          </div>`).join("")}
    </div>

    ${c("DJ5b","किस रत्न से बचें? (वर्जित रत्न एवं सावधानी — Contraindications)","6वें, 8वें व 12वें भाव स्वामियों के रत्न")}
    <table class="book-table" style="font-size: 8px; width: 100%; table-layout: fixed;">
      <thead>
        <tr>
          <th style="width: 14%;">ग्रह</th>
          <th style="width: 17%;">दुःस्थान स्वामित्व</th>
          <th style="width: 24%;">वर्जित रत्न (न पहनें)</th>
          <th style="width: 45%;">क्यों बचें? (स्पष्ट कारण)</th>
        </tr>
      </thead>
      <tbody>
        ${I.length>0?I.map(($,D)=>`
                  <tr style="background:${D%2===0?"#FEF2F2":"#FFF7ED"}; page-break-inside: avoid;">
                    <td style="font-weight:800; color:${t.crimson};">${o($.planetHi)}</td>
                    <td style="font-weight:700; color:${t.cosmicNavy};">${o($.dusthanaHousesLabel)}</td>
                    <td style="font-weight:800; color:${t.crimson};">${o($.gemHi)}</td>
                    <td style="line-height: 1.46;">${o($.warningHi)}</td>
                  </tr>`).join(""):'<tr style="background:#FFFDF8;"><td colspan="4" style="text-align:center;">आपकी कुंडली के प्रमुख त्रिकोण स्वामी शुभ हैं; फिर भी बिना परीक्षण कोई भी क्रूर ग्रह रत्न धारण न करें।</td></tr>'}
      </tbody>
    </table>

    <div class="book-card" style="margin-top: 7px; background: ${t.templeGoldSoft}; border: 1.3px solid ${t.templeGold}; border-radius: 8px; padding: 8px 11px; font-size: 7.9px; line-height: 1.52; color: ${t.inkPrimary}; page-break-inside: avoid;">
      <b style="color:${t.cosmicNavy};">✦ रत्न धारण का 4-चरणीय शास्त्रीय नियम:</b>
      (1) सदैव प्राकृतिक व लैब-प्रमाणित रत्न चुनें और नीचे से त्वचा को स्पर्श करने वाली अंगूठी बनवाएं।
      (2) धारण करने से पूर्व रात्रि में रत्न को कच्चे दूध व गंगाजल के पात्र में रखें।
      (3) प्रातः स्नान के पश्चात पूर्व/उत्तर मुख होकर धूप-दीप दिखाएं और ऊपर दिए गए बीज मंत्र का 108 बार जप कर धारण करें।
      (4) वर्जित ग्रहों (6, 8, 12 भाव स्वामी) की शांति के लिए रत्न नहीं, बल्कि केवल <b>सात्विक दान व मंत्र जप</b> सर्वोत्तम होता है।
    </div>
  `}}const U="'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', 'Kohinoor Devanagari', system-ui, -apple-system, sans-serif";function dt(e){return Se(String(e??"").replace(/\$([^$]+)\$/g,"$1").replace(/\\\(([^)]+)\\\)/g,"$1").replace(/\\\[([^\]]+)\\\]/g,"$1").replace(/\^?\{\\circ\}|\^\\circ|\\circ|\\degree|\\deg\b/g,"°").replace(/\^?\{\\prime\\prime\}|\\prime\\prime|\\second\b/g,'"').replace(/\^?\{\\prime\}|\\prime/g,"'").replace(/\\cdot/g,"·").replace(/\\times/g,"×").replace(/(\d{1,3})\s*°\s*(\d{1,2})\s*['′]\s*(\d{1,2})\s*["″]/g,`$1° $2' $3"`))}function a(e){return dt(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const Pt="display: inline-flex; align-items: center; justify-content: center; line-height: 1.15; padding-top: 4px; padding-bottom: 4px; vertical-align: middle; box-sizing: border-box; text-align: center;",Lt="display: inline-block; line-height: 1.15;",Ee=yt.websiteDisplay.replace(/\s+/g,"");function Ut(e=t.saffronDeep){return`<span style="white-space: nowrap; display: inline-block; letter-spacing: 0; font-family: monospace; font-weight: 800; color: ${e};">${a(Ee)}</span>`}function Pe(e){return e.map(s=>({houseNumber:s.houseNumber,rashiNumber:s.rashiNumber,rashiName:s.rashiNameHi,bhavaTitle:`भाव ${s.houseNumber}`,planets:s.planets.map(o=>({shortHindi:o.shortHindi,chartLabel:o.chartLabel||be(o),degInt:o.degInt,hindiName:o.hindiName,degree:o.fullDMS,fullDegreeDMS:o.fullDMS,statusBadge:"madhyam"}))}))}function Te(e,s,o,r=!1){const c={1:{rx:50,ry:43.2,px:50,py:28.4,maxPerLine:2,maxWidthU:25.5,maxHeightU:15.2},2:{rx:25,ry:21.2,px:25,py:9.8,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},3:{rx:21.8,ry:25.5,px:11.4,py:25.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},4:{rx:43.2,ry:50,px:23.8,py:50,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},5:{rx:21.8,ry:74.5,px:11.4,py:74.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},6:{rx:25,ry:78.8,px:25,py:90.2,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},7:{rx:50,ry:56.8,px:50,py:73.8,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},8:{rx:75,ry:78.8,px:75,py:90.2,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},9:{rx:78.2,ry:74.5,px:88.6,py:74.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},10:{rx:56.8,ry:50,px:76.2,py:50,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},11:{rx:78.2,ry:25.5,px:88.6,py:25.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},12:{rx:75,ry:21.2,px:75,py:9.8,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11}},u=r?Number(Math.min(.68,1.5/Math.max(150,s)*100).toFixed(2)):0,i=e.map(d=>{const l=c[d.houseNumber];if(!l)return"";const b=d.planets||[],g=b.length>=3,y=l.isSide?b.length>=5?2:1:b.length>=5?3:g?2:l.maxPerLine,h=b.map(k=>{const A=(k.chartLabel||k.shortHindi||"").trim(),J=String(k.degInt??0).padStart(2,"0");return/\d$/.test(A)?A:`${A}${J}`}),w=[];for(let k=0;k<h.length;k+=y)w.push(h.slice(k,k+y).join(" "));const F=Math.max(1,...w.map(k=>Array.from(k).length)),z=l.isSide?w.length>=4?2:w.length>=3?2.2:2.45:l.isOuterTri?w.length>=2?2.25:2.6:g?2.4:2.85,I=Math.max(r?1.35:1.5,z-u),j=r?.82:.9,$=r?.74:.68,D=r?1.14:1.24,M=l.maxWidthU*j/Math.max(4,F*$),N=l.maxHeightU/Math.max(1,w.length*D),R=Number(Math.max(r?1.18:1.5,Math.min(I,M,N)).toFixed(2)),v=Number((R*(r?1.07:1.16)).toFixed(2)),H=w.map((k,A)=>{const J=(A-(w.length-1)/2)*v;return`<text x="${l.px}" y="${(l.py+J).toFixed(2)}" dy="-0.05em" text-anchor="middle" dominant-baseline="central" fill="${t.cosmicNavy}" font-size="${R}" font-weight="700" font-family="${U}">${a(k)}</text>`}).join(""),L=d.houseNumber===1?`<text x="50" y="11.4" dy="-0.05em" text-anchor="middle" dominant-baseline="central" fill="${t.saffronDeep}" font-size="2.8" font-weight="800" font-family="${U}">${typeof o=="number"?`लग्न ${String(o).padStart(2,"0")}°`:"लग्न"}</text>`:"";return`
        <text x="${l.rx}" y="${l.ry}" text-anchor="middle" dominant-baseline="central" fill="${t.saffron}" font-size="3.15" font-weight="800" font-family="${U}">${d.rashiNumber}</text>
        ${L}
        ${H}
      `}).join("");return`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${s}" height="${s}" style="width:${s}px;height:${s}px;display:block;margin:0 auto;overflow:visible;">
      <rect x="1.5" y="1.5" width="97" height="97" rx="2.5" fill="${t.warmIvory}" stroke="${t.templeGold}" stroke-width="1.4" />
      <rect x="3.2" y="3.2" width="93.6" height="93.6" rx="1.2" fill="none" stroke="${t.saffron}" stroke-opacity="0.38" stroke-width="0.45" />
      <line x1="1.5" y1="1.5" x2="98.5" y2="98.5" stroke="${t.templeGoldDark}" stroke-width="0.8" />
      <line x1="98.5" y1="1.5" x2="1.5" y2="98.5" stroke="${t.templeGoldDark}" stroke-width="0.8" />
      <polygon points="50,1.5 98.5,50 50,98.5 1.5,50" fill="none" stroke="${t.templeGoldDark}" stroke-width="0.9" />
      <text x="50" y="50.4" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.templeGold}" fill-opacity="0.22" font-size="7" font-weight="800" font-family="${U}">ॐ</text>
      ${i}
    </svg>
  `}function Be(e,s,o,r){const c={};e.forEach(b=>{c[b.rashiNumber]=b});const u=[{rashi:12,label:"12 मीन",col:0,row:0},{rashi:1,label:"1 मेष",col:1,row:0},{rashi:2,label:"2 वृष",col:2,row:0},{rashi:3,label:"3 मि",col:3,row:0},{rashi:4,label:"4 कर्क",col:3,row:1},{rashi:5,label:"5 सिंह",col:3,row:2},{rashi:6,label:"6 कन्या",col:3,row:3},{rashi:7,label:"7 तुला",col:2,row:3},{rashi:8,label:"8 वृश्चि",col:1,row:3},{rashi:9,label:"9 धनु",col:0,row:3},{rashi:10,label:"10 मकर",col:0,row:2},{rashi:11,label:"11 कुंभ",col:0,row:1}],i=24,d=2,l=u.map(b=>{const g=d+b.col*i,y=d+b.row*i,h=c[b.rashi],w=h?.houseNumber===1,F=(h?.planets||[]).map(j=>j.chartLabel||j.shortHindi),z=[];for(let j=0;j<F.length;j+=2)z.push(F.slice(j,j+2).join(" "));const I=z.map((j,$)=>{const D=y+12+($-(z.length-1)/2)*3.6;return`<text x="${g+i/2}" y="${D.toFixed(1)}" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.cosmicNavy}" font-size="3.2" font-weight="800" font-family="${U}">${a(j)}</text>`}).join("");return`
        <rect x="${g}" y="${y}" width="${i}" height="${i}" fill="${w?"#FFF3E0":t.warmIvory}" stroke="${t.templeGoldDark}" stroke-width="0.68" />
        <text x="${g+1.6}" y="${y+3.4}" dy="-0.06em" dominant-baseline="central" fill="${t.saffronDeep}" font-size="2.6" font-weight="700" font-family="${U}">${a(b.label)}</text>
        ${w?`<text x="${g+i-1.5}" y="${y+3.4}" dy="-0.06em" text-anchor="end" dominant-baseline="central" fill="${t.emerald}" font-size="2.5" font-weight="800" font-family="${U}">${typeof r=="number"?`लग्न ${r}°`:"लग्न"}</text>`:""}
        ${I}
        <text x="${g+i-1.5}" y="${y+i-2.2}" dy="-0.04em" text-anchor="end" dominant-baseline="central" fill="${t.inkMuted}" font-size="2.35" font-family="'Noto Sans Devanagari', sans-serif">भा.${h?.houseNumber||""}</text>
      `}).join("");return`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${s}" height="${s}" style="width:${s}px;height:${s}px;display:block;margin:0 auto;">
      <rect x="1" y="1" width="98" height="98" rx="2" fill="${t.pureIvory}" stroke="${t.templeGold}" stroke-width="1.25" />
      <rect x="${d+i}" y="${d+i}" width="${i*2}" height="${i*2}" fill="${t.templeGoldSoft}" stroke="${t.templeGold}" stroke-width="0.7" />
      <text x="50" y="44.2" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.saffron}" font-size="8" font-weight="800">ॐ</text>
      <text x="50" y="54.0" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.cosmicNavy}" font-size="3.3" font-weight="800" font-family="${U}">${a(o)}</text>
      <text x="50" y="60.2" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.inkMuted}" font-size="2.5" font-family="${U}">दक्षिण भारतीय चक्र</text>
      ${l}
    </svg>
  `}function Yt(e,s,o,r,c,u){const i=Math.min(u,r/2,c/2);e.beginPath(),e.moveTo(s+i,o),e.lineTo(s+r-i,o),e.quadraticCurveTo(s+r,o,s+r,o+i),e.lineTo(s+r,o+c-i),e.quadraticCurveTo(s+r,o+c,s+r-i,o+c),e.lineTo(s+i,o+c),e.quadraticCurveTo(s,o+c,s,o+c-i),e.lineTo(s,o+i),e.quadraticCurveTo(s,o,s+i,o),e.closePath()}function gt(e,s,o,r){const c=e.textBaseline;e.textBaseline="alphabetic";const u=e.measureText(s),i=u.actualBoundingBoxAscent,d=u.actualBoundingBoxDescent;Number.isFinite(i)&&Number.isFinite(d)&&i>0?e.fillText(s,o,r+(i-d)/2):(e.textBaseline="middle",e.fillText(s,o,r)),e.textBaseline=c}function Ae(e,s,o,r=!1){if(typeof document>"u")return"";try{const c=Math.max(240,Math.round(s*3)),u=c,i=c/100,d=document.createElement("canvas");d.width=c,d.height=u;const l=d.getContext("2d");if(!l)return"";l.fillStyle=t.warmIvory,l.fillRect(0,0,c,u),Yt(l,1.5*i,1.5*i,97*i,97*i,2.5*i),l.fillStyle=t.warmIvory,l.fill(),l.lineWidth=1.4*i,l.strokeStyle=t.templeGold,l.stroke(),Yt(l,3.2*i,3.2*i,93.6*i,93.6*i,1.2*i),l.lineWidth=.45*i,l.strokeStyle="rgba(255, 111, 0, 0.38)",l.stroke(),l.beginPath(),l.moveTo(1.5*i,1.5*i),l.lineTo(98.5*i,98.5*i),l.moveTo(98.5*i,1.5*i),l.lineTo(1.5*i,98.5*i),l.lineWidth=.85*i,l.strokeStyle=t.templeGoldDark,l.stroke(),l.beginPath(),l.moveTo(50*i,1.5*i),l.lineTo(98.5*i,50*i),l.lineTo(50*i,98.5*i),l.lineTo(1.5*i,50*i),l.closePath(),l.lineWidth=.95*i,l.strokeStyle=t.templeGoldDark,l.stroke(),l.textAlign="center",l.fillStyle="rgba(212, 175, 55, 0.22)",l.font=`800 ${(7*i).toFixed(1)}px ${U}`,gt(l,"ॐ",50*i,50.2*i);const b={1:{rx:50,ry:43.2,px:50,py:28.4,maxPerLine:2,maxWidthU:25.5,maxHeightU:15.2},2:{rx:25,ry:21.2,px:25,py:9.8,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},3:{rx:21.8,ry:25.5,px:11.4,py:25.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},4:{rx:43.2,ry:50,px:23.8,py:50,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},5:{rx:21.8,ry:74.5,px:11.4,py:74.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},6:{rx:25,ry:78.8,px:25,py:90.2,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},7:{rx:50,ry:56.8,px:50,py:73.8,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},8:{rx:75,ry:78.8,px:75,py:90.2,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},9:{rx:78.2,ry:74.5,px:88.6,py:74.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},10:{rx:56.8,ry:50,px:76.2,py:50,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},11:{rx:78.2,ry:25.5,px:88.6,py:25.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},12:{rx:75,ry:21.2,px:75,py:9.8,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11}};for(const y of e){const h=b[y.houseNumber];if(!h)continue;if(l.fillStyle=t.saffron,l.font=`800 ${(3.15*i).toFixed(1)}px ${U}`,gt(l,String(y.rashiNumber),h.rx*i,h.ry*i),y.houseNumber===1){l.fillStyle=t.saffronDeep,l.font=`800 ${(2.8*i).toFixed(1)}px ${U}`;const L=typeof o=="number"?`लग्न ${String(o).padStart(2,"0")}°`:"लग्न";gt(l,L,50*i,11.4*i)}const w=y.planets||[];if(w.length===0)continue;const F=w.length>=3,z=h.isSide?w.length>=5?2:1:w.length>=5?3:F?2:h.maxPerLine,I=w.map(L=>{const k=(L.chartLabel||L.shortHindi||"").trim(),A=String(L.degInt??0).padStart(2,"0");return/\d$/.test(k)?k:`${k}${A}`}),j=[];for(let L=0;L<I.length;L+=z)j.push(I.slice(L,L+z).join(" "));const $=r?Number(Math.min(.82,1.8/Math.max(145,s)*100).toFixed(2)):0,D=h.isSide?j.length>=4?1.85:j.length>=3?2.05:2.35:h.isOuterTri?j.length>=2?2.1:2.45:F?2.3:2.8;let M=Math.max(r?1.25:1.5,D-$);const N=h.maxHeightU/Math.max(1,j.length*(r?1.22:1.24));M=Number(Math.min(M,N).toFixed(2)),l.fillStyle=t.cosmicNavy;const R=h.maxWidthU*i*(r?h.isSide||h.isOuterTri?.72:.78:.9),v=r?1.05:1.45;for(;M>v&&(l.font=`700 ${(M*i).toFixed(1)}px ${U}`,!(Math.max(...j.map(L=>l.measureText(dt(L)).width))<=R));)M=Number((M-.08).toFixed(2));const H=M*(r?1.1:1.16);l.font=`700 ${(M*i).toFixed(1)}px ${U}`,j.forEach((L,k)=>{const A=(k-(j.length-1)/2)*H;gt(l,dt(L),h.px*i,(h.py+A)*i)})}const g=d.toDataURL("image/png");return d.width=0,d.height=0,g.startsWith("data:image/png;base64,")?g:""}catch{return""}}function Re(e,s,o,r){if(typeof document>"u")return"";try{const c=Math.max(240,Math.round(s*3)),u=c,i=c/100,d=document.createElement("canvas");d.width=c,d.height=u;const l=d.getContext("2d");if(!l)return"";l.fillStyle=t.pureIvory,l.fillRect(0,0,c,u),Yt(l,1*i,1*i,98*i,98*i,2*i),l.fillStyle=t.pureIvory,l.fill(),l.lineWidth=1.25*i,l.strokeStyle=t.templeGold,l.stroke();const b=24,g=2;l.fillStyle=t.templeGoldSoft,l.fillRect((g+b)*i,(g+b)*i,b*2*i,b*2*i),l.lineWidth=.7*i,l.strokeStyle=t.templeGold,l.strokeRect((g+b)*i,(g+b)*i,b*2*i,b*2*i),l.textAlign="center",l.fillStyle=t.saffron,l.font=`800 ${(8*i).toFixed(1)}px ${U}`,gt(l,"ॐ",50*i,44.2*i),l.fillStyle=t.cosmicNavy,l.font=`800 ${(3.2*i).toFixed(1)}px ${U}`,gt(l,dt(o),50*i,54*i),l.fillStyle=t.inkMuted,l.font=`600 ${(2.5*i).toFixed(1)}px ${U}`,gt(l,"दक्षिण भारतीय चक्र",50*i,60.2*i);const y={};e.forEach(F=>{y[F.rashiNumber]=F});const h=[{rashi:12,label:"12 मीन",col:0,row:0},{rashi:1,label:"1 मेष",col:1,row:0},{rashi:2,label:"2 वृष",col:2,row:0},{rashi:3,label:"3 मि",col:3,row:0},{rashi:4,label:"4 कर्क",col:3,row:1},{rashi:5,label:"5 सिंह",col:3,row:2},{rashi:6,label:"6 कन्या",col:3,row:3},{rashi:7,label:"7 तुला",col:2,row:3},{rashi:8,label:"8 वृश्चि",col:1,row:3},{rashi:9,label:"9 धनु",col:0,row:3},{rashi:10,label:"10 मकर",col:0,row:2},{rashi:11,label:"11 कुंभ",col:0,row:1}];for(const F of h){const z=g+F.col*b,I=g+F.row*b,j=y[F.rashi],$=j?.houseNumber===1;l.fillStyle=$?"#FFF3E0":t.warmIvory,l.fillRect(z*i,I*i,b*i,b*i),l.lineWidth=.68*i,l.strokeStyle=t.templeGoldDark,l.strokeRect(z*i,I*i,b*i,b*i),l.textAlign="left",l.fillStyle=t.saffronDeep,l.font=`700 ${(2.6*i).toFixed(1)}px ${U}`,gt(l,F.label,(z+1.5)*i,(I+3.4)*i),$&&(l.textAlign="right",l.fillStyle=t.emerald,l.font=`800 ${(2.5*i).toFixed(1)}px ${U}`,gt(l,typeof r=="number"?`लग्न ${r}°`:"लग्न",(z+b-1.4)*i,(I+3.4)*i));const D=(j?.planets||[]).map(N=>N.chartLabel||N.shortHindi),M=[];for(let N=0;N<D.length;N+=2)M.push(D.slice(N,N+2).join(" "));l.textAlign="center",l.fillStyle=t.cosmicNavy,l.font=`800 ${(3.2*i).toFixed(1)}px ${U}`,M.forEach((N,R)=>{const v=I+12+(R-(M.length-1)/2)*3.6;gt(l,dt(N),(z+b/2)*i,v*i)}),l.textAlign="right",l.fillStyle=t.inkMuted,l.font=`600 ${(2.35*i).toFixed(1)}px ${U}`,gt(l,`भा.${j?.houseNumber||""}`,(z+b-1.4)*i,(I+b-2.2)*i)}const w=d.toDataURL("image/png");return d.width=0,d.height=0,w.startsWith("data:image/png;base64,")?w:""}catch{return""}}function Xt(e,s,o,r,c,u,i=!1){if(c&&typeof document<"u"){const d=s==="south"?Re(e,o,r,u):Ae(e,o,u,i);if(d)return`<img src="${d}" alt="${a(r)}" width="${o}" height="${o}" style="width:${o}px;height:${o}px;display:block;margin:0 auto;" />`}return s==="south"?Be(e,o,r,u):Te(e,o,u,i)}function Y(e,s,o){return`
    <div style="display: table; width: 100%; box-sizing: border-box; padding-bottom: 7px; margin-bottom: 10px; border-bottom: 2px solid ${t.templeGold};">
      <div style="display: table-cell; vertical-align: middle; text-align: left; padding-right: 10px;">
        <div style="display: table;">
          <div style="display: table-cell; vertical-align: middle; padding-right: 9px;">
            ${Et(28,o,1.8)}
          </div>
          <div style="display: table-cell; vertical-align: middle;">
            <div style="display: block; font-size: 10.5px; font-weight: 800; color: ${t.cosmicNavy}; line-height: 1.25;">
              पण्डित जी ऑनलाइन (PANDIT JI ONLINE) • बृहत् वैदिक जन्म पत्रिका
            </div>
            <div style="display: block; font-size: 8px; color: ${t.saffronDeep}; font-weight: 700; margin-top: 2px; line-height: 1.3;">
              ${a(s)}
            </div>
          </div>
        </div>
      </div>
      <div style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;">
        <span class="book-pill" style="${Pt} background: ${t.cosmicNavy}; color: #FDE68A; border: 1.2px solid ${t.templeGold}; font-size: 8.1px; font-weight: 800; padding-left: 11px; padding-right: 11px; border-radius: 999px; white-space: nowrap;">
          <span style="${Lt}">${a(e)}</span>
        </span>
      </div>
    </div>
  `}function W(e,s,o){const r=o&&o.includes("PANDIT JI ONLINE")?" letter-spacing: 0; word-spacing: 3px;":"",c=a(String(s||"").normalize("NFC")).replace(/\(\s*([^()–—-]+?)\s*[–—-]\s*([^()–—-]+?)\s*\)/gu,`<span class="pj-h2c-no-lift" style="display:inline-block; white-space:nowrap; direction:ltr; unicode-bidi:isolate; font-family:${U}; font-weight:700; letter-spacing:0; font-variant-ligatures:normal; color:#FDE68A; margin-left:4px;"><span style="display:inline-block; margin-right:1.5px;">(</span><span style="display:inline-block; letter-spacing:0;">$1</span><span style="display:inline-block; margin:0 3.5px;">–</span><span style="display:inline-block; letter-spacing:0;">$2</span><span style="display:inline-block; margin-left:1.5px;">)</span></span>`);return`
    <div class="book-section-bar pj-h2c-no-lift" style="display: table; width: 100%; box-sizing: border-box; background: linear-gradient(90deg, ${t.cosmicNavy} 0%, #1E293B 100%); border-left: 4.5px solid ${t.saffron}; border-bottom: 1.8px solid ${t.templeGold}; border-radius: 7px; padding: 7px 11px; margin: 8px 0 8px 0; overflow: visible; font-family: ${U};">
      <div class="pj-h2c-no-lift" style="display: table-cell; vertical-align: middle; text-align: left; color: ${t.warmIvory}; font-size: 10.2px; font-weight: 700; line-height: 1.54; padding-right: 8px; overflow: visible; direction: ltr; unicode-bidi: isolate;">
        <span class="pj-h2c-no-lift" style="display: block; line-height: 1.54;"><span style="color: ${t.templeGold}; font-weight: 800; margin-right: 5px;">${a(e)}.</span>${c}</span>
      </div>
      ${o?`<div class="pj-h2c-no-lift" style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;"><span class="book-pill pj-h2c-no-lift" style="${Pt} background: rgba(212, 175, 55, 0.16); border: 1px solid rgba(212, 175, 55, 0.5); color: #FDE68A; font-size: 7.7px; font-weight: 700; padding-left: 9px; padding-right: 9px; border-radius: 999px; white-space: nowrap;${r}"><span style="${Lt}${r}">${a(o)}</span></span></div>`:""}
    </div>
  `}function Nt(e){const s=$e[e],o=s.keyPoints.map(r=>`<span style="display: block; margin-top: 2.5px;"><b style="color: ${t.saffronDeep};">• ${a(r.term.hi)}:</b> ${a(r.meaning.hi)}</span>`).join("");return`
    <div class="book-card" style="background: ${t.saffronSoft}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 7.5px 10px; margin: 8px 0 6px 0; font-size: 8.3px; color: ${t.inkPrimary}; line-height: 1.48;">
      <div style="font-weight: 800; color: ${t.cosmicNavy}; font-size: 8.8px; margin-bottom: 2.5px;">
        ✦ इसे कैसे समझें? — ${a(s.triggerTitle.hi)}
      </div>
      <div>${a(s.whatItShows.hi)}</div>
      ${o}
      <div style="margin-top: 3.5px; color: ${t.emerald}; font-weight: 700;">
        ध्यान दें: ${a(s.practicalTip.hi)}
      </div>
    </div>
  `}function Zt(e,s,o){return`
    <div class="book-card" style="background: ${t.saffronSoft}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 7.5px 10px; margin: 8px 0 6px 0; font-size: 8.3px; color: ${t.inkPrimary}; line-height: 1.48;">
      <div style="font-weight: 800; color: ${t.cosmicNavy}; font-size: 8.8px; margin-bottom: 2.5px;">
        ✦ इसे कैसे समझें? — ${a(e)}
      </div>
      <div>${a(s)}</div>
      <div style="margin-top: 3.5px; color: ${t.emerald}; font-weight: 700;">
        व्यावहारिक सुझाव: ${a(o)}
      </div>
    </div>
  `}function Qt(e,s,o){const r=Math.max(4,Math.min(100,Math.round(e)));return o?`
    <div style="display: grid; grid-template-columns: minmax(0, 1fr) 62px; align-items: center; gap: 10px; width: 100%; box-sizing: border-box;">
      <div style="width: 100%; min-width: 0; height: 8px; background: #EFE3C6; border-radius: 999px; overflow: hidden; border: 0.8px solid #D9C495; box-sizing: border-box;">
        <div style="width: ${r}%; height: 100%; background: ${s}; border-radius: 999px;"></div>
      </div>
      <span class="pj-h2c-no-lift" style="display: block; width: 62px; white-space: nowrap; font-size: 7.4px; font-weight: 800; line-height: 1.25; font-family: ${U}; font-variant-numeric: tabular-nums; color: ${t.cosmicNavy}; text-align: right; overflow: visible;">${a(o)}</span>
    </div>
  `:`
      <div style="width: 100%; box-sizing: border-box;">
        <div style="width: 100%; height: 8px; background: #EFE3C6; border-radius: 999px; overflow: hidden; border: 0.8px solid #D9C495; box-sizing: border-box;">
          <div style="width: ${r}%; height: 100%; background: ${s}; border-radius: 999px;"></div>
        </div>
      </div>
    `}const te=[{id:"sun",hi:"सूर्य",short:"सू"},{id:"moon",hi:"चंद्र",short:"चं"},{id:"mars",hi:"मंगल",short:"मं"},{id:"mercury",hi:"बुध",short:"बु"},{id:"jupiter",hi:"गुरु",short:"गु"},{id:"venus",hi:"शुक्र",short:"शु"},{id:"saturn",hi:"शनि",short:"श"}],Ge={sun:["moon","mars","jupiter"],moon:["sun","mercury"],mars:["sun","moon","jupiter"],mercury:["sun","venus"],jupiter:["sun","moon","mars"],venus:["mercury","saturn"],saturn:["mercury","venus"]},Ue={sun:["venus","saturn"],moon:[],mars:["mercury"],mercury:["moon"],jupiter:["mercury","venus"],venus:["sun","moon"],saturn:["sun","moon","mars"]};function We(e){const s={},o={सूर्य:"sun",चंद्र:"moon",चन्द्र:"moon",मंगल:"mars",बुध:"mercury",गुरु:"jupiter",बृहस्पति:"jupiter",शुक्र:"venus",शनि:"saturn"};for(const r of e.planets){const c=Object.keys(o).find(u=>r.hindiName.includes(u));c&&(s[o[c]]=r.rashiNumber)}return te.map(r=>{const c=te.map(u=>{if(r.id===u.id)return{label:"स्वयं",color:t.inkMuted,bg:"#F1ECE0"};const i=Ge[r.id].includes(u.id)?1:Ue[r.id].includes(u.id)?-1:0,d=s[r.id]||1,l=((s[u.id]||1)-d+12)%12+1,b=[2,3,4,10,11,12].includes(l),g=i+(b?1:-1);return g>=2?{label:"अति मित्र",color:"#065F46",bg:"#D1FAE5"}:g===1?{label:"मित्र",color:"#047857",bg:"#ECFDF5"}:g===0?{label:"सम",color:"#92400E",bg:"#FEF3C7"}:g===-1?{label:"शत्रु",color:"#B45309",bg:"#FFEDD5"}:{label:"अति शत्रु",color:"#991B1B",bg:"#FEE2E2"}});return{grahaHi:r.hi,cells:c}})}function Oe(e){const s=e.phase1Astronomy?.spaceTime.year||parseInt((e.input.dob||"1995").slice(0,4),10)||1995,o=e.panchang.moonRashiNumber||1,r=e.planets.find(F=>F.hindiName.includes("शनि"))?.rashiNumber||1,c=(o+10)%12+1,u=o,i=o%12+1,d=F=>Tt[F-1]?.nameHi||String(F),l=29.457/12,b=(c-r+12)%12;let g=Math.round(s+b*l);g-s>27&&(g-=29);const y=[],h=["प्रथम आवर्तन","द्वितीय आवर्तन","तृतीय आवर्तन"],w=[{name:"उदय चरण (प्रथम ढाई वर्ष)",rashi:c,guidance:"व्यय नियंत्रण, नई जिम्मेदारियाँ, यात्राएँ व आधार-निर्माण का समय।"},{name:"शिखर चरण (मध्य ढाई वर्ष)",rashi:u,guidance:"परिश्रम की परीक्षा, आत्म-अनुशासन, धैर्य व मानसिक दृढ़ता का काल।"},{name:"अस्त चरण (अंतिम ढाई वर्ष)",rashi:i,guidance:"धीरे-धीरे राहत, संचित परिश्रम का स्थायी फल व आर्थिक सुधार।"}];for(let F=0;F<3;F++){const z=Math.round(g+F*29.46);w.forEach((I,j)=>{const $=Math.round(z+j*l),D=Math.round(z+(j+1)*l);if(D<s)return;const M=Math.max(s,$),N=Math.max(0,M-s),R=Math.max(N+1,D-s);N>92||y.push({cycleLabel:h[F],phaseLabel:I.name,saturnRashi:`${d(I.rashi)} (${I.rashi})`,approxPeriod:`${M} – ${D}`,ageSpan:`${N}–${R} वर्ष`,guidanceHi:I.guidance})})}return y}const qe={सूर्य:"प्रशासनिक सम्मान, पिता-सहयोग, आत्मविश्वास व पदोन्नति के संकेत।",चंद्र:"मानसिक संतुलन, पारिवारिक सुख, जनसंपर्क एवं यात्रा लाभ।",मंगल:"साहस, भूमि-भवन कार्य, तकनीकी प्रगति व ऊर्जावान निर्णय।",राहु:"नवीन अवसर, तकनीकी/विदेश विस्तार व सतर्क विवेक की आवश्यकता।",गुरु:"ज्ञान-वृद्धि, शुभ मांगलिक कार्य, संतान सुख व आर्थिक स्थिरता।",शनि:"धैर्यपूर्वक कर्म, अनुशासन, दीर्घकालिक स्थायी निर्माण व न्याय।",बुध:"बौद्धिक विकास, व्यवसाय-संवाद, शिक्षा व लेखन-लाभ का काल।",केतु:"आध्यात्मिक साधना, शोध, एकांत चिंतन व गूढ़ ज्ञान की प्राप्ति।",शुक्र:"सुख-सुविधा, कला, वैवाहिक सौहार्द, वाहन एवं समृद्धि के योग।"},Je={सूर्य:"आत्मा, मान-सम्मान, पिता, नेतृत्व क्षमता और राजकीय कार्यों का कारक ग्रह।",चंद्र:"मन, माता, भावनात्मक स्थिरता, जल तत्व, जनसंपर्क और मानसिक सुख का कारक।",मंगल:"साहस, पराक्रम, भूमि-संपत्ति, तकनीकी दक्षता और भ्रातृ-सुख का कारक ग्रह।",बुध:"बुद्धि, वाणी, व्यापार, गणित, संवाद कौशल और तार्किक निर्णय शक्ति का कारक।",गुरु:"ज्ञान, धर्म, संतान, भाग्य, धन-वृद्धि और गुरु-कृपा का परम शुभ कारक ग्रह।",शुक्र:"वैवाहिक सुख, कला, सौंदर्य, वाहन, ऐश्वर्य और रचनात्मक समृद्धि का कारक।",शनि:"कर्म, अनुशासन, आयु, न्याय, सेवा भाव और दीर्घकालिक स्थायी सफलता का कारक।",राहु:"नवीन सोच, आधुनिक तकनीक, विदेश यात्रा, शोध और तीव्र महत्वाकांक्षा का कारक।",केतु:"मोक्ष, वैराग्य, सूक्ष्म अंतर्ज्ञान, आध्यात्मिक उन्नति और मंत्र-साधना का कारक।"},Ve=[{graha:"सूर्य",mantra:"ॐ घृणि सूर्याय नमः",daan:"गेहूँ, गुड़, ताम्र पात्र, लाल वस्त्र",day:"रविवार"},{graha:"चंद्र",mantra:"ॐ सों सोमाय नमः",daan:"चावल, दूध, मिश्री, श्वेत वस्त्र",day:"सोमवार"},{graha:"मंगल",mantra:"ॐ अं अंगारकाय नमः",daan:"मसूर दाल, गुड़, लाल फल",day:"मंगलवार"},{graha:"बुध",mantra:"ॐ बुं बुधाय नमः",daan:"हरी मूंग, पालक, हरा वस्त्र, पुस्तकें",day:"बुधवार"},{graha:"गुरु",mantra:"ॐ बृं बृहस्पतये नमः",daan:"चना दाल, हल्दी, पीला वस्त्र, धार्मिक ग्रंथ",day:"गुरुवार"},{graha:"शुक्र",mantra:"ॐ शुं शुक्राय नमः",daan:"दही, चावल, खीर, श्वेत मिष्ठान्न",day:"शुक्रवार"},{graha:"शनि",mantra:"ॐ शं शनैश्चराय नमः",daan:"काले तिल, सरसों तेल, काली उड़द, कंबल",day:"शनिवार"},{graha:"राहु",mantra:"ॐ रां राहवे नमः",daan:"सतनाजा, कंबल, पक्षियों को दाना",day:"बुधवार / शनिवार"},{graha:"केतु",mantra:"ॐ कें केतवे नमः",daan:"तिल, ऊनी वस्त्र, श्वान को भोजन",day:"मंगलवार / शनिवार"}],se={sun:"सू",moon:"चं",mars:"मं",mercury:"बु",jupiter:"गु",venus:"शु",saturn:"श",rahu:"रा",ketu:"के"};function le(e){return dt(e||"").replace(/[º˚]/g,"°").replace(/[′’`]/g,"'").replace(/[″”]/g,'"').replace(/\s+/g," ").trim()}function mt(e){let s=dt(String(e??"")).normalize("NFC");if(!s)return"";for(let o=0;o<4;o++){const r=s.replace(/\(([^()]*?)\s*\(([A-Za-z][A-Za-z0-9\s/.-]{1,28})\)([^()]*?)\)/gu,(c,u,i,d)=>`(${`${u.trim()}${d.trim()?` ${d.trim()}`:""}`.trim()})`);if(r===s)break;s=r}for(let o=0;o<3;o++){const r=s.replace(/\(([^()]+?)\s*\(([^()]+?)\)([^()]*?)\)/gu,(c,u,i,d)=>`(${u.trim()} — ${i.trim()}${d.trim()?` ${d.trim()}`:""})`);if(r===s)break;s=r}return s.replace(/\){2,}/g,")").replace(/\({2,}/g,"(").replace(/\(\s*\)/g,"").replace(/\s{2,}/g," ").trim()}function Wt(e){return dt(e).normalize("NFC").replace(/ॐ\s*ह्रां\s*ह्रीं\s*ह्रौं\s*सः\s*सूर्याय\s*नमः/g,"ॐ घृणि सूर्याय नमः").replace(/ॐ\s*श्रां\s*श्रीं\s*श्रौं\s*सः\s*च[ंन][्]?द्रमसे\s*नमः/g,"ॐ सों सोमाय नमः").replace(/ॐ\s*क्रां\s*क्रीं\s*क्रौं\s*सः\s*भौमाय\s*नमः/g,"ॐ अं अंगारकाय नमः").replace(/ॐ\s*ब्रां\s*ब्रीं\s*ब्रौं\s*सः\s*बुधाय\s*नमः/g,"ॐ बुं बुधाय नमः").replace(/ॐ\s*ग्रां\s*ग्रीं\s*ग्रौं\s*सः\s*गुरवे\s*नमः/g,"ॐ बृं बृहस्पतये नमः").replace(/ॐ\s*द्रां\s*द्रीं\s*द्रौं\s*सः\s*शुक्राय\s*नमः/g,"ॐ शुं शुक्राय नमः").replace(/ॐ\s*प्रां\s*प्रीं\s*प्रौं\s*सः\s*शनैश्चराय\s*नमः/g,"ॐ शं शनैश्चराय नमः").replace(/ॐ\s*भ्रां\s*भ्रीं\s*भ्रौं\s*सः\s*राहवे\s*नमः/g,"ॐ रां राहवे नमः").replace(/ॐ\s*स्?त्रां\s*स्?त्रीं\s*स्?त्रौं\s*सः\s*केतवे\s*नमः/g,"ॐ कें केतवे नमः").replace(/ॐ\s*स्रां\s*स्रीं\s*स्रौं\s*सः\s*केतवे\s*नमः/g,"ॐ कें केतवे नमः").replace(/ॐ\s*केम्\s*केतवे\s*नमः/g,"ॐ कें केतवे नमः").normalize("NFC")}const _e={जनवरी:1,फरवरी:2,मार्च:3,अप्रैल:4,मई:5,जून:6,जुलाई:7,अगस्त:8,सितंबर:9,सितम्बर:9,अक्टूबर:10,अक्तूबर:10,नवंबर:11,नवम्बर:11,दिसंबर:12,दिसम्बर:12};function de(e){const s=String(e??"").trim(),o=s.match(/^(\d{1,2})\s+([^\s\d]+)\s+(\d{4})$/u);if(o){const c=parseInt(o[1],10),u=_e[o[2]]||1;return parseInt(o[3],10)*1e4+u*100+c}const r=s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);return r?parseInt(r[1],10)*1e4+parseInt(r[2],10)*100+parseInt(r[3],10):null}function ee(e,s,o,r){let c=String(e??"").normalize("NFC").trim(),u=String(s??"").normalize("NFC").trim();if(typeof o=="number"&&typeof r=="number"&&Number.isFinite(o)&&Number.isFinite(r)&&o>r){const i=c;c=u,u=i}else{const i=de(c),d=de(u);if(i!==null&&d!==null&&i>d){const l=c;c=u,u=l}}return{startLabel:c,endLabel:u}}function Ot(e){return a(String(e??"").normalize("NFC")).replace(/(\(\s*\d{1,3}°\s*\d{1,2}'(?:\s*\d{1,2}&quot;)?\s*\)|\b\d{1,3}°\s*\d{1,2}'(?:\s*\d{1,2}&quot;)?)/g,`<span class="pj-h2c-no-lift" style="font-family: 'Segoe UI', 'Liberation Sans', 'Helvetica Neue', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; white-space: nowrap;">$1</span>`).replace(/भाव\s+(\d{1,2})\s+व\s+(\d{1,2})/gu,`<span class="pj-h2c-no-lift" style="display: inline-block; white-space: nowrap; direction: ltr; unicode-bidi: isolate;"><span style="display: inline-block; font-family: ${U}; font-weight: 700;">भाव</span><span style="display: inline-block; margin-left: 2.5px; font-family: 'Segoe UI', 'Liberation Sans', 'Helvetica Neue', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight: 700;">$1</span><span style="display: inline-block; margin: 0 3px; font-family: ${U}; font-weight: 700;">व</span><span style="display: inline-block; font-family: 'Segoe UI', 'Liberation Sans', 'Helvetica Neue', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight: 700;">$2</span></span>`)}function qt(e,s,o,r=!1){const{cleanMode:c,chartStyle:u}=o,i=s.appLogoDataUrl,d=`${e.input.name} • जन्म: ${e.input.formattedDob}, ${e.input.formattedTime} • ${e.input.birthPlace}`,l=e.mahadashas.find(n=>n.isCurrent)||e.mahadashas[0],b=e.phase1Astronomy,g=e.shadbalaBhava,y=e.phase2Jyotish,h=[],w=new He(`book|${e.input.dob}|${e.panchang.lagnaNumber}|${e.panchang.moonRashiNumber}`),F={esc:a,buildBookPageHeader:Y,buildSectionTitleBar:W,personHeader:d,appLogo:i},z=xe({nakshatraName:e.panchang.nakshatraName,pada:e.panchang.nakshatraPada,moonSiderealLon:e.planets.find(n=>n.id==="moon")?.siderealLon}),I=Xt(e.lagnaChart,u,258,`लग्न (${e.panchang.lagnaName})`,r,e.panchang.lagnaDegInt),j=`
    <div style="width: 100%; height: 100%; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; background: ${t.warmIvory}; border: 3.5px solid ${t.templeGold}; border-radius: 14px; padding: 14px 16px; position: relative; box-shadow: inset 0 0 0 2px #FFFDF8, inset 0 0 0 3.5px rgba(255, 111, 0, 0.35);">
      <!-- Top Cosmic Deep Navy Royal Masthead with Centered Real App Logo -->
      <div style="background: linear-gradient(135deg, ${t.cosmicNavy} 0%, #162440 68%, #2C1608 100%); border: 2px solid ${t.templeGold}; border-radius: 12px; padding: 11px 16px 13px 16px; text-align: center; color: ${t.warmIvory};">
        <div style="display: block; font-size: 10px; font-weight: 800; color: ${t.templeGold}; letter-spacing: 0; line-height: 1.25; padding-top: 2px; padding-bottom: 4px;">
          ॥ श्री गणेशाय नमः ॥ &nbsp;•&nbsp; ॥ सर्वे भवन्तु सुखिनः ॥
        </div>
        <div style="display: table; margin: 7px auto 0 auto;">
          <div style="display: table-cell; vertical-align: middle; padding-right: 14px;">
            ${Et(58,i,2.8)}
          </div>
          <div style="display: table-cell; vertical-align: middle; text-align: left;">
            <div style="display: block; font-size: 20px; font-weight: 900; color: #FDE68A; letter-spacing: 0; line-height: 1.3; padding-bottom: 2px;">पण्डित जी ऑनलाइन</div>
            <div style="display: block; font-size: 9.2px; font-weight: 800; color: #F8FAFC; letter-spacing: 0; word-spacing: 2px; margin-top: 7px; line-height: 1.35;"><span style="display: inline-block; margin-right: 4px;">PANDIT</span><span style="display: inline-block; margin-right: 4px;">JI</span><span style="display: inline-block; margin-right: 5px;">ONLINE</span>— प्रामाणिक वैदिक ज्योतिष महा-ग्रंथ</div>
          </div>
        </div>
        <div style="margin-top: 10px; text-align: center;">
          <span class="book-pill" style="display: inline-flex; align-items: center; justify-content: center; line-height: 1.15; padding: 4px 16px; vertical-align: middle; box-sizing: border-box; text-align: center; background: rgba(255, 111, 0, 0.24); border: 1.2px solid ${t.templeGold}; color: #FDE68A; font-size: 8.8px; font-weight: 800; border-radius: 999px;">
            <span style="${Lt}">सम्पूर्ण बृहत् जन्म कुंडली पुस्तक • दृक् गणित लाहिड़ी अयनांश</span>
          </span>
        </div>
      </div>

      <!-- Native Name & Birth Metadata Card -->
      <div style="text-align: center; margin: 8px 0 6px 0;">
        <div style="display: block; font-size: 9.5px; font-weight: 800; color: ${t.saffronDeep}; letter-spacing: 0; line-height: 1.25;">
          यजमान / जातक का शुभ नाम
        </div>
        <div style="display: block; font-size: 27px; font-weight: 900; color: ${t.cosmicNavy}; line-height: 1.25; margin-top: 2px;">
          ${a(e.input.name)}
        </div>
        <div style="width: 170px; height: 2.8px; background: linear-gradient(90deg, transparent, ${t.saffron}, ${t.templeGold}, transparent); margin: 5px auto 0 auto;"></div>
      </div>

      <div class="book-cover-meta-card" style="background: ${t.pureIvory}; border: 1.6px solid ${t.templeGold}; border-radius: 10px; padding: 9px 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 14px; font-size: 9.2px; color: ${t.inkPrimary}; line-height: 1.35;">
        <div><b style="color:${t.saffronDeep};">जन्म तिथि:</b> ${a(e.input.formattedDob)} (~${e.input.ageYears} वर्ष)</div>
        <div><b style="color:${t.saffronDeep};">जन्म समय:</b> ${a(e.input.formattedTime)}</div>
        <div><b style="color:${t.saffronDeep};">जन्म स्थान:</b> ${a(e.input.birthPlace)}</div>
        <div><b style="color:${t.saffronDeep};">टाइमज़ोन:</b> ${a(e.input.timeZone||"Asia/Kolkata")} (${a(e.input.utcOffsetFormatted||"UTC+05:30")})${e.input.isDstActive?" • DST":""}</div>
        <div><b style="color:${t.saffronDeep};">अक्षांश / देशांतर:</b> ${e.input.latitude.toFixed(3)}° N, ${e.input.longitude.toFixed(3)}° E</div>
        <div><b style="color:${t.saffronDeep};">अयनांश (लाहिड़ी):</b> ${a(e.input.ayanamsaDMS)} • True Node</div>
      </div>

      <!-- Large Main Lagna D-1 Chart Preview (Exact same block card pattern as Page 4 B1) -->
      <div class="book-chart-box" style="display: block; flex-shrink: 0; width: 288px; margin: 6px auto; background: ${t.pureIvory}; border: 1.8px solid ${t.templeGold}; border-radius: 11px; padding: 8px 12px 10px 12px; text-align: center; box-sizing: border-box;">
        <div style="display: block; font-size: 10.4px; font-weight: 900; color: ${t.cosmicNavy}; padding-top: 3px; padding-bottom: 5px; line-height: 1.28;">
          मुख्य जन्म लग्न कुंडली — ${a(e.panchang.lagnaName)} लग्न (D-1)
        </div>
        ${I}
      </div>

      <!-- 4 Core Identity Pillars (Exact optical vertical centering) -->
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 6px;">
        <div class="book-cover-pillar-card" style="display: flex; flex-direction: column; justify-content: center; background: ${t.cosmicNavy}; color: ${t.warmIvory}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 6.5px 8px; text-align: center; box-sizing: border-box;">
          <div style="display: block; font-size: 7.8px; color: #FCD34D; font-weight: 700; line-height: 1.28;">जन्म लग्न</div>
          <div style="display: block; font-size: 11px; font-weight: 800; margin-top: 3px; line-height: 1.28;">${a(e.panchang.lagnaName)}</div>
          <div style="display: block; font-size: 7.6px; color: #CBD5E1; margin-top: 3px; line-height: 1.28;">स्वामी: ${a(e.panchang.lagnaLord)}</div>
        </div>
        <div class="book-cover-pillar-card" style="display: flex; flex-direction: column; justify-content: center; background: ${t.cosmicNavy}; color: ${t.warmIvory}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 6.5px 8px; text-align: center; box-sizing: border-box;">
          <div style="display: block; font-size: 7.8px; color: #FCD34D; font-weight: 700; line-height: 1.28;">चंद्र राशि</div>
          <div style="display: block; font-size: 11px; font-weight: 800; margin-top: 3px; line-height: 1.28;">${a(e.panchang.moonRashiName)}</div>
          <div style="display: block; font-size: 7.6px; color: #CBD5E1; margin-top: 3px; line-height: 1.28;">स्वामी: ${a(e.panchang.moonRashiLord)}</div>
        </div>
        <div class="book-cover-pillar-card" style="display: flex; flex-direction: column; justify-content: center; background: ${t.cosmicNavy}; color: ${t.warmIvory}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 6.5px 8px; text-align: center; box-sizing: border-box;">
          <div style="display: block; font-size: 7.8px; color: #FCD34D; font-weight: 700; line-height: 1.28;">जन्म नक्षत्र</div>
          <div style="display: block; font-size: 9.2px; font-weight: 800; margin-top: 3px; line-height: 1.32;">${a(e.panchang.nakshatraName)} • चरण ${e.panchang.nakshatraPada} • नामाक्षर: '${a(z.syllableHi)}'</div>
          <div style="display: block; font-size: 7.2px; color: #6EE7B7; margin-top: 2.5px; line-height: 1.25;">स्वामी: ${a(e.panchang.nakshatraLord.split(" (")[0])} (${a(z.syllableEn)})</div>
        </div>
        <div class="book-cover-pillar-card" style="display: flex; flex-direction: column; justify-content: center; background: ${t.cosmicNavy}; color: ${t.warmIvory}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 6.5px 8px; text-align: center; box-sizing: border-box;">
          <div style="display: block; font-size: 7.8px; color: #FCD34D; font-weight: 700; line-height: 1.28;">वर्तमान महादशा</div>
          <div style="display: block; font-size: 11px; font-weight: 800; margin-top: 3px; line-height: 1.28;">${a(l?.planet||"-")}</div>
          <div style="display: block; font-size: 7.6px; color: #6EE7B7; margin-top: 3px; line-height: 1.28;">${a(l?.startYear)}–${a(l?.endYear)}</div>
        </div>
      </div>

      <!-- Cover Bottom Brand Strip + Real QR Code (Zero Overlap) -->
      <div style="background: ${t.templeGoldSoft}; border: 1.6px solid ${t.templeGold}; border-radius: 10px; padding: 9px 13px; display: flex; align-items: center; justify-content: space-between; gap: 12px;">
        <div style="flex: 1; font-size: 8.8px; color: ${t.inkPrimary}; line-height: 1.5;">
          <div style="font-weight: 900; color: ${t.cosmicNavy}; font-size: 10.5px;">
            मार्गदर्शक: ${a(yt.founderHi)} (वैदिक ज्योतिषाचार्य एवं कर्मकाण्ड विशेषज्ञ)
          </div>
          <div>${a(yt.locationHi)}</div>
          <div>सम्पर्क / WhatsApp: <b>${a(yt.phoneDisplay)}</b> &nbsp;|&nbsp; वेबसाइट: ${Ut(t.saffronDeep)}</div>
        </div>
        ${s.websiteQrDataUrl?`<div style="background:#FFFFFF; border: 1.6px solid ${t.templeGold}; border-radius: 8px; padding: 4px; text-align:center; flex-shrink:0;">
                 <img src="${s.websiteQrDataUrl}" alt="Pandit Ji Online QR" style="width: 60px; height: 60px; display:block;" />
                 <div style="font-size: 6.8px; font-weight: 800; color: ${t.cosmicNavy}; margin-top: 2px;">स्कैन करें</div>
               </div>`:""}
      </div>
    </div>
  `;h.push({sectionCode:"COVER",sectionTag:"मुख्य आवरण (Cover)",isCover:!0,html:j});const $=(n,p)=>{const T=String(n||"").trim();if(!T)return"—";const m=new RegExp(`(?:\\s*${p})+$`,"u");return`${T.replace(m,"").trim()} ${p}`.trim()},D=[["वार (सूर्योदयात्)",`${e.panchang.vaar} (स्वामी: ${e.panchang.vaarLord})`,"जन्म लग्न",`${e.panchang.lagnaName} (${e.panchang.lagnaDegreeDMS})`],["तिथि एवं पक्ष",`${e.panchang.tithi} • ${e.panchang.paksha}`,"लग्नेश (Lagna Lord)",e.panchang.lagnaLord],["नक्षत्र एवं चरण",`${e.panchang.nakshatraName} (चरण ${e.panchang.nakshatraPada})`,"चंद्र राशि एवं स्वामी",`${e.panchang.moonRashiName} (${e.panchang.moonRashiLord})`],["जन्म नक्षत्रानुसार शुभ नामाक्षर",z.avakahadaDetailLabel,"प्रचलित नाम राशि (प्रवेशित नाम से)",e.panchang.naamRashi],["नक्षत्र स्वामी",e.panchang.nakshatraLord,"सूर्य राशि एवं स्वामी",`${e.panchang.sunRashiName} (${e.panchang.sunRashiLord})`],["योग एवं करण",`${$(e.panchang.yoga,"योग")} • ${$(e.panchang.karana,"करण")}`,"सूर्योदय / सूर्यास्त",b?`${b.birthPanchang.sunriseHi} / ${b.birthPanchang.sunsetHi}`:"स्थानीय सूर्योदय आधारित"],["गण एवं नाड़ी",`${$(e.panchang.gana,"गण")} • ${$(e.panchang.nadi,"नाड़ी")}`,"योनि एवं वर्ण",`${e.panchang.yoni} • ${e.panchang.varna}`],["वश्य एवं तत्व",`${e.panchang.vashya} • ${e.panchang.tatva}`,"पाया (Paya)",e.panchang.paya],["इष्टदेव",e.lucky.ishtaDevta,"शुभ अंक व वार",`${e.lucky.luckyNumbers} • ${e.lucky.luckyDays}`],["शुभ रंग एवं दिशा",`${e.lucky.luckyColors} • ${e.lucky.luckyDirection}`,"टाइमज़ोन / UTC",`${e.input.timeZone||"Asia/Kolkata"} (${e.input.utcOffsetFormatted||"UTC+05:30"})`],["जन्म अक्षांश / देशांतर",`${e.input.latitude.toFixed(3)}° N, ${e.input.longitude.toFixed(3)}° E`,"अयनांश (लाहिड़ी)",`${e.input.ayanamsaDMS} • True Node`]],M=e.input.warningsHi&&e.input.warningsHi.length>0?`<div class="book-card" style="margin-top: 10px; background: #FEF2F2; border: 1.5px solid #F59E0B; border-radius: 8px; padding: 9px 12px; font-size: 8.6px; color: #7C2D12; line-height: 1.55;">
           <b style="color:#B45309;">⚠ जन्म-समय / टाइमज़ोन / संधि सूचना:</b>
           ${e.input.warningsHi.map(n=>`<div style="margin-top:3px;">• ${a(n)}</div>`).join("")}
         </div>`:`<div class="book-card" style="margin-top: 10px; background: ${t.emeraldSoft}; border: 1.2px solid #10B981; border-radius: 8px; padding: 9px 12px; font-size: 8.6px; color: #065F46; line-height: 1.55;">
           <b>✓ सटीक खगोलीय सत्यापन:</b> यह जन्मपत्री ऐतिहासिक IANA टाइमज़ोन (${a(e.input.timeZone||"Asia/Kolkata")}), दृक् गणित लाहिड़ी चित्रा पक्ष अयनांश (${a(e.input.ayanamsaDMS)}) तथा True Node मानक पर आधारित है।
         </div>`,N=`
    ${Y("खण्ड A1 : जन्म पंचांग एवं अवकहड़ा चक्र",d,i)}
    ${W("A1","जन्म पंचांग, खगोलीय विवरण एवं अवकहड़ा चक्र (Birth Panchang & Avakahada)","दृक् गणित सिंक्रनाइज़्ड")}
    <table class="book-table" style="font-size: 8.6px; width: 100%; box-sizing: border-box; table-layout: fixed;">
      <thead>
        <tr>
          <th style="width: 23%; padding: 6px 8px; line-height: 1.38;">पंचांग अंग</th>
          <th style="width: 27%; padding: 6px 8px; line-height: 1.38;">विवरण</th>
          <th style="width: 23%; padding: 6px 8px; line-height: 1.38;">अवकहड़ा अंग</th>
          <th style="width: 27%; padding: 6px 8px; line-height: 1.38;">विवरण</th>
        </tr>
      </thead>
      <tbody>
        ${D.map((n,p)=>`
            <tr style="background:${p%2===0?"#FFFDF8":"#FEF6E4"};">
              <td style="font-weight:800; color:${t.saffronDeep}; padding: 6.5px 8px; line-height: 1.42; vertical-align: middle; overflow: visible;">${a(n[0])}</td>
              <td style="font-weight:700; padding: 6.5px 8px; line-height: 1.42; vertical-align: middle; overflow: visible;">${a(n[1])}</td>
              <td style="font-weight:800; color:${t.saffronDeep}; padding: 6.5px 8px; line-height: 1.42; vertical-align: middle; overflow: visible;">${a(n[2])}</td>
              <td style="font-weight:700; padding: 6.5px 8px; line-height: 1.42; vertical-align: middle; overflow: visible;">${a(n[3])}</td>
            </tr>`).join("")}
      </tbody>
    </table>
    ${M}
    ${Zt("जन्म पंचांग और अवकहड़ा चक्र का महत्व","वैदिक ज्योतिष में जन्म तिथि, वार, नक्षत्र, योग और करण व्यक्ति के मूल स्वभाव तथा जीवन की लय दर्शाते हैं। सूर्योदय से पूर्व जन्म होने पर वैदिक वार पूर्व दिवस का माना जाता है। अवकहड़ा चक्र (गण, नाड़ी, योनि, वर्ण, वश्य, पाया) विवाह गुण मिलान और नामाक्षर चयन का आधार होता है।","विवाह मिलान एवं दशा गणना में जन्म के समय चंद्रमा की राशि (जन्म राशि) और नक्षत्र चरण को सदैव प्रधान माना जाता है।")}
  `;h.push({sectionCode:"A",sectionTag:"खण्ड A : जन्म पंचांग व अवकहड़ा",html:N}),h.push(je(e,F));const R=u==="south"?_t.south.summary.hi:_t.north.summary.hi,v=`
    ${Y("खण्ड A2 : सरल कुंडली मार्गदर्शिका (1–12 राशि बनाम भाव)",d,i)}
    ${W("A2","कुंडली कैसे पढ़ें? — 1–12 राशि बनाम भाव एवं ग्रह संकेत कुंजी","सामान्य जन के लिए सरल गाइड")}
    <div class="book-card" style="background: ${t.pureIvory}; border: 1.5px solid ${t.templeGold}; border-radius: 10px; padding: 12px 14px; font-size: 9px; line-height: 1.58; color: ${t.inkPrimary};">
      <div style="font-weight: 900; color: ${t.cosmicNavy}; font-size: 10.5px; margin-bottom: 4px;">
        1) ${a(_t.heading.hi)}
      </div>
      <div>${a(R)}</div>

      <div style="margin-top: 12px; font-weight: 800; color: ${t.saffronDeep}; font-size: 9.5px;">
        2) 1 से 12 राशि अंक सूची एवं उनके स्वामी ग्रह (12 Rashis & Lords):
      </div>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin-top: 6px;">
        ${Tt.map(n=>`<div style="background:${t.warmIvory}; border:1px solid ${t.borderMuted}; border-radius:6px; padding:6px 9px; font-size:8.6px;">
               <b style="color:${t.saffronDeep};">${n.number}. ${a(n.nameHi)}</b>
               <span style="color:${t.inkMuted};"> (${a(n.nameEn)})</span>
               <div style="font-size:8px; color:${t.cosmicNavy}; margin-top:1px;">स्वामी: <b>${a(n.lordHi)}</b></div>
             </div>`).join("")}
      </div>

      <div style="margin-top: 12px; font-weight: 800; color: ${t.saffronDeep}; font-size: 9.5px;">
        3) चार्ट में प्रयुक्त ग्रह संक्षिप्ताक्षर एवं विशेष चिह्न (Planet Legend):
      </div>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin-top: 6px;">
        ${ye.map(n=>`<div class="book-legend-item" style="background:${t.warmIvory}; border:1px solid ${t.borderMuted}; border-radius:6px; padding:6px 9px; font-size:8.6px; line-height:1.65; color:${t.inkPrimary}; overflow:visible; white-space:nowrap;">
               <span style="font-weight:700; color:${t.cosmicNavy};">${a(n.shortHi.normalize("NFC"))} / ${a(n.shortEn)}</span> = ${a(n.fullHi.normalize("NFC"))} (${a(n.fullEn)})
             </div>`).join("")}
      </div>
      <div style="display: block; margin-top: 10px; padding: 4px 10px 8px 10px; background: ${t.emeraldSoft}; border: 1px solid #10B981; border-radius: 7px; font-size: 8.6px; color: #065F46; font-weight: 700; line-height: 1.3;">
        विशेष संकेत: &nbsp;<b>*</b> = वक्री ग्रह (Retrograde) &nbsp;|&nbsp; <b>^</b> = अस्त ग्रह (Combust) &nbsp;|&nbsp; <b>°</b> = राशि के भीतर अंश (0° से 30°, जैसे 26° 04' 59") &nbsp;|&nbsp; <b>1–12 अंक</b> = राशि संख्या (भाव नहीं)
      </div>

      <div style="margin-top: 12px; font-weight: 800; color: ${t.cosmicNavy}; font-size: 9.5px;">
        4) अपनी कुंडली समझने के 4 सरल नियम:
      </div>
      <div style="margin-top: 5px; display: grid; grid-template-columns: 1fr 1fr; gap: 7px; font-size: 8.5px;">
        <div style="background:#FFFDF8; border:1px solid ${t.borderMuted}; border-radius:6px; padding:7px 9px;"><b>• केंद्र भाव (1, 4, 7, 10):</b> जीवन के चार स्तंभ — शरीर, सुख, विवाह व कर्म।</div>
        <div style="background:#FFFDF8; border:1px solid ${t.borderMuted}; border-radius:6px; padding:7px 9px;"><b>• त्रिकोण भाव (1, 5, 9):</b> सबसे शुभ लक्ष्मी स्थान — बुद्धि, संतान व भाग्य।</div>
        <div style="background:#FFFDF8; border:1px solid ${t.borderMuted}; border-radius:6px; padding:7px 9px;"><b>• उपचय भाव (3, 6, 10, 11):</b> आयु के साथ पराक्रम, विजय व आय बढ़ाने वाले भाव।</div>
        <div style="background:#FFFDF8; border:1px solid ${t.borderMuted}; border-radius:6px; padding:7px 9px;"><b>• दशा + गोचर समन्वय:</b> जन्म कुंडली क्षमता बताती है, दशा-गोचर समय निर्धारित करते हैं।</div>
      </div>
    </div>
  `;h.push({sectionCode:"A2",sectionTag:"खण्ड A : सरल कुंडली गाइड",html:v});const H=(n,p,T,m,x)=>`
    <div class="book-chart-box" style="background: ${t.pureIvory}; border: 1.6px solid ${t.templeGold}; border-radius: 11px; padding: 10px 12px; text-align: center; overflow: visible;">
      <div style="font-size: 10.2px; font-weight: 900; color: ${t.cosmicNavy}; margin-bottom: 7px; padding-top: 2px; padding-bottom: 2px; line-height: 1.44; overflow: visible;">${a(n)}</div>
      ${Xt(p,u,m,n,r,x)}
      <div style="margin-top: 8px; padding-top: 7px; border-top: 1px dashed ${t.borderMuted}; font-size: 8.4px; color: ${t.inkPrimary}; line-height: 1.48; text-align: left;">
        ${a(T)}
      </div>
    </div>
  `,L=`
    ${Y("खण्ड B1 : जन्म लग्न (D-1) एवं नवांश कुंडली (D-9)",d,i)}
    ${W("B1","प्रमुख आधार चक्र — जन्म लग्न कुंडली (D-1) एवं नवांश कुंडली (D-9)",u==="south"?"दक्षिण भारतीय प्रारूप":"उत्तर भारतीय प्रारूप")}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 8px;">
      ${H(`जन्म लग्न कुंडली (D-1) — ${e.panchang.lagnaName}`,e.lagnaChart,It.lagna_d1.shortPurpose.hi,290,e.panchang.lagnaDegInt)}
      ${H(`नवांश कुंडली (D-9) — ${b?.shodashavarga.find(n=>n.spec.id==="D9")?.ascendantRashiNameHi||e.navamsaChart[0]?.rashiName||""}`,e.navamsaChart,It.navamsha_d9.shortPurpose.hi,290)}
    </div>
    <div style="display: block; margin-top: 12px; padding: 4px 12px 8px 12px; background: ${t.templeGoldSoft}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; font-size: 8.4px; color: ${t.cosmicNavy}; text-align: center; font-weight: 700; line-height: 1.25;">
      ग्रह कुंजी: सू=सूर्य • चं=चंद्र • मं=मंगल • बु=बुध • गु=गुरु • शु=शुक्र • श=शनि • रा=राहु • के=केतु &nbsp;|&nbsp; * वक्री &nbsp;|&nbsp; ^ अस्त &nbsp;|&nbsp; 1–12 अंक = राशि संख्या
    </div>
    ${Zt("लग्न (D-1) और नवांश (D-9) साथ क्यों देखे जाते हैं?","जन्म लग्न कुंडली (D-1) जीवन रूपी वृक्ष का तना और मूल संरचना है, जबकि नवांश कुंडली (D-9) उस वृक्ष का फल है। यदि कोई ग्रह D-1 में सामान्य दिखे परंतु D-9 में स्वराशि, उच्च या मित्र राशि (अथवा वर्गोत्तम — दोनों में एक ही राशि) में हो, तो वह जीवन के मध्य व उत्तरार्ध में अत्यंत शुभ फल देता है।","वैवाहिक जीवन, जीवनसाथी के स्वभाव और ग्रहों के वास्तविक आंतरिक बल के लिए नवांश कुंडली (D-9) का विश्लेषण अनिवार्य माना गया है।")}
  `;h.push({sectionCode:"B",sectionTag:"खण्ड B : लग्न व नवांश (D-1, D-9)",html:L});const k=`
    ${Y("खण्ड B2 : चंद्र, सूर्य एवं श्रीपति भाव चलित कुंडली",d,i)}
    ${W("B2","सुदर्शन एवं भाव चलित चक्र — चंद्र, सूर्य व वास्तविक MC आधारित श्रीपति चलित","संपूर्ण त्रि-दृष्टि विश्लेषण")}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 6px;">
      ${H(`चंद्र कुंडली (Chandra) — ${e.panchang.moonRashiName}`,e.chandraChart,It.chandra.shortPurpose.hi,228)}
      ${H(`सूर्य कुंडली (Surya) — ${e.panchang.sunRashiName}`,e.suryaChart||e.lagnaChart,It.surya.shortPurpose.hi,228)}
    </div>
    <div style="margin-top: 10px; display: grid; grid-template-columns: 1fr 1.15fr; gap: 12px; align-items: stretch;">
      ${H("श्रीपति भाव चलित कुंडली (Sripati Bhava Chalit)",e.bhavaChalitChart||e.lagnaChart,It.bhava_chalit.shortPurpose.hi,210,e.panchang.lagnaDegInt)}
      <div class="book-card" style="background: ${t.pureIvory}; border: 1.4px solid ${t.templeGold}; border-radius: 10px; padding: 11px 13px; font-size: 8.6px; line-height: 1.55; color: ${t.inkPrimary}; display: flex; flex-direction: column; justify-content: center;">
        <div style="font-size: 10px; font-weight: 900; color: ${t.cosmicNavy}; border-bottom: 1px solid ${t.borderMuted}; padding-bottom: 5px; margin-bottom: 7px;">
          ✦ इसे कैसे समझें? — तीन चार्ट का समन्वय
        </div>
        <div><b style="color:${t.saffronDeep};">• चंद्र कुंडली:</b> मन, भावना, दैनिक गोचर (राशिफल) और साढ़ेसाती का आधार चंद्र कुंडली है।</div>
        <div style="margin-top:5px;"><b style="color:${t.saffronDeep};">• सूर्य कुंडली:</b> आत्मबल, करियर प्रतिष्ठा, प्रशासनिक योग और पिता के साथ संबंध सूर्य कुंडली से देखे जाते हैं।</div>
        <div style="margin-top:5px;"><b style="color:${t.saffronDeep};">• श्रीपति भाव चलित:</b> वास्तविक Midheaven (MC) से गणना करने पर कुछ ग्रह लग्न चार्ट के बजाय अगले या पिछले भाव का फल दे सकते हैं — यही सूक्ष्म अंतर चलित कुंडली दर्शाती है।</div>
      </div>
    </div>
    ${Bt("after_charts_b",s,c)}
  `;h.push({sectionCode:"B2",sectionTag:"खण्ड B : चंद्र, सूर्य व चलित",html:k});const A=`
    ${Y("खण्ड C1 : नवग्रह स्पष्ट तालिका (9 Planets Longitude)",d,i)}
    ${W("C1","नवग्रह स्पष्ट तालिका — राशि, अंश-कला-विकला, नक्षत्र-पद, अवस्था एवं चलित भाव","लाहिड़ी अयनांश + True Node")}
    <table class="book-table" style="font-size: 8.4px; width: 100%; table-layout: fixed;">
      <thead>
        <tr>
          <th style="width: 19%;">ग्रह</th>
          <th style="width: 11.5%;">राशि</th>
          <th style="width: 7.5%; text-align:center;">लग्न भाव</th>
          <th style="width: 7.5%; text-align:center;">चलित भाव</th>
          <th style="width: 14%;">अंश (DMS)</th>
          <th style="width: 17.5%;">नक्षत्र (चरण)</th>
          <th style="width: 11%;">अवस्था</th>
          <th style="width: 12%;">गति / स्थिति</th>
        </tr>
      </thead>
      <tbody>
        ${e.planets.map((n,p)=>{const T=b?.planets[p]?.bhavaChalitHouse??n.houseInLagna,m=(n.shortHindi||se[n.id]||"").trim()||se[n.id]||"",x=dt(n.hindiName||"").normalize("NFC");return`
            <tr style="background:${p%2===0?"#FFFDF8":"#FEF6E4"};">
              <td class="pj-h2c-no-lift" style="font-weight:700; font-size: 8.1px; color:${t.cosmicNavy}; padding: 7px 6px; white-space: nowrap; line-height: 1.5;">${a(x)} <span style="white-space: nowrap;">(${a(m)})</span></td>
              <td style="font-weight:700; padding: 7px 6px;">${a(n.rashiName)}</td>
              <td style="text-align:center; font-weight:800; color:${t.saffronDeep};">${n.houseInLagna}</td>
              <td style="text-align:center; font-weight:800; color:${T!==n.houseInLagna?t.crimson:t.emerald};">${T}</td>
              <td class="pj-h2c-no-lift" style="font-family:'Segoe UI', 'Liberation Sans', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight:700; white-space: nowrap;">${a(le(n.fullDegreeDMS))}</td>
              <td>${a(n.nakshatra)} (चरण ${n.pada})</td>
              <td style="font-weight:700; color:${n.statusBadge==="shubh"?t.emerald:n.statusBadge==="upay"?t.crimson:t.saffronDeep};">${a(n.dignity)}</td>
              <td>${n.id==="rahu"||n.id==="ketu"?"स्वाभाविक गति":`${n.isRetrograde?"वक्री (*) ":""}${n.isCombust?"अस्त (^) ":""}${!n.isRetrograde&&!n.isCombust?"मार्गी":""}`}</td>
            </tr>`}).join("")}
      </tbody>
    </table>
    ${Nt("navagraha")}
    <div class="book-card" style="margin-top: 8px; background: ${t.pureIvory}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 9px 12px; font-size: 8.5px; line-height: 1.52;">
      <b style="color:${t.cosmicNavy};">ग्रह अवस्था संक्षेप:</b>
      0°–6° बाल/मृत (राशि अनुसार), 12°–18° युवा अवस्था (पूर्ण फलदायी), 29°–30° राशि संधि। यदि लग्न भाव और चलित भाव भिन्न हों (लाल रंग), तो ग्रह का भाव-फल चलित भाव के अनुसार भी विचारणीय होता है।
    </div>
  `;h.push({sectionCode:"C1",sectionTag:"खण्ड C : नवग्रह स्पष्ट तालिका",html:A});const J=ve(e),O=We(e),f=`
    ${Y("खण्ड C2 : श्रीपति भाव संधि एवं पंचधा मैत्री चक्र",d,i)}
    ${W("C2","श्रीपति द्वादश भाव स्फुट एवं संधि (True MC-Based 12 Bhava Cusps)","आरंभ • मध्य • अंत")}
    <table class="book-table" style="font-size: 7.9px; width: 100%; table-layout: fixed;">
      <thead>
        <tr>
          <th style="width: 22%;">भाव</th>
          <th style="width: 22%;">राशि (स्वामी)</th>
          <th style="width: 18%; white-space: nowrap;">भाव मध्य (Cusp)</th>
          <th style="width: 38%;">भाव संधि विस्तार (आरंभ → अंत)</th>
        </tr>
      </thead>
      <tbody>
        ${J.map((n,p)=>`
            <tr style="background:${p%2===0?"#FFFDF8":"#FEF6E4"};">
              <td style="font-weight:800; color:${t.cosmicNavy}; line-height: 1.44; overflow: visible;">${a(n.bhavaName)}</td>
              <td style="line-height: 1.44; overflow: visible;">${a(n.rashiName)} (${a(n.rashiLord)})</td>
              <td style="font-family:${U}; font-variant-numeric: tabular-nums; font-weight:700; color:${t.emerald}; white-space: nowrap; line-height: 1.48; overflow: visible;">${a(n.madhyaDMS)}</td>
              <td style="font-family:${U}; font-variant-numeric: tabular-nums; white-space: nowrap; direction: ltr; unicode-bidi: isolate; line-height: 1.48; overflow: visible;">${a(n.sandhiStartDMS)} → ${a(n.sandhiEndDMS)}</td>
            </tr>`).join("")}
      </tbody>
    </table>

    ${W("C2b","ग्रह पंचधा मैत्री चक्र (नैसर्गिक + तात्कालिक मैत्री तालिका)","अति मित्र से अति शत्रु")}
    <table class="book-table" style="font-size: 7.9px; text-align:center;">
      <thead>
        <tr>
          <th style="width: 13%; text-align:left;">ग्रह</th>
          ${te.map(n=>`<th style="width: 12.4%; text-align:center;">${a(n.hi)}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${O.map(n=>`
            <tr>
              <td style="text-align:left; font-weight:800; color:${t.cosmicNavy}; background:#FEF6E4;">${a(n.grahaHi)}</td>
              ${n.cells.map(p=>`<td style="font-weight:800; color:${p.color}; background:${p.bg};">${a(p.label)}</td>`).join("")}
            </tr>`).join("")}
      </tbody>
    </table>
    ${Nt("bhava_sphut")}
  `;h.push({sectionCode:"C2",sectionTag:"खण्ड C : भाव संधि व मैत्री चक्र",html:f});const P=b?.shodashavarga||[];if(P.length>0){const n=["sun","moon","mars","mercury","jupiter","venus","saturn","rahu","ketu"],p={sun:"सूर्य",moon:"चंद्र",mars:"मंगल",mercury:"बुध",jupiter:"गुरु",venus:"शुक्र",saturn:"शनि",rahu:"राहु",ketu:"केतु"},T=S=>Tt[(S||1)-1]?.nameHi.slice(0,3)||String(S),m=`
      ${Y("खण्ड C3 : सम्पूर्ण 16 षोडशवर्ग सारणी (D1–D60)",d,i)}
      ${W("C3","सम्पूर्ण 16 षोडशवर्ग ग्रह राशि सारणी (All 16 BPHS Shodashavarga D1–D60)","बृहत् पाराशर होरा मानक")}
      <table class="book-table" style="font-size: 7.9px;">
        <thead>
          <tr>
            <th style="width: 15%;">वर्ग कुंडली</th>
            <th style="width: 8%; text-align:center;">लग्न</th>
            ${n.map(S=>`<th style="width: 7.3%; text-align:center;">${p[S]}</th>`).join("")}
            <th style="width: 11.3%; text-align:center;">संवेदनशीलता</th>
          </tr>
        </thead>
        <tbody>
          ${P.map((S,B)=>{const G=S.spec.birthTimeSensitivity==="low"?"स्थिर":S.spec.birthTimeSensitivity==="moderate"?"मध्यम":S.spec.birthTimeSensitivity==="high"?"उच्च":"अति सूक्ष्म";return`
                <tr style="background:${B%2===0?"#FFFDF8":"#FEF6E4"};">
                  <td style="font-weight:800; color:${t.cosmicNavy};">${a(S.spec.id)} ${a(S.spec.nameHi)}</td>
                  <td style="text-align:center; font-weight:800; color:${t.saffronDeep};">${S.ascendantRashiNumber}-${a(T(S.ascendantRashiNumber))}</td>
                  ${n.map(V=>{const ht=S.planetRashis[V];return`<td style="text-align:center; font-variant-numeric: tabular-nums; white-space: nowrap;">${ht}-${a(T(ht))}</td>`}).join("")}
                  <td style="text-align:center; font-weight:700; color:${S.spec.birthTimeSensitivity==="critical"?t.crimson:t.inkMuted};">${G}</td>
                </tr>`}).join("")}
        </tbody>
      </table>
      ${Nt("navamsha_shodashavarga")}
    `;h.push({sectionCode:"C3",sectionTag:"खण्ड C : 16 षोडशवर्ग सारणी",html:m});const x=[{code:"C4",range:[0,4],title:"षोडशवर्ग चक्र (भाग 1/4) — D-1 लग्न, D-2 होरा, D-3 द्रेष्काण एवं D-4 चतुर्थांश",banner:!1},{code:"C5",range:[4,8],title:"षोडशवर्ग चक्र (भाग 2/4) — D-7 सप्तांश, D-9 नवांश, D-10 दशमांश एवं D-12 द्वादशांश",banner:!1},{code:"C6",range:[8,12],title:"षोडशवर्ग चक्र (भाग 3/4) — D-16 षोडशांश, D-20 विंशांश, D-24 चतुर्विंशांश एवं D-27 सप्तविंशांश",banner:!1},{code:"C7",range:[12,16],title:"षोडशवर्ग चक्र (भाग 4/4) — D-30 त्रिंशांश, D-40 खवेदांश, D-45 अक्षवेदांश एवं D-60 षष्ट्यांश",banner:!0}];for(const S of x){const B=P.slice(S.range[0],S.range[1]);if(B.length===0)continue;const G=S.banner?164:210,V=B.map(et=>{const Vt=Pe(et.houses),me=et.spec.birthTimeSensitivity==="critical"?" • अति समय-संवेदनशील":et.spec.birthTimeSensitivity==="high"?" • समय-संवेदनशील":"";return`
            <div class="book-chart-box" style="background: ${t.pureIvory}; border: 1.5px solid ${t.templeGold}; border-radius: 10px; padding: 13px 10px 10px 10px; text-align: center; overflow: visible; font-family: ${U};">
              <div style="font-size: 9.0px; font-weight: 800; color: ${t.cosmicNavy}; line-height: 1.56; padding-top: 2px; margin-bottom: 3px; overflow: visible;">
                ${a(et.spec.id)} — ${a(et.spec.nameHi)} (${a(et.ascendantRashiNameHi)})
              </div>
              <div style="font-size: 7.35px; color: ${t.saffronDeep}; font-weight: 700; padding-top: 2px; margin: 3px 0 11px 0; line-height: 1.56; overflow: visible;">
                विषय: ${a(et.spec.significationHi)}${a(me)}
              </div>
              <div style="padding-top: 2px; overflow: visible;">
                ${Xt(Vt,u,G,`${et.spec.id} ${et.spec.nameHi}`,r,void 0,!0)}
              </div>
            </div>
          `}).join(""),ht=`
        ${Y(`खण्ड ${S.code} : 16 षोडशवर्ग कुंडली चक्र`,d,i)}
        ${W(S.code,S.title,"प्रति पृष्ठ 4 बड़े वर्ग चक्र")}
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; overflow: visible;">
          ${V}
        </div>
        <div style="display: block; margin-top: 8px; padding: 5px 10px 6px 10px; background: ${t.templeGoldSoft}; border: 1px solid ${t.templeGold}; border-radius: 7px; font-size: 7.8px; color: ${t.cosmicNavy}; text-align: center; font-weight: 700; line-height: 1.35; font-family: ${U};">
          1–12 अंक = राशि संख्या • सू=सूर्य, चं=चंद्र, मं=मंगल, बु=बुध, गु=गुरु, शु=शुक्र, श=शनि, रा=राहु, के=केतु
        </div>
        ${S.banner?Bt("after_vargas_c",s,c):""}
      `;h.push({sectionCode:S.code,sectionTag:`खण्ड ${S.code} : षोडशवर्ग चार्ट्स`,html:ht})}}if(g){const n=g.planets.map(x=>{const S=Math.min(100,Math.round(x.totalRupas/Math.max(1,x.requiredRupas*1.45)*100)),B=x.strengthRatio>=1.15?"linear-gradient(90deg, #059669, #10B981)":x.meetsMinimum?"linear-gradient(90deg, #D97706, #F59E0B)":"linear-gradient(90deg, #DC2626, #F97316)";return`
          <div style="display: grid; grid-template-columns: 78px 1fr 110px; align-items: center; gap: 10px; padding: 5px 8px; background: #FFFDF8; border: 1px solid ${t.borderMuted}; border-radius: 7px;">
            <div style="font-size: 9px; font-weight: 800; color: ${t.cosmicNavy};">${a(x.hindiName)} (#${x.rank})</div>
            ${Qt(S,B,`${x.totalRupas.toFixed(2)} रूप`)}
            <div style="font-size: 7.9px; font-weight: 800; text-align: right; color: ${x.meetsMinimum?t.emerald:t.crimson};">
              ${x.meetsMinimum?"✓ पुष्ट":"सामान्य"} (${(x.strengthRatio*100).toFixed(0)}%)
            </div>
          </div>`}).join(""),p=`
      ${Y("खण्ड D1 : 6-अंगी पाराशरी षड्बल एवं शक्ति ग्राफ",d,i)}
      ${W("D1","6-अंगी पाराशरी षड्बल तालिका (विरूप व रूप — BPHS अध्याय 27)","1 रूप = 60 विरूप")}
      <table class="book-table" style="font-size: 8.2px;">
        <thead>
          <tr>
            <th style="width: 11%;">ग्रह</th>
            <th style="width: 9%; text-align:right;">स्थान</th>
            <th style="width: 8%; text-align:right;">दिग्</th>
            <th style="width: 9%; text-align:right;">काल</th>
            <th style="width: 8%; text-align:right;">चेष्टा</th>
            <th style="width: 9%; text-align:right;">नैसर्गिक</th>
            <th style="width: 8%; text-align:right;">दृक्</th>
            <th style="width: 11%; text-align:right;">कुल विरूप</th>
            <th style="width: 14%; text-align:right;">रूप / न्यूनतम</th>
            <th style="width: 13%;">श्रेणी</th>
          </tr>
        </thead>
        <tbody>
          ${g.planets.map((x,S)=>`
              <tr style="background:${S%2===0?"#FFFDF8":"#FEF6E4"};">
                <td style="font-weight:800; color:${t.cosmicNavy};">${a(x.hindiName)}</td>
                <td style="text-align:right; font-family:monospace;">${x.sthanaBala.total.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${x.digBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${x.kalaBala.total.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${x.cheshtaBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${x.naisargikaBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; color:${x.drikBala>=0?t.emerald:t.crimson};">${x.drikBala>=0?"+":""}${x.drikBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; font-weight:800;">${x.totalVirupas.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; font-weight:800; color:${x.meetsMinimum?t.emerald:t.saffronDeep};">${x.totalRupas.toFixed(2)} / ${x.requiredRupas.toFixed(1)}</td>
                <td style="font-weight:700;">#${x.rank} ${a(x.gradeHi.split(" ")[0])}</td>
              </tr>`).join("")}
        </tbody>
      </table>

      ${W("D1b","सप्तग्रह षड्बल शक्ति तुलना (Colored Strength Bars)","न्यूनतम अपेक्षित बल के सापेक्ष")}
      <div style="display: flex; flex-direction: column; gap: 6px; margin-top: 6px;">
        ${n}
      </div>
      ${Nt("shadbala")}
    `;h.push({sectionCode:"D",sectionTag:"खण्ड D : 6-अंगी पाराशरी षड्बल",html:p});const T=Math.max(8,...g.bhavas.map(x=>x.totalRupas)),m=`
      ${Y("खण्ड D2 : इष्ट-कष्ट फल एवं द्वादश भाव बल",d,i)}
      ${W("D2a","सप्तग्रह इष्ट फल बनाम कष्ट फल (Ishta & Kashta Phala)","शुभत्व एवं संघर्ष अनुपात")}
      <table class="book-table" style="font-size: 8.2px;">
        <thead>
          <tr>
            <th style="width: 14%;">ग्रह</th>
            <th style="width: 10%; text-align:right;">इष्ट फल</th>
            <th style="width: 10%; text-align:right;">कष्ट फल</th>
            <th style="width: 45%;">इष्ट-कष्ट संतुलन ग्राफ</th>
            <th style="width: 21%;">निष्कर्ष</th>
          </tr>
        </thead>
        <tbody>
          ${g.planets.map((x,S)=>{const B=Math.round(x.ishtaPhala/Math.max(1,x.ishtaPhala+x.kashtaPhala)*100);return`
              <tr style="background:${S%2===0?"#FFFDF8":"#FEF6E4"};">
                <td style="font-weight:800; color:${t.cosmicNavy};">${a(x.hindiName)}</td>
                <td style="text-align:right; font-family:monospace; font-weight:800; color:${t.emerald};">${x.ishtaPhala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; font-weight:700; color:${t.crimson};">${x.kashtaPhala.toFixed(1)}</td>
                <td style="padding-left: 8px; padding-right: 8px;">${Qt(B,B>=50?"#059669":"#D97706",`${B}% शुभ`)}</td>
                <td style="font-weight:700; color:${x.ishtaPhala>=x.kashtaPhala?t.emerald:t.saffronDeep};">${x.ishtaPhala>=x.kashtaPhala?"शुभ फल प्रधान":"परिश्रम उपरांत फल"}</td>
              </tr>`}).join("")}
        </tbody>
      </table>

      ${W("D2b","द्वादश भाव बल तालिका (12-House Parashari Bhava Bala)","भावाधिपति + दिग् + दृक् बल")}
      <table class="book-table" style="font-size: 7.8px;">
        <thead>
          <tr>
            <th style="width: 21%;">भाव</th>
            <th style="width: 16%;">राशि (स्वामी)</th>
            <th style="width: 10%; text-align:right;">अधिपति</th>
            <th style="width: 9%; text-align:right;">दिग्बल</th>
            <th style="width: 9%; text-align:right;">दृक्</th>
            <th style="width: 22%;">शक्ति ग्राफ (रूप)</th>
            <th style="width: 13%;">रैंक</th>
          </tr>
        </thead>
        <tbody>
          ${g.bhavas.map((x,S)=>{const B=Math.round(x.totalRupas/T*100),G=x.rank<=4?"#059669":x.rank<=8?"#D97706":"#C2410C";return`
              <tr style="background:${S%2===0?"#FFFDF8":"#FEF6E4"};">
                <td style="font-weight:800; color:${t.cosmicNavy};">${x.houseNumber}. ${a(x.bhavaTitleHi)}</td>
                <td>${a(x.rashiNameHi)} (${a(x.lordHindi)})</td>
                <td style="text-align:right; font-family:monospace;">${x.bhavadhipatiBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${x.bhavaDigBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; color:${x.bhavaDrishtiBala>=0?t.emerald:t.crimson};">${x.bhavaDrishtiBala>=0?"+":""}${x.bhavaDrishtiBala.toFixed(1)}</td>
                <td>${Qt(B,G,x.totalRupas.toFixed(2))}</td>
                <td style="font-weight:700; color:${x.rank<=4?t.emerald:t.inkPrimary};">#${x.rank} ${a(x.gradeHi.split(" ")[0])}</td>
              </tr>`}).join("")}
        </tbody>
      </table>
      ${Nt("bhava_bala")}
    `;h.push({sectionCode:"D2",sectionTag:"खण्ड D : इष्ट-कष्ट व भाव बल",html:m})}const E=e.ashtakavarga;if(E){const n=((e.panchang.lagnaNumber||1)-1+12)%12,p=Array.from({length:6},(m,x)=>{const S=e.lagnaChart[x],B=e.lagnaChart[x+6],G=E.bhavaSarvashtakavarga?.[x]??E.sarvashtakavarga[(n+x)%12]??28,V=E.bhavaSarvashtakavarga?.[x+6]??E.sarvashtakavarga[(n+x+6)%12]??28;return`
        <tr style="background:${x%2===0?"#FFFDF8":"#FEF6E4"};">
          <td style="font-weight:800;">भाव ${x+1} (${a(S?.rashiName||"")})</td>
          <td style="font-weight:800; color:${G>=28?t.emerald:t.saffronDeep};">${G} बिंदु — ${G>=30?"अति पुष्ट":G>=28?"संतुलित शुभ":"अतिरिक्त प्रयास"}</td>
          <td style="font-weight:800;">भाव ${x+7} (${a(B?.rashiName||"")})</td>
          <td style="font-weight:800; color:${V>=28?t.emerald:t.saffronDeep};">${V} बिंदु — ${V>=30?"अति पुष्ट":V>=28?"संतुलित शुभ":"अतिरिक्त प्रयास"}</td>
        </tr>`}).join(""),T=`
      ${Y("खण्ड E : अष्टकवर्ग एवं सर्वाष्टकवर्ग (337 बिंदु)",d,i)}
      ${W("E1","सप्तग्रह भिन्नाष्टकवर्ग (BAV) एवं सर्वाष्टकवर्ग (SAV) सारणी",`कुल योग: ${E.totalBindusSum} बिंदु`)}
      <table class="book-table" style="font-size: 8px; text-align:center;">
        <thead>
          <tr>
            <th style="width: 16%; text-align:left;">ग्रह / वर्ग</th>
            ${Tt.map(m=>`<th style="width: 6.4%; text-align:center;">${m.number}<br/>${a(m.nameHi.slice(0,3))}</th>`).join("")}
            <th style="width: 7.2%; text-align:right;">योग</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(E.planetBindus).map(([m,x],S)=>{const B=x.reduce((G,V)=>G+V,0);return`
                <tr style="background:${S%2===0?"#FFFDF8":"#FEF6E4"};">
                  <td style="text-align:left; font-weight:800; color:${t.cosmicNavy};">${a(m)}</td>
                  ${x.map(G=>`<td style="font-family:monospace; font-weight:${G>=5?800:600}; color:${G>=5?t.emerald:G<=2?t.crimson:t.inkPrimary};">${G}</td>`).join("")}
                  <td style="text-align:right; font-family:monospace; font-weight:800;">${B}</td>
                </tr>`}).join("")}
          <tr style="background:${t.templeGoldSoft}; font-weight:900;">
            <td style="text-align:left; color:${t.cosmicNavy};">सर्वाष्टकवर्ग (SAV)</td>
            ${E.sarvashtakavarga.map(m=>`<td style="font-family:monospace; color:${m>=30?t.emerald:m<25?t.crimson:t.saffronDeep};">${m}</td>`).join("")}
            <td style="text-align:right; font-family:monospace; color:${t.cosmicNavy};">${E.totalBindusSum}</td>
          </tr>
        </tbody>
      </table>

      ${W("E2","द्वादश भावों में सर्वाष्टकवर्ग बिंदु स्थिति","28+ बिंदु = शुभ व फलदायी")}
      <table class="book-table" style="font-size: 8.1px;">
        <colgroup>
          <col style="width: 21%;" />
          <col style="width: 29%;" />
          <col style="width: 21%;" />
          <col style="width: 29%;" />
        </colgroup>
        <tbody>${p}</tbody>
      </table>
      <div class="book-card" style="margin-top:6px; background:${t.pureIvory}; border:1.2px solid ${t.templeGold}; border-radius:7px; padding:7px 10px; font-size:8.2px; line-height:1.45;">
        <div><b style="color:${t.emerald};">✦ सर्वाधिक प्रबल राशियाँ (30+ बिंदु):</b> ${a(E.strongestRashis.join(" • ")||"—")}</div>
        <div style="margin-top:2px;"><b style="color:${t.saffronDeep};">✦ अतिरिक्त ध्यान योग्य राशियाँ (&lt;28 बिंदु):</b> ${a(E.weakestRashis.join(" • ")||"—")}</div>
      </div>
      ${Nt("ashtakavarga")}
      ${Bt("after_ashtakavarga_e",s,c)}
    `;h.push({sectionCode:"E",sectionTag:"खण्ड E : अष्टकवर्ग (337 बिंदु)",html:T})}const C=y?.vimshottari,X=`
    ${Y("खण्ड F1 : विंशोत्तरी महादशा चक्र एवं 4-स्तरीय सक्रिय दशा",d,i)}
    ${W("F1","विंशोत्तरी महादशा (120 वर्षीय चक्र) एवं वर्तमान सक्रिय 4-स्तरीय दशा",C?C.balanceAtBirthHi:"जन्म नक्षत्र आधारित")}
    ${C?`<div style="display:grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin-bottom: 8px;">
             ${[["वर्तमान महादशा",C.activeMahadasha],["वर्तमान अंतर्दशा",C.activeAntardasha],["वर्तमान प्रत्यंतर",C.activePratyantardasha],["वर्तमान सूक्ष्म दशा",C.activeSookshmadasha]].map(([n,p])=>`
                 <div class="book-cover-pillar-card" style="display: flex; flex-direction: column; justify-content: center; background:${t.cosmicNavy}; color:${t.warmIvory}; border:1.3px solid ${t.templeGold}; border-radius:8px; padding:6px 9px; box-sizing:border-box;">
                   <div style="display:block; font-size:7.6px; color:#FCD34D; font-weight:700; line-height:1.25;">${a(n)}</div>
                   <div style="display:block; font-size:11px; font-weight:800; margin-top:3px; line-height:1.25;">${a(p.lordHindi)}</div>
                   <div style="display:block; font-size:7.3px; color:#CBD5E1; font-variant-numeric: tabular-nums; margin-top:3px; line-height:1.25;">${a(p.startDateHi)} – ${a(p.endDateHi)}</div>
                 </div>`).join("")}
           </div>`:""}
    <table class="book-table" style="font-size: 8.2px;">
      <thead>
        <tr>
          <th style="width: 15%;">महादशा स्वामी</th>
          <th style="width: 8%; text-align:center;">वर्ष</th>
          <th style="width: 18%;">अवधि</th>
          <th style="width: 59%;">प्रमुख जीवन प्रभाव</th>
        </tr>
      </thead>
      <tbody>
        ${e.mahadashas.map((n,p)=>`
            <tr style="background:${n.isCurrent?t.emeraldSoft:p%2===0?"#FFFDF8":"#FEF6E4"};">
              <td style="font-weight:800; color:${n.isCurrent?t.emerald:t.cosmicNavy};">${a(n.planet)}${n.isCurrent?" ★":""}</td>
              <td style="text-align:center; font-family:monospace;">${n.years}</td>
              <td style="font-family:monospace; font-weight:700;">${a(n.startYear)} – ${a(n.endYear)}</td>
              <td>${a(n.prediction)}</td>
            </tr>`).join("")}
      </tbody>
    </table>

    ${C&&C.activeAntardashaPratyantars.length>0?`
          ${W("F1b",`वर्तमान सक्रिय प्रत्यंतर दशा (${C.activeMahadasha.lordHindi} – ${C.activeAntardasha.lordHindi})`,"सूक्ष्म काल गणना")}
          <table class="book-table" style="font-size: 7.8px;">
            <thead>
              <tr>
                <th style="width: 24%;">प्रत्यंतर स्वामी</th>
                <th style="width: 28%;">आरंभ तिथि</th>
                <th style="width: 28%;">समाप्ति तिथि</th>
                <th style="width: 20%; text-align:right;">अवधि (दिन)</th>
              </tr>
            </thead>
            <tbody>
              ${C.activeAntardashaPratyantars.map((n,p)=>`
                  <tr style="background:${n.isCurrent?t.emeraldSoft:p%2===0?"#FFFDF8":"#FEF6E4"};">
                    <td style="font-weight:800; color:${n.isCurrent?t.emerald:t.cosmicNavy};">${a(n.lordHindi)}${n.isCurrent?" (सक्रिय)":""}</td>
                    <td style="font-variant-numeric: tabular-nums; white-space: nowrap;">${a(n.startDateHi)}</td>
                    <td style="font-variant-numeric: tabular-nums; white-space: nowrap;">${a(n.endDateHi)}</td>
                    <td style="text-align:right; font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 700;">${Math.max(1,Math.round(Number(n.durationDays)||0))} दिन</td>
                  </tr>`).join("")}
            </tbody>
          </table>`:""}
    ${Nt("dasha_vimshottari")}
  `;if(h.push({sectionCode:"F1",sectionTag:"खण्ड F : विंशोत्तरी महादशा",html:X}),C&&C.mahadashas.length>0){const n=C.mahadashas.slice(0,9),p=[{code:"F2",tag:"खण्ड F2 : विंशोत्तरी अंतर्दशा (भाग 1/4)",items:n.slice(0,2)},{code:"F3",tag:"खण्ड F3 : विंशोत्तरी अंतर्दशा (भाग 2/4)",items:n.slice(2,4)},{code:"F4",tag:"खण्ड F4 : विंशोत्तरी अंतर्दशा (भाग 3/4)",items:n.slice(4,6)},{code:"F5",tag:"खण्ड F5 : विंशोत्तरी अंतर्दशा (भाग 4/4)",items:n.slice(6,9)}];for(const T of p){if(T.items.length===0)continue;const m=T.items.length>=3,x=T.items.map(S=>`
          <div style="margin-bottom: ${m?5:11}px;">
            ${m?`<div class="book-section-bar" style="display: flex; align-items: center; justify-content: space-between; gap: 8px; background: linear-gradient(90deg, ${t.cosmicNavy} 0%, #1E293B 70%, ${t.saffronDeep} 100%); color: #FFF8E7; padding: 4.5px 10px; border-radius: 6px; margin: 4px 0 3px 0; border-left: 3.5px solid ${t.templeGold};">
                  <div style="display: flex; align-items: center; gap: 7px; min-width: 0;">
                    <span class="pj-h2c-no-lift" style="background: ${t.templeGold}; color: ${t.cosmicNavy}; font-weight: 800; font-size: 7.4px; padding: 1.5px 6px; border-radius: 999px; white-space: nowrap;">${a(S.lordHindi)} महादशा</span>
                    <span class="pj-h2c-no-lift" style="font-weight: 800; font-size: 8.6px; color: #FFFBEB; line-height: 1.3;">${a(S.lordHindi)} महादशा के अंतर्गत सभी 9 अंतर्दशाएँ (${a(S.startDateHi)} – ${a(S.endDateHi)})</span>
                  </div>
                  <span class="pj-h2c-no-lift" style="font-size: 7.2px; font-weight: 700; color: #FDE68A; white-space: nowrap;">${S.isCurrent?"वर्तमान सक्रिय महादशा":`${S.durationYears.toFixed(1)} वर्ष`}</span>
                </div>`:W(`${S.lordHindi} महादशा`,`${S.lordHindi} महादशा के अंतर्गत सभी 9 अंतर्दशाएँ (${S.startDateHi} – ${S.endDateHi})`,S.isCurrent?"वर्तमान सक्रिय महादशा":`${S.durationYears.toFixed(1)} वर्ष`)}
            <div class="pj-h2c-no-lift" style="font-size: ${m?7.2:8.1}px; color: ${t.saffronDeep}; font-weight: 700; margin-bottom: ${m?3:4}px; padding: 0 2px; line-height: 1.35;">
              महादशा प्रभाव: ${a(S.effectHi)}
            </div>
            <table class="book-table" style="font-size: ${m?7:7.9}px; width: 100%; table-layout: fixed; margin-bottom: ${m?2:6}px;">
              <thead>
                <tr>
                  <th style="width: 16%; padding: ${m?"3.5px 6px":"5px 7px"};">अंतर्दशा</th>
                  <th style="width: 16%; padding: ${m?"3.5px 6px":"5px 7px"};">आरंभ तिथि</th>
                  <th style="width: 16%; padding: ${m?"3.5px 6px":"5px 7px"};">समाप्ति तिथि</th>
                  <th style="width: 52%; padding: ${m?"3.5px 6px":"5px 7px"};">प्रमुख फल संकेत</th>
                </tr>
              </thead>
              <tbody>
                ${[...S.antardashas].sort((B,G)=>(B.startUtcMs??0)-(G.startUtcMs??0)).map((B,G)=>{const{startLabel:V,endLabel:ht}=ee(B.startDateHi,B.endDateHi,B.startUtcMs,B.endUtcMs);return`
                    <tr style="background:${B.isCurrent?t.emeraldSoft:G%2===0?"#FFFDF8":"#FEF6E4"};">
                      <td class="pj-h2c-no-lift" style="font-weight:700; color:${B.isCurrent?t.emerald:t.cosmicNavy}; padding: ${m?"3.2px 6px":"4.8px 7px"}; vertical-align: top; line-height: 1.38; direction: ltr; unicode-bidi: isolate;">
                        <div class="pj-h2c-no-lift" style="display: block; line-height: 1.38; white-space: nowrap;">${a(S.lordHindi)} – ${a(B.lordHindi)}${B.isCurrent?" (सक्रिय)":""}</div>
                      </td>
                      <td class="pj-h2c-no-lift" style="font-variant-numeric: tabular-nums; white-space: nowrap; padding: ${m?"3.2px 6px":"4.8px 7px"}; vertical-align: top; line-height: 1.38; direction: ltr; unicode-bidi: isolate; text-align: left; font-weight: 700;">
                        <div class="pj-h2c-no-lift" style="display: block; line-height: 1.38; direction: ltr; unicode-bidi: isolate;">${a(V)}</div>
                      </td>
                      <td class="pj-h2c-no-lift" style="font-variant-numeric: tabular-nums; white-space: nowrap; padding: ${m?"3.2px 6px":"4.8px 7px"}; vertical-align: top; line-height: 1.38; direction: ltr; unicode-bidi: isolate; text-align: left; font-weight: 700;">
                        <div class="pj-h2c-no-lift" style="display: block; line-height: 1.38; direction: ltr; unicode-bidi: isolate;">${a(ht)}</div>
                      </td>
                      <td class="pj-h2c-no-lift" style="padding: ${m?"3.2px 6px":"4.8px 7px"}; vertical-align: top; line-height: 1.38;">
                        <div class="pj-h2c-no-lift" style="display: block; line-height: 1.38; word-break: normal; overflow-wrap: break-word;">${a(qe[B.lordHindi]||"संतुलित कर्म व धैर्य से शुभ परिणाम।")}</div>
                      </td>
                    </tr>`}).join("")}
              </tbody>
            </table>
          </div>
        `).join("");h.push({sectionCode:T.code,sectionTag:T.tag,html:`
          ${Y(T.tag,d,i)}
          ${x}
        `})}}if(y){const n=`
      ${Y("खण्ड F6 : 36-वर्षीय योगिनी दशा एवं जैमिनी चर दशा",d,i)}
      ${W("F6a","योगिनी दशा चक्र (36-वर्षीय पाराशरी प्रणाली)",`सक्रिय: ${y.yogini.activeMahadasha.yoginiNameHi} → ${y.yogini.activeAntardasha.yoginiNameHi}`)}
      <table class="book-table" style="font-size: 7.4px; width: 100%; table-layout: fixed; font-family: ${U};">
        <thead>
          <tr>
            <th style="width: 18%;">योगिनी (स्वामी)</th>
            <th style="width: 6%; text-align:center;">वर्ष</th>
            <th style="width: 10%;">प्रकृति</th>
            <th style="width: 18%; white-space: nowrap;">आरंभ तिथि</th>
            <th style="width: 18%; white-space: nowrap;">समाप्ति तिथि</th>
            <th style="width: 30%;">संकेत</th>
          </tr>
        </thead>
        <tbody>
          ${[...y.yogini.mahadashas].sort((p,T)=>(p.startUtcMs??0)-(T.startUtcMs??0)).slice(0,10).map((p,T)=>{const m=String(p.yoginiNameHi||"").replace(/थान्या|धान्य(?!ा)/g,"धान्या").trim(),x=m==="धान्या"?"गुरु":p.lordHindi,S=w.deduplicateParagraph(p.effectHi,"dasha",`yogini|${T}|${m}`),{startLabel:B,endLabel:G}=ee(p.startDateHi,p.endDateHi,p.startUtcMs,p.endUtcMs);return`
              <tr style="background:${p.isCurrent?t.emeraldSoft:T%2===0?"#FFFDF8":"#FEF6E4"};">
                <td class="pj-h2c-no-lift" style="font-weight:800; color:${p.isCurrent?t.emerald:t.cosmicNavy};">${a(m)} (${a(x)})${p.isCurrent?" ★":""}</td>
                <td class="pj-h2c-no-lift" style="text-align:center; font-variant-numeric: tabular-nums;">${p.years}</td>
                <td class="pj-h2c-no-lift" style="font-weight:700; color:${p.natureHi==="शुभ"?t.emerald:p.natureHi==="मिश्रित"?t.saffronDeep:t.crimson};">${a(p.natureHi)}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; text-align: left;">${a(B)}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; text-align: left;">${a(G)}</td>
                <td class="pj-h2c-no-lift">${a(S)}</td>
              </tr>`}).join("")}
        </tbody>
      </table>

      ${W("F6b","जैमिनी सप्त चर कारक (AK–DK) एवं राशि चर दशा",`सक्रिय: ${y.jaimini.activeMahadasha.rashiNameHi} → ${y.jaimini.activeAntardasha.rashiNameHi}`)}
      <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 7px;">
        ${y.jaimini.karakas.map(p=>`
            <div style="background:${t.pureIvory}; border:1.1px solid ${t.templeGold}; border-radius:6px; padding:5px 7px; font-size:7.6px;">
              <div style="font-weight:800; color:${t.saffronDeep};">${a(p.code)} • ${a(p.nameHi)}</div>
              <div class="pj-h2c-no-lift" style="font-weight:800; color:${t.cosmicNavy}; font-size:8.6px;">${a(p.planetHindi)} <span class="pj-h2c-no-lift" style="font-family:'Segoe UI','Liberation Sans',Arial,sans-serif; font-variant-numeric:tabular-nums; font-weight:600; color:${t.inkMuted};">(${a(p.degDMS)})</span></div>
            </div>`).join("")}
      </div>
      <table class="book-table" style="font-size: 7.4px; width: 100%; table-layout: fixed;">
        <thead>
          <tr>
            <th style="width: 17%;">चर दशा राशि</th>
            <th style="width: 11%;">स्वामी</th>
            <th style="width: 6%; text-align:center;">वर्ष</th>
            <th style="width: 18%; white-space: nowrap;">आरंभ तिथि</th>
            <th style="width: 18%; white-space: nowrap;">समाप्ति तिथि</th>
            <th style="width: 30%;">नियम नोट</th>
          </tr>
        </thead>
        <tbody>
          ${y.jaimini.charaDasha.slice(0,8).map((p,T)=>{const{startLabel:m,endLabel:x}=ee(p.startDateHi,p.endDateHi,p.startUtcMs,p.endUtcMs);return`
              <tr style="background:${p.isCurrent?t.emeraldSoft:T%2===0?"#FFFDF8":"#FEF6E4"};">
                <td class="pj-h2c-no-lift" style="font-weight:800;">${p.rashiNumber}. ${a(p.rashiNameHi)}${p.isCurrent?" ★":""}</td>
                <td class="pj-h2c-no-lift">${a(p.effectiveLordHindi)}</td>
                <td class="pj-h2c-no-lift" style="text-align:center; font-family:monospace;">${p.durationYears}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; text-align: left;">${a(m)}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; text-align: left;">${a(x)}</td>
                <td class="pj-h2c-no-lift">${a(p.lordStrengthRuleNoteHi)}</td>
              </tr>`}).join("")}
        </tbody>
      </table>
      ${Nt("dasha_yogini")}
    `;h.push({sectionCode:"F6",sectionTag:"खण्ड F : योगिनी एवं जैमिनी दशा",html:n})}const at=e.deepAnalysis?.allTwelveBhavas||[],q=n=>n.map(p=>`
        <div class="book-card" style="background: ${t.pureIvory}; border: 1.3px solid ${t.templeGold}; border-left: 4px solid ${p.strengthLabel==="प्रबल"?t.emerald:p.strengthLabel==="शुभ"?t.saffron:t.templeGoldDark}; border-radius: 8px; padding: 9px 11px; margin-bottom: 8px;">
          <div style="display: table; width: 100%; margin-bottom: 4px;">
            <div style="display: table-cell; vertical-align: middle; text-align: left; font-size: 9.8px; font-weight: 900; color: ${t.cosmicNavy}; padding-right: 8px;">
              भाव ${p.house} — ${a(p.bhavaName)} (${a(p.rashi)} राशि)
            </div>
            <div style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;">
              <span class="book-pill" style="${Pt} font-size: 7.8px; font-weight: 800; padding-left: 9px; padding-right: 9px; border-radius: 999px; white-space: nowrap; background: ${p.strengthLabel==="प्रबल"?t.emeraldSoft:t.saffronSoft}; color: ${p.strengthLabel==="प्रबल"?t.emerald:t.saffronDeep};">
                <span style="${Lt}">स्थिति: ${a(p.strengthLabel)}</span>
              </span>
            </div>
          </div>
          <div style="font-size: 8.1px; color: ${t.saffronDeep}; font-weight: 700; margin-bottom: 3px;">
            भावेश: ${a(p.lord)} (स्थित भाव: ${p.lordPlacementHouse}) &nbsp;|&nbsp; स्थित ग्रह: ${a(p.occupants||"रिक्त (भावेश व दृष्टि से फल)")}
          </div>
          <div style="font-size: 8.6px; color: ${t.inkPrimary}; line-height: 1.52;">
            ${a(w.deduplicateParagraph(p.prediction,"gochar",`bhava|${p.house}|${p.rashi}`))}
          </div>
        </div>`).join(""),nt=`
    ${Y("खण्ड G1 : द्वादश भाव फल (प्रथम से षष्ठ भाव)",d,i)}
    ${W("G1","द्वादश भाव फल विश्लेषण — भाव 1 से भाव 6 (तनु, धन, पराक्रम, सुख, संतान, शत्रु)",`${e.panchang.lagnaName} लग्न`)}
    ${q(at.slice(0,6))}
    ${Zt("भाव फल कैसे पढ़ें?","प्रत्येक भाव का फल तीन आधारों पर देखा जाता है: (1) उस भाव की राशि व स्वामी (भावेश) की स्थिति, (2) भाव में बैठे ग्रह, और (3) उस भाव पर पड़ने वाली शुभ या क्रूर ग्रहों की दृष्टि। रिक्त भाव का अर्थ अशुभ नहीं होता — उसका फल भावेश की स्थिति से मिलता है।","प्रबल व शुभ भाव जीवन के उन क्षेत्रों को दर्शाते हैं जहाँ कम प्रयास में भी उत्तम सफलता मिलती है।")}
  `;h.push({sectionCode:"G1",sectionTag:"खण्ड G : द्वादश भाव फल (1–6)",html:nt});const pt=`
    ${Y("खण्ड G2 : द्वादश भाव फल (सप्तम से द्वादश भाव)",d,i)}
    ${W("G2","द्वादश भाव फल विश्लेषण — भाव 7 से भाव 12 (विवाह, आयु, भाग्य, कर्म, लाभ, व्यय)",`${e.panchang.lagnaName} लग्न`)}
    ${q(at.slice(6,12))}
  `;h.push({sectionCode:"G2",sectionTag:"खण्ड G : द्वादश भाव फल (7–12)",html:pt});const ct=n=>{const p=Object.entries(Je).find(([T])=>n.hindiName.includes(T))?.[1]||"जन्म कुंडली में विशिष्ट कर्मफल व जीवन दिशा प्रदान करने वाला ग्रह।";return`
      <div class="book-card pj-h2c-no-lift" style="background: ${t.pureIvory}; border: 1.3px solid ${t.templeGold}; border-radius: 9px; padding: 10px 12px; margin-bottom: 9px;">
        <div style="display: table; width: 100%; border-bottom: 1px solid ${t.borderMuted}; padding-bottom: 4px; margin-bottom: 5px;">
          <div class="pj-h2c-no-lift" style="display: table-cell; vertical-align: middle; text-align: left; font-size: 10px; font-weight: 900; color: ${t.cosmicNavy}; padding-right: 8px; direction: ltr; unicode-bidi: isolate;">
            ✦ ${a(n.hindiName)} विचार — ${a(n.rashiName)} राशि, भाव ${n.houseInLagna} ${Ot(`(${n.fullDegreeDMS})`)}
          </div>
          <div style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;">
            <span class="book-pill pj-h2c-no-lift" style="${Pt} font-size: 7.8px; font-weight: 800; padding-left: 9px; padding-right: 9px; border-radius: 999px; white-space: nowrap; background: ${n.statusBadge==="shubh"?t.emeraldSoft:n.statusBadge==="upay"?t.crimsonSoft:t.saffronSoft}; color: ${n.statusBadge==="shubh"?t.emerald:n.statusBadge==="upay"?t.crimson:t.saffronDeep};">
              <span style="${Lt}">${a(n.dignity)}${n.id!=="rahu"&&n.id!=="ketu"&&n.isRetrograde?" • वक्री (*)":""}${n.isCombust?" • अस्त (^)":""}</span>
            </span>
          </div>
        </div>
        <div class="pj-h2c-no-lift" style="font-size: 8.2px; color: ${t.saffronDeep}; font-weight: 700; margin-bottom: 3px;">
          नक्षत्र: ${a(n.nakshatra)} (चरण ${n.pada}) &nbsp;|&nbsp; कारकत्व: ${a(p)}
        </div>
        <div class="pj-h2c-no-lift" style="font-size: 8.6px; color: ${t.inkPrimary}; line-height: 1.54; direction: ltr; unicode-bidi: isolate;">
          ${Ot(w.deduplicateParagraph(n.houseEffect||`${n.hindiName} आपकी कुंडली के ${n.houseInLagna}वें भाव में ${n.rashiName} राशि में स्थित होकर ${n.dignity} अवस्था में फल प्रदान कर रहे हैं।`,"gochar",`graha|${n.id}|${n.houseInLagna}`))}
        </div>
      </div>`},_=`
    ${Y("खण्ड G3 : नवग्रह विचार (सूर्य से गुरु तक)",d,i)}
    ${W("G3","नवग्रह विचार (भाग 1/2) — सूर्य, चंद्र, मंगल, बुध एवं गुरु का विस्तृत प्रभाव","भाव एवं अवस्था आधारित")}
    ${e.planets.slice(0,5).map(ct).join("")}
  `;h.push({sectionCode:"G3",sectionTag:"खण्ड G : नवग्रह विचार (1–5)",html:_});const st=`
    ${Y("खण्ड G4 : नवग्रह विचार (शुक्र से केतु) एवं शुभ राजयोग",d,i)}
    ${W("G4a","नवग्रह विचार (भाग 2/2) — शुक्र, शनि, राहु एवं केतु","भाव एवं अवस्था आधारित")}
    ${e.planets.slice(5,9).map(ct).join("")}
    ${W("G4b","कुंडली में निर्मित प्रमुख शास्त्रीय योग एवं राजयोग",`${e.rajYogas.length} योग पहचानित`)}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
      ${e.rajYogas.slice(0,6).map(n=>`
          <div class="book-card" style="background:${t.pureIvory}; border:1.2px solid ${t.templeGold}; border-radius:8px; padding:7.5px 9.5px; font-size:8px; line-height:1.45;">
            <div style="display:table; width:100%;">
              <div style="display:table-cell; vertical-align:middle; text-align:left; padding-right:4px;"><b style="color:${t.cosmicNavy}; font-size:8.8px;">${a(n.name)}</b></div>
              <div style="display:table-cell; vertical-align:middle; text-align:right; white-space:nowrap; width:1%;"><span class="book-pill" style="${Pt} padding-left: 7px; padding-right: 7px; border-radius: 999px; background: ${t.emeraldSoft}; color:${t.emerald}; font-weight:800; font-size:7.4px; white-space: nowrap;"><span style="${Lt}">${a(n.strength)}</span></span></div>
            </div>
            <div style="color:${t.saffronDeep}; font-size:7.4px; margin-top:1px;">${a(n.sanskritRule)}</div>
            <div style="margin-top:3px; color:${t.inkPrimary};">${a(n.description)}</div>
          </div>`).join("")}
    </div>
  `;if(h.push({sectionCode:"G4",sectionTag:"खण्ड G : नवग्रह व राजयोग",html:st}),y){const n=`
      ${Y("खण्ड G5 : 5 शास्त्रीय दोष एवं परिहार (भंग) परीक्षण",d,i)}
      ${W("G5","नियम-आधारित 5 प्रमुख दोष परीक्षण — मंगल, कालसर्प, पितृ, ग्रहण एवं केमद्रुम","परिहार नियमों सहित निष्पक्ष विश्लेषण")}
      <table class="book-table" style="font-size: 8.3px;">
        <thead>
          <tr>
            <th style="width: 17%;">दोष नाम</th>
            <th style="width: 16%;">प्रभावी स्थिति</th>
            <th style="width: 40%;">शास्त्रीय विवरण एवं परिहार (अपवाद)</th>
            <th style="width: 27%;">शुद्ध सात्विक उपाय</th>
          </tr>
        </thead>
        <tbody>
          ${y.yogasAndDoshas.doshas.allList.map((m,x)=>{const S=m.effectiveStatus==="दोष मुक्त",B=m.pariharRulesHi.length>0?`<div style="margin-top:3px; color:${t.emerald}; font-weight:700;">✓ परिहार नियम: ${a(m.pariharRulesHi.join("; "))}</div>`:"";return`
                <tr style="background:${x%2===0?"#FFFDF8":"#FEF6E4"};">
                  <td style="font-weight:800; color:${t.cosmicNavy}; padding: 8px 7px;">${a(m.nameHi)}${m.subTypeHi?`<div style="font-size:7.4px; color:${t.inkMuted}; margin-top:2px;">${a(m.subTypeHi)}</div>`:""}</td>
                  <td style="font-weight:800; padding: 8px 7px; color:${S?t.emerald:m.effectiveStatus==="आंशिक / परिहार युक्त"?t.saffronDeep:t.crimson};">${a(m.effectiveStatus)}</td>
                  <td style="padding: 8px 7px; line-height:1.48;">${a(m.explanationHi)}${B}</td>
                  <td style="padding: 8px 7px; line-height:1.48;">${a(m.remedyHi)}</td>
                </tr>`}).join("")}
        </tbody>
      </table>
      ${Nt("dosha_parihar_gochar")}
    `;h.push({sectionCode:"G5",sectionTag:"खण्ड G : 5 दोष व परिहार",html:n});const p=Oe(e),T=`
      ${Y("खण्ड G6 : सम्पूर्ण जीवन साढ़ेसाती एवं लाइव ग्रह गोचर",d,i)}
      ${W("G6a",`सम्पूर्ण जीवन शनि साढ़ेसाती आवर्तन तालिका (${e.panchang.moonRashiName} चंद्र राशि)`,y.liveGochar.sadeSatiLabelHi)}
      <table class="book-table" style="font-size: 7.4px;">
        <thead>
          <tr>
            <th style="width: 14%;">आवर्तन</th>
            <th style="width: 24%;">चरण</th>
            <th style="width: 14%;">शनि राशि</th>
            <th style="width: 14%;">अनुमानित वर्ष</th>
            <th style="width: 11%;">आयु</th>
            <th style="width: 23%;">संकेत</th>
          </tr>
        </thead>
        <tbody>
          ${p.slice(0,9).map((m,x)=>`
              <tr style="background:${x%2===0?"#FFFDF8":"#FEF6E4"};">
                <td style="font-weight:800; color:${t.cosmicNavy};">${a(m.cycleLabel)}</td>
                <td style="font-weight:700; color:${t.saffronDeep};">${a(m.phaseLabel)}</td>
                <td>${a(m.saturnRashi)}</td>
                <td style="font-variant-numeric: tabular-nums; font-weight:700; white-space: nowrap;">${a(m.approxPeriod)}</td>
                <td style="font-variant-numeric: tabular-nums; white-space: nowrap;">${a(m.ageSpan)}</td>
                <td>${a(m.guidanceHi)}</td>
              </tr>`).join("")}
        </tbody>
      </table>

      ${W("G6b",`लाइव निरयण ग्रह गोचर (${y.liveGochar.computedAtDateHi})`,"चंद्र एवं लग्न सापेक्ष")}
      <table class="book-table" style="font-size: 7.5px; width: 100%; table-layout: fixed;">
        <thead>
          <tr>
            <th style="width: 13%;">ग्रह</th>
            <th style="width: 22%;">वर्तमान राशि व अंश</th>
            <th style="width: 8%; text-align:center;">चंद्र भाव</th>
            <th style="width: 8%; text-align:center;">लग्न भाव</th>
            <th style="width: 16%;">वेध / स्थिति</th>
            <th style="width: 33%;">गोचर प्रभाव</th>
          </tr>
        </thead>
        <tbody>
          ${y.liveGochar.grahaRows.map((m,x)=>`
              <tr style="background:${x%2===0?"#FFFDF8":"#FEF6E4"};">
                <td class="pj-h2c-no-lift" style="font-weight:700; color:${t.cosmicNavy};">${a(dt(m.nameHi).normalize("NFC"))}${m.id!=="rahu"&&m.id!=="ketu"&&m.isRetrograde?" (व)":""}${m.id!=="moon"&&m.isCombust?" (अ)":""}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; line-height: 1.5; padding: 5.5px 6px; overflow: visible;"><span style="font-family:${U}; font-weight:700; color:${t.cosmicNavy};">${a(dt(m.currentRashiNameHi).normalize("NFC"))}</span>&nbsp;<span style="font-family:'Segoe UI', 'Liberation Sans', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight:700; font-size:7.35px; color:${t.inkPrimary};">${a(le(m.degDMS))}</span></td>
                <td style="text-align:center; font-weight:800; color:${t.emerald};">${m.houseFromNatalMoon}</td>
                <td style="text-align:center; font-weight:700;">${m.houseFromNatalLagna}</td>
                <td style="font-weight:700; color:${m.hasVedha?t.saffronDeep:m.isFavorableFromMoon?t.emerald:t.inkMuted};">${m.hasVedha?`वेध (${a(m.vedhaByHi.join(", "))})`:m.isFavorableFromMoon?"शुभ गोचर":"सामान्य"}</td>
                <td>${a(m.effectSummaryHi)}</td>
              </tr>`).join("")}
        </tbody>
      </table>
      ${Bt("after_gochar_g",s,c)}
    `;h.push({sectionCode:"G6",sectionTag:"खण्ड G : साढ़ेसाती एवं लाइव गोचर",html:T})}h.push(Ce(e,F));for(const n of Me(e,F))h.push(n);h.push(Le(e,F));const tt=we(e),Z={1:"mars",2:"venus",3:"mercury",4:"moon",5:"sun",6:"mercury",7:"venus",8:"mars",9:"jupiter",10:"saturn",11:"saturn",12:"jupiter"}[e.panchang.lagnaNumber]||"venus",rt=e.planets.find(n=>n.id===Z),Q=e.shadbalaBhava?.planets?.find(n=>n.id===Z),ut=Q?Math.round((Q.strengthRatio||Q.totalRupas/Math.max(1,Q.requiredRupas))*100):null,bt=ut!==null&&ut>=120&&!rt?.isCombust&&!rt?.isDebilitated,Ht=(e.panchang.lagnaLord||"लग्नेश").split(" (")[0].trim(),$t=bt?`लग्नेश ${Ht} षड्बल में पहले से अति बली (${ut}%, अ-अस्त) होने के कारण ${tt.jeevanRatna.split(" (")[0]} रत्न धारण अनावश्यक है — इसके स्थान पर ${Ht} के मंत्र जप, इष्टदेव (${e.lucky.ishtaDevta.split(" (")[0]}) उपासना एवं सात्विक दान को प्राथमिकता दें।`:"",ft=/रत्न\s*धारण|हीरा|ओपल|माणिक्य|मोती|मूंगा|पन्ना|पुखराज|नीलम|जीवन\s*रत्न/u,vt=(()=>{const n=w.deduplicateBullets(e.remedies.upayList,"remedy",`h1b|${e.panchang.lagnaNumber}`).slice(0,6);if(!bt)return n.map(m=>mt(Wt(m)));let p=!1;const T=n.map(m=>!p&&ft.test(m)?(p=!0,mt($t)):mt(Wt(m)));return p||(T[0]=mt($t)),T})(),wt=`
    ${Y("खण्ड H1 : शुद्ध सात्विक वैदिक उपाय, रत्न एवं रुद्राक्ष",d,i)}
    ${W("H1a","लग्नेश आधारित प्रामाणिक रत्न, रुद्राक्ष एवं भाग्यवर्धक तत्व",`${e.panchang.lagnaName} लग्न`)}
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; margin-bottom: 9px;">
      <div class="book-card" style="background:${t.pureIvory}; border:1.4px solid ${t.templeGold}; border-radius:9px; padding:9px 11px; font-size:8.3px; line-height:1.5;">
        <div style="font-weight:800; color:${t.saffronDeep};">${bt?"लग्नेश रत्न निर्णय (षड्बल आधारित)":"जीवन रत्न एवं भाग्य रत्न"}</div>
        <div style="font-weight:900; color:${t.cosmicNavy}; font-size:9.3px; margin-top:2px;">${bt?`${a(tt.jeevanRatna)} — धारण अनावश्यक (षड्बल ${ut}%)`:a(tt.jeevanRatna)}</div>
        ${bt?`<div style="margin-top:3px; font-size:7.8px; color:#9A3412; font-weight:700;">लग्नेश ${a(Ht)} स्वयं बली व अ-अस्त हैं; मंत्र जप, इष्ट उपासना व सात्विक दान श्रेष्ठ हैं।</div>`:`<div style="margin-top:3px;"><b>भाग्य रत्न:</b> ${a(tt.bhagyaRatna)}</div><div><b>धारण विधि:</b> ${a(tt.metalAndFinger)}</div>`}
      </div>
      <div class="book-card" style="background:${t.pureIvory}; border:1.4px solid ${t.templeGold}; border-radius:9px; padding:9px 11px; font-size:8.3px; line-height:1.5;">
        <div style="font-weight:800; color:${t.saffronDeep};">कल्याणकारी रुद्राक्ष</div>
        <div style="font-weight:900; color:${t.cosmicNavy}; font-size:9.5px; margin-top:2px;">${a(tt.primaryRudraksha)}</div>
        <div style="margin-top:2px; font-size:7.9px;"><b>सहायक:</b> ${a(tt.secondaryRudraksha)}</div>
        <div style="margin-top:3px;"><b>इष्टदेव:</b> ${a(e.lucky.ishtaDevta)}</div>
        <div><b>शुभ वार / रंग:</b> ${a(e.lucky.luckyDays)} • ${a(e.lucky.luckyColors)}</div>
      </div>
      <div class="book-card" style="background:${t.pureIvory}; border:1.4px solid ${t.templeGold}; border-radius:9px; padding:9px 11px; font-size:8.3px; line-height:1.55;">
        <div style="font-weight:800; color:${t.saffronDeep};">दैनिक सिद्ध बीज मंत्र</div>
        <div class="book-beej-mantra" style="font-weight:700; color:${t.emerald}; font-size:9px; margin-top:4px; line-height:1.65; padding: 2px 0; overflow: visible;">
          ${a(Wt(e.lucky.beejMantra))}
        </div>
        <div style="margin-top:4px;"><b>शुभ अंक व दिशा:</b> ${a(e.lucky.luckyNumbers)} • ${a(e.lucky.luckyDirection)}</div>
      </div>
    </div>

    ${W("H1b","व्यक्तिगत शुद्ध सात्विक वैदिक उपाय (कोई तांत्रिक या भय-आधारित क्रिया नहीं)","धार्मिक, सरल एवं शास्त्रसम्मत")}
    <div class="book-card" style="background:${t.pureIvory}; border:1.3px solid ${t.templeGold}; border-radius:9px; padding:10px 13px; font-size:8.4px; line-height:1.62; margin-bottom: 9px;">
      ${vt.map((n,p)=>`<div style="margin-top:${p===0?0:4.5}px;"><b style="color:${t.saffronDeep};">${p+1}.</b> ${a(n)}</div>`).join("")}
    </div>

    ${W("H1c","नवग्रह सात्विक मंत्र एवं दान संदर्भ तालिका","आवश्यकतानुसार जप व दान")}
    <table class="book-table" style="font-size: 8.0px; width: 100%; box-sizing: border-box; table-layout: fixed;">
      <thead>
        <tr>
          <th style="width: 10%;">ग्रह</th>
          <th style="width: 39%;">प्रामाणिक वैदिक बीज मंत्र</th>
          <th style="width: 34%;">सात्विक दान वस्तुएँ</th>
          <th style="width: 17%;">शुभ वार</th>
        </tr>
      </thead>
      <tbody>
        ${Ve.map((n,p)=>`
          <tr style="background:${p%2===0?"#FFFDF8":"#FEF6E4"};">
            <td class="pj-h2c-no-lift" style="font-weight:700; color:${t.cosmicNavy}; padding: 6px 7px; line-height: 1.55; white-space: nowrap;">${a(dt(n.graha).normalize("NFC"))}</td>
            <td class="book-beej-mantra pj-h2c-no-lift" style="font-weight:600; font-size: 8.05px; color:${t.emerald}; padding: 6px 8px; line-height: 1.7; overflow: visible; white-space: nowrap; word-break: keep-all; overflow-wrap: normal;"><span class="pj-h2c-no-lift" style="display: inline-block; white-space: nowrap; direction: ltr; unicode-bidi: isolate;">${a(Wt(n.mantra))}</span></td>
            <td class="pj-h2c-no-lift" style="font-weight:500; color:${t.inkPrimary}; padding: 6px 8px; line-height: 1.55; white-space: normal;">${a(dt(n.daan).normalize("NFC"))}</td>
            <td class="pj-h2c-no-lift" style="font-weight:600; color:${t.saffronDeep}; padding: 6px 7px; line-height: 1.55; white-space: nowrap;">${a(dt(n.day).normalize("NFC"))}</td>
          </tr>`).join("")}
      </tbody>
    </table>
  `;h.push({sectionCode:"H",sectionTag:"खण्ड H : शुद्ध सात्विक वैदिक उपाय",html:wt}),h.push(Ie(e,F));const Mt=e.lagnaChart.find(n=>n.houseNumber===4),kt=e.planets.find(n=>n.id==="moon"),xt=e.planets.find(n=>n.id==="venus"),St=Mt&&kt&&xt?`चतुर्थ भाव में ${Mt.rashiName} राशि, मातृ-मन कारक चन्द्रमा (${kt.rashiName.split(" ")[0]} राशि, भाव ${kt.houseInLagna}) एवं सुख-वैभव कारक शुक्र (${xt.rashiName.split(" ")[0]} राशि, भाव ${xt.houseInLagna}) की वास्तविक D-1 स्थिति पारिवारिक सामंजस्य का मार्गदर्शन करती है।`:"",jt=[{title:e.predictions.personality.title,body:w.deduplicateParagraph(e.predictions.personality.summary,"gochar",`h2a|personality|${e.panchang.lagnaNumber}`),extra:e.predictions.personality.keyTraits.join(" • ")},{title:e.predictions.career.title,body:w.deduplicateParagraph(e.predictions.career.summary,"career",`h2a|career|${e.panchang.lagnaNumber}`),extra:e.predictions.career.peakYears},{title:e.predictions.wealth.title,body:w.deduplicateParagraph(e.predictions.wealth.summary,"finance",`h2a|wealth|${e.panchang.lagnaNumber}`),extra:e.predictions.wealth.highlights.join(" • ")},{title:e.predictions.marriage.title,body:w.deduplicateParagraph(`${e.predictions.marriage.summary}${St?` ${St}`:""}`,"family",`h2a|family|${e.panchang.lagnaNumber}`),extra:`जीवनसाथी स्वभाव: ${e.predictions.marriage.spouseNature}`},{title:e.predictions.education.title,body:w.deduplicateParagraph(e.predictions.education.summary,"dasha",`h2a|education|${e.panchang.lagnaNumber}`)},{title:e.predictions.health.title,body:w.deduplicateParagraph(e.predictions.health.summary,"health",`h2a|health|${e.panchang.lagnaNumber}`),extra:e.predictions.health.careAreas.join(" • ")}],lt=`
    ${Y("खण्ड H2 : सम्पूर्ण जीवन फलादेश एवं प्रमुख समय-सीमा",d,i)}
    ${W("H2a","जीवन के 6 प्रमुख क्षेत्रों का संतुलित वैदिक मार्गदर्शन",`${e.panchang.lagnaName} लग्न • ${e.panchang.moonRashiName} राशि`)}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 9px;">
      ${jt.map(n=>`
          <div class="book-card pj-h2c-no-lift" style="background:${t.pureIvory}; border:1.3px solid ${t.templeGold}; border-radius:9px; padding:9px 11px; font-size:8.2px; line-height:1.48;">
            <div class="pj-h2c-no-lift" style="font-weight:900; color:${t.cosmicNavy}; font-size:9.2px; border-bottom:1px solid ${t.borderMuted}; padding-bottom:3.5px; margin-bottom:4.5px;">
              ✦ ${a(mt(n.title))}
            </div>
            <div class="pj-h2c-no-lift" style="color:${t.inkPrimary}; direction: ltr; unicode-bidi: isolate;">${Ot(mt(n.body))}</div>
            ${n.extra?`<div class="pj-h2c-no-lift" style="margin-top:4.5px; color:${t.saffronDeep}; font-weight:700; font-size:7.8px;">${Ot(mt(n.extra))}</div>`:""}
          </div>`).join("")}
    </div>

    ${y&&y.lifeTimeline.length>0?`
          ${W("H2b","प्रमुख जीवन समय-सीमा एवं आवर्तन मील के पत्थर (Life Timeline)","महादशा, गुरु व शनि आवर्तन")}
          <table class="book-table" style="font-size: 7.7px;">
            <thead>
              <tr>
                <th style="width: 15%;">आयु / वर्ष</th>
                <th style="width: 33%;">चरण शीर्षक</th>
                <th style="width: 52%;">संक्षिप्त मार्गदर्शन</th>
              </tr>
            </thead>
            <tbody>
              ${y.lifeTimeline.filter(n=>n.phaseType!=="ANTARDASHA").slice(0,7).map((n,p)=>`
                  <tr style="background:${n.isCurrent?t.emeraldSoft:p%2===0?"#FFFDF8":"#FEF6E4"};">
                    <td style="font-variant-numeric: tabular-nums; font-weight:800; white-space: nowrap;">${n.startAge} – ${n.endAge} वर्ष</td>
                    <td style="font-weight:800; color:${n.isCurrent?t.emerald:t.cosmicNavy};">${a(n.titleHi)}</td>
                    <td>${a(n.summaryHi)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>`:""}
  `;h.push({sectionCode:"H2",sectionTag:"खण्ड H : जीवन फलादेश व समयरेखा",html:lt});const Ft=`
    ${Y("खण्ड I : आचार्य आशीर्वचन, प्रामाणिकता मुहर एवं समापन",d,i)}
    ${W("I1","जीवन के प्रबल पक्ष एवं विशेष सावधानियाँ","व्यक्तिगत सारांश")}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
      <div class="book-card" style="background: ${t.emeraldSoft}; border: 1.3px solid #10B981; border-radius: 9px; padding: 10px 12px; font-size: 8.5px; line-height: 1.55;">
        <div style="font-weight: 900; color: #065F46; font-size: 9.5px; margin-bottom: 5px;">✓ प्रमुख शक्तियाँ (Strengths)</div>
        ${w.deduplicateBullets(e.remedies.strengths.length>0?e.remedies.strengths:["लग्नेश व त्रिकोण भावों की शुभ स्थिति से जीवन में निरंतर उन्नति।"],"gochar","i1-str").slice(0,5).map(n=>`<div style="margin-top:3px;">• ${a(n)}</div>`).join("")}
      </div>
      <div class="book-card" style="background: ${t.saffronSoft}; border: 1.3px solid ${t.templeGold}; border-radius: 9px; padding: 10px 12px; font-size: 8.5px; line-height: 1.55;">
        <div style="font-weight: 900; color: ${t.saffronDeep}; font-size: 9.5px; margin-bottom: 5px;">✦ विवेकपूर्ण सावधानियाँ (Precautions)</div>
        ${(()=>{const n=w.deduplicateBullets(e.remedies.precautions.length>0?e.remedies.precautions:["महत्वपूर्ण निर्णयों में धैर्य, सात्विक आहार और दशा-गोचर का ध्यान रखें।"],"remedy","i1-pre").slice(0,5);if(!bt)return n.map(m=>`<div style="margin-top:3px;">• ${a(mt(m))}</div>`).join("");let p=!1;const T=n.map(m=>!p&&ft.test(m)?(p=!0,mt($t)):mt(m));return p||T.splice(0,0,mt($t)),T.slice(0,5).map(m=>`<div style="margin-top:3px;">• ${a(m)}</div>`).join("")})()}
      </div>
    </div>

    ${W("I2","आचार्य पण्डित शशांक शर्मा का आशीर्वचन एवं गणना प्रामाणिकता प्रमाण-पत्र","PANDIT JI ONLINE")}
    <div class="book-card" style="background: ${t.pureIvory}; border: 1.8px solid ${t.templeGold}; border-radius: 11px; padding: 14px 16px; text-align: center;">
      <div style="display: flex; justify-content: center; margin-bottom: 8px;">
        ${Et(56,i,2.5)}
      </div>
      <div style="font-size: 11.5px; font-weight: 900; color: ${t.saffronDeep};">
        ॥ स्वस्ति प्रजाभ्यः परिपालयन्तां न्यायेन मार्गेण महीं महीशाः ॥
      </div>
      <div style="font-size: 9px; color: ${t.inkPrimary}; line-height: 1.65; margin-top: 8px; text-align: justify;">
        प्रिय यजमान <b>${a(e.input.name)}</b> जी, यह सम्पूर्ण बृहत् वैदिक जन्म कुंडली पुस्तक पूर्ण खगोलीय शुद्धता — <b>दृक् गणित लाहिड़ी चित्रा पक्ष अयनांश (${a(e.input.ayanamsaDMS)}), True Node, वास्तविक MC आधारित श्रीपति भाव चलित, BPHS सत्यापित 16 षोडशवर्ग, 6-अंगी पाराशरी षड्बल, 337-बिंदु अष्टकवर्ग, विंशोत्तरी/योगिनी/जैमिनी दशा प्रणाली एवं डिजिटल ज्योतिषाचार्य जीवन-मार्गदर्शन</b> पर आधारित है। वैदिक ज्योतिष हमें जीवन के संभावित अवसरों और चुनौतियों का प्रकाश दिखाता है; सद्कर्म, धैर्य और ईश्वर-भक्ति से प्रत्येक समय को मंगलमय बनाया जा सकता है।
      </div>
      <div style="margin-top: 10px; padding-top: 9px; border-top: 1px dashed ${t.templeGold}; display: flex; align-items: center; justify-content: space-between; font-size: 8.4px; color: ${t.cosmicNavy};">
        <div style="text-align: left;">
          <b>प्रमाणित संस्थान:</b> पण्डित जी ऑनलाइन (PANDIT JI ONLINE)<br/>
          <b>वेबसाइट:</b> ${Ut(t.saffronDeep)}
        </div>
        <div style="text-align: right;">
          <b>${a(yt.founderHi)}</b><br/>
          <span style="color:${t.inkMuted};">${a(yt.locationHi)}</span>
        </div>
      </div>
    </div>

    ${ke(s,c)}
  `;return h.push({sectionCode:"I",sectionTag:"खण्ड I : आशीर्वचन एवं समापन",html:Ft}),h.map(n=>({...n,html:n.html.replace(/>([^<]+)</g,(p,T)=>T.includes("))")?`>${T.replace(/\){2,}/g,")")}<`:p)}))}const ie=`
  @page {
    size: A4 portrait;
    margin: 9mm 9mm 11mm 9mm;
  }
  * {
    box-sizing: border-box;
    font-synthesis: none;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: ${t.warmIvory};
    color: ${t.inkPrimary};
    font-family: ${U};
    font-synthesis: none;
    font-variant-ligatures: normal;
    font-feature-settings: "liga" 1, "clig" 1, "kern" 1;
    text-rendering: optimizeLegibility;
    line-height: 1.35;
  }
  .vedic-book-a4-page {
    width: 794px;
    height: 1123px;
    box-sizing: border-box;
    background: ${t.warmIvory};
    padding: 18px 16px 28px 16px;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    font-synthesis: none;
    font-variant-ligatures: normal;
    font-feature-settings: "liga" 1, "clig" 1, "kern" 1;
    text-rendering: optimizeLegibility;
    line-height: 1.35;
  }
  .vedic-book-a4-body {
    width: 100%;
    box-sizing: border-box;
    padding: 0 14px;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }
  .vedic-book-a4-body--has-banner {
    display: flex;
    flex-direction: column;
  }
  .vedic-book-a4-body--has-banner > * {
    flex-shrink: 0;
  }
  .vedic-book-a4-body--has-banner > .book-banner-slot {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: stretch;
    width: 100%;
    padding: 6px 0;
  }
  .vedic-book-a4-body--cover {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    padding: 0;
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }
  .vedic-book-a4-footer {
    position: absolute;
    left: 30px;
    right: 30px;
    bottom: 9px;
    border-top: 1px solid ${t.templeGold};
    padding-top: 4px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: 7.7px;
    font-weight: 700;
    color: ${t.inkMuted};
  }
  .book-section-bar,
  .book-cover-pillar-card,
  .book-cover-meta-card,
  .book-chart-box,
  .book-card {
    overflow: visible;
  }
  .book-section-bar > div {
    vertical-align: middle;
  }
  .book-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1.2;
    padding-top: 4px;
    padding-bottom: 4px;
    vertical-align: middle;
    box-sizing: border-box;
    text-align: center;
    overflow: visible;
  }
  .book-pill > span {
    display: inline-block;
    line-height: 1.2;
  }
  .book-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin: 0;
  }
  .book-banner-pills {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  .book-banner .book-banner-badge,
  .book-banner div[style*="border-radius: 999px"] {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    min-height: 18px !important;
    line-height: 1.15 !important;
    padding: 2px 10px !important;
    box-sizing: border-box !important;
    text-align: center !important;
    overflow: visible !important;
  }
  .book-banner .book-banner-badge > span,
  .book-banner .book-banner-badge-text {
    display: inline-block !important;
    line-height: 1.15 !important;
  }
  .book-banner .book-banner-pill,
  .book-banner span[style*="border-radius: 999px"] {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    line-height: 1.2 !important;
    padding-top: 4px !important;
    padding-bottom: 4px !important;
    vertical-align: middle !important;
    box-sizing: border-box !important;
    text-align: center !important;
    overflow: visible !important;
  }
  .book-table {
    width: 100%;
    box-sizing: border-box;
    table-layout: fixed;
    border-collapse: collapse;
    border: 1.2px solid ${t.templeGold};
    background: ${t.pureIvory};
    margin-bottom: 6px;
  }
  .book-table thead {
    display: table-header-group;
  }
  .book-table tfoot {
    display: table-footer-group;
  }
  .book-table th {
    background: ${t.cosmicNavy};
    color: #FDE68A;
    font-weight: 800;
    text-align: left;
    padding: 5.5px 7px;
    border: 0.8px solid #334155;
    line-height: 1.3;
    vertical-align: middle;
    overflow: visible;
    box-sizing: border-box;
  }
  .book-table td {
    padding: 5px 7px;
    border: 0.7px solid ${t.borderMuted};
    line-height: 1.38;
    vertical-align: middle;
    overflow: visible;
    word-wrap: break-word;
    overflow-wrap: break-word;
    box-sizing: border-box;
  }
  .book-table tr,
  .book-card,
  .book-chart-box,
  .book-banner {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .book-dasha-date {
    white-space: nowrap !important;
    direction: ltr !important;
    unicode-bidi: isolate !important;
    display: inline-block;
  }
  .book-beej-mantra {
    line-height: 1.75 !important;
    letter-spacing: 0 !important;
    overflow: visible !important;
    font-variant-ligatures: normal !important;
    font-feature-settings: "liga" 1, "clig" 1, "kern" 1 !important;
    text-rendering: optimizeLegibility !important;
    white-space: normal;
  }
  @media print {
    html, body {
      background: ${t.warmIvory};
    }
    .vector-print-page {
      break-after: page;
      page-break-after: always;
      width: 100%;
      box-sizing: border-box;
      min-height: 274mm;
      background: ${t.warmIvory};
      padding: 2mm 14px 6mm 14px;
    }
    .vector-print-page--has-banner {
      display: flex;
      flex-direction: column;
    }
    .vector-print-page--has-banner > * {
      flex-shrink: 0;
    }
    .vector-print-page--has-banner > .book-banner-slot {
      flex: 1 0 auto;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: stretch;
      width: 100%;
      padding: 10px 0;
    }
    .vector-print-page:last-child {
      break-after: auto;
      page-break-after: auto;
    }
    .book-table thead {
      display: table-header-group !important;
    }
    .book-table tr,
    .book-card,
    .book-chart-box,
    .book-banner {
      break-inside: avoid !important;
      page-break-inside: avoid !important;
    }
  }
`;function pe(e,s,o){return e.isCover?`
      <div class="vedic-book-a4-page" style="padding: 16px 18px;">
        <div class="vedic-book-a4-body--cover">${e.html}</div>
      </div>
    `:`
    <div class="vedic-book-a4-page">
      <div class="vedic-book-a4-body${e.html.includes("book-banner-slot")||e.html.includes('class="book-banner"')?" vedic-book-a4-body--has-banner":""}">${e.html}</div>
      <div class="vedic-book-a4-footer">
        <span>पण्डित जी ऑनलाइन (PANDIT JI ONLINE) • ${a(yt.founderHi)} • ${Ut(t.inkMuted)}</span>
        <span style="color:${t.cosmicNavy}; font-weight:800; white-space: nowrap;">पृष्ठ ${s} / ${o}</span>
      </div>
    </div>
  `}function ce(e,s){if(s==="hi")return;const o=(e.ownerDocument||document).createTreeWalker(e,NodeFilter.SHOW_TEXT),r=[];let c;for(;c=o.nextNode();)c.nodeType===Node.TEXT_NODE&&c.nodeValue&&/[\u0900-\u097F]/.test(c.nodeValue)&&r.push(c);for(const u of r)u.nodeValue&&(u.nodeValue=fe(u.nodeValue,s))}async function Ke(e){const s=e.ownerDocument||document,o=Array.from(e.querySelectorAll("svg"));for(const r of o)try{const c=parseFloat(r.getAttribute("width")||"240")||240,u=parseFloat(r.getAttribute("height")||"240")||240,i=r.cloneNode(!0);i.setAttribute("xmlns","http://www.w3.org/2000/svg"),i.setAttribute("width",String(c)),i.setAttribute("height",String(u));const d=new XMLSerializer().serializeToString(i),l="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(d),b=await new Promise(g=>{const y=new Image,h=window.setTimeout(()=>g(""),1800);y.onload=()=>{window.clearTimeout(h);try{const w=document.createElement("canvas");w.width=Math.max(120,Math.round(c*2.6)),w.height=Math.max(120,Math.round(u*2.6));const F=w.getContext("2d");if(F){F.fillStyle=t.warmIvory,F.fillRect(0,0,w.width,w.height),F.drawImage(y,0,0,w.width,w.height);const z=w.toDataURL("image/png");w.width=0,w.height=0,g(z);return}}catch{}g("")},y.onerror=()=>{window.clearTimeout(h),g("")},y.src=l});if(b){const g=s.createElement("img");g.src=b,g.width=c,g.height=u,g.style.cssText=`width:${c}px;height:${u}px;display:block;margin:0 auto;`,r.parentNode?.replaceChild(g,r)}}catch{}}function Ye(e,s,o,r,c,u){const i=Math.max(0,Math.min(u,r/2,c/2));e.beginPath(),e.moveTo(s+i,o),e.lineTo(s+r-i,o),e.arcTo(s+r,o,s+r,o+i,i),e.arcTo(s+r,o+c,s+r-i,o+c,i),e.lineTo(s+i,o+c),e.arcTo(s,o+c,s,o+c-i,i),e.arcTo(s,o,s+i,o,i),e.closePath()}function Xe(e){const s=e.ownerDocument||document,o=Array.from(e.querySelectorAll(".book-banner-badge, .book-pill, .book-banner-pill"));if(!o.length)return;const r=4;for(const c of o)try{const u=(c.textContent||"").replace(/\s+/g," ").trim();if(!u)continue;const i=c.classList.contains("book-banner-badge"),d=s.defaultView?.getComputedStyle(c),l=c.getBoundingClientRect(),b=Math.max(7,parseFloat(d?.fontSize||(i?"8":"8.2"))||8),g=d?.fontWeight||"800",y=d?.color||"#FFFFFF",h=d?.whiteSpace==="nowrap";if(!i&&!h&&l.height>b*3.6)continue;const w=c.getAttribute("data-badge-bg")||(d&&d.backgroundColor&&d.backgroundColor!=="rgba(0, 0, 0, 0)"?d.backgroundColor:i?"#FF6F00":"rgba(15, 23, 42, 0.9)"),F=parseFloat(d?.borderTopWidth||"0")||0,z=d?.borderTopColor||"transparent",I=parseFloat(d?.borderTopLeftRadius||"999")||0,j=Math.max(6,Math.round(parseFloat(d?.paddingLeft||(i?"10":"9"))||9)),$=s.createElement("canvas"),D=$.getContext("2d");if(!D)continue;const M=`${g} ${b}px ${U}`;D.font=M;const N=D.measureText(u),R=Math.ceil(Math.max(N.width,(N.actualBoundingBoxLeft||0)+(N.actualBoundingBoxRight||0))),v=i?Math.max(19,Math.round(l.height||19)):Math.max(19,Math.round(l.height||b+11)),H=Math.max(40,R+28),L=v+18;$.width=Math.round(H*r),$.height=Math.round(L*r),D.save(),D.scale(r,r),D.font=M,D.fillStyle=y,D.textAlign="center",D.textBaseline="middle",D.fillText(u,H/2,L/2),D.restore();let k=$.width,A=-1,J=$.height,O=-1;try{const _=D.getImageData(0,0,$.width,$.height).data,st=$.width,tt=$.height;for(let Z=0;Z<tt;Z++){const rt=Z*st*4;for(let Q=0;Q<st;Q++)_[rt+Q*4+3]>20&&(Q<k&&(k=Q),Q>A&&(A=Q),Z<J&&(J=Z),Z>O&&(O=Z))}}catch{}const f=A>=k&&O>=J,P=f?(A-k+1)/r:R,E=f?(O-J+1)/r:b*1.25,C=Math.max(v,Math.ceil(E+7+F*2)),X=Math.ceil(Math.max(P+j*2+F*2,i?0:l.width||0)),at=s.createElement("canvas");at.width=Math.round(X*r),at.height=Math.round(C*r);const q=at.getContext("2d");if(!q){$.width=0,$.height=0;continue}q.save(),q.scale(r,r);const nt=F>0?F/2:0,pt=I>=C/2?C/2:I;if(Ye(q,nt,nt,X-nt*2,C-nt*2,Math.max(0,pt-nt)),q.fillStyle=w,q.fill(),F>0&&z&&z!=="transparent"&&z!=="rgba(0, 0, 0, 0)"&&(q.lineWidth=F,q.strokeStyle=z,q.stroke()),q.restore(),f){const _=(k+A)/2,st=(J+O)/2,tt=Math.round((at.width-1)/2-_),Z=Math.round((at.height-1)/2-st);q.drawImage($,tt,Z)}else{q.save(),q.scale(r,r),q.font=M,q.fillStyle=y,q.textAlign="center",q.textBaseline="alphabetic";const _=q.measureText(u),st=_.actualBoundingBoxAscent>0?_.actualBoundingBoxAscent:b*.72,tt=_.actualBoundingBoxDescent>=0?_.actualBoundingBoxDescent:b*.2;q.fillText(u,X/2,C/2+(st-tt)/2),q.restore()}const ct=at.toDataURL("image/png");if($.width=0,$.height=0,at.width=0,at.height=0,ct){const _=s.createElement("img");_.className=i?"book-banner-badge-img":"book-pill-img",_.src=ct,_.alt=u,_.width=X,_.height=C,i?_.style.cssText=`width:${X}px;height:${C}px;display:block;align-self:flex-start;margin-bottom:5px;flex-shrink:0;`:_.style.cssText=`width:${X}px;height:${C}px;display:inline-block;vertical-align:middle;flex-shrink:0;`,c.parentNode?.replaceChild(_,c)}}catch{}}function Ze(){if(typeof document>"u"||!document.head)return;const e="pj-pdf-noto-devanagari-font";if(document.getElementById(e))return;const s=document.createElement("link");s.id=e,s.rel="stylesheet",s.href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&family=Noto+Sans+Symbols:wght@400;700&family=Noto+Sans+Symbols+2&display=swap",document.head.appendChild(s)}async function he(e){Ze(),await Ne(e,3500)}async function Qe(e){const s=Array.from(e.querySelectorAll("img"));await Promise.all(s.map(o=>new Promise(r=>{const c=()=>{typeof o.decode=="function"?o.decode().then(()=>r()).catch(()=>r()):r()};if(o.complete&&o.naturalWidth>0){c();return}const u=window.setTimeout(r,900);o.onload=()=>{window.clearTimeout(u),c()},o.onerror=()=>{window.clearTimeout(u),r()}})))}async function ge(e,s={}){const o={cleanMode:!!s.cleanMode,chartStyle:s.chartStyle||"north",language:s.language||"hi"},r=await At(),c=qt(e,r,o),u=`PanditJiOnline_Kundali_Book_${oe(e.input.name)}`,i=c.map((h,w)=>`
      <section class="vector-print-page${!h.isCover&&(h.html.includes("book-banner-slot")||h.html.includes('class="book-banner"'))?" vector-print-page--has-banner":""}">
        ${h.html}
        ${h.isCover?"":`<div style="margin-top: 8px; border-top: 1px solid ${t.templeGold}; padding-top: 4px; display: flex; align-items: center; justify-content: space-between; font-size: 7.7px; font-weight: 700; color: ${t.inkMuted};">
                 <span>पण्डित जी ऑनलाइन (PANDIT JI ONLINE) • ${a(yt.founderHi)} • ${Ut(t.inkMuted)}</span>
                 <span style="white-space: nowrap;">पृष्ठ ${w+1} / ${c.length}</span>
               </div>`}
      </section>`).join(""),d=`<!DOCTYPE html>
<html lang="${o.language==="hi"?"hi":"en"}">
<head>
  <meta charset="utf-8" />
  <title>${a(u)}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&family=Noto+Sans+Symbols:wght@400;700&family=Noto+Sans+Symbols+2&display=swap" />
  <style>${ie}</style>
</head>
<body>
  <div id="vector-book-root">${i}</div>
</body>
</html>`,l=document.getElementById("panditji-vector-print-iframe");l&&l.remove();const b=document.createElement("iframe");b.id="panditji-vector-print-iframe",b.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none;",document.body.appendChild(b);const g=b.contentDocument||b.contentWindow?.document;if(!g)return!1;g.open(),g.write(d),g.close();const y=g.getElementById("vector-book-root");return y&&o.language!=="hi"&&ce(y,o.language),await he(g),setTimeout(()=>{try{b.contentWindow?.focus(),b.contentWindow?.print()}catch{}setTimeout(()=>{document.body.contains(b)&&document.body.removeChild(b)},6e4)},450),!0}function ti(){typeof window>"u"||(At().catch(()=>{}),ae().catch(()=>{}))}function Jt(){return new Promise(e=>{typeof window<"u"&&typeof window.requestAnimationFrame=="function"?window.requestAnimationFrame(()=>window.setTimeout(e,16)):window.setTimeout(e,16)})}function ei(e,s){let o=Math.max(1,e),r=4,c=4,u=null;const i=document.createElement("div");i.id="panditji-book-pdf-progress",i.style.cssText=`
    position: fixed;
    top: 16px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 999999;
    width: min(92vw, 408px);
    background: linear-gradient(155deg, color-mix(in srgb, var(--theme-bg, #0F172A) 72%, var(--theme-primary, #B45309) 28%) 0%, color-mix(in srgb, var(--theme-bg, #0F172A) 84%, var(--theme-accent, #F59E0B) 16%) 100%) !important;
    border: 1.5px solid color-mix(in srgb, var(--theme-primary, #D97706) 50%, #F59E0B 30%) !important;
    border-radius: 16px;
    padding: 12px 16px;
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 253, 247, 0.12);
    font-family: ${U};
    color: #FFFDF7;
    box-sizing: border-box;
  `,i.innerHTML=`
    <div style="display:flex; align-items:center; gap:11px;">
      ${Et(36,s,1.8)}
      <div style="flex:1; min-width:0;">
        <div style="font-size:12px; font-weight:800; color:#FFFDF7; line-height:1.3;">4K वैदिक कुंडली पुस्तक तैयार हो रही है</div>
        <div id="pj-pdf-prog-text" style="font-size:11px; color:#F1F5F9; margin-top:2px; font-weight:600;">कुंडली डेटा व QR तैयार हो रहे हैं...</div>
      </div>
      <div id="pj-pdf-prog-pct" style="font-size:12px; font-weight:900; color:color-mix(in srgb, var(--theme-accent, #FDE68A) 52%, #FFFDF7 48%); font-family:monospace; flex-shrink:0;">4%</div>
    </div>
    <div style="margin-top:9px; width:100%; height:7px; background:color-mix(in srgb, var(--theme-bg, #0F172A) 65%, rgba(255,253,247,0.16) 35%); border-radius:999px; overflow:hidden; border:1px solid color-mix(in srgb, var(--theme-primary, #D97706) 45%, #F59E0B 25%);">
      <div id="pj-pdf-prog-fill" style="width:4%; height:100%; background:linear-gradient(90deg, var(--theme-primary, ${t.saffron}), var(--theme-accent, ${t.templeGold}), #FDE68A); border-radius:999px; transition:width 180ms ease-out;"></div>
    </div>
  `;const d=(y,h)=>{const w=Math.max(r,Math.min(100,Math.round(y)));r=w;const F=i.querySelector("#pj-pdf-prog-text"),z=i.querySelector("#pj-pdf-prog-pct"),I=i.querySelector("#pj-pdf-prog-fill");h&&F&&(F.textContent=h),z&&(z.textContent=`${w}%`),I&&(I.style.width=`${w}%`)},l=()=>{u!==null&&(window.clearInterval(u),u=null)},b=()=>{u===null&&(u=window.setInterval(()=>{r<c&&d(r+1)},280))},g=(y,h,w)=>{d(y,h),c=Math.max(r,Math.min(99,Math.round(w??y))),c>r&&b()};return{root:i,setStage:g,updatePage:(y,h,w)=>{h>0&&(o=h);const F=28+(y-1)/o*68,z=28+y/o*68;if(w==="start"){const I=Math.max(r,Math.round(F+.35*(z-F))),j=Math.min(96,Math.max(I,Math.floor(z)));g(I,`पृष्ठ ${y} / ${o} तैयार हो रहा है...`,j)}else{const I=Math.min(96,Math.round(z));g(I,`पृष्ठ ${y} / ${o} तैयार`,I)}},stop:l}}function ii(e,s,o,r,c,u,i){const d=document.getElementById("panditji-book-pdf-ready-modal");d&&d.remove();const l=(e.size/(1024*1024)).toFixed(2),b=document.createElement("div");b.id="panditji-book-pdf-ready-modal",b.style.cssText="position:fixed;inset:0;z-index:2147483647;background:rgba(5,8,18,0.8);backdrop-filter:blur(7px);display:flex;align-items:center;justify-content:center;padding:16px;";const g=document.createElement("div");g.className="pj-velvet-glass-modal",g.style.cssText=`width:100%;max-width:440px;background:linear-gradient(135deg, rgba(255,255,255,0.095) 0%, rgba(255,253,247,0.02) 34%, transparent 60%), linear-gradient(155deg, var(--theme-velvet-modal-top, rgba(24,20,38,0.88)) 0%, var(--theme-velvet-modal-bottom, rgba(14,16,30,0.92)) 100%) !important;backdrop-filter:blur(12px) saturate(135%);-webkit-backdrop-filter:blur(12px) saturate(135%);border:1px solid var(--theme-velvet-border, rgba(255,223,140,0.36)) !important;border-radius:20px;padding:22px 20px;box-shadow:0 22px 54px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.18);color:#FFFDF7;font-family:${U};text-align:center;box-sizing:border-box;`,g.innerHTML=`
    <div style="display:flex; justify-content:center; margin-bottom:10px;">
      ${Et(56,i,2.5)}
    </div>
    <div style="font-size:16.5px;font-weight:900;color:#FFFDF7;line-height:1.35;text-shadow:0 1px 2px rgba(0,0,0,0.35);">4K बृहत् कुंडली पुस्तक PDF तैयार है</div>
    <div style="display:inline-block;margin-top:6px;padding:4px 12px;border-radius:999px;background:var(--theme-velvet-subcard, #1d1a2f);border:1px solid var(--theme-velvet-subborder, rgba(255,223,140,0.26));font-size:11.5px;color:var(--theme-label-safe, #FDE68A);font-weight:800;">
      ${a(r.input.name)} • ${u} पृष्ठ • ${l} MB • ${c.cleanMode?"Clean PDF मोड":"ब्रांडेड वैदिक पुस्तक"}
    </div>
    <div style="font-size:11px;color:#F1F5F9;margin-top:9px;line-height:1.55;">
      यदि ऑटो-डाउनलोड शुरू न हुआ हो, तो नीचे दिए गए बटन पर टैप करके तुरंत सेव या WhatsApp पर शेयर करें।
    </div>
    <div style="display:flex;flex-direction:column;gap:9px;margin-top:15px;">
      <a id="pj-book-dl-link" href="${s}" download="${a(o)}" style="display:block;width:100%;padding:12px 14px;border-radius:12px;background:linear-gradient(135deg, color-mix(in srgb, var(--theme-primary, #D97706) 80%, #F59E0B 20%) 0%, color-mix(in srgb, var(--theme-accent, #F59E0B) 68%, var(--theme-primary, #B45309) 32%) 100%);color:#FFFDF7;font-weight:900;font-size:13px;text-decoration:none;border:1px solid color-mix(in srgb, var(--theme-accent, #FDE68A) 52%, #FFFDF7 24%);box-shadow:0 8px 22px rgba(0,0,0,0.4);text-shadow:0 1px 2px rgba(0,0,0,0.45);box-sizing:border-box;">
        ⬇ अभी कुंडली पुस्तक PDF डाउनलोड करें (${l} MB)
      </a>
      <button id="pj-book-share-btn" type="button" style="width:100%;padding:10.5px 14px;border-radius:12px;background:linear-gradient(135deg,#047857 0%,#059669 100%);color:#FFFDF7;font-weight:800;font-size:12.5px;border:1px solid rgba(110,231,183,0.42);box-shadow:0 6px 16px rgba(4,120,87,0.35);cursor:pointer;box-sizing:border-box;">
        📲 WhatsApp / मोबाइल शेयर करें
      </button>
      <button id="pj-book-vector-btn" type="button" style="width:100%;padding:9.5px 14px;border-radius:12px;background:color-mix(in srgb, var(--theme-bg, #0F172A) 66%, var(--theme-primary, #B45309) 34%);color:color-mix(in srgb, var(--theme-accent, #FDE68A) 52%, #FFFDF7 48%);font-weight:800;font-size:12px;border:1px solid color-mix(in srgb, var(--theme-primary, #D97706) 48%, #F59E0B 30%);cursor:pointer;box-sizing:border-box;">
        🖨 Searchable Vector Print / Save-as-PDF
      </button>
      <button id="pj-book-close-btn" type="button" style="width:100%;padding:9px 14px;border-radius:12px;background:color-mix(in srgb, var(--theme-bg, #0F172A) 74%, var(--theme-primary, #B45309) 26%);color:#F1F5F9;font-weight:700;font-size:12px;border:1px solid color-mix(in srgb, var(--theme-primary, #D97706) 40%, rgba(255,253,247,0.22));cursor:pointer;box-sizing:border-box;">
        बंद करें
      </button>
    </div>
  `,b.appendChild(g),document.body.appendChild(b);const y=()=>{b.remove(),setTimeout(()=>URL.revokeObjectURL(s),6e4)};g.querySelector("#pj-book-close-btn")?.addEventListener("click",y),b.addEventListener("click",h=>{h.target===b&&y()}),g.querySelector("#pj-book-share-btn")?.addEventListener("click",async()=>{try{const h=new File([e],o,{type:"application/pdf"});if(navigator.canShare&&navigator.canShare({files:[h]})){await navigator.share({files:[h],title:`${r.input.name} — Janam Kundali Book`,text:`पण्डित जी ऑनलाइन बृहत् जन्म कुंडली पुस्तक (${yt.websiteDisplay})`}),y();return}}catch{}g.querySelector("#pj-book-dl-link")?.click()}),g.querySelector("#pj-book-vector-btn")?.addEventListener("click",()=>{y(),ge(r,c)})}async function ai(e,s={}){const o={cleanMode:!!s.cleanMode,chartStyle:s.chartStyle||"north",language:s.language||"hi"},r=ei(30,Fe());document.body.appendChild(r.root),r.setStage(8,"PDF इंजन व QR कोड तैयार हो रहे हैं...",18),await Jt();let c,u=null,i=null;try{const[g,y]=await Promise.all([At(),ae()]);c=g,u=y.jsPDF,i=y.html2canvas}catch(g){throw r.stop(),document.body.contains(r.root)&&document.body.removeChild(r.root),g}if(typeof u!="function"||typeof i!="function")throw r.stop(),document.body.contains(r.root)&&document.body.removeChild(r.root),new Error("PDF libraries failed to initialize");r.setStage(20,"वैदिक फ़ॉन्ट व लेआउट तैयार हो रहा है...",23);const d=794,l=1123,b=document.createElement("iframe");b.id="panditji-book-pdf-capture-iframe",b.style.cssText=`position:fixed;left:-9999px;top:0;width:${d}px;height:${l}px;border:0;margin:0;padding:0;z-index:-1;pointer-events:none;background:${t.warmIvory};`,document.body.appendChild(b);try{const g=b.contentDocument||b.contentWindow?.document;if(!g)throw new Error("Could not create capture iframe document");g.open(),g.write(`<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&family=Noto+Sans+Symbols:wght@400;700&family=Noto+Sans+Symbols+2&display=swap" />
  <style>${ie}</style>
</head>
<body style="margin:0;padding:0;background:${t.warmIvory};">
  <div id="book-pdf-host" style="width:${d}px;height:${l}px;overflow:hidden;"></div>
</body>
</html>`),g.close();const y=g.getElementById("book-pdf-host");if(!y)throw new Error("Book PDF host missing");await he(g),r.setStage(24,"30 पृष्ठ व उच्च-गुणवत्ता कुंडली चार्ट बन रहे हैं...",27),await Jt();const h=qt(e,c,o,!0);r.setStage(28,`पृष्ठ 1 / ${h.length} तैयार हो रहा है...`,30),await Jt();const w=new u({orientation:"portrait",unit:"mm",format:"a4",compress:!0}),F=typeof window<"u"&&(window.innerWidth<768||typeof navigator<"u"&&typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<=4)?1.75:2;for(let N=0;N<h.length;N++){r.updatePage(N+1,h.length,"start"),y.innerHTML=pe(h[N],N+1,h.length);const R=y.querySelector(".vedic-book-a4-page");if(!R)continue;o.language!=="hi"&&ce(R,o.language),await Ke(R),Xe(R),await Qe(R),await new Promise(k=>setTimeout(k,N===0?20:8));const v=document.fonts;v?.ready&&await v.ready;const H=await i(R,{scale:F,useCORS:!0,allowTaint:!1,imageTimeout:2500,backgroundColor:t.warmIvory,width:d,height:l,windowWidth:d,windowHeight:l,logging:!1,onclone:k=>{De(k,".vedic-book-a4-page")}}),L=H.toDataURL("image/jpeg",.85);N>0&&w.addPage(),w.addImage(L,"JPEG",0,0,210,297,void 0,"FAST"),H.width=0,H.height=0,y.innerHTML="",r.updatePage(N+1,h.length,"done")}r.setStage(98,"कुंडली पुस्तक PDF फ़ाइल सेव हो रही है...",99),await Jt();const z=oe(e.input.name),I=o.cleanMode?"_Clean":"",j=`PanditJiOnline_Kundali_Book_${z}${I}.pdf`,$=w.output("arraybuffer"),D=new Blob([$],{type:"application/pdf"}),M=URL.createObjectURL(D);r.setStage(100,"कुंडली पुस्तक PDF तैयार है!");try{const N=document.createElement("a");N.href=M,N.download=j,N.style.display="none",document.body.appendChild(N),N.click(),setTimeout(()=>{document.body.contains(N)&&document.body.removeChild(N)},2e3)}catch{}return ii(D,M,j,e,o,h.length,c.appLogoDataUrl),!0}finally{r.stop(),document.body.contains(b)&&document.body.removeChild(b),document.body.contains(r.root)&&document.body.removeChild(r.root)}}async function oi(e,s={}){const o={cleanMode:!!s.cleanMode,chartStyle:s.chartStyle||"north",language:s.language||"hi"},r=await At(),c=qt(e,r,o),u=c.map((i,d)=>pe(i,d+1,c.length));return{pages:c,sharedCss:ie,qrs:r,wrappedDiscretePages:u}}export{qt as buildAllKundaliBookPages,oi as buildKundaliBookPayload,ai as downloadKundaliBookPDF,ti as prewarmKundaliBookPdfAssets,ge as printKundaliBookVectorPDF};
