import{an as ze,aJ as be}from"./panchang-core-daV_6tNT.js";import{g as Se,R as Yt,G as je,C as Ot,T as Ce,a as re}from"./SampurnKundaliSection-C6BdvGeq.js";import{translateVedicHindiToEnglish as Me}from"./vedicTranslatorEngine-DwKdxyvx.js";import{V as t,P as Dt,b as Jt,e as Xt,c as Le,g as Ee,f as Te,h as Qt,i as Pe,j as ue,k as Be,s as xe,w as Ie}from"./pdfReportExporter-CaQ8aCZi.js";import{P as Ae,s as Re}from"./phalitDeduplicator-BGvyKkly.js";import"./vendor-astronomy-Dp-T7uki.js";import"./boot-core-tSZF6JZc.js";import"./vendor-react-DR07V_Ts.js";import"./VedicDateInput-Kr7JGavU.js";import"./vendor-icons-CGQJg00t.js";import"./index-BJVlUWmm.js";import"./VedicTripleCheckBadge-vo6FJmKL.js";import"./vedicTripleCheck-BBIfv_6k.js";import"./ShareableVedicCardButton-D9W9DiTX.js";import"./rashifalCardThemeEngine-DYcbaJ4W.js";import"./BirthPlaceGpsButton-BfvVkQW3.js";import"./livePageCardResolver-Brd76WKu.js";import"./extraUiTranslations-B90-qOwW.js";import"./browser-BZ-Q3f7R.js";const Ge={1:"mars",2:"venus",3:"mercury",4:"moon",5:"sun",6:"mercury",7:"venus",8:"mars",9:"jupiter",10:"saturn",11:"saturn",12:"jupiter"},le=["मेष","वृषभ","मिथुन","कर्क","सिंह","कन्या","तुला","वृश्चिक","धनु","मकर","कुंभ","मीन"],tt={sun:"सूर्य",moon:"चंद्र",mars:"मंगल",mercury:"बुध",jupiter:"गुरु",venus:"शुक्र",saturn:"शनि",rahu:"राहु",ketu:"केतु"},Pt={sun:"ॐ घृणि सूर्याय नमः",moon:"ॐ सों सोमाय नमः",mars:"ॐ अं अंगारकाय नमः",mercury:"ॐ बुं बुधाय नमः",jupiter:"ॐ बृं बृहस्पतये नमः",venus:"ॐ शुं शुक्राय नमः",saturn:"ॐ शं शनैश्चराय नमः",rahu:"ॐ रां राहवे नमः",ketu:"ॐ कें केतवे नमः"},ye={sun:{planetId:"sun",planetHi:"सूर्य",gemHi:"माणिक्य (Ruby)",uparatnaHi:"लाल गार्नेट / सूर्यकांत",rattiHi:"5.25 से 6.25 रत्ती",metalHi:"सोना या तांबा",fingerHi:"अनामिका (Ring Finger)",dayHi:"शुक्ल पक्ष का रविवार",timingHi:"सूर्योदय के 1 घंटे के भीतर (प्रातः 6:30–8:00)",mantraHi:Pt.sun,purificationHi:"कच्चा दूध, गंगाजल एवं शहद से स्नान कर धूप-दीप दिखाएं",avoidWarnHi:"अहंकार, रक्तचाप, पिता/वरिष्ठों से तनाव और अनावश्यक सरकारी विवाद बढ़ सकते हैं।"},moon:{planetId:"moon",planetHi:"चंद्र",gemHi:"सच्चा मोती (Natural Pearl)",uparatnaHi:"मूनस्टोन (चंद्रमणि)",rattiHi:"5.25 से 7.25 रत्ती",metalHi:"चांदी (Silver)",fingerHi:"कनिष्ठा (Little Finger)",dayHi:"शुक्ल पक्ष का सोमवार",timingHi:"प्रातः सूर्योदय पश्चात या संध्या चंद्रोदय काल",mantraHi:Pt.moon,purificationHi:"कच्चा गाय का दूध, गंगाजल एवं तुलसी दल/अक्षत से शुद्ध करें",avoidWarnHi:"मानसिक अस्थिरता, भावनात्मक उलझन, सर्दी-कफ एवं अनिर्णय की प्रवृत्ति बढ़ सकती है।"},mars:{planetId:"mars",planetHi:"मंगल",gemHi:"त्रिकोणीय/अंडाकार मूंगा (Red Coral)",uparatnaHi:"लाल हकीक / तांबा छल्ला",rattiHi:"6.25 से 8.25 रत्ती",metalHi:"तांबा या सोना",fingerHi:"अनामिका (Ring Finger)",dayHi:"शुक्ल पक्ष का मंगलवार",timingHi:"सूर्योदय के 1–2 घंटे के भीतर",mantraHi:Pt.mars,purificationHi:"कच्चा दूध, गंगाजल एवं लाल पुष्प अर्पित कर शुद्ध करें",avoidWarnHi:"क्रोध, जल्दबाजी, रक्त/चोट संबंधी समस्या, कर्ज अथवा भूमि-विवाद की संभावना बढ़ सकती है।"},mercury:{planetId:"mercury",planetHi:"बुध",gemHi:"पन्ना (Emerald)",uparatnaHi:"पेरीडॉट / हरा ओनिक्स",rattiHi:"5.25 से 6.25 रत्ती",metalHi:"सोना या चांदी",fingerHi:"कनिष्ठा (Little Finger)",dayHi:"शुक्ल पक्ष का बुधवार",timingHi:"प्रातः सूर्योदय के 2 घंटे के भीतर",mantraHi:Pt.mercury,purificationHi:"कच्चा दूध, गंगाजल एवं दूर्वा/तुलसी दल से शुद्ध करें",avoidWarnHi:"व्यापारिक निर्णय में भ्रम, त्वचा/स्नायु संवेदनशीलता और संवाद में अनावश्यक गलतफहमी हो सकती है।"},jupiter:{planetId:"jupiter",planetHi:"गुरु",gemHi:"पीला पुखराज (Yellow Sapphire)",uparatnaHi:"सुनहला (Citrine) / पीला टोपाज",rattiHi:"5.25 से 6.25 रत्ती",metalHi:"सोना या पीतल",fingerHi:"तर्जनी (Index Finger)",dayHi:"शुक्ल पक्ष का गुरुवार",timingHi:"प्रातः सूर्योदय के 1–2 घंटे के भीतर",mantraHi:Pt.jupiter,purificationHi:"कच्चा दूध, गंगाजल, हल्दी व पीले पुष्प से शुद्ध करें",avoidWarnHi:"वजन/लिवर की समस्या, अत्यधिक आशावाद से आर्थिक चूक और अनावश्यक व्यय बढ़ सकते हैं।"},venus:{planetId:"venus",planetHi:"शुक्र",gemHi:"ओपल या सफेद जरकन / हीरा (Opal / Diamond)",uparatnaHi:"स्फटिक / सफेद पुखराज",rattiHi:"6.25 से 8.25 रत्ती (ओपल) / 0.5–1 कैरेट (हीरा)",metalHi:"चांदी या प्लैटिनम",fingerHi:"मध्यमा या अनामिका उंगली",dayHi:"शुक्ल पक्ष का शुक्रवार",timingHi:"प्रातः सूर्योदय के 1–2 घंटे के भीतर",mantraHi:Pt.venus,purificationHi:"कच्चा दूध, गंगाजल, दही व श्वेत पुष्प से शुद्ध करें",avoidWarnHi:"विलासिता में अनावश्यक खर्च, शुगर/हार्मोन असंतुलन एवं संबंधों में अस्थिरता आ सकती है।"},saturn:{planetId:"saturn",planetHi:"शनि",gemHi:"नीलम (Blue Sapphire — 3 दिन परीक्षण उपरांत)",uparatnaHi:"नीली / जामुनिया (Amethyst)",rattiHi:"5.25 से 6.25 रत्ती",metalHi:"पंचधातु या चांदी",fingerHi:"मध्यमा (Middle Finger)",dayHi:"शुक्ल पक्ष का शनिवार",timingHi:"सूर्यास्त के पश्चात या प्रातः शनि होरा में",mantraHi:Pt.saturn,purificationHi:"कच्चा दूध, गंगाजल एवं काले तिल के जल से शुद्ध करें",avoidWarnHi:"बिना अनुकूलता धारण करने पर कार्यों में विलंब, जोड़ों में दर्द, कर्ज या अचानक हानि हो सकती है।"}};function $e(e,l){return(e-1+(l-1))%12+1}function et(e,l){return Ge[$e(e,l)]||"jupiter"}function Zt(e,l){const o=[];for(let r=1;r<=12;r++)et(e,r)===l&&o.push(r);return o}function _(e,l){return e.planets.find(o=>o.id===l)}function ft(e,l){const o=e.ashtakavarga;if(!o)return 28;if(o.bhavaSarvashtakavarga&&typeof o.bhavaSarvashtakavarga[l-1]=="number")return o.bhavaSarvashtakavarga[l-1];const r=((e.panchang.lagnaNumber||1)-1+12)%12;return o.sarvashtakavarga[(r+(l-1))%12]??28}function te(e,l){const o=e.shadbalaBhava?.planets.find(r=>r.id===l);return o?o.strengthRatio:1}function At(e,l){if(l==="rahu"||l==="ketu")return"mixed";const o=Zt(e,l),r=o.some(c=>[4,7,10].includes(c)),d=o.some(c=>[5,9].includes(c));return r&&d?"yogakaraka":o.includes(1)?"lagna":d?"trikona":o.length>0&&o.every(c=>[6,8,12].includes(c))?"dusthana":r?"kendra":"mixed"}function Ue(e,l){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:d,personHeader:c,appLogo:i}=l,p=e.panchang.lagnaNumber||1,s=et(p,1),h=et(p,5),b=et(p,9),u=_(e,s),g=_(e,h),w=_(e,b),k=[];for(const f of e.rajYogas||[])k.push({title:f.name,line1:f.description,line2:`शास्त्रीय आधार: ${f.sanskritRule} — यह योग जीवन में सम्मान, प्रगति और स्थिरता को निरंतर बल देता है।`,score:f.strength==="प्रबल योग"?95:85});for(const f of e.planets){const j=At(p,f.id),z=te(e,f.id),B=f.hindiName.split(" ")[0];if(j==="yogakaraka"||f.isExalted||f.dignity.includes("स्वगृही")||z>=1.25){const O=(j==="yogakaraka"?35:0)+(f.isExalted?35:f.dignity.includes("स्वगृही")?28:0)+Math.round(z*20)+([1,4,5,7,9,10,11].includes(f.houseInLagna)?15:0);k.push({title:`${B} की ${f.isExalted?"उच्चस्थ":f.dignity.includes("स्वगृही")?"स्वगृही":j==="yogakaraka"?"योगकारक":"अति पुष्ट"} स्थिति (भाव ${f.houseInLagna})`,line1:`${B} आपकी कुंडली के ${f.houseInLagna}वें भाव में ${f.rashiName.split(" ")[0]} राशि (${f.dignity}) में बैठकर अत्यंत प्रबल बल दे रहे हैं।`,line2:"इनकी दशा-अंतर्दशा व गोचर के दौरान करियर, निर्णय क्षमता और आर्थिक स्थिरता में स्पष्ट उछाल देखने को मिलेगा।",score:O})}}const M=Array.from({length:12},(f,j)=>({house:j+1,pts:ft(e,j+1)})).sort((f,j)=>j.pts-f.pts);if(M[0]&&M[0].pts>=30){const f=M[0],j=e.lagnaChart[f.house-1]?.bhavaTitle||`भाव ${f.house}`;k.push({title:`सर्वाष्टकवर्ग में ${f.house}वें भाव का सर्वाधिक बल (${f.pts} बिंदु)`,line1:`आपकी कुंडली के ${j} को 337-बिंदु अष्टकवर्ग में ${f.pts} शुभ बिंदु मिले हैं (28 से ऊपर अति शुभ माना जाता है)।`,line2:"इस भाव से जुड़े कार्यों में कम संघर्ष में भी स्थायी और संतोषजनक परिणाम प्राप्त होने के प्रबल संकेत हैं।",score:70+f.pts})}const E=[],T=new Set;for(const f of k.sort((j,z)=>z.score-j.score)){const j=f.title.slice(0,16);if(!T.has(j)&&(T.add(j),E.push(f),E.length===3))break}for(;E.length<3;)E.push({title:`${e.panchang.lagnaName} लग्न एवं ${e.panchang.moonRashiName} चंद्र राशि का संतुलन`,line1:`आपकी जन्मपत्री में लग्नेश ${e.panchang.lagnaLord} तथा चंद्र राशि स्वामी ${e.panchang.moonRashiLord} व्यक्तित्व को व्यावहारिक और धैर्यवान बनाते हैं।`,line2:"सही योजना, अनुशासन और निरंतर कर्म से जीवन के मध्य भाग में उल्लेखनीय उन्नति सुनिश्चित है।",score:60});const x=[],F=f=>{const j=f.hindiName.split(" ")[0],z=f.rashiName.split(" ")[0],B=f.houseInLagna;switch(f.id){case"mars":return{title:`मंगल का अस्त (^) प्रभाव — भाव ${B} (${z})`,line1:`मंगल ${z} राशि (${B}वें भाव) में सूर्य के निकट अस्त होने से ऊर्जा, साहस या भूमि-संपत्ति संबंधी निर्णयों में कभी-कभी भीतरी अधीरता अथवा परिणाम में विलंब अनुभव हो सकता है।`,line2:"सावधानी: आवेश में संपत्ति/कर्ज या तकनीकी निर्णय न लें; नियमित व्यायाम, मंगलवार को हनुमान चालीसा पाठ व मसूर दान से मंगल का शुभ पराक्रम जागृत रहेगा।"};case"saturn":return{title:`शनि का अस्त (^) प्रभाव — भाव ${B} (${z})`,line1:`शनि ${z} राशि (${B}वें भाव) में सूर्य-सान्निध्य से अस्त होने पर कठिन परिश्रम के बाद भी वरिष्ठों से श्रेय मिलने में समय लग सकता है तथा कार्यभार का दबाव बढ़ सकता है।`,line2:"सावधानी: पिता या उच्चाधिकारियों से अहं-टकराव से बचें, दीर्घकालिक अनुशासन बनाए रखें और शनिवार सायं पीपल के नीचे तिल के तेल का दीपक जलाएं।"};case"mercury":return{title:`बुध का अस्त (^) प्रभाव — भाव ${B} (${z})`,line1:`बुध ${z} राशि (${B}वें भाव) में सूर्य के अति समीप होने से विचारों में तीव्रता तो रहती है, पर जल्दबाजी में संवाद या लिखित अनुबंध में सूक्ष्म चूक की संभावना बनती है।`,line2:"सावधानी: किसी भी वित्तीय/व्यापारिक कागज पर हस्ताक्षर से पूर्व दो बार जांचें; बुधवार को हरी मूंग दान व श्री विष्णु सहस्रनाम श्रवण लाभकारी रहेगा।"};case"jupiter":return{title:`गुरु का अस्त (^) प्रभाव — भाव ${B} (${z})`,line1:`देवगुरु बृहस्पति ${z} राशि (${B}वें भाव) में अस्त होने से मार्गदर्शक निर्णय या आर्थिक विस्तार में स्पष्ट दृष्टि बनाए रखने हेतु अतिरिक्त विवेक आवश्यक होता है।`,line2:"सावधानी: बिना पूर्ण मूल्यांकन बड़ी वित्तीय गारंटी न दें; गुरुजनों का सम्मान करें तथा गुरुवार को हल्दी/चना दाल दान व गायत्री जप करें।"};case"venus":return{title:`शुक्र का अस्त (^) प्रभाव — भाव ${B} (${z})`,line1:`शुक्र ${z} राशि (${B}वें भाव) में सूर्य-समीप होने से पारिवारिक अपेक्षाओं, दांपत्य संवेदनशीलता या सुख-सुविधाओं के व्यय में असंतुलन आ सकता है।`,line2:"सावधानी: रिश्तों में विनम्र संवाद और बजट अनुशासन रखें; शुक्रवार को श्वेत वस्तु/खीर दान व महालक्ष्मी स्तुति से सुख-सौहार्द बढ़ेगा।"};case"moon":return{title:`चंद्र का अस्त (^) / अमावस्या सान्निध्य — भाव ${B} (${z})`,line1:`चंद्रमा ${z} राशि (${B}वें भाव) में सूर्य के निकट होने से मन अत्यधिक संवेदनशील रह सकता है तथा भावनात्मक उतार-चढ़ाव निर्णय को प्रभावित कर सकते हैं।`,line2:"सावधानी: प्रातः प्राणायाम, पर्याप्त नींद और सोमवार को शिवलिंग पर जल अर्पण से मानसिक एकाग्रता व शांति सुदृढ़ होगी।"};default:return{title:`${j} का अस्त (^) प्रभाव — भाव ${B} (${z})`,line1:`${j} ${z} राशि (${B}वें भाव) में सूर्य के अत्यंत निकट होने से इस भाव के फलों को पूर्ण रूप से प्रकट होने में संयमित प्रयास की आवश्यकता रहती है।`,line2:"सावधानी: इस भाव से जुड़े बड़े निर्णय शांत चिंतन व अनुभवी सलाह से लें और संबंधित ग्रह के सात्विक मंत्र का अभ्यास करें।"}}};for(const f of e.planets){const j=f.hindiName.split(" ")[0];if(f.isDebilitated)x.push({title:`${j} का नीच राशि प्रभाव (भाव ${f.houseInLagna})`,line1:`${j} ${f.rashiName.split(" ")[0]} राशि में संवेदनशील स्थिति में हैं, जिससे इस भाव के फल प्रारंभ में धीमे मिल सकते हैं।`,line2:"सावधानी: इस क्षेत्र में जल्दबाजी से बचें; धैर्यपूर्वक अभ्यास और संबंधित सात्विक दान से यही ग्रह शानदार परिपक्व फल देगा।",priority:95});else if(f.isCombust){const z=F(f);x.push({title:z.title,line1:z.line1,line2:z.line2,priority:85})}}const C=e.phase2Jyotish?.yogasAndDoshas.doshas.allList||[];for(const f of C)f.effectiveStatus!=="दोष मुक्त"&&x.push({title:`${f.nameHi} (${f.effectiveStatus})`,line1:`${f.explanationHi.slice(0,145)}${f.explanationHi.length>145?"...":""}`,line2:`सरल समाधान: ${f.remedyHi}`,priority:f.effectiveStatus==="प्रबल सक्रिय"?92:78});const N=e.phase2Jyotish?.liveGochar.sadeSatiPhase;N&&N!=="NONE"&&x.push({title:`शनि गोचर अनुशासन काल (${e.phase2Jyotish?.liveGochar.sadeSatiLabelHi})`,line1:"वर्तमान में शनि गोचर आपको अनुशासन, समय-प्रबंधन और यथार्थवादी योजना अपनाने की प्रेरणा दे रहा है।",line2:"सावधानी: उधार/जोखिम भरे निवेश से बचें; शनिवार को पीपल के नीचे दीपक व हनुमान चालीसा पाठ से मानसिक शांति रहेगी।",priority:88});const R=ft(e,11),v=ft(e,12);if(v>R)x.push({title:`12वें (व्यय) भाव में अधिक सक्रियता (${v} बनाम 11वें भाव ${R} SAV बिंदु)`,line1:`अष्टकवर्ग में व्यय भाव (${v} बिंदु) लाभ भाव (${R} बिंदु) से अधिक होने के कारण आय की तुलना में अनियोजित खर्च बढ़ने की प्रवृत्ति रह सकती है।`,line2:"सावधानी: मासिक बजट अनुशासन रखें, आय आते ही पहले सुरक्षित बचत अलग करें और अनावश्यक खर्च से बचें।",priority:76});else{const f=new Set([1,2,4,5,7,9,10,11]),j=[...M].reverse().find(z=>f.has(z.house)&&z.pts<28);if(j){const z=e.lagnaChart[j.house-1]?.bhavaTitle||`भाव ${j.house}`;x.push({title:`${j.house}वें भाव में अतिरिक्त प्रयास संकेत (${j.pts} SAV बिंदु)`,line1:`अष्टकवर्ग में ${z} के बिंदु औसत (28) से कम (${j.pts}) हैं, जिसका अर्थ है कि इस विषय में व्यवस्थित योजना आवश्यक है।`,line2:"सावधानी: इस भाव से जुड़े बड़े कदम सोच-समझकर और शुभ दशा/गोचर में उठाने से परिणाम सहज व सकारात्मक रहेंगे।",priority:j.pts<26?74:68})}else{const z=[...e.shadbalaBhava?.planets||[]].filter(B=>B.strengthRatio<1).sort((B,O)=>B.strengthRatio-O.strengthRatio)[0];if(z){const B=_(e,z.id),O=tt[z.id]||z.hindiName||"ग्रह",I=Math.round(z.strengthRatio*100);x.push({title:`${O} का अपेक्षाकृत कम षड्बल (${I}% • भाव ${B?.houseInLagna||1})`,line1:`षड्बल गणना में ${O} आवश्यक न्यूनतम (100%) से कुछ कम (${I}%) बल पर हैं, जिससे इनके कारकत्व में अतिरिक्त परिश्रम अपेक्षित है।`,line2:`सावधानी: ${O} से जुड़े निर्णयों में धैर्य रखें तथा नियमित बीज मंत्र जप व सात्विक दान से इनका बल बढ़ाएँ।`,priority:66})}}}const H=[],L=new Set;for(const f of x.sort((j,z)=>z.priority-j.priority)){const j=f.title.slice(0,16);if(!L.has(j)&&(L.add(j),H.push(f),H.length===3))break}const D=[{title:"भावनात्मक निर्णयों में संयम एवं धैर्य",line1:"किसी भी बड़े आर्थिक या पारिवारिक निर्णय को तात्कालिक आवेश के बजाय शांत मन और तथ्यों के आधार पर लें।",line2:"सावधानी: महत्वपूर्ण समझौतों से पूर्व लिखित स्पष्टता रखें और परिवार के वरिष्ठों का मार्गदर्शन लें।",priority:50},{title:"स्वास्थ्य व दिनचर्या में नियमितता",line1:"कार्य की व्यस्तता के बीच नियमित योग, प्राणायाम और संतुलित सात्विक भोजन आपकी ऊर्जा को दीर्घकाल तक बनाए रखेगा।",line2:"सावधानी: रात्रि जागरण और तनाव से बचें; प्रातःकाल का सूर्य प्रकाश आपके लग्न बल को स्वतः बढ़ाता है।",priority:45},{title:"दशा-गोचर के अनुरूप समय प्रबंधन",line1:"हर वर्ष एक जैसा नहीं होता — अनुकूल दशा में विस्तार करें और मध्यम समय में कौशल व बचत मजबूत करें।",line2:"सावधानी: इस पुस्तक के 5-वर्षीय रोडमैप को देखकर अपने प्रमुख लक्ष्यों की समय-सारणी तय करें।",priority:40}];for(const f of D){if(H.length>=3)break;H.push(f)}const P=tt[s]||e.panchang.lagnaLord.split(" ")[0],V=tt[h]||"पंचमेश",q=tt[b]||"नवमेश",Z=`आपका व्यक्तित्व (${e.panchang.lagnaName} लग्न, लग्नेश ${P} — भाव ${u?.houseInLagna||1}), आपकी सृजनशील बुद्धि (पंचमेश ${V} — भाव ${g?.houseInLagna||5}) और आपका भाग्योदय (नवमेश ${q} — भाव ${w?.houseInLagna||9}) एक स्पष्ट सूत्र देते हैं: "${e.panchang.tatva} तत्व की अपनी स्वाभाविक शक्ति को अनुशासन और सत्यनिष्ठा से जोड़ें, ${e.lucky.ishtaDevta} के स्मरण से प्रत्येक शुभ कार्य प्रारंभ करें, और दूसरों की नकल के बजाय अपने मौलिक विवेक पर चलें — यही आपके जीवन की स्थायी समृद्धि और सम्मान का मूल मंत्र है।"`;return{sectionCode:"EX",sectionTag:"1-मिनट सार (Executive Summary)",html:`
    ${r("डिजिटल ज्योतिषाचार्य सार : कुंडली का 1-मिनट सार (Executive Summary)",c,i)}
    ${d("EX","कुंडली का 1-मिनट सार (Executive Summary) — एक दृष्टि में संपूर्ण जीवन-दिशा",`${e.panchang.lagnaName} लग्न • ${e.panchang.moonRashiName} राशि`)}

    <div class="book-card" style="background: ${t.emeraldSoft}; border: 1.5px solid #10B981; border-radius: 10px; padding: 10px 13px; margin-bottom: 10px; page-break-inside: avoid;">
      <div style="font-size: 10.2px; font-weight: 900; color: #065F46; margin-bottom: 6px; border-bottom: 1px dashed #34D399; padding-bottom: 4px;">
        ✦ आपकी कुंडली के शीर्ष 3 सबसे प्रबल योग एवं शुभ शक्तियाँ (Top 3 Strengths)
      </div>
      ${E.map((f,j)=>`
          <div style="background: #FFFFFF; border: 1px solid #A7F3D0; border-left: 4px solid #059669; border-radius: 7px; padding: 7px 10px; margin-top: ${j===0?0:7}px; page-break-inside: avoid;">
            <div style="font-size: 9.2px; font-weight: 900; color: ${t.cosmicNavy};">${j+1}. ${o(f.title)}</div>
            <div style="font-size: 8.3px; color: ${t.inkPrimary}; line-height: 1.48; margin-top: 2px;">${o(f.line1)}</div>
            <div style="font-size: 8.1px; color: #065F46; font-weight: 700; line-height: 1.45; margin-top: 2px;">${o(f.line2)}</div>
          </div>`).join("")}
    </div>

    <div class="book-card" style="background: ${t.saffronSoft}; border: 1.5px solid ${t.templeGold}; border-radius: 10px; padding: 10px 13px; margin-bottom: 10px; page-break-inside: avoid;">
      <div style="font-size: 10.2px; font-weight: 900; color: ${t.saffronDeep}; margin-bottom: 6px; border-bottom: 1px dashed ${t.templeGold}; padding-bottom: 4px;">
        ✦ शीर्ष 3 ध्यान देने योग्य विषय एवं व्यावहारिक सावधानियाँ (Top 3 Precautions)
      </div>
      ${H.map((f,j)=>`
          <div style="background: #FFFFFF; border: 1px solid ${t.borderMuted}; border-left: 4px solid ${t.saffron}; border-radius: 7px; padding: 7px 10px; margin-top: ${j===0?0:7}px; page-break-inside: avoid;">
            <div style="font-size: 9.2px; font-weight: 900; color: ${t.cosmicNavy};">${j+1}. ${o(f.title)}</div>
            <div style="font-size: 8.3px; color: ${t.inkPrimary}; line-height: 1.48; margin-top: 2px;">${o(f.line1)}</div>
            <div style="font-size: 8.1px; color: ${t.saffronDeep}; font-weight: 700; line-height: 1.45; margin-top: 2px;">${o(f.line2)}</div>
          </div>`).join("")}
    </div>

    <div class="book-card" style="background: linear-gradient(135deg, ${t.cosmicNavy} 0%, #1E293B 100%); border: 2px solid ${t.templeGold}; border-radius: 10px; padding: 11px 14px; color: ${t.warmIvory}; page-break-inside: avoid;">
      <div style="font-size: 10px; font-weight: 900; color: #FDE68A; margin-bottom: 5px;">
        ★ आपका व्यक्तिगत जीवन सफलता मंत्र (लग्नेश ${o(P)} + पंचमेश ${o(V)} + नवमेश ${o(q)} समन्वय)
      </div>
      <div style="font-size: 8.5px; color: #F8FAFC; line-height: 1.62;">
        ${o(Z)}
      </div>
      <div style="margin-top: 6px; padding-top: 5px; border-top: 1px dashed rgba(212, 175, 55, 0.5); font-size: 7.8px; color: #FCD34D; font-weight: 700; text-align: right;">
        — ${o(Dt.founderHi)} (पण्डित जी ऑनलाइन)
      </div>
    </div>
  `}}function We(e,l){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:d,personHeader:c,appLogo:i}=l,p=e.panchang.lagnaNumber||1,s=e.phase2Jyotish,h=s?.vimshottari,b=s?.liveGochar,u=h?.activeMahadasha,g=h?.activeAntardasha,w=u?.lordId||"jupiter",k=g?.lordId||"mercury",M=_(e,w),E=_(e,k),T=At(p,w),x=At(p,k),F=b?.grahaRows.find(D=>D.id==="saturn"),C=b?.grahaRows.find(D=>D.id==="jupiter"),N=T==="yogakaraka"||T==="lagna"||T==="trikona",R=x==="yogakaraka"||x==="lagna"||x==="trikona",v=!!C?.isFavorableFromMoon,H=!!F?.isFavorableFromMoon,L=[{title:"1. करियर एवं व्यापार (Career & Business)",icon:"◆",tone:N||v?"प्रगति एवं विस्तार का काल":"स्थिर कर्म व कौशल निर्माण काल",color:N||v?t.emerald:t.saffronDeep,outlook:`वर्तमान में ${u?.lordHindi||"मुख्य"} महादशा (भाव ${M?.houseInLagna||1}) और ${g?.lordHindi||"सक्रिय"} अंतर्दशा (भाव ${E?.houseInLagna||10}) के साथ गोचर गुरु आपकी चंद्र राशि से ${C?.houseFromNatalMoon||5}वें (लग्न से ${C?.houseFromNatalLagna||5}वें) और शनि चंद्र से ${F?.houseFromNatalMoon||10}वें (लग्न से ${F?.houseFromNatalLagna||10}वें) भाव में हैं। अगले 6–12 महीनों में ${N||R?"नई जिम्मेदारियां, पदोन्नति या व्यवसाय विस्तार के स्पष्ट अवसर बनेंगे; आपकी कार्यक्षमता की सराहना होगी।":"निरंतर परिश्रम और धैर्य से नींव मजबूत होगी; जल्दबाजी में नौकरी या बड़ा साझेदारी परिवर्तन टालना समझदारी होगी।"}`,action:v?"सलाह: नए प्रोजेक्ट या कौशल उन्नयन की शुरुआत करने के लिए यह 6–12 माह अत्यंत अनुकूल हैं।":"सलाह: वर्तमान कार्यस्थल पर गुणवत्ता व अनुशासन बढ़ाएं; कागजी अनुबंध ध्यानपूर्वक पढ़ें।"},{title:"2. धन-संपत्ति एवं निवेश (Finance & Wealth)",icon:"◆",tone:v&&H?"सुदृढ़ धनागमन एवं बचत योग":v||N?"संतुलित आय व क्रमिक वृद्धि":"बजट अनुशासन व सुरक्षित निवेश काल",color:v?t.emerald:t.saffronDeep,outlook:`आपकी कुंडली के धन भाव (SAV ${ft(e,2)} बिंदु) व लाभ भाव (SAV ${ft(e,11)} बिंदु) पर सक्रिय ${g?.lordHindi||""} अंतर्दशा व गुरु गोचर (${C?.currentRashiNameHi||""}) का सीधा प्रभाव है। ${v?"अटके हुए धन की प्राप्ति, आय के नए स्रोत और परिवार में शुभ निवेश के सुंदर संकेत बन रहे हैं।":"आय नियमित रहेगी, परंतु आकस्मिक घरेलू या व्यावसायिक व्यय बढ़ सकते हैं; सट्टेबाजी या उच्च जोखिम वाले निवेश से दूरी रखें।"}`,action:"सलाह: मासिक आय का कम से कम 20% सुरक्षित बचत में रखें और किसी को बिना लिखित सुरक्षा बड़ा कर्ज न दें।"},{title:"3. स्वास्थ्य एवं मानसिक ऊर्जा (Health & Vitality)",icon:"◆",tone:b?.sadeSatiPhase&&b.sadeSatiPhase!=="NONE"?"दिनचर्या व विश्राम पर विशेष ध्यान":"संतुलित ऊर्जा एवं उत्साह",color:b?.sadeSatiPhase&&b.sadeSatiPhase!=="NONE"?t.crimson:t.emerald,outlook:`शनि गोचर (${F?.currentRashiNameHi||""}, चंद्र से ${F?.houseFromNatalMoon||1}वां भाव — ${b?.sadeSatiLabelHi||"सामान्य"}) तथा जन्म नाड़ी (${e.panchang.nadi}) के अनुसार अगले 6–12 महीनों में ${H&&!M?.isDebilitated?"आपका मनोबल और शारीरिक स्फूर्ति अच्छी बनी रहेगी; पुरानी थकान से राहत मिलेगी।":"कार्यभार के कारण तनाव, नींद की कमी या पाचन/जोड़ों की थकान महसूस हो सकती है, जिसे नियमित व्यायाम से आसानी से नियंत्रित किया जा सकता है।"}`,action:"सलाह: प्रतिदिन 20 मिनट प्राणायाम/टहलना, पर्याप्त जल सेवन और समय पर रात्रि भोजन को अनिवार्य नियम बनाएं।"},{title:"4. परिवार एवं दांपत्य सुख (Family & Relationships)",icon:"◆",tone:v||k==="venus"||k==="jupiter"?"मधुर सामंजस्य व मांगलिक योग":"संवाद व धैर्य से मधुरता",color:v||k==="venus"||k==="jupiter"?t.emerald:t.saffronDeep,outlook:`देवगुरु बृहस्पति का ${C?.houseFromNatalLagna||5}वें लग्न भाव में गोचर तथा ${u?.lordHindi||""}–${g?.lordHindi||""} दशा अवधि परिवार में ${v||k==="venus"||k==="jupiter"?"आपसी स्नेह, शुभ उत्सव, तीर्थयात्रा और जीवनसाथी के साथ बेहतर तालमेल के योग बना रही है।":"व्यस्तता के कारण संवाद की कमी ला सकती है; छोटी बातों को तूल न दें और परिवार के साथ गुणवत्तापूर्ण समय बिताएं।"}`,action:"सलाह: सप्ताह में एक दिन परिवार के साथ शांत संवाद व सात्विक पूजन करें — इससे घर का वातावरण सकारात्मक रहेगा।"}];return{sectionCode:"DJ1",sectionTag:"वर्तमान समय विश्लेषण (दशा + गोचर)",html:`
    ${r("डिजिटल ज्योतिषाचार्य : वर्तमान समय का सटीक विश्लेषण",c,i)}
    ${d("DJ1","वर्तमान समय का सटीक विश्लेषण — सक्रिय दशा + लाइव गुरु/शनि गोचर समन्वय",`आकलन तिथि: ${b?.computedAtDateHi||"आज"}`)}

    <div class="book-card" style="background: ${t.cosmicNavy}; color: ${t.warmIvory}; border: 1.8px solid ${t.templeGold}; border-radius: 10px; padding: 9px 13px; margin-bottom: 10px; page-break-inside: avoid;">
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; font-size: 8px; text-align: center;">
        <div style="background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.45); border-radius: 7px; padding: 6px;">
          <div style="color:#FCD34D; font-weight:700;">सक्रिय महादशा</div>
          <div style="font-size: 10px; font-weight: 900; margin-top: 2px;">${o(u?.lordHindi||"—")}</div>
          <div style="color:#CBD5E1; font-size:7.2px; white-space:nowrap;">${o(u?.endDateHi||"")} तक</div>
        </div>
        <div style="background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.45); border-radius: 7px; padding: 6px;">
          <div style="color:#FCD34D; font-weight:700;">सक्रिय अंतर्दशा</div>
          <div style="font-size: 10px; font-weight: 900; margin-top: 2px;">${o(g?.lordHindi||"—")}</div>
          <div style="color:#CBD5E1; font-size:7.2px; white-space:nowrap;">${o(g?.endDateHi||"")} तक</div>
        </div>
        <div style="background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.45); border-radius: 7px; padding: 6px;">
          <div style="color:#FCD34D; font-weight:700;">लाइव गुरु गोचर</div>
          <div style="font-size: 9.5px; font-weight: 900; margin-top: 2px;">${o(C?.currentRashiNameHi||"—")}</div>
          <div style="color:#6EE7B7; font-size:7.2px;">चंद्र ${C?.houseFromNatalMoon||"-"}वां • लग्न ${C?.houseFromNatalLagna||"-"}वां</div>
        </div>
        <div style="background: rgba(255,255,255,0.08); border: 1px solid rgba(212,175,55,0.45); border-radius: 7px; padding: 6px;">
          <div style="color:#FCD34D; font-weight:700;">लाइव शनि गोचर</div>
          <div style="font-size: 9.5px; font-weight: 900; margin-top: 2px;">${o(F?.currentRashiNameHi||"—")}</div>
          <div style="color:#FDE68A; font-size:7.2px;">चंद्र ${F?.houseFromNatalMoon||"-"}वां • लग्न ${F?.houseFromNatalLagna||"-"}वां</div>
        </div>
      </div>
      <div style="margin-top: 7px; font-size: 8.1px; color: #E2E8F0; line-height: 1.48; text-align: center;">
        <b>द्वि-गोचर सक्रियता:</b> ${o(b?.doubleTransitSummaryHi||"गुरु एवं शनि का संयुक्त गोचर जीवन के प्रमुख लक्ष्यों को दिशा दे रहा है।")}
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 9px;">
      ${L.map(D=>`
          <div class="book-card" style="background: ${t.pureIvory}; border: 1.4px solid ${t.templeGold}; border-left: 4.5px solid ${D.color}; border-radius: 9px; padding: 9px 12px; page-break-inside: avoid;">
            <div style="display: table; width: 100%; margin-bottom: 4px;">
              <div style="display: table-cell; font-size: 9.8px; font-weight: 900; color: ${t.cosmicNavy};">${D.icon} ${o(D.title)}</div>
              <div style="display: table-cell; text-align: right; font-size: 8px; font-weight: 800; color: ${D.color}; white-space: nowrap;">${o(D.tone)}</div>
            </div>
            <div style="font-size: 8.4px; color: ${t.inkPrimary}; line-height: 1.54;">${o(D.outlook)}</div>
            <div style="margin-top: 5px; padding: 4px 8px; background: ${t.warmIvory}; border-radius: 5px; font-size: 8px; font-weight: 800; color: ${t.saffronDeep}; line-height: 1.45;">
              ${o(D.action)}
            </div>
          </div>`).join("")}
    </div>
  `}}function qe(e,l){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:d,personHeader:c,appLogo:i}=l,p=e.lagnaChart?.[0]?.rashiNumber||e.panchang.lagnaNumber||1,s={};for(const J of e.planets)typeof J.rashiNumber=="number"&&J.rashiNumber>=1&&J.rashiNumber<=12?s[J.id]=(J.rashiNumber-p+12)%12+1:typeof J.houseInLagna=="number"&&J.houseInLagna>=1&&J.houseInLagna<=12&&(s[J.id]=J.houseInLagna);const h=(J,xt)=>s[J]??_(e,J)?.houseInLagna??xt,b=et(p,10),u=et(p,7),g=et(p,6),w=et(p,2),k=et(p,11),M=et(p,4),E=et(p,5),T=et(p,9),x=et(p,12),F=et(p,8),C=et(p,1),N=_(e,b),R=_(e,u);_(e,g),_(e,w),_(e,k);const v=_(e,M);_(e,E);const H=_(e,T),L=_(e,x);_(e,F);const D=_(e,C),P=_(e,"mercury"),V=_(e,"saturn");_(e,"venus"),_(e,"jupiter"),_(e,"mars");const q=_(e,"rahu"),Z=_(e,"moon"),f=h(b,10),j=h(u,7),z=h(g,6),B=h(w,2),O=h(k,11),I=h(M,4),ot=h(E,5),mt=h(T,9),kt=h(x,12),X=h(F,8),dt=h(C,1),nt=h("mercury",1),it=h("saturn",1),rt=h("venus",7),Y=h("jupiter",5),Bt=h("mars",1),Rt=h("rahu",1),Ct=h("moon",1),Nt=(te(e,"mercury")>=1?2:0)+([1,2,7,10,11].includes(j)?2:0)+(ft(e,7)>=28?1:0)+(P&&[1,2,7,10,11].includes(nt)?2:0),pt=(te(e,"saturn")>=1?2:0)+([1,6,10,11].includes(z)?2:0)+(ft(e,6)>=28?1:0)+(V&&[1,6,10,11].includes(it)?2:0),Ht=Nt>pt+1?"स्वतंत्र व्यापार, परामर्श या उद्यमिता में विशेष सफलता":pt>Nt+1?"उच्च सेवा, कॉर्पोरेट/प्रशासनिक नौकरी व विशेषज्ञ पद अधिक अनुकूल":"नौकरी के साथ अनुभव लेकर आगे स्वतंत्र कार्य/व्यवसाय — दोनों में श्रेष्ठ संतुलन",ct=ft(e,2),zt=ft(e,11),Wt=ct>=28&&zt>=28?"अत्यंत सुदृढ़ धन संचय एवं बहु-स्रोत आय योग":zt>=28?"नियमित अच्छी आमदनी — व्यवस्थित बचत से स्थायी समृद्धि":"अनुशासित वित्तीय योजना व दीर्घकालिक निवेश से स्थिर संपत्ति निर्माण",Mt=ft(e,4),Lt=e.phase1Astronomy?.shodashavarga.find(J=>J.spec.id==="D4")?.ascendantRashiNameHi||le[$e(p,4)-1],Et=Mt>=28||v&&[1,4,5,9,10,11].includes(v.houseInLagna),at=e.deepAnalysis?.navamshaAndCareerDepth.d9Lagna||e.navamsaChart[0]?.rashiName||"",Ft=e.doshaAnalysis.manglik.isManglik?"कुंडली में मंगल प्रभाव होने से विवाह पूर्व अष्टकूट व मंगल मिलान अवश्य कराएं।":"कुंडली मांगलिक बाधा से मुक्त/परिहार युक्त है, जो वैवाहिक सामंजस्य के लिए शुभ संकेत है।",bt=e.phase1Astronomy?.shodashavarga.find(J=>J.spec.id==="D7"),lt=e.phase1Astronomy?.shodashavarga.find(J=>J.spec.id==="D24"),It=ft(e,5),n=[H&&[9,12].includes(H.houseInLagna),L&&[1,9,10,12].includes(L.houseInLagna),q&&[1,4,7,9,10,12].includes(q.houseInLagna),Z&&[7,9,12].includes(Z.houseInLagna)].filter(Boolean).length,m=n>=2?"विदेश यात्रा, विदेशी कंपनी/आय या जन्मस्थान से दूर बड़ी सफलता के प्रबल योग":n===1?"कार्य या तीर्थ हेतु विदेश/दूरस्थ यात्राओं के अच्छे अवसर":"स्वदेश अथवा अपने गृह-क्षेत्र में ही अधिक स्थिर और सम्मानजनक उन्नति के योग",A=e.panchang.nadi.includes("आदि")?"वात प्रकृति (आदि नाड़ी) — जोड़ों, गैस, अनिद्रा व त्वचा की नमी का ध्यान रखें":e.panchang.nadi.includes("मध्य")?"पित्त प्रकृति (मध्य नाड़ी) — एसिडिटी, अधिक गर्मी, रक्तचाप व नेत्र विश्राम का ध्यान रखें":"कफ प्रकृति (अन्त्य नाड़ी) — सर्दी-जुकाम, साइनस, श्वसन व वजन संतुलन का ध्यान रखें",y=Date.now(),$=e.phase1Astronomy?.spaceTime.utcEpochMs||y-(e.input.ageYears||25)*365.2425*864e5,S=e.phase2Jyotish?.vimshottari;let W="आगामी शुभ त्रिकोण/योगकारक दशा काल",K="आपकी कुंडली के शुभ ग्रहों की आगामी दशा में करियर, धन और प्रतिष्ठा का उत्कर्ष होगा।";if(S){let J=-999,xt=null;const qt=$t=>{const yt=At(p,$t),st=_(e,$t),Kt=te(e,$t);let St=yt==="yogakaraka"?40:yt==="lagna"?32:yt==="trikona"?30:yt==="kendra"?20:yt==="dusthana"?-15:8;return st?.isExalted?St+=20:st?.dignity.includes("स्वगृही")?St+=15:st?.isDebilitated&&(St-=15),st&&[1,4,5,9,10,11].includes(st.houseInLagna)&&(St+=10),St+=Math.round((Kt-1)*15),St};for(const $t of S.mahadashas){if($t.endUtcMs<y)continue;const yt=qt($t.lordId);for(const st of $t.antardashas){if(st.endUtcMs<y||(st.startUtcMs-$)/(365.2425*864e5)>82)continue;const Kt=yt*.6+qt(st.lordId)*.4;if(Kt>J){J=Kt;const St=Math.max(0,Number(((st.startUtcMs-$)/(365.2425*864e5)).toFixed(1))),He=Math.max(St,Number(((st.endUtcMs-$)/(365.2425*864e5)).toFixed(1)));xt={title:`${$t.lordHindi} महादशा – ${st.lordHindi} अंतर्दशा`,startHi:st.startDateHi,endHi:st.endDateHi,ageStart:St,ageEnd:He,reason:`इस काल में महादशा स्वामी ${$t.lordHindi} एवं अंतर्दशा स्वामी ${st.lordHindi} आपकी कुंडली के शुभ भावों को संयुक्त रूप से सक्रिय करेंगे`}}}}xt&&(W=`${xt.title} (${xt.startHi} → ${xt.endHi} • आयु ${xt.ageStart}–${xt.ageEnd} वर्ष)`,K=`${xt.reason}। यह अवधि आपके जीवन में बड़ा पद, स्थायी संपत्ति, वित्तीय उछाल और सामाजिक सम्मान दिलाने वाला प्रमुख स्वर्णिम चरण सिद्ध होगी।`)}const ht=g===C?`लग्नेश ${tt[C]} (भाव ${dt})`:`षष्ठेश ${tt[g]} (भाव ${z})`,Tt=(()=>{const J=[`लग्नेश ${tt[C]} (${D?.dignity||"संतुलित"}, भाव ${dt})`];return g!==C&&J.push(`षष्ठेश ${tt[g]} (भाव ${z})`),F!==C&&F!==g&&J.push(`अष्टमेश ${tt[F]} (भाव ${X})`),J.join(", ")})(),ut=[{qNo:1,question:"नौकरी बेहतर है या स्वयं का व्यापार (Job vs Business)?",badge:Ht,answer:`दशमेश ${tt[b]} (भाव ${f}, ${N?.dignity||"संतुलित"}), सप्तमेश ${tt[u]} (भाव ${j}), ${ht} तथा बुध/शनि के षड्बल तुलना से स्पष्ट है कि आपके लिए "${Ht}" सर्वाधिक लाभकारी रहेगा। दशमांश (D-10 लग्न: ${e.deepAnalysis?.navamshaAndCareerDepth.d10Lagna||e.panchang.lagnaName}) भी कर्म-क्षेत्र में निरंतर प्रतिष्ठा व नेतृत्व की पुष्टि करता है।`},{qNo:2,question:"धन संचय, आय और आर्थिक स्थिरता कैसी रहेगी?",badge:`धन भाव SAV: ${ct} • लाभ भाव SAV: ${zt}`,answer:`आपकी कुंडली में द्वितीय (धन) भाव में ${ct} अष्टकवर्ग बिंदु व धनेश ${tt[w]} (भाव ${B}) तथा एकादश (लाभ) भाव में ${zt} बिंदु व लाभेश ${tt[k]} (भाव ${O}) स्थित हैं। निष्कर्ष: ${Wt}। आय बढ़ने के साथ व्यवस्थित बचत व स्थायी संपत्ति में निवेश आपको आर्थिक रूप से पूर्ण सुरक्षित बनाएगा।`},{qNo:3,question:"अपना घर (अचल संपत्ति) और वाहन सुख कैसा मिलेगा?",badge:`चतुर्थ भाव SAV: ${Mt} • D-4 लग्न: ${Lt}`,answer:`चतुर्थ (सुख-भवन) भाव में ${Mt} बिंदु, चतुर्थेश ${tt[M]} (भाव ${I}), भूमि कारक मंगल (भाव ${Bt}) व वाहन कारक शुक्र (भाव ${rt}) तथा चतुर्थांश (D-4 लग्न: ${Lt}) के अनुसार ${Et?"स्वयं के सुंदर आवास, भूखंड और उत्तम वाहन सुख के प्रबल योग हैं। चतुर्थेश/शुक्र की दशा में संपत्ति निर्माण विशेष रूप से सफल होगा।":"परिश्रम और सुव्यवस्थित बचत के बल पर जीवन के मध्य चरण में स्थायी मकान व वाहन सुख अवश्य प्राप्त होगा; संपत्ति क्रय में कागजी जांच पूर्ण रखें।"}`},{qNo:4,question:"विवाह, जीवनसाथी का स्वभाव और दांपत्य सुख कैसा रहेगा?",badge:`सप्तमेश: ${tt[u]} • D-9 लग्न: ${at.split(" ")[0]||""}`,answer:`सप्तम भाव के स्वामी ${tt[u]} (भाव ${j}, ${R?.dignity||""}), विवाह कारक शुक्र (भाव ${rt}) व गुरु (भाव ${Y}) और नवांश कुंडली (D-9 लग्न: ${at}) से संकेत मिलता है कि जीवनसाथी समझदार, सहयोगी एवं परिवार-प्रेमी होंगे। ${Ft}`},{qNo:5,question:"संतान सुख और उच्च शिक्षा की स्थिति कैसी रहेगी?",badge:`पंचम भाव SAV: ${It} • D-7: ${bt?.ascendantRashiNameHi||"शुभ"} • D-24: ${lt?.ascendantRashiNameHi||"शुभ"}`,answer:`पंचम भाव के स्वामी ${tt[E]} (भाव ${ot}, SAV ${It} बिंदु), संतान-ज्ञान कारक देवगुरु बृहस्पति (भाव ${Y}), सप्तांश (D-7 लग्न: ${bt?.ascendantRashiNameHi||"शुभ"}) व चतुर्विंशांश (D-24 लग्न: ${lt?.ascendantRashiNameHi||"शुभ"}) के समन्वय से आपकी ग्रहणशीलता, व्यावहारिक विद्या और संतान-संस्कार अत्यंत सकारात्मक रहेंगे।`},{qNo:6,question:"क्या विदेश यात्रा, विदेशी आय या दूर स्थान में बसने का योग है?",badge:n>=2?"प्रबल विदेश / दूरस्थ योग":n===1?"आंशिक यात्रा योग":"स्वदेश प्रधान उन्नति",answer:`नवमेश ${tt[T]} (भाव ${mt}), द्वादशेश ${tt[x]} (भाव ${kt}), राहु (भाव ${Rt}) तथा चंद्रमा (भाव ${Ct}) की स्थिति स्पष्ट करती है: "${m}"। राहु या द्वादशेश/नवमेश की अंतर्दशा में दूरस्थ संपर्क व ऑनलाइन/वैश्विक मंच से विशेष लाभ मिलेगा।`},{qNo:7,question:"स्वास्थ्य की दृष्टि से किन बातों का विशेष ध्यान रखें?",badge:`${e.panchang.nadi} • लग्नेश भाव ${dt}`,answer:`आपकी जन्म नाड़ी (${e.panchang.nadi}) के अनुसार: ${A}। ${Tt} बताते हैं कि नियमित योग, तनाव-नियंत्रण और मौसमी खानपान अनुशासन से आप दीर्घायु व स्वस्थ रहेंगे।`},{qNo:8,question:'मेरे जीवन का "स्वर्णिम काल (Golden Period)" कब आएगा?',badge:"दशा-बल आधारित सर्वोत्तम चरण",answer:`आपकी विंशोत्तरी दशा, ग्रहों के षड्बल और योगकारक/त्रिकोण स्वामित्व के समग्र विश्लेषण के अनुसार आपका प्रमुख स्वर्णिम काल है: ${W}। ${K}`}],_t=(J,xt,qt,$t)=>({sectionCode:J,sectionTag:xt,html:`
      ${r(`डिजिटल ज्योतिषाचार्य : 8 बड़े सवालों के सीधे जवाब (${qt})`,c,i)}
      ${d(J,`आपके जीवन के 8 बड़े सवालों के सीधे, सरल जवाब (${qt})`,"जटिल शब्दावली से मुक्त स्पष्ट मार्गदर्शन")}
      <div style="display: flex; flex-direction: column; gap: 11px; margin-top: 4px;">
        ${$t.map(yt=>`
            <div class="book-card" style="background: ${t.pureIvory}; border: 1.5px solid ${t.templeGold}; border-left: 4.5px solid ${t.saffron}; border-radius: 10px; padding: 10px 13px; page-break-inside: avoid;">
              <div style="display: table; width: 100%; border-bottom: 1px dashed ${t.borderMuted}; padding-bottom: 5px; margin-bottom: 6px;">
                <div style="display: table-cell; vertical-align: middle; font-size: 10px; font-weight: 900; color: ${t.cosmicNavy}; padding-right: 8px;">
                  प्रश्न ${yt.qNo}. ${o(yt.question)}
                </div>
                <div style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;">
                  <span style="display: inline-block; background: ${t.emeraldSoft}; color: #065F46; border: 1px solid #34D399; border-radius: 999px; padding: 2.5px 9px; font-size: 7.4px; font-weight: 800; line-height: 1.25;">${o(yt.badge)}</span>
                </div>
              </div>
              <div style="font-size: 8.6px; color: ${t.inkPrimary}; line-height: 1.58;">
                <b style="color:${t.saffronDeep};">सीधा उत्तर:</b> ${o(yt.answer)}
              </div>
            </div>`).join("")}
      </div>
    `});return[_t("DJ2","8 बड़े सवाल (प्रश्न 1–4)","भाग 1/2 : प्रश्न 1 से 4",ut.slice(0,4)),_t("DJ3","8 बड़े सवाल (प्रश्न 5–8)","भाग 2/2 : प्रश्न 5 से 8",ut.slice(4,8))]}function Oe(e,l){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:d,personHeader:c,appLogo:i}=l,p=Date.now(),s=new Date(p).getFullYear(),h=e.panchang.lagnaNumber||1,b=e.panchang.moonRashiNumber||1,u=e.phase2Jyotish?.vimshottari,g=e.phase2Jyotish?.liveGochar,w={1:"आत्मचिंतन, स्वास्थ्य नियम और दीर्घकालिक दिशा तय करने का समय बनता है",2:"धन-संचय, वाणी प्रभाव और परिवार में मांगलिक कार्यों के सुंदर योग बनते हैं",3:"नए संपर्क, छोटी यात्राओं और स्वप्रयास से कार्य विस्तार का योग बनता है",4:"गृह-सुख, वाहन/संपत्ति योजना और पारिवारिक स्थिरता पर ध्यान केंद्रित रहता है",5:"विद्या, संतान सुख, सृजनशील सफलता और विवेकपूर्ण निवेश में विशेष लाभ मिलता है",6:"प्रतिस्पर्धा में विजय, सेवा-अनुशासन और ऋण/विवाद समाधान के अवसर बनते हैं",7:"दांपत्य सौहार्द, व्यापारिक साझेदारी और सामाजिक प्रतिष्ठा में स्पष्ट वृद्धि होती है",8:"गहन शोध, आध्यात्मिक परिपक्वता और आर्थिक निर्णयों में सतर्कता की अपेक्षा रहती है",9:"भाग्योदय, वरिष्ठों का आशीर्वाद, तीर्थयात्रा और बड़े अवसरों की प्राप्ति होती है",10:"कर्म-क्षेत्र में पदोन्नति, नई जिम्मेदारी और व्यावसायिक पहचान सुदृढ़ होती है",11:"बहु-स्रोत आय, रुके धन की प्राप्ति और महत्वाकांक्षाओं की पूर्ति का प्रबल योग बनता है",12:"विदेश/बाहरी संपर्क, दान-पुण्य और व्यय के सुनियोजित प्रबंधन पर बल रहता है"},k={1:"जन्म-शनि (साढ़ेसाती मध्य) होने से स्वास्थ्य, धैर्य और समय-प्रबंधन को सर्वोच्च प्राथमिकता दें",2:"साढ़ेसाती उत्तरार्ध में वाणी-संयम, सुरक्षित बचत और पारिवारिक संवाद से स्थायी लाभ उठाएं",3:"तृतीय भाव के परम शुभ शनि गोचर का लाभ उठाकर साहसी विस्तार, नया प्रोजेक्ट व नेटवर्किंग आगे बढ़ाएं",4:"चतुर्थ ढैय्या में माता/गृह-संपत्ति व कार्यस्थल के कागजात की पूरी जांच के बाद ही बड़ा निर्णय लें",5:"पंचम शनि में सट्टेबाजी टालकर कौशल उन्नयन, शोध और संतान/शिक्षा योजना को सुव्यवस्थित करें",6:"षष्ठ भाव के अत्यंत शुभ शनि गोचर में करियर-लक्ष्य, प्रतिस्पर्धा व पुराने ऋण समाप्ति पर जोर दें",7:"सप्तम शनि में व्यापारिक साझेदारी व वैवाहिक संवाद में पारदर्शिता और लिखित स्पष्टता बनाए रखें",8:"अष्टम ढैय्या में जोखिम भरे निवेश व उधार से दूर रहें तथा नियमित योग-साधना को नियम बनाएं",9:"नवम शनि में दीर्घकालिक लक्ष्य, उच्च प्रशिक्षण व धर्मसम्मत कर्म से भाग्योदय की नींव मजबूत करें",10:"दशम शनि में कड़ी मेहनत, अनुशासन और प्रशासनिक कौशल से स्थायी पद-प्रतिष्ठा अर्जित करें",11:"एकादश भाव के श्रेष्ठ लाभकारी शनि गोचर में संपत्ति क्रय, आय विस्तार और बड़े निवेश साकार करें",12:"साढ़ेसाती प्रथम चरण में अनावश्यक व्यय पर नियंत्रण रखें और विदेश/ऑनलाइन अवसरों की योजना बनाएं"},M={sun:"नेतृत्व, राजकीय/प्रशासनिक कार्य व आत्मसम्मान",moon:"मानसिक शांति, जनसंपर्क, गृह-सुख व रचनात्मकता",mars:"पराक्रम, तकनीकी दक्षता, भूमि-संपत्ति व ऊर्जा",mercury:"व्यापार, संवाद, लेखन, वित्त व विश्लेषणात्मक कौशल",jupiter:"ज्ञान, धन-वृद्धि, संतान/शिक्षा व शुभ मांगलिक उन्नति",venus:"सुख-सुविधा, कला, वाहन-ऐश्वर्य व दांपत्य/साझेदारी सौहार्द",saturn:"दीर्घकालिक करियर निर्माण, अनुशासन, सेवा व स्थायी संपत्ति",rahu:"नवीन तकनीक, दूरस्थ/विदेशी संपर्क व तीव्र महत्वाकांक्षा",ketu:"गहन शोध, विशेषज्ञता, आध्यात्मिक एकाग्रता व सूक्ष्म विवेक"},E=(v,H)=>{const L=Zt(h,v),D=M[v]||"कर्म एवं व्यक्तिगत विकास";if(v==="rahu"||v==="ketu")return{houseClause:`${_(e,v)?.houseInLagna||1}वें भाव स्थित ${H} अंतर्दशा (${D})`,natureTone:v==="rahu"?"अप्रत्याशित अवसर, नवाचार और बाहरी नेटवर्क को सक्रिय करती है":"गहन एकाग्रता, शोध और अनावश्यक उलझनों से मुक्ति दिलाती है",actionFocus:v==="rahu"?"आधुनिक तकनीक व दूरस्थ संपर्क का लाभ लें, पर भ्रामक सौदों से बचें":"विशेषज्ञ कौशल निखारें और शांत विवेक से निर्णय लें"};const P=At(h,v),V=L.some(Z=>Z===2||Z===7)&&!L.includes(1)&&!L.some(Z=>Z===5||Z===9),q=L.length>0?`भाव ${L.join("/")}`:"प्रमुख भाव";return P==="yogakaraka"?{houseClause:`योगकारक ${H} अंतर्दशा (${q} स्वामी — ${D})`,natureTone:"राजयोगकारी उन्नति, पदोन्नति और स्थायी समृद्धि का मार्ग खोलती है",actionFocus:"इस उच्च फलदायी चरण में करियर विस्तार, संपत्ति या बड़े लक्ष्य प्राथमिकता से साधें"}:P==="lagna"?{houseClause:`लग्नेश ${H} अंतर्दशा (${q} स्वामी — ${D})`,natureTone:"व्यक्तिगत पहचान, आत्मविश्वास और स्वास्थ्य-स्फूर्ति को सीधे बल देती है",actionFocus:"स्वयं के नेतृत्व, ब्रांड/प्रतिष्ठा निर्माण और महत्वपूर्ण पहल को आगे बढ़ाएं"}:P==="trikona"?{houseClause:`त्रिकोणेश ${H} अंतर्दशा (${q} स्वामी — ${D})`,natureTone:"भाग्य-सहयोग, विद्या/संतान सुख और सृजनशील समृद्धि प्रदान करती है",actionFocus:"शिक्षा, सृजनशील निवेश और शुभ मांगलिक योजनाओं को गति दें"}:P==="dusthana"?{houseClause:`दुःस्थान स्वामी ${H} अंतर्दशा (${q} — ${D})`,natureTone:"सामान्य से अधिक परिश्रम, प्रतिस्पर्धा या बाहरी बदलाव के बाद परिपक्व लाभ देती है",actionFocus:"कर्ज/विवाद व आवेगी बदलाव से बचें; अनुशासित दिनचर्या और व्यय नियंत्रण रखें"}:V?{houseClause:`धन/साझेदारी (${q}) स्वामी ${H} अंतर्दशा (${D})`,natureTone:"आर्थिक लेन-देन व साझेदारी में सक्रियता के साथ स्वास्थ्य सजगता की मांग करती है",actionFocus:"वित्तीय अनुबंध स्पष्ट रखें, कुटुम्ब सौहार्द बढ़ाएं और नियमित स्वास्थ्य जांच कराएं"}:P==="kendra"?{houseClause:`केंद्रेश ${H} अंतर्दशा (${q} स्वामी — ${D})`,natureTone:"कार्यक्षेत्र, गृह-सुख और व्यावहारिक उत्तरदायित्वों को सुदृढ़ बनाती है",actionFocus:"व्यावसायिक ढांचे को मजबूत करें और निरंतर कर्म से स्थायी परिणाम पाएं"}:{houseClause:`उपचय/लाभ (${q}) स्वामी ${H} अंतर्दशा (${D})`,natureTone:"निरंतर प्रयास से आय, पराक्रम और व्यावहारिक नेटवर्क में क्रमिक वृद्धि करती है",actionFocus:"लगातार कौशल अभ्यास, नेटवर्किंग और अनुशासित बचत पर ध्यान केंद्रित करें"}},T=Array.from({length:5},(v,H)=>{const L=s+H,D=H===0,P=D?p:Date.UTC(L,5,15,6,30,0);let V="मुख्य",q="सक्रिय",Z="jupiter",f="mercury";if(u)if(D)V=u.activeMahadasha.lordHindi,q=u.activeAntardasha.lordHindi,Z=u.activeMahadasha.lordId,f=u.activeAntardasha.lordId;else{const at=u.mahadashas.find(bt=>P>=bt.startUtcMs&&P<bt.endUtcMs)||u.activeMahadasha,Ft=at.antardashas.find(bt=>P>=bt.startUtcMs&&P<bt.endUtcMs)||at.antardashas[0];V=at.lordHindi,q=Ft.lordHindi,Z=at.lordId,f=Ft.lordId}const j=D?g?.grahaRows.find(at=>at.id==="jupiter"):void 0,z=D?g?.grahaRows.find(at=>at.id==="saturn"):void 0,B=j&&z?null:ze(P),O=j?j.currentRashiNumber:B.grahas.jupiter.signNumber,I=z?z.currentRashiNumber:B.grahas.saturn.signNumber,ot=j?j.houseFromNatalMoon:(O-b+12)%12+1,mt=z?z.houseFromNatalMoon:(I-b+12)%12+1,kt=[2,5,7,9,11].includes(ot),X=[3,6,11].includes(mt),dt=[1,2,4,8,12].includes(mt),nt=At(h,Z),it=At(h,f);let rt=3;nt==="yogakaraka"||nt==="lagna"||nt==="trikona"?rt+=.65:nt==="dusthana"&&(rt-=.55),it==="yogakaraka"||it==="lagna"||it==="trikona"?rt+=.55:it==="dusthana"&&(rt-=.45),kt&&(rt+=.7),X&&(rt+=.45),dt&&(rt-=.45);const Y=Math.min(5,Math.max(2,Math.round(rt))),Bt=Y>=4?"#059669":Y===3?"#D97706":"#C2410C",Rt=`${"★".repeat(Y)}${"☆".repeat(5-Y)}`,Ct=Array.from({length:5},(at,Ft)=>{const bt=Ft<Y,lt=8+Ft*17,It=[`${lt},1.6`,`${(lt+1.6).toFixed(1)},5.8`,`${(lt+6.1).toFixed(1)},6.0`,`${(lt+2.6).toFixed(1)},8.8`,`${(lt+3.8).toFixed(1)},13.2`,`${lt},10.7`,`${(lt-3.8).toFixed(1)},13.2`,`${(lt-2.6).toFixed(1)},8.8`,`${(lt-6.1).toFixed(1)},6.0`,`${(lt-1.6).toFixed(1)},5.8`].join(" ");return bt?`<polygon points="${It}" fill="${Bt}" stroke="${Bt}" stroke-width="0.6" stroke-linejoin="round" />`:`<polygon points="${It}" fill="#FFFDF8" stroke="#64748B" stroke-width="1.35" stroke-linejoin="round" />`}).join(""),Nt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 16" width="84" height="16" role="img" aria-label="${Rt}" style="display:inline-block; vertical-align:middle; width:84px; height:16px;">${Ct}</svg>`,pt=le[O-1],Ht=le[I-1],ct=E(f,q),zt=w[ot]||"संतुलित प्रगति व स्थिरता बनती है",Wt=k[mt]||"धैर्यपूर्वक कर्म व अनुशासन बनाए रखें",Mt=D?`वर्तमान सक्रिय ${V} महादशा में ${ct.houseClause} ${ct.natureTone}।`:`वर्ष ${L} में ${V} महादशा के अंतर्गत ${ct.houseClause} ${ct.natureTone}।`,Lt=`गोचर गुरु (${pt}, चंद्र से ${ot}वां) के प्रभाव से ${zt}।`,Et=`कार्य-योजना: ${Wt}; साथ ही ${ct.actionFocus}।`;return{year:L,dashaKey:`${Z}-${f}`,dashaLabel:`${V} – ${q}`,jupRashiHi:pt,jupFromMoon:ot,satRashiHi:Ht,satFromMoon:mt,jupFavorable:kt,satFavorable:X,transitNote:`गुरु: ${pt} (${ot}) • शनि: ${Ht} (${mt})`,stars:Y,starHtml:Nt,yearLead:Mt,transitClause:Lt,actionClause:Et,summary:`${Mt} ${Lt} ${Et}`}}),x=new Map,F=new Set,C=T.map(v=>{const H=x.get(v.dashaKey)||0;x.set(v.dashaKey,H+1);let L=v.actionClause;if(H>0||F.has(L)){const D=[`कार्य-योजना: वर्ष ${v.year} में गोचर गुरु के ${v.jupRashiHi} (${v.jupFromMoon}वां भाव) परिवर्तन के अनुरूप ${v.jupFavorable?"विस्तार, नए अनुबंध व दीर्घकालिक संपत्ति/करियर निवेश को प्राथमिकता दें":"नए जोखिम टालकर कौशल उन्नयन, वित्तीय समेकन और वर्तमान दायित्वों की गुणवत्ता बढ़ाएं"} तथा शनि (${v.satRashiHi}, ${v.satFromMoon}वां भाव) हेतु नियमित अनुशासन रखें।`,`कार्य-योजना: ${v.dashaLabel} के इस द्वितीय चरण (${v.year}) में पूर्व वर्ष की नींव को परिणाम में बदलें — गोचर गुरु (${v.jupRashiHi}, ${v.jupFromMoon}वां) व शनि (${v.satRashiHi}, ${v.satFromMoon}वां) के समन्वय से ${v.satFavorable?"टीम नेतृत्व, आय-स्रोत विविधीकरण व लक्षित बचत पर ध्यान दें":"खर्च-नियंत्रण, स्वास्थ्य अनुशासन और प्रमुख निर्णयों में वरिष्ठ सलाह को प्राथमिकता दें"}।`,`कार्य-योजना: वर्ष ${v.year} में ${v.jupRashiHi} के गुरु (${v.jupFromMoon}वां भाव) व ${v.satRashiHi} के शनि (${v.satFromMoon}वां भाव) की गति के अनुसार अधूरे लक्ष्यों को पूर्ण करें, पारिवारिक तालमेल बढ़ाएं और दीर्घकालिक सुरक्षा कोष सुदृढ़ करें।`];L=D[(H-1+v.jupFromMoon)%D.length]}return F.add(L),{...v,summary:`${v.yearLead} ${v.transitClause} ${L}`}}),N=`<span class="pj-h2c-no-lift" style="display:inline; font-family:'Noto Sans Symbols','Noto Sans Symbols 2','DejaVu Sans','Segoe UI Symbol','Arial Unicode MS',sans-serif; color:#D97706; font-weight:900;">★</span>`,R=`
    ${r(`डिजिटल ज्योतिषाचार्य : 5-वर्षीय वार्षिक रोडमैप (${s}–${s+4})`,c,i)}
    ${d("DJ4",`आने वाले 5 वर्षों का वार्षिक रोडमैप (${s} से ${s+4})`,"विंशोत्तरी अंतर्दशा + गुरु/शनि गोचर आधारित")}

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
        ${C.map((v,H)=>`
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
      <div style="font-weight: 900; color: ${t.cosmicNavy}; font-size: 9.4px; margin-bottom: 5px;">
        <span class="pj-h2c-no-lift" style="font-family:'Noto Sans Symbols','Noto Sans Symbols 2','DejaVu Sans','Segoe UI Symbol','Arial Unicode MS',sans-serif; color:${t.saffronDeep};">✦</span> 5-वर्षीय रोडमैप का सही उपयोग कैसे करें?
      </div>
      <p style="margin: 0; padding: 0; line-height: 1.58;">• <b><span style="white-space:nowrap;">4${N}</span> या <span style="white-space:nowrap;">5${N}</span> वाले वर्ष (विस्तार काल):</b> नया व्यवसाय, संपत्ति क्रय, विवाह, पदोन्नति या बड़ा निवेश इन वर्षों में प्राथमिकता से करें।</p>
      <p style="margin: 3.5px 0 0 0; padding: 0; line-height: 1.58;">• <b><span style="white-space:nowrap;">3${N}</span> वाले वर्ष (निर्माण काल):</b> शिक्षा, कौशल उन्नयन, टीम निर्माण और स्थिर बचत पर ध्यान केंद्रित करें।</p>
      <p style="margin: 3.5px 0 0 0; padding: 0; line-height: 1.58;">• <b><span style="white-space:nowrap;">2${N}</span> वाले वर्ष (संरक्षण काल):</b> किसी से विवाद या जोखिम भरे ऋण से दूर रहें, स्वास्थ्य व आध्यात्मिक साधना को मजबूत बनाएं।</p>
    </div>
  `;return{sectionCode:"DJ4",sectionTag:`5-वर्षीय रोडमैप (${s}–${s+4})`,html:R}}function Je(e,l){const{esc:o,buildBookPageHeader:r,buildSectionTitleBar:d,personHeader:c,appLogo:i}=l,p=e.panchang.lagnaNumber||1,s=et(p,1),h=et(p,5),b=et(p,9),u=[],g=e.shadbalaBhava?.planets||[],w=new Set,k=[{id:s,role:"जीवन रत्न (लग्नेश — प्रथम भाव)",isLagna:!0},{id:h,role:"विद्या / बुद्धि रत्न (पंचमेश — पंचम भाव)",isLagna:!1},{id:b,role:"भाग्य रत्न (नवमेश — नवम भाव)",isLagna:!1}];for(const x of k){if(w.has(x.id))continue;const F=ye[x.id];if(!F)continue;const C=Zt(p,x.id),N=C.filter(B=>[6,8,12].includes(B));if(!x.isLagna&&C.every(B=>[6,8,12].includes(B)))continue;w.add(x.id);const R=_(e,x.id),v=g.find(B=>B.id===x.id),H=v?Math.round((v.strengthRatio||v.totalRupas/Math.max(1,v.requiredRupas))*100):null,L=!!R?.isCombust,D=!!R?.isDebilitated,P=H!==null&&H>105&&!L&&!D,V=L||D||H!==null&&H<=105,q=[];L&&q.push(`जन्म कुंडली में ${F.planetHi} सूर्य से अस्त हैं${H!==null?` (षड्बल: ${H}%)`:""} — बलवर्धन हेतु रत्न धारण एवं बीज मंत्र जप विशेष लाभप्रद है`),D&&q.push(`जन्म कुंडली में ${F.planetHi} नीचस्थ हैं — रत्न धारण से पूर्व 3 दिन परीक्षण करें अथवा बीज मंत्र जप व सात्विक दान से बल संवर्धन करें`),P?q.push(`षड्बल में पहले से पूर्णतः बली (${H}% — आवश्यक न्यूनतम से अधिक, अ-अस्त व अ-नीचस्थ) होने के कारण ${F.gemHi} रत्न धारण अनावश्यक है; इसके स्थान पर ${F.planetHi} के मंत्र जप, इष्ट उपासना एवं सात्विक दान को प्राथमिकता देना शास्त्रसम्मत है`):!L&&!D&&H!==null&&q.push(`वर्तमान षड्बल ${H}% होने से शुभ फल वृद्धि हेतु विधिवत अभिमंत्रित ${F.gemHi} धारण करना सहायक रहेगा`),N.length>0&&!x.isLagna&&q.push(`भाव ${N.join("/")} का सह-स्वामित्व होने से पहले 3 दिन परीक्षण करें`);const Z=L||D?`प्राथमिक रत्न / बलवर्धन (${L?"अस्त ग्रह":"नीचस्थ"}${H!==null?` • षड्बल ${H}%`:""})`:V?`अनुशंसित रत्न${H!==null?` • षड्बल ${H}%`:""}`:P?`धारण अनावश्यक • षड्बल बली (${H}%) — मंत्र जप व दान श्रेष्ठ`:"शुभ त्रिकोण रत्न",f=P?"#9A3412":"#065F46",j=P?"#FFF7ED":"#ECFDF5",z=L?0:D?1:V?2:P?4:3;u.push({roleLabel:x.role,spec:F,shadbalaPct:H,needsStrengthening:V,isWellFortified:P,priorityBadgeHi:Z,priorityBadgeColor:f,priorityBadgeBg:j,cautionNote:q.length>0?q.join(" • "):void 0,sortRank:z})}u.sort((x,F)=>x.sortRank-F.sortRank);const M=[6,8,12],E=[],T=new Set;for(const x of M){const F=et(p,x);if(T.has(F)||F===s||w.has(F))continue;const C=ye[F];if(!C)continue;T.add(F);const N=Zt(p,F).filter(R=>[6,8,12].includes(R));E.push({planetHi:C.planetHi,dusthanaHousesLabel:N.map(R=>`${R}वां भाव`).join(" व "),gemHi:C.gemHi,warningHi:C.avoidWarnHi})}return{sectionCode:"DJ5",sectionTag:"रत्न व उपाय व्यावहारिक विधि",html:`
    ${r("डिजिटल ज्योतिषाचार्य : रत्न एवं उपाय — पूर्ण व्यावहारिक विधि",c,i)}
    ${d("DJ5a",`शुभ त्रिकोण रत्न एवं षड्बल आधारित चयन (${e.panchang.lagnaName} लग्न)`,"षड्बल, अस्त/नीच एवं त्रिकोण स्वामित्व पर आधारित")}

    <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 10px;">
      ${u.map((x,F)=>`
          <div class="book-card" style="background: ${t.pureIvory}; border: 1.4px solid ${t.templeGold}; border-left: 4.5px solid ${x.needsStrengthening?"#059669":"#D97706"}; border-radius: 9px; padding: 7.5px 11px; page-break-inside: avoid;">
            <div style="display: table; width: 100%; border-bottom: 1px solid ${t.borderMuted}; padding-bottom: 4px; margin-bottom: 5px;">
              <div style="display: table-cell; font-size: 9.2px; font-weight: 900; color: ${x.isWellFortified?"#9A3412":t.cosmicNavy}; vertical-align: middle;">
                ${x.isWellFortified?`${F+1}. धारण अनावश्यक (${o(x.roleLabel)} — षड्बल ${x.shadbalaPct??""}% बली) <span style="font-size:7.6px; font-weight:700; color:${t.inkMuted};">[संदर्भित रत्न: ${o(x.spec.gemHi)}]</span>`:`${F+1}. ${o(x.spec.gemHi)} — <span style="color:${t.saffronDeep};">${o(x.roleLabel)}</span>`}
              </div>
              <div style="display: table-cell; text-align: right; vertical-align: middle; white-space: nowrap;">
                <span style="display: inline-block; background: ${x.priorityBadgeBg}; border: 1px solid ${x.priorityBadgeColor}; color: ${x.priorityBadgeColor}; border-radius: 4px; padding: 1.5px 6px; font-size: 7.1px; font-weight: 800;">${o(x.priorityBadgeHi)}</span>
              </div>
            </div>
            ${x.isWellFortified?`<div style="font-size: 7.9px; line-height: 1.46; color: #9A3412; background: #FFF7ED; border: 1px solid #FDBA74; border-radius: 5px; padding: 4.5px 8px;">
                    <b>• धारण विधि:</b> लागू नहीं (ग्रह षड्बल में पहले से अति बली होने के कारण रत्न धारण वर्जित/अनावश्यक है)
                  </div>`:`<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3.5px 12px; font-size: 7.9px; line-height: 1.44; color: ${t.inkPrimary};">
                    <div><b>• वजन (रत्ती) व उपरत्न:</b> ${o(x.spec.rattiHi)} • उपरत्न: ${o(x.spec.uparatnaHi)}</div>
                    <div><b>• धातु एवं उंगली:</b> ${o(x.spec.metalHi)} में ${o(x.spec.fingerHi)}</div>
                    <div><b>• शुभ वार व समय:</b> ${o(x.spec.dayHi)} • ${o(x.spec.timingHi)}</div>
                    <div><b>• शुद्धिकरण विधि:</b> ${o(x.spec.purificationHi)}</div>
                  </div>`}
            <div style="margin-top: 4.5px; padding: 4.5px 8px; background: ${t.emeraldSoft}; border: 1px solid #A7F3D0; border-radius: 6px; font-size: 8.1px; color: #065F46; font-weight: 700; line-height: 1.6; overflow: visible;">
              ${x.isWellFortified?"सप्तवार/दैनिक जप मंत्र (108 बार जप)":"प्राण-प्रतिष्ठा मंत्र (108 बार जप)"}: <span class="book-beej-mantra" style="font-weight: 700; color: #065F46;">${o(Pt[x.spec.planetId]||x.spec.mantraHi)}</span>
            </div>
            ${x.cautionNote?`<div style="margin-top: 3.5px; font-size: 7.4px; color: ${x.needsStrengthening?"#065F46":t.saffronDeep}; font-weight: 700; line-height: 1.42;">शास्त्रीय विवेचन: ${o(x.cautionNote)}</div>`:""}
          </div>`).join("")}
    </div>

    ${d("DJ5b","किस रत्न से बचें? (वर्जित रत्न एवं सावधानी — Contraindications)","6वें, 8वें व 12वें भाव स्वामियों के रत्न")}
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
        ${E.length>0?E.map((x,F)=>`
                  <tr style="background:${F%2===0?"#FEF2F2":"#FFF7ED"}; page-break-inside: avoid;">
                    <td style="font-weight:800; color:${t.crimson};">${o(x.planetHi)}</td>
                    <td style="font-weight:700; color:${t.cosmicNavy};">${o(x.dusthanaHousesLabel)}</td>
                    <td style="font-weight:800; color:${t.crimson};">${o(x.gemHi)}</td>
                    <td style="line-height: 1.46;">${o(x.warningHi)}</td>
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
  `}}const G="'Noto Sans Devanagari', 'Nirmala UI', 'Mangal', 'Kohinoor Devanagari', system-ui, -apple-system, sans-serif";function gt(e){return Re(String(e??"").replace(/\$([^$]+)\$/g,"$1").replace(/\\\(([^)]+)\\\)/g,"$1").replace(/\\\[([^\]]+)\\\]/g,"$1").replace(/\^?\{\\circ\}|\^\\circ|\\circ|\\degree|\\deg\b/g,"°").replace(/\^?\{\\prime\\prime\}|\\prime\\prime|\\second\b/g,'"').replace(/\^?\{\\prime\}|\\prime/g,"'").replace(/\\cdot/g,"·").replace(/\\times/g,"×").replace(/(\d{1,3})\s*°\s*(\d{1,2})\s*['′]\s*(\d{1,2})\s*["″]/g,`$1° $2' $3"`))}function a(e){return gt(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}const Vt="display: inline-flex; align-items: center; justify-content: center; line-height: 1.15; padding-top: 4px; padding-bottom: 4px; vertical-align: middle; box-sizing: border-box; text-align: center;",Gt="display: inline-block; line-height: 1.15;",Ve=Dt.websiteDisplay.replace(/\s+/g,"");function ee(e=t.saffronDeep){return`<span style="white-space: nowrap; display: inline-block; letter-spacing: 0; font-family: monospace; font-weight: 800; color: ${e};">${a(Ve)}</span>`}function Ut(e,l){const o=new Map,r=new Map;for(const d of l){const c=be({id:d.id,shortHindi:d.shortHindi,isRetrograde:d.isRetrograde,isCombust:d.isCombust});d.shortHindi&&o.set(d.shortHindi.trim(),c),d.hindiName&&r.set(d.hindiName.trim(),c)}return e.map(d=>({...d,planets:(d.planets||[]).map(c=>{const i=(c.shortHindi||"").replace(/[\*^]/g,"").trim(),p=r.get((c.hindiName||"").trim())||o.get(i)||c.chartLabel||i;return{...c,shortHindi:i||c.shortHindi,chartLabel:p}})}))}function _e(e,l){const o=l?.find(d=>d.id==="sun")?.siderealLon,r=e.map(d=>({houseNumber:d.houseNumber,rashiNumber:d.rashiNumber,rashiName:d.rashiNameHi,bhavaTitle:`भाव ${d.houseNumber}`,planets:d.planets.map(c=>({shortHindi:c.shortHindi,chartLabel:be({id:c.id,shortHindi:c.shortHindi,isRetrograde:c.isRetrograde,isCombust:c.isCombust},o),degInt:c.degInt,hindiName:c.hindiName,degree:c.fullDMS,fullDegreeDMS:c.fullDMS,statusBadge:"madhyam"}))}));return l?Ut(r,l):r}function Ke(e,l,o,r=!1){const d={1:{rx:50,ry:43.2,px:50,py:28.4,maxPerLine:2,maxWidthU:25.5,maxHeightU:15.2},2:{rx:25,ry:21.2,px:25,py:9.8,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},3:{rx:21.8,ry:25.5,px:11.4,py:25.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},4:{rx:43.2,ry:50,px:23.8,py:50,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},5:{rx:21.8,ry:74.5,px:11.4,py:74.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},6:{rx:25,ry:78.8,px:25,py:90.2,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},7:{rx:50,ry:56.8,px:50,py:73.8,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},8:{rx:75,ry:78.8,px:75,py:90.2,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},9:{rx:78.2,ry:74.5,px:88.6,py:74.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},10:{rx:56.8,ry:50,px:76.2,py:50,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},11:{rx:78.2,ry:25.5,px:88.6,py:25.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},12:{rx:75,ry:21.2,px:75,py:9.8,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11}},c=r?Number(Math.min(.68,1.5/Math.max(150,l)*100).toFixed(2)):0,i=e.map(p=>{const s=d[p.houseNumber];if(!s)return"";const h=p.planets||[],b=h.length>=3,u=s.isSide?h.length>=5?2:1:h.length>=5?3:b?2:s.maxPerLine,g=h.map(D=>{const P=(D.chartLabel||D.shortHindi||"").trim(),V=String(D.degInt??0).padStart(2,"0");return/\d$/.test(P)?P:`${P}${V}`}),w=[];for(let D=0;D<g.length;D+=u)w.push(g.slice(D,D+u).join(" "));const k=Math.max(1,...w.map(D=>Array.from(D).length)),M=s.isSide?w.length>=4?2:w.length>=3?2.2:2.45:s.isOuterTri?w.length>=2?2.25:2.6:b?2.4:2.85,E=Math.max(r?1.35:1.5,M-c),T=r?.82:.9,x=r?.74:.68,F=r?1.14:1.24,C=s.maxWidthU*T/Math.max(4,k*x),N=s.maxHeightU/Math.max(1,w.length*F),R=Number(Math.max(r?1.18:1.5,Math.min(E,C,N)).toFixed(2)),v=Number((R*(r?1.07:1.16)).toFixed(2)),H=w.map((D,P)=>{const V=(P-(w.length-1)/2)*v;return`<text x="${s.px}" y="${(s.py+V).toFixed(2)}" dy="-0.05em" text-anchor="middle" dominant-baseline="central" fill="${t.cosmicNavy}" font-size="${R}" font-weight="700" font-family="${G}">${a(D)}</text>`}).join(""),L=p.houseNumber===1?`<text x="50" y="11.4" dy="-0.05em" text-anchor="middle" dominant-baseline="central" fill="${t.saffronDeep}" font-size="2.8" font-weight="800" font-family="${G}">${typeof o=="number"?`लग्न ${String(o).padStart(2,"0")}°`:"लग्न"}</text>`:"";return`
        <text x="${s.rx}" y="${s.ry}" text-anchor="middle" dominant-baseline="central" fill="${t.saffron}" font-size="3.15" font-weight="800" font-family="${G}">${p.rashiNumber}</text>
        ${L}
        ${H}
      `}).join("");return`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${l}" height="${l}" style="width:${l}px;height:${l}px;display:block;margin:0 auto;overflow:visible;">
      <rect x="1.5" y="1.5" width="97" height="97" rx="2.5" fill="${t.warmIvory}" stroke="${t.templeGold}" stroke-width="1.4" />
      <rect x="3.2" y="3.2" width="93.6" height="93.6" rx="1.2" fill="none" stroke="${t.saffron}" stroke-opacity="0.38" stroke-width="0.45" />
      <line x1="1.5" y1="1.5" x2="98.5" y2="98.5" stroke="${t.templeGoldDark}" stroke-width="0.8" />
      <line x1="98.5" y1="1.5" x2="1.5" y2="98.5" stroke="${t.templeGoldDark}" stroke-width="0.8" />
      <polygon points="50,1.5 98.5,50 50,98.5 1.5,50" fill="none" stroke="${t.templeGoldDark}" stroke-width="0.9" />
      <text x="50" y="50.4" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.templeGold}" fill-opacity="0.22" font-size="7" font-weight="800" font-family="${G}">ॐ</text>
      ${i}
    </svg>
  `}function Ye(e,l,o,r){const d={};e.forEach(h=>{d[h.rashiNumber]=h});const c=[{rashi:12,label:"12 मीन",col:0,row:0},{rashi:1,label:"1 मेष",col:1,row:0},{rashi:2,label:"2 वृष",col:2,row:0},{rashi:3,label:"3 मि",col:3,row:0},{rashi:4,label:"4 कर्क",col:3,row:1},{rashi:5,label:"5 सिंह",col:3,row:2},{rashi:6,label:"6 कन्या",col:3,row:3},{rashi:7,label:"7 तुला",col:2,row:3},{rashi:8,label:"8 वृश्चि",col:1,row:3},{rashi:9,label:"9 धनु",col:0,row:3},{rashi:10,label:"10 मकर",col:0,row:2},{rashi:11,label:"11 कुंभ",col:0,row:1}],i=24,p=2,s=c.map(h=>{const b=p+h.col*i,u=p+h.row*i,g=d[h.rashi],w=g?.houseNumber===1,k=(g?.planets||[]).map(T=>T.chartLabel||T.shortHindi),M=[];for(let T=0;T<k.length;T+=2)M.push(k.slice(T,T+2).join(" "));const E=M.map((T,x)=>{const F=u+12+(x-(M.length-1)/2)*3.6;return`<text x="${b+i/2}" y="${F.toFixed(1)}" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.cosmicNavy}" font-size="3.2" font-weight="800" font-family="${G}">${a(T)}</text>`}).join("");return`
        <rect x="${b}" y="${u}" width="${i}" height="${i}" fill="${w?"#FFF3E0":t.warmIvory}" stroke="${t.templeGoldDark}" stroke-width="0.68" />
        <text x="${b+1.6}" y="${u+3.4}" dy="-0.06em" dominant-baseline="central" fill="${t.saffronDeep}" font-size="2.6" font-weight="700" font-family="${G}">${a(h.label)}</text>
        ${w?`<text x="${b+i-1.5}" y="${u+3.4}" dy="-0.06em" text-anchor="end" dominant-baseline="central" fill="${t.emerald}" font-size="2.5" font-weight="800" font-family="${G}">${typeof r=="number"?`लग्न ${r}°`:"लग्न"}</text>`:""}
        ${E}
        <text x="${b+i-1.5}" y="${u+i-2.2}" dy="-0.04em" text-anchor="end" dominant-baseline="central" fill="${t.inkMuted}" font-size="2.35" font-family="'Noto Sans Devanagari', sans-serif">भा.${g?.houseNumber||""}</text>
      `}).join("");return`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${l}" height="${l}" style="width:${l}px;height:${l}px;display:block;margin:0 auto;">
      <rect x="1" y="1" width="98" height="98" rx="2" fill="${t.pureIvory}" stroke="${t.templeGold}" stroke-width="1.25" />
      <rect x="${p+i}" y="${p+i}" width="${i*2}" height="${i*2}" fill="${t.templeGoldSoft}" stroke="${t.templeGold}" stroke-width="0.7" />
      <text x="50" y="44.2" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.saffron}" font-size="8" font-weight="800">ॐ</text>
      <text x="50" y="54.0" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.cosmicNavy}" font-size="3.3" font-weight="800" font-family="${G}">${a(o)}</text>
      <text x="50" y="60.2" dy="-0.06em" text-anchor="middle" dominant-baseline="central" fill="${t.inkMuted}" font-size="2.5" font-family="${G}">दक्षिण भारतीय चक्र</text>
      ${s}
    </svg>
  `}function se(e,l,o,r,d,c){const i=Math.min(c,r/2,d/2);e.beginPath(),e.moveTo(l+i,o),e.lineTo(l+r-i,o),e.quadraticCurveTo(l+r,o,l+r,o+i),e.lineTo(l+r,o+d-i),e.quadraticCurveTo(l+r,o+d,l+r-i,o+d),e.lineTo(l+i,o+d),e.quadraticCurveTo(l,o+d,l,o+d-i),e.lineTo(l,o+i),e.quadraticCurveTo(l,o,l+i,o),e.closePath()}function vt(e,l,o,r){const d=e.textBaseline;e.textBaseline="alphabetic";const c=e.measureText(l),i=c.actualBoundingBoxAscent,p=c.actualBoundingBoxDescent;Number.isFinite(i)&&Number.isFinite(p)&&i>0?e.fillText(l,o,r+(i-p)/2):(e.textBaseline="middle",e.fillText(l,o,r)),e.textBaseline=d}function Xe(e,l,o,r=!1){if(typeof document>"u")return"";try{const d=Math.max(240,Math.round(l*3)),c=d,i=d/100,p=document.createElement("canvas");p.width=d,p.height=c;const s=p.getContext("2d");if(!s)return"";s.fillStyle=t.warmIvory,s.fillRect(0,0,d,c),se(s,1.5*i,1.5*i,97*i,97*i,2.5*i),s.fillStyle=t.warmIvory,s.fill(),s.lineWidth=1.4*i,s.strokeStyle=t.templeGold,s.stroke(),se(s,3.2*i,3.2*i,93.6*i,93.6*i,1.2*i),s.lineWidth=.45*i,s.strokeStyle="rgba(255, 111, 0, 0.38)",s.stroke(),s.beginPath(),s.moveTo(1.5*i,1.5*i),s.lineTo(98.5*i,98.5*i),s.moveTo(98.5*i,1.5*i),s.lineTo(1.5*i,98.5*i),s.lineWidth=.85*i,s.strokeStyle=t.templeGoldDark,s.stroke(),s.beginPath(),s.moveTo(50*i,1.5*i),s.lineTo(98.5*i,50*i),s.lineTo(50*i,98.5*i),s.lineTo(1.5*i,50*i),s.closePath(),s.lineWidth=.95*i,s.strokeStyle=t.templeGoldDark,s.stroke(),s.textAlign="center",s.fillStyle="rgba(212, 175, 55, 0.22)",s.font=`800 ${(7*i).toFixed(1)}px ${G}`,vt(s,"ॐ",50*i,50.2*i);const h={1:{rx:50,ry:43.2,px:50,py:28.4,maxPerLine:2,maxWidthU:25.5,maxHeightU:15.2},2:{rx:25,ry:21.2,px:25,py:9.8,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},3:{rx:21.8,ry:25.5,px:11.4,py:25.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},4:{rx:43.2,ry:50,px:23.8,py:50,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},5:{rx:21.8,ry:74.5,px:11.4,py:74.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},6:{rx:25,ry:78.8,px:25,py:90.2,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},7:{rx:50,ry:56.8,px:50,py:73.8,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},8:{rx:75,ry:78.8,px:75,py:90.2,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11},9:{rx:78.2,ry:74.5,px:88.6,py:74.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},10:{rx:56.8,ry:50,px:76.2,py:50,maxPerLine:2,maxWidthU:25.5,maxHeightU:16},11:{rx:78.2,ry:25.5,px:88.6,py:25.5,maxPerLine:1,isSide:!0,maxWidthU:13.8,maxHeightU:15.8},12:{rx:75,ry:21.2,px:75,py:9.8,maxPerLine:2,isOuterTri:!0,maxWidthU:21.5,maxHeightU:11}};for(const u of e){const g=h[u.houseNumber];if(!g)continue;if(s.fillStyle=t.saffron,s.font=`800 ${(3.15*i).toFixed(1)}px ${G}`,vt(s,String(u.rashiNumber),g.rx*i,g.ry*i),u.houseNumber===1){s.fillStyle=t.saffronDeep,s.font=`800 ${(2.8*i).toFixed(1)}px ${G}`;const L=typeof o=="number"?`लग्न ${String(o).padStart(2,"0")}°`:"लग्न";vt(s,L,50*i,11.4*i)}const w=u.planets||[];if(w.length===0)continue;const k=w.length>=3,M=g.isSide?w.length>=5?2:1:w.length>=5?3:k?2:g.maxPerLine,E=w.map(L=>{const D=(L.chartLabel||L.shortHindi||"").trim(),P=String(L.degInt??0).padStart(2,"0");return/\d$/.test(D)?D:`${D}${P}`}),T=[];for(let L=0;L<E.length;L+=M)T.push(E.slice(L,L+M).join(" "));const x=r?Number(Math.min(.82,1.8/Math.max(145,l)*100).toFixed(2)):0,F=g.isSide?T.length>=4?1.85:T.length>=3?2.05:2.35:g.isOuterTri?T.length>=2?2.1:2.45:k?2.3:2.8;let C=Math.max(r?1.25:1.5,F-x);const N=g.maxHeightU/Math.max(1,T.length*(r?1.22:1.24));C=Number(Math.min(C,N).toFixed(2)),s.fillStyle=t.cosmicNavy;const R=g.maxWidthU*i*(r?g.isSide||g.isOuterTri?.72:.78:.9),v=r?1.05:1.45;for(;C>v&&(s.font=`700 ${(C*i).toFixed(1)}px ${G}`,!(Math.max(...T.map(L=>s.measureText(gt(L)).width))<=R));)C=Number((C-.08).toFixed(2));const H=C*(r?1.1:1.16);s.font=`700 ${(C*i).toFixed(1)}px ${G}`,T.forEach((L,D)=>{const P=(D-(T.length-1)/2)*H;vt(s,gt(L),g.px*i,(g.py+P)*i)})}const b=p.toDataURL("image/png");return p.width=0,p.height=0,b.startsWith("data:image/png;base64,")?b:""}catch{return""}}function Qe(e,l,o,r){if(typeof document>"u")return"";try{const d=Math.max(240,Math.round(l*3)),c=d,i=d/100,p=document.createElement("canvas");p.width=d,p.height=c;const s=p.getContext("2d");if(!s)return"";s.fillStyle=t.pureIvory,s.fillRect(0,0,d,c),se(s,1*i,1*i,98*i,98*i,2*i),s.fillStyle=t.pureIvory,s.fill(),s.lineWidth=1.25*i,s.strokeStyle=t.templeGold,s.stroke();const h=24,b=2;s.fillStyle=t.templeGoldSoft,s.fillRect((b+h)*i,(b+h)*i,h*2*i,h*2*i),s.lineWidth=.7*i,s.strokeStyle=t.templeGold,s.strokeRect((b+h)*i,(b+h)*i,h*2*i,h*2*i),s.textAlign="center",s.fillStyle=t.saffron,s.font=`800 ${(8*i).toFixed(1)}px ${G}`,vt(s,"ॐ",50*i,44.2*i),s.fillStyle=t.cosmicNavy,s.font=`800 ${(3.2*i).toFixed(1)}px ${G}`,vt(s,gt(o),50*i,54*i),s.fillStyle=t.inkMuted,s.font=`600 ${(2.5*i).toFixed(1)}px ${G}`,vt(s,"दक्षिण भारतीय चक्र",50*i,60.2*i);const u={};e.forEach(k=>{u[k.rashiNumber]=k});const g=[{rashi:12,label:"12 मीन",col:0,row:0},{rashi:1,label:"1 मेष",col:1,row:0},{rashi:2,label:"2 वृष",col:2,row:0},{rashi:3,label:"3 मि",col:3,row:0},{rashi:4,label:"4 कर्क",col:3,row:1},{rashi:5,label:"5 सिंह",col:3,row:2},{rashi:6,label:"6 कन्या",col:3,row:3},{rashi:7,label:"7 तुला",col:2,row:3},{rashi:8,label:"8 वृश्चि",col:1,row:3},{rashi:9,label:"9 धनु",col:0,row:3},{rashi:10,label:"10 मकर",col:0,row:2},{rashi:11,label:"11 कुंभ",col:0,row:1}];for(const k of g){const M=b+k.col*h,E=b+k.row*h,T=u[k.rashi],x=T?.houseNumber===1;s.fillStyle=x?"#FFF3E0":t.warmIvory,s.fillRect(M*i,E*i,h*i,h*i),s.lineWidth=.68*i,s.strokeStyle=t.templeGoldDark,s.strokeRect(M*i,E*i,h*i,h*i),s.textAlign="left",s.fillStyle=t.saffronDeep,s.font=`700 ${(2.6*i).toFixed(1)}px ${G}`,vt(s,k.label,(M+1.5)*i,(E+3.4)*i),x&&(s.textAlign="right",s.fillStyle=t.emerald,s.font=`800 ${(2.5*i).toFixed(1)}px ${G}`,vt(s,typeof r=="number"?`लग्न ${r}°`:"लग्न",(M+h-1.4)*i,(E+3.4)*i));const F=(T?.planets||[]).map(N=>N.chartLabel||N.shortHindi),C=[];for(let N=0;N<F.length;N+=2)C.push(F.slice(N,N+2).join(" "));s.textAlign="center",s.fillStyle=t.cosmicNavy,s.font=`800 ${(3.2*i).toFixed(1)}px ${G}`,C.forEach((N,R)=>{const v=E+12+(R-(C.length-1)/2)*3.6;vt(s,gt(N),(M+h/2)*i,v*i)}),s.textAlign="right",s.fillStyle=t.inkMuted,s.font=`600 ${(2.35*i).toFixed(1)}px ${G}`,vt(s,`भा.${T?.houseNumber||""}`,(M+h-1.4)*i,(E+h-2.2)*i)}const w=p.toDataURL("image/png");return p.width=0,p.height=0,w.startsWith("data:image/png;base64,")?w:""}catch{return""}}function de(e,l,o,r,d,c,i=!1){if(d&&typeof document<"u"){const p=l==="south"?Qe(e,o,r,c):Xe(e,o,c,i);if(p)return`<img src="${p}" alt="${a(r)}" width="${o}" height="${o}" style="width:${o}px;height:${o}px;display:block;margin:0 auto;" />`}return l==="south"?Ye(e,o,r,c):Ke(e,o,c,i)}function Q(e,l,o){return`
    <div style="display: table; width: 100%; box-sizing: border-box; padding-bottom: 7px; margin-bottom: 10px; border-bottom: 2px solid ${t.templeGold};">
      <div style="display: table-cell; vertical-align: middle; text-align: left; padding-right: 10px;">
        <div style="display: table;">
          <div style="display: table-cell; vertical-align: middle; padding-right: 9px;">
            ${Jt(28,o,1.8)}
          </div>
          <div style="display: table-cell; vertical-align: middle;">
            <div style="display: block; font-size: 10.5px; font-weight: 800; color: ${t.cosmicNavy}; line-height: 1.25;">
              पण्डित जी ऑनलाइन (PANDIT JI ONLINE) • बृहत् वैदिक जन्म पत्रिका
            </div>
            <div style="display: block; font-size: 8px; color: ${t.saffronDeep}; font-weight: 700; margin-top: 2px; line-height: 1.3;">
              ${a(l)}
            </div>
          </div>
        </div>
      </div>
      <div style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;">
        <span class="book-pill" style="${Vt} background: ${t.cosmicNavy}; color: #FDE68A; border: 1.2px solid ${t.templeGold}; font-size: 8.1px; font-weight: 800; padding-left: 11px; padding-right: 11px; border-radius: 999px; white-space: nowrap;">
          <span style="${Gt}">${a(e)}</span>
        </span>
      </div>
    </div>
  `}function U(e,l,o){const r=o&&o.includes("PANDIT JI ONLINE")?" letter-spacing: 0; word-spacing: 3px;":"",d=a(String(l||"").normalize("NFC")).replace(/\(\s*([^()–—-]+?)\s*[–—-]\s*([^()–—-]+?)\s*\)/gu,`<span class="pj-h2c-no-lift" style="display:inline-block; white-space:nowrap; direction:ltr; unicode-bidi:isolate; font-family:${G}; font-weight:700; letter-spacing:0; font-variant-ligatures:normal; color:#FDE68A; margin-left:4px;"><span style="display:inline-block; margin-right:1.5px;">(</span><span style="display:inline-block; letter-spacing:0;">$1</span><span style="display:inline-block; margin:0 3.5px;">–</span><span style="display:inline-block; letter-spacing:0;">$2</span><span style="display:inline-block; margin-left:1.5px;">)</span></span>`);return`
    <div class="book-section-bar pj-h2c-no-lift" style="display: table; width: 100%; box-sizing: border-box; background: linear-gradient(90deg, ${t.cosmicNavy} 0%, #1E293B 100%); border-left: 4.5px solid ${t.saffron}; border-bottom: 1.8px solid ${t.templeGold}; border-radius: 7px; padding: 7px 11px; margin: 8px 0 8px 0; overflow: visible; font-family: ${G};">
      <div class="pj-h2c-no-lift" style="display: table-cell; vertical-align: middle; text-align: left; color: ${t.warmIvory}; font-size: 10.2px; font-weight: 700; line-height: 1.54; padding-right: 8px; overflow: visible; direction: ltr; unicode-bidi: isolate;">
        <span class="pj-h2c-no-lift" style="display: block; line-height: 1.54;"><span style="color: ${t.templeGold}; font-weight: 800; margin-right: 5px;">${a(e)}.</span>${d}</span>
      </div>
      ${o?`<div class="pj-h2c-no-lift" style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;"><span class="book-pill pj-h2c-no-lift" style="${Vt} background: rgba(212, 175, 55, 0.16); border: 1px solid rgba(212, 175, 55, 0.5); color: #FDE68A; font-size: 7.7px; font-weight: 700; padding-left: 9px; padding-right: 9px; border-radius: 999px; white-space: nowrap;${r}"><span style="${Gt}${r}">${a(o)}</span></span></div>`:""}
    </div>
  `}function jt(e){const l=Ce[e],o=l.keyPoints.map(r=>`<span style="display: block; margin-top: 2.5px;"><b style="color: ${t.saffronDeep};">• ${a(r.term.hi)}:</b> ${a(r.meaning.hi)}</span>`).join("");return`
    <div class="book-card" style="background: ${t.saffronSoft}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 7.5px 10px; margin: 8px 0 6px 0; font-size: 8.3px; color: ${t.inkPrimary}; line-height: 1.48;">
      <div style="font-weight: 800; color: ${t.cosmicNavy}; font-size: 8.8px; margin-bottom: 2.5px;">
        ✦ इसे कैसे समझें? — ${a(l.triggerTitle.hi)}
      </div>
      <div>${a(l.whatItShows.hi)}</div>
      ${o}
      <div style="margin-top: 3.5px; color: ${t.emerald}; font-weight: 700;">
        ध्यान दें: ${a(l.practicalTip.hi)}
      </div>
    </div>
  `}function pe(e,l,o){return`
    <div class="book-card" style="background: ${t.saffronSoft}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 7.5px 10px; margin: 8px 0 6px 0; font-size: 8.3px; color: ${t.inkPrimary}; line-height: 1.48;">
      <div style="font-weight: 800; color: ${t.cosmicNavy}; font-size: 8.8px; margin-bottom: 2.5px;">
        ✦ इसे कैसे समझें? — ${a(e)}
      </div>
      <div>${a(l)}</div>
      <div style="margin-top: 3.5px; color: ${t.emerald}; font-weight: 700;">
        व्यावहारिक सुझाव: ${a(o)}
      </div>
    </div>
  `}function ce(e,l,o){const r=Math.max(4,Math.min(100,Math.round(e)));return o?`
    <div style="display: grid; grid-template-columns: minmax(0, 1fr) 62px; align-items: center; gap: 10px; width: 100%; box-sizing: border-box;">
      <div style="width: 100%; min-width: 0; height: 8px; background: #EFE3C6; border-radius: 999px; overflow: hidden; border: 0.8px solid #D9C495; box-sizing: border-box;">
        <div style="width: ${r}%; height: 100%; background: ${l}; border-radius: 999px;"></div>
      </div>
      <span class="pj-h2c-no-lift" style="display: block; width: 62px; white-space: nowrap; font-size: 7.4px; font-weight: 800; line-height: 1.25; font-family: ${G}; font-variant-numeric: tabular-nums; color: ${t.cosmicNavy}; text-align: right; overflow: visible;">${a(o)}</span>
    </div>
  `:`
      <div style="width: 100%; box-sizing: border-box;">
        <div style="width: 100%; height: 8px; background: #EFE3C6; border-radius: 999px; overflow: hidden; border: 0.8px solid #D9C495; box-sizing: border-box;">
          <div style="width: ${r}%; height: 100%; background: ${l}; border-radius: 999px;"></div>
        </div>
      </div>
    `}const he=[{id:"sun",hi:"सूर्य",short:"सू"},{id:"moon",hi:"चंद्र",short:"चं"},{id:"mars",hi:"मंगल",short:"मं"},{id:"mercury",hi:"बुध",short:"बु"},{id:"jupiter",hi:"गुरु",short:"गु"},{id:"venus",hi:"शुक्र",short:"शु"},{id:"saturn",hi:"शनि",short:"श"}],Ze={sun:["moon","mars","jupiter"],moon:["sun","mercury"],mars:["sun","moon","jupiter"],mercury:["sun","venus"],jupiter:["sun","moon","mars"],venus:["mercury","saturn"],saturn:["mercury","venus"]},ti={sun:["venus","saturn"],moon:[],mars:["mercury"],mercury:["moon"],jupiter:["mercury","venus"],venus:["sun","moon"],saturn:["sun","moon","mars"]};function ei(e){const l={},o={सूर्य:"sun",चंद्र:"moon",चन्द्र:"moon",मंगल:"mars",बुध:"mercury",गुरु:"jupiter",बृहस्पति:"jupiter",शुक्र:"venus",शनि:"saturn"};for(const r of e.planets){const d=Object.keys(o).find(c=>r.hindiName.includes(c));d&&(l[o[d]]=r.rashiNumber)}return he.map(r=>{const d=he.map(c=>{if(r.id===c.id)return{label:"स्वयं",color:t.inkMuted,bg:"#F1ECE0"};const i=Ze[r.id].includes(c.id)?1:ti[r.id].includes(c.id)?-1:0,p=l[r.id]||1,s=((l[c.id]||1)-p+12)%12+1,h=[2,3,4,10,11,12].includes(s),b=i+(h?1:-1);return b>=2?{label:"अति मित्र",color:"#065F46",bg:"#D1FAE5"}:b===1?{label:"मित्र",color:"#047857",bg:"#ECFDF5"}:b===0?{label:"सम",color:"#92400E",bg:"#FEF3C7"}:b===-1?{label:"शत्रु",color:"#B45309",bg:"#FFEDD5"}:{label:"अति शत्रु",color:"#991B1B",bg:"#FEE2E2"}});return{grahaHi:r.hi,cells:d}})}function ii(e){const l=e.phase1Astronomy?.spaceTime.year||parseInt((e.input.dob||"1995").slice(0,4),10)||1995,o=e.panchang.moonRashiNumber||1,r=e.planets.find(k=>k.hindiName.includes("शनि"))?.rashiNumber||1,d=(o+10)%12+1,c=o,i=o%12+1,p=k=>Yt[k-1]?.nameHi||String(k),s=29.457/12,h=(d-r+12)%12;let b=Math.round(l+h*s);b-l>27&&(b-=29);const u=[],g=["प्रथम आवर्तन","द्वितीय आवर्तन","तृतीय आवर्तन"],w=[{name:"उदय चरण (प्रथम ढाई वर्ष)",rashi:d,guidance:"व्यय नियंत्रण, नई जिम्मेदारियाँ, यात्राएँ व आधार-निर्माण का समय।"},{name:"शिखर चरण (मध्य ढाई वर्ष)",rashi:c,guidance:"परिश्रम की परीक्षा, आत्म-अनुशासन, धैर्य व मानसिक दृढ़ता का काल।"},{name:"अस्त चरण (अंतिम ढाई वर्ष)",rashi:i,guidance:"धीरे-धीरे राहत, संचित परिश्रम का स्थायी फल व आर्थिक सुधार।"}];for(let k=0;k<3;k++){const M=Math.round(b+k*29.46);w.forEach((E,T)=>{const x=Math.round(M+T*s),F=Math.round(M+(T+1)*s);if(F<l)return;const C=Math.max(l,x),N=Math.max(0,C-l),R=Math.max(N+1,F-l);N>92||u.push({cycleLabel:g[k],phaseLabel:E.name,saturnRashi:`${p(E.rashi)} (${E.rashi})`,approxPeriod:`${C} – ${F}`,ageSpan:`${N}–${R} वर्ष`,guidanceHi:E.guidance})})}return u}const ai={सूर्य:"प्रशासनिक सम्मान, पिता-सहयोग, आत्मविश्वास व पदोन्नति के संकेत।",चंद्र:"मानसिक संतुलन, पारिवारिक सुख, जनसंपर्क एवं यात्रा लाभ।",मंगल:"साहस, भूमि-भवन कार्य, तकनीकी प्रगति व ऊर्जावान निर्णय।",राहु:"नवीन अवसर, तकनीकी/विदेश विस्तार व सतर्क विवेक की आवश्यकता।",गुरु:"ज्ञान-वृद्धि, शुभ मांगलिक कार्य, संतान सुख व आर्थिक स्थिरता।",शनि:"धैर्यपूर्वक कर्म, अनुशासन, दीर्घकालिक स्थायी निर्माण व न्याय।",बुध:"बौद्धिक विकास, व्यवसाय-संवाद, शिक्षा व लेखन-लाभ का काल।",केतु:"आध्यात्मिक साधना, शोध, एकांत चिंतन व गूढ़ ज्ञान की प्राप्ति।",शुक्र:"सुख-सुविधा, कला, वैवाहिक सौहार्द, वाहन एवं समृद्धि के योग।"},oi={सूर्य:"आत्मा, मान-सम्मान, पिता, नेतृत्व क्षमता और राजकीय कार्यों का कारक ग्रह।",चंद्र:"मन, माता, भावनात्मक स्थिरता, जल तत्व, जनसंपर्क और मानसिक सुख का कारक।",मंगल:"साहस, पराक्रम, भूमि-संपत्ति, तकनीकी दक्षता और भ्रातृ-सुख का कारक ग्रह।",बुध:"बुद्धि, वाणी, व्यापार, गणित, संवाद कौशल और तार्किक निर्णय शक्ति का कारक।",गुरु:"ज्ञान, धर्म, संतान, भाग्य, धन-वृद्धि और गुरु-कृपा का परम शुभ कारक ग्रह।",शुक्र:"वैवाहिक सुख, कला, सौंदर्य, वाहन, ऐश्वर्य और रचनात्मक समृद्धि का कारक।",शनि:"कर्म, अनुशासन, आयु, न्याय, सेवा भाव और दीर्घकालिक स्थायी सफलता का कारक।",राहु:"नवीन सोच, आधुनिक तकनीक, विदेश यात्रा, शोध और तीव्र महत्वाकांक्षा का कारक।",केतु:"मोक्ष, वैराग्य, सूक्ष्म अंतर्ज्ञान, आध्यात्मिक उन्नति और मंत्र-साधना का कारक।"},ni=[{graha:"सूर्य",mantra:"ॐ घृणि सूर्याय नमः",daan:"गेहूँ, गुड़, ताम्र पात्र, लाल वस्त्र",day:"रविवार"},{graha:"चंद्र",mantra:"ॐ सों सोमाय नमः",daan:"चावल, दूध, मिश्री, श्वेत वस्त्र",day:"सोमवार"},{graha:"मंगल",mantra:"ॐ अं अंगारकाय नमः",daan:"मसूर दाल, गुड़, लाल फल",day:"मंगलवार"},{graha:"बुध",mantra:"ॐ बुं बुधाय नमः",daan:"हरी मूंग, पालक, हरा वस्त्र, पुस्तकें",day:"बुधवार"},{graha:"गुरु",mantra:"ॐ बृं बृहस्पतये नमः",daan:"चना दाल, हल्दी, पीला वस्त्र, धार्मिक ग्रंथ",day:"गुरुवार"},{graha:"शुक्र",mantra:"ॐ शुं शुक्राय नमः",daan:"दही, चावल, खीर, श्वेत मिष्ठान्न",day:"शुक्रवार"},{graha:"शनि",mantra:"ॐ शं शनैश्चराय नमः",daan:"काले तिल, सरसों तेल, काली उड़द, कंबल",day:"शनिवार"},{graha:"राहु",mantra:"ॐ रां राहवे नमः",daan:"सतनाजा, कंबल, पक्षियों को दाना",day:"बुधवार / शनिवार"},{graha:"केतु",mantra:"ॐ कें केतवे नमः",daan:"तिल, ऊनी वस्त्र, श्वान को भोजन",day:"मंगलवार / शनिवार"}],fe={sun:"सू",moon:"चं",mars:"मं",mercury:"बु",jupiter:"गु",venus:"शु",saturn:"श",rahu:"रा",ketu:"के"};function ve(e){return gt(e||"").replace(/[º˚]/g,"°").replace(/[′’`]/g,"'").replace(/[″”]/g,'"').replace(/\s+/g," ").trim()}function wt(e){let l=gt(String(e??"")).normalize("NFC");if(!l)return"";for(let o=0;o<4;o++){const r=l.replace(/\(([^()]*?)\s*\(([A-Za-z][A-Za-z0-9\s/.-]{1,28})\)([^()]*?)\)/gu,(d,c,i,p)=>`(${`${c.trim()}${p.trim()?` ${p.trim()}`:""}`.trim()})`);if(r===l)break;l=r}for(let o=0;o<3;o++){const r=l.replace(/\(([^()]+?)\s*\(([^()]+?)\)([^()]*?)\)/gu,(d,c,i,p)=>`(${c.trim()} — ${i.trim()}${p.trim()?` ${p.trim()}`:""})`);if(r===l)break;l=r}return l.replace(/\){2,}/g,")").replace(/\({2,}/g,"(").replace(/\(\s*\)/g,"").replace(/\s{2,}/g," ").trim()}function ie(e){return gt(e).normalize("NFC").replace(/ॐ\s*ह्रां\s*ह्रीं\s*ह्रौं\s*सः\s*सूर्याय\s*नमः/g,"ॐ घृणि सूर्याय नमः").replace(/ॐ\s*श्रां\s*श्रीं\s*श्रौं\s*सः\s*च[ंन][्]?द्रमसे\s*नमः/g,"ॐ सों सोमाय नमः").replace(/ॐ\s*क्रां\s*क्रीं\s*क्रौं\s*सः\s*भौमाय\s*नमः/g,"ॐ अं अंगारकाय नमः").replace(/ॐ\s*ब्रां\s*ब्रीं\s*ब्रौं\s*सः\s*बुधाय\s*नमः/g,"ॐ बुं बुधाय नमः").replace(/ॐ\s*ग्रां\s*ग्रीं\s*ग्रौं\s*सः\s*गुरवे\s*नमः/g,"ॐ बृं बृहस्पतये नमः").replace(/ॐ\s*द्रां\s*द्रीं\s*द्रौं\s*सः\s*शुक्राय\s*नमः/g,"ॐ शुं शुक्राय नमः").replace(/ॐ\s*प्रां\s*प्रीं\s*प्रौं\s*सः\s*शनैश्चराय\s*नमः/g,"ॐ शं शनैश्चराय नमः").replace(/ॐ\s*भ्रां\s*भ्रीं\s*भ्रौं\s*सः\s*राहवे\s*नमः/g,"ॐ रां राहवे नमः").replace(/ॐ\s*स्?त्रां\s*स्?त्रीं\s*स्?त्रौं\s*सः\s*केतवे\s*नमः/g,"ॐ कें केतवे नमः").replace(/ॐ\s*स्रां\s*स्रीं\s*स्रौं\s*सः\s*केतवे\s*नमः/g,"ॐ कें केतवे नमः").replace(/ॐ\s*केम्\s*केतवे\s*नमः/g,"ॐ कें केतवे नमः").normalize("NFC")}const ri={जनवरी:1,फरवरी:2,मार्च:3,अप्रैल:4,मई:5,जून:6,जुलाई:7,अगस्त:8,सितंबर:9,सितम्बर:9,अक्टूबर:10,अक्तूबर:10,नवंबर:11,नवम्बर:11,दिसंबर:12,दिसम्बर:12};function we(e){const l=String(e??"").trim(),o=l.match(/^(\d{1,2})\s+([^\s\d]+)\s+(\d{4})$/u);if(o){const d=parseInt(o[1],10),c=ri[o[2]]||1;return parseInt(o[3],10)*1e4+c*100+d}const r=l.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);return r?parseInt(r[1],10)*1e4+parseInt(r[2],10)*100+parseInt(r[3],10):null}function ge(e,l,o,r){let d=String(e??"").normalize("NFC").trim(),c=String(l??"").normalize("NFC").trim();if(typeof o=="number"&&typeof r=="number"&&Number.isFinite(o)&&Number.isFinite(r)&&o>r){const i=d;d=c,c=i}else{const i=we(d),p=we(c);if(i!==null&&p!==null&&i>p){const s=d;d=c,c=s}}return{startLabel:d,endLabel:c}}function ae(e){return a(String(e??"").normalize("NFC")).replace(/(\(\s*\d{1,3}°\s*\d{1,2}'(?:\s*\d{1,2}&quot;)?\s*\)|\b\d{1,3}°\s*\d{1,2}'(?:\s*\d{1,2}&quot;)?)/g,`<span class="pj-h2c-no-lift" style="font-family: 'Segoe UI', 'Liberation Sans', 'Helvetica Neue', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; white-space: nowrap;">$1</span>`).replace(/भाव\s+(\d{1,2})\s+व\s+(\d{1,2})/gu,`<span class="pj-h2c-no-lift" style="display: inline-block; white-space: nowrap; direction: ltr; unicode-bidi: isolate;"><span style="display: inline-block; font-family: ${G}; font-weight: 700;">भाव</span><span style="display: inline-block; margin-left: 2.5px; font-family: 'Segoe UI', 'Liberation Sans', 'Helvetica Neue', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight: 700;">$1</span><span style="display: inline-block; margin: 0 3px; font-family: ${G}; font-weight: 700;">व</span><span style="display: inline-block; font-family: 'Segoe UI', 'Liberation Sans', 'Helvetica Neue', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight: 700;">$2</span></span>`)}function oe(e,l,o,r=!1){const{cleanMode:d,chartStyle:c}=o,i=l.appLogoDataUrl,p=`${e.input.name} • जन्म: ${e.input.formattedDob}, ${e.input.formattedTime} • ${e.input.birthPlace}`,s=e.mahadashas.find(n=>n.isCurrent)||e.mahadashas[0],h=e.phase1Astronomy,b=e.shadbalaBhava,u=e.phase2Jyotish,g=[],w=new Ae(`book|${e.input.dob}|${e.panchang.lagnaNumber}|${e.panchang.moonRashiNumber}`),k={esc:a,buildBookPageHeader:Q,buildSectionTitleBar:U,personHeader:p,appLogo:i},M=Se({nakshatraName:e.panchang.nakshatraName,pada:e.panchang.nakshatraPada,moonSiderealLon:e.planets.find(n=>n.id==="moon")?.siderealLon}),E=Ut(e.lagnaChart,e.planets),T=Ut(e.navamsaChart,e.planets),x=Ut(e.chandraChart,e.planets),F=de(E,c,258,`लग्न (${e.panchang.lagnaName})`,r,e.panchang.lagnaDegInt),C=`
    <div style="width: 100%; height: 100%; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; background: ${t.warmIvory}; border: 3.5px solid ${t.templeGold}; border-radius: 14px; padding: 14px 16px; position: relative; box-shadow: inset 0 0 0 2px #FFFDF8, inset 0 0 0 3.5px rgba(255, 111, 0, 0.35);">
      <!-- Top Cosmic Deep Navy Royal Masthead with Centered Real App Logo -->
      <div style="background: linear-gradient(135deg, ${t.cosmicNavy} 0%, #162440 68%, #2C1608 100%); border: 2px solid ${t.templeGold}; border-radius: 12px; padding: 11px 16px 13px 16px; text-align: center; color: ${t.warmIvory};">
        <div style="display: block; font-size: 10px; font-weight: 800; color: ${t.templeGold}; letter-spacing: 0; line-height: 1.25; padding-top: 2px; padding-bottom: 4px;">
          ॥ श्री गणेशाय नमः ॥ &nbsp;•&nbsp; ॥ सर्वे भवन्तु सुखिनः ॥
        </div>
        <div style="display: table; margin: 7px auto 0 auto;">
          <div style="display: table-cell; vertical-align: middle; padding-right: 14px;">
            ${Jt(58,i,2.8)}
          </div>
          <div style="display: table-cell; vertical-align: middle; text-align: left;">
            <div style="display: block; font-size: 20px; font-weight: 900; color: #FDE68A; letter-spacing: 0; line-height: 1.3; padding-bottom: 2px;">पण्डित जी ऑनलाइन</div>
            <div style="display: block; font-size: 9.2px; font-weight: 800; color: #F8FAFC; letter-spacing: 0; word-spacing: 2px; margin-top: 7px; line-height: 1.35;"><span style="display: inline-block; margin-right: 4px;">PANDIT</span><span style="display: inline-block; margin-right: 4px;">JI</span><span style="display: inline-block; margin-right: 5px;">ONLINE</span>— प्रामाणिक वैदिक ज्योतिष महा-ग्रंथ</div>
          </div>
        </div>
        <div style="margin-top: 10px; text-align: center;">
          <span class="book-pill" style="display: inline-flex; align-items: center; justify-content: center; line-height: 1.15; padding: 4px 16px; vertical-align: middle; box-sizing: border-box; text-align: center; background: rgba(255, 111, 0, 0.24); border: 1.2px solid ${t.templeGold}; color: #FDE68A; font-size: 8.8px; font-weight: 800; border-radius: 999px;">
            <span style="${Gt}">सम्पूर्ण बृहत् जन्म कुंडली पुस्तक • दृक् गणित लाहिड़ी अयनांश</span>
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
        ${F}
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
          <div style="display: block; font-size: 9.2px; font-weight: 800; margin-top: 3px; line-height: 1.32;">${a(e.panchang.nakshatraName)} • चरण ${e.panchang.nakshatraPada} • नामाक्षर: '${a(M.syllableHi)}'</div>
          <div style="display: block; font-size: 7.2px; color: #6EE7B7; margin-top: 2.5px; line-height: 1.25;">स्वामी: ${a(e.panchang.nakshatraLord.split(" (")[0])} (${a(M.syllableEn)})</div>
        </div>
        <div class="book-cover-pillar-card" style="display: flex; flex-direction: column; justify-content: center; background: ${t.cosmicNavy}; color: ${t.warmIvory}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 6.5px 8px; text-align: center; box-sizing: border-box;">
          <div style="display: block; font-size: 7.8px; color: #FCD34D; font-weight: 700; line-height: 1.28;">वर्तमान महादशा</div>
          <div style="display: block; font-size: 11px; font-weight: 800; margin-top: 3px; line-height: 1.28;">${a(s?.planet||"-")}</div>
          <div style="display: block; font-size: 7.6px; color: #6EE7B7; margin-top: 3px; line-height: 1.28;">${a(s?.startYear)}–${a(s?.endYear)}</div>
        </div>
      </div>

      <!-- Cover Bottom Brand Strip + Real QR Code (Zero Overlap) -->
      <div style="background: ${t.templeGoldSoft}; border: 1.6px solid ${t.templeGold}; border-radius: 10px; padding: 9px 13px; display: flex; align-items: center; justify-content: space-between; gap: 12px;">
        <div style="flex: 1; font-size: 8.8px; color: ${t.inkPrimary}; line-height: 1.5;">
          <div style="font-weight: 900; color: ${t.cosmicNavy}; font-size: 10.5px;">
            मार्गदर्शक: ${a(Dt.founderHi)} (वैदिक ज्योतिषाचार्य एवं कर्मकाण्ड विशेषज्ञ)
          </div>
          <div>${a(Dt.locationHi)}</div>
          <div>सम्पर्क / WhatsApp: <b>${a(Dt.phoneDisplay)}</b> &nbsp;|&nbsp; वेबसाइट: ${ee(t.saffronDeep)}</div>
        </div>
        ${l.websiteQrDataUrl?`<div style="background:#FFFFFF; border: 1.6px solid ${t.templeGold}; border-radius: 8px; padding: 4px; text-align:center; flex-shrink:0;">
                 <img src="${l.websiteQrDataUrl}" alt="Pandit Ji Online QR" style="width: 60px; height: 60px; display:block;" />
                 <div style="font-size: 6.8px; font-weight: 800; color: ${t.cosmicNavy}; margin-top: 2px;">स्कैन करें</div>
               </div>`:""}
      </div>
    </div>
  `;g.push({sectionCode:"COVER",sectionTag:"मुख्य आवरण (Cover)",isCover:!0,html:C});const N=(n,m)=>{const A=String(n||"").trim();if(!A)return"—";const y=new RegExp(`(?:\\s*${m})+$`,"u");return`${A.replace(y,"").trim()} ${m}`.trim()},R=[["वार (सूर्योदयात्)",`${e.panchang.vaar} (स्वामी: ${e.panchang.vaarLord})`,"जन्म लग्न",`${e.panchang.lagnaName} (${e.panchang.lagnaDegreeDMS})`],["तिथि एवं पक्ष",`${e.panchang.tithi} • ${e.panchang.paksha}`,"लग्नेश (Lagna Lord)",e.panchang.lagnaLord],["नक्षत्र एवं चरण",`${e.panchang.nakshatraName} (चरण ${e.panchang.nakshatraPada})`,"चंद्र राशि एवं स्वामी",`${e.panchang.moonRashiName} (${e.panchang.moonRashiLord})`],["जन्म नक्षत्रानुसार शुभ नामाक्षर",M.avakahadaDetailLabel,"प्रचलित नाम राशि (प्रवेशित नाम से)",e.panchang.naamRashi],["नक्षत्र स्वामी",e.panchang.nakshatraLord,"सूर्य राशि एवं स्वामी",`${e.panchang.sunRashiName} (${e.panchang.sunRashiLord})`],["योग एवं करण",`${N(e.panchang.yoga,"योग")} • ${N(e.panchang.karana,"करण")}`,"सूर्योदय / सूर्यास्त",h?`${h.birthPanchang.sunriseHi} / ${h.birthPanchang.sunsetHi}`:"स्थानीय सूर्योदय आधारित"],["गण एवं नाड़ी",`${N(e.panchang.gana,"गण")} • ${N(e.panchang.nadi,"नाड़ी")}`,"योनि एवं वर्ण",`${e.panchang.yoni} • ${e.panchang.varna}`],["वश्य एवं तत्व",`${e.panchang.vashya} • ${e.panchang.tatva}`,"पाया (Paya)",e.panchang.paya],["इष्टदेव",e.lucky.ishtaDevta,"शुभ अंक व वार",`${e.lucky.luckyNumbers} • ${e.lucky.luckyDays}`],["शुभ रंग एवं दिशा",`${e.lucky.luckyColors} • ${e.lucky.luckyDirection}`,"टाइमज़ोन / UTC",`${e.input.timeZone||"Asia/Kolkata"} (${e.input.utcOffsetFormatted||"UTC+05:30"})`],["जन्म अक्षांश / देशांतर",`${e.input.latitude.toFixed(3)}° N, ${e.input.longitude.toFixed(3)}° E`,"अयनांश (लाहिड़ी)",`${e.input.ayanamsaDMS} • True Node`]],v=e.input.warningsHi&&e.input.warningsHi.length>0?`<div class="book-card" style="margin-top: 10px; background: #FEF2F2; border: 1.5px solid #F59E0B; border-radius: 8px; padding: 9px 12px; font-size: 8.6px; color: #7C2D12; line-height: 1.55;">
           <b style="color:#B45309;">⚠ जन्म-समय / टाइमज़ोन / संधि सूचना:</b>
           ${e.input.warningsHi.map(n=>`<div style="margin-top:3px;">• ${a(n)}</div>`).join("")}
         </div>`:`<div class="book-card" style="margin-top: 10px; background: ${t.emeraldSoft}; border: 1.2px solid #10B981; border-radius: 8px; padding: 9px 12px; font-size: 8.6px; color: #065F46; line-height: 1.55;">
           <b>✓ सटीक खगोलीय सत्यापन:</b> यह जन्मपत्री ऐतिहासिक IANA टाइमज़ोन (${a(e.input.timeZone||"Asia/Kolkata")}), दृक् गणित लाहिड़ी चित्रा पक्ष अयनांश (${a(e.input.ayanamsaDMS)}) तथा True Node मानक पर आधारित है।
         </div>`,H=`
    ${Q("खण्ड A1 : जन्म पंचांग एवं अवकहड़ा चक्र",p,i)}
    ${U("A1","जन्म पंचांग, खगोलीय विवरण एवं अवकहड़ा चक्र (Birth Panchang & Avakahada)","दृक् गणित सिंक्रनाइज़्ड")}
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
        ${R.map((n,m)=>`
            <tr style="background:${m%2===0?"#FFFDF8":"#FEF6E4"};">
              <td style="font-weight:800; color:${t.saffronDeep}; padding: 6.5px 8px; line-height: 1.42; vertical-align: middle; overflow: visible;">${a(n[0])}</td>
              <td style="font-weight:700; padding: 6.5px 8px; line-height: 1.42; vertical-align: middle; overflow: visible;">${a(n[1])}</td>
              <td style="font-weight:800; color:${t.saffronDeep}; padding: 6.5px 8px; line-height: 1.42; vertical-align: middle; overflow: visible;">${a(n[2])}</td>
              <td style="font-weight:700; padding: 6.5px 8px; line-height: 1.42; vertical-align: middle; overflow: visible;">${a(n[3])}</td>
            </tr>`).join("")}
      </tbody>
    </table>
    ${v}
    ${pe("जन्म पंचांग और अवकहड़ा चक्र का महत्व","वैदिक ज्योतिष में जन्म तिथि, वार, नक्षत्र, योग और करण व्यक्ति के मूल स्वभाव तथा जीवन की लय दर्शाते हैं। सूर्योदय से पूर्व जन्म होने पर वैदिक वार पूर्व दिवस का माना जाता है। अवकहड़ा चक्र (गण, नाड़ी, योनि, वर्ण, वश्य, पाया) विवाह गुण मिलान और नामाक्षर चयन का आधार होता है।","विवाह मिलान एवं दशा गणना में जन्म के समय चंद्रमा की राशि (जन्म राशि) और नक्षत्र चरण को सदैव प्रधान माना जाता है।")}
  `;g.push({sectionCode:"A",sectionTag:"खण्ड A : जन्म पंचांग व अवकहड़ा",html:H}),g.push(Ue(e,k));const L=c==="south"?re.south.summary.hi:re.north.summary.hi,D=`
    ${Q("खण्ड A2 : सरल कुंडली मार्गदर्शिका (1–12 राशि बनाम भाव)",p,i)}
    ${U("A2","कुंडली कैसे पढ़ें? — 1–12 राशि बनाम भाव एवं ग्रह संकेत कुंजी","सामान्य जन के लिए सरल गाइड")}
    <div class="book-card" style="background: ${t.pureIvory}; border: 1.5px solid ${t.templeGold}; border-radius: 10px; padding: 12px 14px; font-size: 9px; line-height: 1.58; color: ${t.inkPrimary};">
      <div style="font-weight: 900; color: ${t.cosmicNavy}; font-size: 10.5px; margin-bottom: 4px;">
        1) ${a(re.heading.hi)}
      </div>
      <div>${a(L)}</div>

      <div style="margin-top: 12px; font-weight: 800; color: ${t.saffronDeep}; font-size: 9.5px;">
        2) 1 से 12 राशि अंक सूची एवं उनके स्वामी ग्रह (12 Rashis & Lords):
      </div>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin-top: 6px;">
        ${Yt.map(n=>`<div style="background:${t.warmIvory}; border:1px solid ${t.borderMuted}; border-radius:6px; padding:6px 9px; font-size:8.6px;">
               <b style="color:${t.saffronDeep};">${n.number}. ${a(n.nameHi)}</b>
               <span style="color:${t.inkMuted};"> (${a(n.nameEn)})</span>
               <div style="font-size:8px; color:${t.cosmicNavy}; margin-top:1px;">स्वामी: <b>${a(n.lordHi)}</b></div>
             </div>`).join("")}
      </div>

      <div style="margin-top: 12px; font-weight: 800; color: ${t.saffronDeep}; font-size: 9.5px;">
        3) चार्ट में प्रयुक्त ग्रह संक्षिप्ताक्षर एवं विशेष चिह्न (Planet Legend):
      </div>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin-top: 6px;">
        ${je.map(n=>`<div class="book-legend-item" style="background:${t.warmIvory}; border:1px solid ${t.borderMuted}; border-radius:6px; padding:6px 9px; font-size:8.6px; line-height:1.65; color:${t.inkPrimary}; overflow:visible; white-space:nowrap;">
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
  `;g.push({sectionCode:"A2",sectionTag:"खण्ड A : सरल कुंडली गाइड",html:D});const P=(n,m,A,y,$)=>`
    <div class="book-chart-box" style="background: ${t.pureIvory}; border: 1.6px solid ${t.templeGold}; border-radius: 11px; padding: 10px 12px; text-align: center; overflow: visible;">
      <div style="font-size: 10.2px; font-weight: 900; color: ${t.cosmicNavy}; margin-bottom: 7px; padding-top: 2px; padding-bottom: 2px; line-height: 1.44; overflow: visible;">${a(n)}</div>
      ${de(m,c,y,n,r,$)}
      <div style="margin-top: 8px; padding-top: 7px; border-top: 1px dashed ${t.borderMuted}; font-size: 8.4px; color: ${t.inkPrimary}; line-height: 1.48; text-align: left;">
        ${a(A)}
      </div>
    </div>
  `,V=`
    ${Q("खण्ड B1 : जन्म लग्न (D-1) एवं नवांश कुंडली (D-9)",p,i)}
    ${U("B1","प्रमुख आधार चक्र — जन्म लग्न कुंडली (D-1) एवं नवांश कुंडली (D-9)",c==="south"?"दक्षिण भारतीय प्रारूप":"उत्तर भारतीय प्रारूप")}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 8px;">
      ${P(`जन्म लग्न कुंडली (D-1) — ${e.panchang.lagnaName}`,E,Ot.lagna_d1.shortPurpose.hi,290,e.panchang.lagnaDegInt)}
      ${P(`नवांश कुंडली (D-9) — ${h?.shodashavarga.find(n=>n.spec.id==="D9")?.ascendantRashiNameHi||e.navamsaChart[0]?.rashiName||""}`,T,Ot.navamsha_d9.shortPurpose.hi,290)}
    </div>
    <div style="display: block; margin-top: 12px; padding: 4px 12px 8px 12px; background: ${t.templeGoldSoft}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; font-size: 8.4px; color: ${t.cosmicNavy}; text-align: center; font-weight: 700; line-height: 1.25;">
      ग्रह कुंजी: सू=सूर्य • चं=चंद्र • मं=मंगल • बु=बुध • गु=गुरु • शु=शुक्र • श=शनि • रा=राहु • के=केतु &nbsp;|&nbsp; * वक्री &nbsp;|&nbsp; ^ अस्त &nbsp;|&nbsp; 1–12 अंक = राशि संख्या
    </div>
    ${pe("लग्न (D-1) और नवांश (D-9) साथ क्यों देखे जाते हैं?","जन्म लग्न कुंडली (D-1) जीवन रूपी वृक्ष का तना और मूल संरचना है, जबकि नवांश कुंडली (D-9) उस वृक्ष का फल है। यदि कोई ग्रह D-1 में सामान्य दिखे परंतु D-9 में स्वराशि, उच्च या मित्र राशि (अथवा वर्गोत्तम — दोनों में एक ही राशि) में हो, तो वह जीवन के मध्य व उत्तरार्ध में अत्यंत शुभ फल देता है।","वैवाहिक जीवन, जीवनसाथी के स्वभाव और ग्रहों के वास्तविक आंतरिक बल के लिए नवांश कुंडली (D-9) का विश्लेषण अनिवार्य माना गया है।")}
  `;g.push({sectionCode:"B",sectionTag:"खण्ड B : लग्न व नवांश (D-1, D-9)",html:V});const q=`
    ${Q("खण्ड B2 : चंद्र, सूर्य एवं श्रीपति भाव चलित कुंडली",p,i)}
    ${U("B2","सुदर्शन एवं भाव चलित चक्र — चंद्र, सूर्य व वास्तविक MC आधारित श्रीपति चलित","संपूर्ण त्रि-दृष्टि विश्लेषण")}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 6px;">
      ${P(`चंद्र कुंडली (Chandra) — ${e.panchang.moonRashiName}`,x,Ot.chandra.shortPurpose.hi,228)}
      ${P(`सूर्य कुंडली (Surya) — ${e.panchang.sunRashiName}`,Ut(e.suryaChart||e.lagnaChart,e.planets),Ot.surya.shortPurpose.hi,228)}
    </div>
    <div style="margin-top: 10px; display: grid; grid-template-columns: 1fr 1.15fr; gap: 12px; align-items: stretch;">
      ${P("श्रीपति भाव चलित कुंडली (Sripati Bhava Chalit)",Ut(e.bhavaChalitChart||e.lagnaChart,e.planets),Ot.bhava_chalit.shortPurpose.hi,210,e.panchang.lagnaDegInt)}
      <div class="book-card" style="background: ${t.pureIvory}; border: 1.4px solid ${t.templeGold}; border-radius: 10px; padding: 11px 13px; font-size: 8.6px; line-height: 1.55; color: ${t.inkPrimary}; display: flex; flex-direction: column; justify-content: center;">
        <div style="font-size: 10px; font-weight: 900; color: ${t.cosmicNavy}; border-bottom: 1px solid ${t.borderMuted}; padding-bottom: 5px; margin-bottom: 7px;">
          ✦ इसे कैसे समझें? — तीन चार्ट का समन्वय
        </div>
        <div><b style="color:${t.saffronDeep};">• चंद्र कुंडली:</b> मन, भावना, दैनिक गोचर (राशिफल) और साढ़ेसाती का आधार चंद्र कुंडली है।</div>
        <div style="margin-top:5px;"><b style="color:${t.saffronDeep};">• सूर्य कुंडली:</b> आत्मबल, करियर प्रतिष्ठा, प्रशासनिक योग और पिता के साथ संबंध सूर्य कुंडली से देखे जाते हैं।</div>
        <div style="margin-top:5px;"><b style="color:${t.saffronDeep};">• श्रीपति भाव चलित:</b> वास्तविक Midheaven (MC) से गणना करने पर कुछ ग्रह लग्न चार्ट के बजाय अगले या पिछले भाव का फल दे सकते हैं — यही सूक्ष्म अंतर चलित कुंडली दर्शाती है।</div>
      </div>
    </div>
    ${Xt("after_charts_b",l,d)}
  `;g.push({sectionCode:"B2",sectionTag:"खण्ड B : चंद्र, सूर्य व चलित",html:q});const Z=`
    ${Q("खण्ड C1 : नवग्रह स्पष्ट तालिका (9 Planets Longitude)",p,i)}
    ${U("C1","नवग्रह स्पष्ट तालिका — राशि, अंश-कला-विकला, नक्षत्र-पद, अवस्था एवं चलित भाव","लाहिड़ी अयनांश + True Node")}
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
        ${e.planets.map((n,m)=>{const A=h?.planets[m]?.bhavaChalitHouse??n.houseInLagna,y=(n.shortHindi||fe[n.id]||"").trim()||fe[n.id]||"",$=gt(n.hindiName||"").normalize("NFC");return`
            <tr style="background:${m%2===0?"#FFFDF8":"#FEF6E4"};">
              <td class="pj-h2c-no-lift" style="font-weight:700; font-size: 8.1px; color:${t.cosmicNavy}; padding: 7px 6px; white-space: nowrap; line-height: 1.5;">${a($)} <span style="white-space: nowrap;">(${a(y)})</span></td>
              <td style="font-weight:700; padding: 7px 6px;">${a(n.rashiName)}</td>
              <td style="text-align:center; font-weight:800; color:${t.saffronDeep};">${n.houseInLagna}</td>
              <td style="text-align:center; font-weight:800; color:${A!==n.houseInLagna?t.crimson:t.emerald};">${A}</td>
              <td class="pj-h2c-no-lift" style="font-family:'Segoe UI', 'Liberation Sans', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight:700; white-space: nowrap;">${a(ve(n.fullDegreeDMS))}</td>
              <td>${a(n.nakshatra)} (चरण ${n.pada})</td>
              <td style="font-weight:700; color:${n.statusBadge==="shubh"?t.emerald:n.statusBadge==="upay"?t.crimson:t.saffronDeep};">${a(n.dignity)}</td>
              <td>${n.id==="rahu"||n.id==="ketu"?"स्वाभाविक गति":`${n.isRetrograde?"वक्री (*) ":""}${n.isCombust?"अस्त (^) ":""}${!n.isRetrograde&&!n.isCombust?"मार्गी":""}`}</td>
            </tr>`}).join("")}
      </tbody>
    </table>
    ${jt("navagraha")}
    <div class="book-card" style="margin-top: 8px; background: ${t.pureIvory}; border: 1.2px solid ${t.templeGold}; border-radius: 8px; padding: 9px 12px; font-size: 8.5px; line-height: 1.52;">
      <b style="color:${t.cosmicNavy};">ग्रह अवस्था संक्षेप:</b>
      0°–6° बाल/मृत (राशि अनुसार), 12°–18° युवा अवस्था (पूर्ण फलदायी), 29°–30° राशि संधि। यदि लग्न भाव और चलित भाव भिन्न हों (लाल रंग), तो ग्रह का भाव-फल चलित भाव के अनुसार भी विचारणीय होता है।
    </div>
  `;g.push({sectionCode:"C1",sectionTag:"खण्ड C : नवग्रह स्पष्ट तालिका",html:Z});const f=Le(e),j=ei(e),z=`
    ${Q("खण्ड C2 : श्रीपति भाव संधि एवं पंचधा मैत्री चक्र",p,i)}
    ${U("C2","श्रीपति द्वादश भाव स्फुट एवं संधि (True MC-Based 12 Bhava Cusps)","आरंभ • मध्य • अंत")}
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
        ${f.map((n,m)=>`
            <tr style="background:${m%2===0?"#FFFDF8":"#FEF6E4"};">
              <td style="font-weight:800; color:${t.cosmicNavy}; line-height: 1.44; overflow: visible;">${a(n.bhavaName)}</td>
              <td style="line-height: 1.44; overflow: visible;">${a(n.rashiName)} (${a(n.rashiLord)})</td>
              <td style="font-family:${G}; font-variant-numeric: tabular-nums; font-weight:700; color:${t.emerald}; white-space: nowrap; line-height: 1.48; overflow: visible;">${a(n.madhyaDMS)}</td>
              <td style="font-family:${G}; font-variant-numeric: tabular-nums; white-space: nowrap; direction: ltr; unicode-bidi: isolate; line-height: 1.48; overflow: visible;">${a(n.sandhiStartDMS)} → ${a(n.sandhiEndDMS)}</td>
            </tr>`).join("")}
      </tbody>
    </table>

    ${U("C2b","ग्रह पंचधा मैत्री चक्र (नैसर्गिक + तात्कालिक मैत्री तालिका)","अति मित्र से अति शत्रु")}
    <table class="book-table" style="font-size: 7.9px; text-align:center;">
      <thead>
        <tr>
          <th style="width: 13%; text-align:left;">ग्रह</th>
          ${he.map(n=>`<th style="width: 12.4%; text-align:center;">${a(n.hi)}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${j.map(n=>`
            <tr>
              <td style="text-align:left; font-weight:800; color:${t.cosmicNavy}; background:#FEF6E4;">${a(n.grahaHi)}</td>
              ${n.cells.map(m=>`<td style="font-weight:800; color:${m.color}; background:${m.bg};">${a(m.label)}</td>`).join("")}
            </tr>`).join("")}
      </tbody>
    </table>
    ${jt("bhava_sphut")}
  `;g.push({sectionCode:"C2",sectionTag:"खण्ड C : भाव संधि व मैत्री चक्र",html:z});const B=h?.shodashavarga||[];if(B.length>0){const n=["sun","moon","mars","mercury","jupiter","venus","saturn","rahu","ketu"],m={sun:"सूर्य",moon:"चंद्र",mars:"मंगल",mercury:"बुध",jupiter:"गुरु",venus:"शुक्र",saturn:"शनि",rahu:"राहु",ketu:"केतु"},A=S=>Yt[(S||1)-1]?.nameHi.slice(0,3)||String(S),y=`
      ${Q("खण्ड C3 : सम्पूर्ण 16 षोडशवर्ग सारणी (D1–D60)",p,i)}
      ${U("C3","सम्पूर्ण 16 षोडशवर्ग ग्रह राशि सारणी (All 16 BPHS Shodashavarga D1–D60)","बृहत् पाराशर होरा मानक")}
      <table class="book-table" style="font-size: 7.9px;">
        <thead>
          <tr>
            <th style="width: 15%;">वर्ग कुंडली</th>
            <th style="width: 8%; text-align:center;">लग्न</th>
            ${n.map(S=>`<th style="width: 7.3%; text-align:center;">${m[S]}</th>`).join("")}
            <th style="width: 11.3%; text-align:center;">संवेदनशीलता</th>
          </tr>
        </thead>
        <tbody>
          ${B.map((S,W)=>{const K=S.spec.birthTimeSensitivity==="low"?"स्थिर":S.spec.birthTimeSensitivity==="moderate"?"मध्यम":S.spec.birthTimeSensitivity==="high"?"उच्च":"अति सूक्ष्म";return`
                <tr style="background:${W%2===0?"#FFFDF8":"#FEF6E4"};">
                  <td style="font-weight:800; color:${t.cosmicNavy};">${a(S.spec.id)} ${a(S.spec.nameHi)}</td>
                  <td style="text-align:center; font-weight:800; color:${t.saffronDeep};">${S.ascendantRashiNumber}-${a(A(S.ascendantRashiNumber))}</td>
                  ${n.map(ht=>{const Tt=S.planetRashis[ht];return`<td style="text-align:center; font-variant-numeric: tabular-nums; white-space: nowrap;">${Tt}-${a(A(Tt))}</td>`}).join("")}
                  <td style="text-align:center; font-weight:700; color:${S.spec.birthTimeSensitivity==="critical"?t.crimson:t.inkMuted};">${K}</td>
                </tr>`}).join("")}
        </tbody>
      </table>
      ${jt("navamsha_shodashavarga")}
    `;g.push({sectionCode:"C3",sectionTag:"खण्ड C : 16 षोडशवर्ग सारणी",html:y});const $=[{code:"C4",range:[0,4],title:"षोडशवर्ग चक्र (भाग 1/4) — D-1 लग्न, D-2 होरा, D-3 द्रेष्काण एवं D-4 चतुर्थांश",banner:!1},{code:"C5",range:[4,8],title:"षोडशवर्ग चक्र (भाग 2/4) — D-7 सप्तांश, D-9 नवांश, D-10 दशमांश एवं D-12 द्वादशांश",banner:!1},{code:"C6",range:[8,12],title:"षोडशवर्ग चक्र (भाग 3/4) — D-16 षोडशांश, D-20 विंशांश, D-24 चतुर्विंशांश एवं D-27 सप्तविंशांश",banner:!1},{code:"C7",range:[12,16],title:"षोडशवर्ग चक्र (भाग 4/4) — D-30 त्रिंशांश, D-40 खवेदांश, D-45 अक्षवेदांश एवं D-60 षष्ट्यांश",banner:!0}];for(const S of $){const W=B.slice(S.range[0],S.range[1]);if(W.length===0)continue;const K=S.banner?164:210,ht=W.map(ut=>{const _t=_e(ut.houses,e.planets),J=ut.spec.birthTimeSensitivity==="critical"?" • अति समय-संवेदनशील":ut.spec.birthTimeSensitivity==="high"?" • समय-संवेदनशील":"";return`
            <div class="book-chart-box" style="background: ${t.pureIvory}; border: 1.5px solid ${t.templeGold}; border-radius: 10px; padding: 13px 10px 10px 10px; text-align: center; overflow: visible; font-family: ${G};">
              <div style="font-size: 9.0px; font-weight: 800; color: ${t.cosmicNavy}; line-height: 1.56; padding-top: 2px; margin-bottom: 3px; overflow: visible;">
                ${a(ut.spec.id)} — ${a(ut.spec.nameHi)} (${a(ut.ascendantRashiNameHi)})
              </div>
              <div style="font-size: 7.35px; color: ${t.saffronDeep}; font-weight: 700; padding-top: 2px; margin: 3px 0 11px 0; line-height: 1.56; overflow: visible;">
                विषय: ${a(ut.spec.significationHi)}${a(J)}
              </div>
              <div style="padding-top: 2px; overflow: visible;">
                ${de(_t,c,K,`${ut.spec.id} ${ut.spec.nameHi}`,r,void 0,!0)}
              </div>
            </div>
          `}).join(""),Tt=`
        ${Q(`खण्ड ${S.code} : 16 षोडशवर्ग कुंडली चक्र`,p,i)}
        ${U(S.code,S.title,"प्रति पृष्ठ 4 बड़े वर्ग चक्र")}
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; overflow: visible;">
          ${ht}
        </div>
        <div style="display: block; margin-top: 8px; padding: 5px 10px 6px 10px; background: ${t.templeGoldSoft}; border: 1px solid ${t.templeGold}; border-radius: 7px; font-size: 7.8px; color: ${t.cosmicNavy}; text-align: center; font-weight: 700; line-height: 1.35; font-family: ${G};">
          1–12 अंक = राशि संख्या • सू=सूर्य, चं=चंद्र, मं=मंगल, बु=बुध, गु=गुरु, शु=शुक्र, श=शनि, रा=राहु, के=केतु
        </div>
        ${S.banner?Xt("after_vargas_c",l,d):""}
      `;g.push({sectionCode:S.code,sectionTag:`खण्ड ${S.code} : षोडशवर्ग चार्ट्स`,html:Tt})}}if(b){const n=b.planets.map($=>{const S=Math.min(100,Math.round($.totalRupas/Math.max(1,$.requiredRupas*1.45)*100)),W=$.strengthRatio>=1.15?"linear-gradient(90deg, #059669, #10B981)":$.meetsMinimum?"linear-gradient(90deg, #D97706, #F59E0B)":"linear-gradient(90deg, #DC2626, #F97316)";return`
          <div style="display: grid; grid-template-columns: 78px 1fr 110px; align-items: center; gap: 10px; padding: 5px 8px; background: #FFFDF8; border: 1px solid ${t.borderMuted}; border-radius: 7px;">
            <div style="font-size: 9px; font-weight: 800; color: ${t.cosmicNavy};">${a($.hindiName)} (#${$.rank})</div>
            ${ce(S,W,`${$.totalRupas.toFixed(2)} रूप`)}
            <div style="font-size: 7.9px; font-weight: 800; text-align: right; color: ${$.meetsMinimum?t.emerald:t.crimson};">
              ${$.meetsMinimum?"✓ पुष्ट":"सामान्य"} (${($.strengthRatio*100).toFixed(0)}%)
            </div>
          </div>`}).join(""),m=`
      ${Q("खण्ड D1 : 6-अंगी पाराशरी षड्बल एवं शक्ति ग्राफ",p,i)}
      ${U("D1","6-अंगी पाराशरी षड्बल तालिका (विरूप व रूप — BPHS अध्याय 27)","1 रूप = 60 विरूप")}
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
          ${b.planets.map(($,S)=>`
              <tr style="background:${S%2===0?"#FFFDF8":"#FEF6E4"};">
                <td style="font-weight:800; color:${t.cosmicNavy};">${a($.hindiName)}</td>
                <td style="text-align:right; font-family:monospace;">${$.sthanaBala.total.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${$.digBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${$.kalaBala.total.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${$.cheshtaBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${$.naisargikaBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; color:${$.drikBala>=0?t.emerald:t.crimson};">${$.drikBala>=0?"+":""}${$.drikBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; font-weight:800;">${$.totalVirupas.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; font-weight:800; color:${$.meetsMinimum?t.emerald:t.saffronDeep};">${$.totalRupas.toFixed(2)} / ${$.requiredRupas.toFixed(1)}</td>
                <td style="font-weight:700;">#${$.rank} ${a($.gradeHi.split(" ")[0])}</td>
              </tr>`).join("")}
        </tbody>
      </table>

      ${U("D1b","सप्तग्रह षड्बल शक्ति तुलना (Colored Strength Bars)","न्यूनतम अपेक्षित बल के सापेक्ष")}
      <div style="display: flex; flex-direction: column; gap: 6px; margin-top: 6px;">
        ${n}
      </div>
      ${jt("shadbala")}
    `;g.push({sectionCode:"D",sectionTag:"खण्ड D : 6-अंगी पाराशरी षड्बल",html:m});const A=Math.max(8,...b.bhavas.map($=>$.totalRupas)),y=`
      ${Q("खण्ड D2 : इष्ट-कष्ट फल एवं द्वादश भाव बल",p,i)}
      ${U("D2a","सप्तग्रह इष्ट फल बनाम कष्ट फल (Ishta & Kashta Phala)","शुभत्व एवं संघर्ष अनुपात")}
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
          ${b.planets.map(($,S)=>{const W=Math.round($.ishtaPhala/Math.max(1,$.ishtaPhala+$.kashtaPhala)*100);return`
              <tr style="background:${S%2===0?"#FFFDF8":"#FEF6E4"};">
                <td style="font-weight:800; color:${t.cosmicNavy};">${a($.hindiName)}</td>
                <td style="text-align:right; font-family:monospace; font-weight:800; color:${t.emerald};">${$.ishtaPhala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; font-weight:700; color:${t.crimson};">${$.kashtaPhala.toFixed(1)}</td>
                <td style="padding-left: 8px; padding-right: 8px;">${ce(W,W>=50?"#059669":"#D97706",`${W}% शुभ`)}</td>
                <td style="font-weight:700; color:${$.ishtaPhala>=$.kashtaPhala?t.emerald:t.saffronDeep};">${$.ishtaPhala>=$.kashtaPhala?"शुभ फल प्रधान":"परिश्रम उपरांत फल"}</td>
              </tr>`}).join("")}
        </tbody>
      </table>

      ${U("D2b","द्वादश भाव बल तालिका (12-House Parashari Bhava Bala)","भावाधिपति + दिग् + दृक् बल")}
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
          ${b.bhavas.map(($,S)=>{const W=Math.round($.totalRupas/A*100),K=$.rank<=4?"#059669":$.rank<=8?"#D97706":"#C2410C";return`
              <tr style="background:${S%2===0?"#FFFDF8":"#FEF6E4"};">
                <td style="font-weight:800; color:${t.cosmicNavy};">${$.houseNumber}. ${a($.bhavaTitleHi)}</td>
                <td>${a($.rashiNameHi)} (${a($.lordHindi)})</td>
                <td style="text-align:right; font-family:monospace;">${$.bhavadhipatiBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace;">${$.bhavaDigBala.toFixed(1)}</td>
                <td style="text-align:right; font-family:monospace; color:${$.bhavaDrishtiBala>=0?t.emerald:t.crimson};">${$.bhavaDrishtiBala>=0?"+":""}${$.bhavaDrishtiBala.toFixed(1)}</td>
                <td>${ce(W,K,$.totalRupas.toFixed(2))}</td>
                <td style="font-weight:700; color:${$.rank<=4?t.emerald:t.inkPrimary};">#${$.rank} ${a($.gradeHi.split(" ")[0])}</td>
              </tr>`}).join("")}
        </tbody>
      </table>
      ${jt("bhava_bala")}
    `;g.push({sectionCode:"D2",sectionTag:"खण्ड D : इष्ट-कष्ट व भाव बल",html:y})}const O=e.ashtakavarga;if(O){const n=((e.panchang.lagnaNumber||1)-1+12)%12,m=Array.from({length:6},(y,$)=>{const S=e.lagnaChart[$],W=e.lagnaChart[$+6],K=O.bhavaSarvashtakavarga?.[$]??O.sarvashtakavarga[(n+$)%12]??28,ht=O.bhavaSarvashtakavarga?.[$+6]??O.sarvashtakavarga[(n+$+6)%12]??28;return`
        <tr style="background:${$%2===0?"#FFFDF8":"#FEF6E4"};">
          <td style="font-weight:800;">भाव ${$+1} (${a(S?.rashiName||"")})</td>
          <td style="font-weight:800; color:${K>=28?t.emerald:t.saffronDeep};">${K} बिंदु — ${K>=30?"अति पुष्ट":K>=28?"संतुलित शुभ":"अतिरिक्त प्रयास"}</td>
          <td style="font-weight:800;">भाव ${$+7} (${a(W?.rashiName||"")})</td>
          <td style="font-weight:800; color:${ht>=28?t.emerald:t.saffronDeep};">${ht} बिंदु — ${ht>=30?"अति पुष्ट":ht>=28?"संतुलित शुभ":"अतिरिक्त प्रयास"}</td>
        </tr>`}).join(""),A=`
      ${Q("खण्ड E : अष्टकवर्ग एवं सर्वाष्टकवर्ग (337 बिंदु)",p,i)}
      ${U("E1","सप्तग्रह भिन्नाष्टकवर्ग (BAV) एवं सर्वाष्टकवर्ग (SAV) सारणी",`कुल योग: ${O.totalBindusSum} बिंदु`)}
      <table class="book-table" style="font-size: 8px; text-align:center;">
        <thead>
          <tr>
            <th style="width: 16%; text-align:left;">ग्रह / वर्ग</th>
            ${Yt.map(y=>`<th style="width: 6.4%; text-align:center;">${y.number}<br/>${a(y.nameHi.slice(0,3))}</th>`).join("")}
            <th style="width: 7.2%; text-align:right;">योग</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(O.planetBindus).map(([y,$],S)=>{const W=$.reduce((K,ht)=>K+ht,0);return`
                <tr style="background:${S%2===0?"#FFFDF8":"#FEF6E4"};">
                  <td style="text-align:left; font-weight:800; color:${t.cosmicNavy};">${a(y)}</td>
                  ${$.map(K=>`<td style="font-family:monospace; font-weight:${K>=5?800:600}; color:${K>=5?t.emerald:K<=2?t.crimson:t.inkPrimary};">${K}</td>`).join("")}
                  <td style="text-align:right; font-family:monospace; font-weight:800;">${W}</td>
                </tr>`}).join("")}
          <tr style="background:${t.templeGoldSoft}; font-weight:900;">
            <td style="text-align:left; color:${t.cosmicNavy};">सर्वाष्टकवर्ग (SAV)</td>
            ${O.sarvashtakavarga.map(y=>`<td style="font-family:monospace; color:${y>=30?t.emerald:y<25?t.crimson:t.saffronDeep};">${y}</td>`).join("")}
            <td style="text-align:right; font-family:monospace; color:${t.cosmicNavy};">${O.totalBindusSum}</td>
          </tr>
        </tbody>
      </table>

      ${U("E2","द्वादश भावों में सर्वाष्टकवर्ग बिंदु स्थिति","28+ बिंदु = शुभ व फलदायी")}
      <table class="book-table" style="font-size: 8.1px;">
        <colgroup>
          <col style="width: 21%;" />
          <col style="width: 29%;" />
          <col style="width: 21%;" />
          <col style="width: 29%;" />
        </colgroup>
        <tbody>${m}</tbody>
      </table>
      <div class="book-card" style="margin-top:6px; background:${t.pureIvory}; border:1.2px solid ${t.templeGold}; border-radius:7px; padding:7px 10px; font-size:8.2px; line-height:1.45;">
        <div><b style="color:${t.emerald};">✦ सर्वाधिक प्रबल राशियाँ (30+ बिंदु):</b> ${a(O.strongestRashis.join(" • ")||"—")}</div>
        <div style="margin-top:2px;"><b style="color:${t.saffronDeep};">✦ अतिरिक्त ध्यान योग्य राशियाँ (&lt;28 बिंदु):</b> ${a(O.weakestRashis.join(" • ")||"—")}</div>
      </div>
      ${jt("ashtakavarga")}
      ${Xt("after_ashtakavarga_e",l,d)}
    `;g.push({sectionCode:"E",sectionTag:"खण्ड E : अष्टकवर्ग (337 बिंदु)",html:A})}const I=u?.vimshottari,ot=`
    ${Q("खण्ड F1 : विंशोत्तरी महादशा चक्र एवं 4-स्तरीय सक्रिय दशा",p,i)}
    ${U("F1","विंशोत्तरी महादशा (120 वर्षीय चक्र) एवं वर्तमान सक्रिय 4-स्तरीय दशा",I?I.balanceAtBirthHi:"जन्म नक्षत्र आधारित")}
    ${I?`<div style="display:grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin-bottom: 8px;">
             ${[["वर्तमान महादशा",I.activeMahadasha],["वर्तमान अंतर्दशा",I.activeAntardasha],["वर्तमान प्रत्यंतर",I.activePratyantardasha],["वर्तमान सूक्ष्म दशा",I.activeSookshmadasha]].map(([n,m])=>`
                 <div class="book-cover-pillar-card" style="display: flex; flex-direction: column; justify-content: center; background:${t.cosmicNavy}; color:${t.warmIvory}; border:1.3px solid ${t.templeGold}; border-radius:8px; padding:6px 9px; box-sizing:border-box;">
                   <div style="display:block; font-size:7.6px; color:#FCD34D; font-weight:700; line-height:1.25;">${a(n)}</div>
                   <div style="display:block; font-size:11px; font-weight:800; margin-top:3px; line-height:1.25;">${a(m.lordHindi)}</div>
                   <div style="display:block; font-size:7.3px; color:#CBD5E1; font-variant-numeric: tabular-nums; margin-top:3px; line-height:1.25;">${a(m.startDateHi)} – ${a(m.endDateHi)}</div>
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
        ${e.mahadashas.map((n,m)=>`
            <tr style="background:${n.isCurrent?t.emeraldSoft:m%2===0?"#FFFDF8":"#FEF6E4"};">
              <td style="font-weight:800; color:${n.isCurrent?t.emerald:t.cosmicNavy};">${a(n.planet)}${n.isCurrent?" ★":""}</td>
              <td style="text-align:center; font-family:monospace;">${n.years}</td>
              <td style="font-family:monospace; font-weight:700;">${a(n.startYear)} – ${a(n.endYear)}</td>
              <td>${a(n.prediction)}</td>
            </tr>`).join("")}
      </tbody>
    </table>

    ${I&&I.activeAntardashaPratyantars.length>0?`
          ${U("F1b",`वर्तमान सक्रिय प्रत्यंतर दशा (${I.activeMahadasha.lordHindi} – ${I.activeAntardasha.lordHindi})`,"सूक्ष्म काल गणना")}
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
              ${I.activeAntardashaPratyantars.map((n,m)=>`
                  <tr style="background:${n.isCurrent?t.emeraldSoft:m%2===0?"#FFFDF8":"#FEF6E4"};">
                    <td style="font-weight:800; color:${n.isCurrent?t.emerald:t.cosmicNavy};">${a(n.lordHindi)}${n.isCurrent?" (सक्रिय)":""}</td>
                    <td style="font-variant-numeric: tabular-nums; white-space: nowrap;">${a(n.startDateHi)}</td>
                    <td style="font-variant-numeric: tabular-nums; white-space: nowrap;">${a(n.endDateHi)}</td>
                    <td style="text-align:right; font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 700;">${Math.max(1,Math.round(Number(n.durationDays)||0))} दिन</td>
                  </tr>`).join("")}
            </tbody>
          </table>`:""}
    ${jt("dasha_vimshottari")}
  `;if(g.push({sectionCode:"F1",sectionTag:"खण्ड F : विंशोत्तरी महादशा",html:ot}),I&&I.mahadashas.length>0){const n=I.mahadashas.slice(0,9),m=[{code:"F2",tag:"खण्ड F2 : विंशोत्तरी अंतर्दशा (भाग 1/4)",items:n.slice(0,2)},{code:"F3",tag:"खण्ड F3 : विंशोत्तरी अंतर्दशा (भाग 2/4)",items:n.slice(2,4)},{code:"F4",tag:"खण्ड F4 : विंशोत्तरी अंतर्दशा (भाग 3/4)",items:n.slice(4,6)},{code:"F5",tag:"खण्ड F5 : विंशोत्तरी अंतर्दशा (भाग 4/4)",items:n.slice(6,9)}];for(const A of m){if(A.items.length===0)continue;const y=A.items.length>=3,$=A.items.map(S=>`
          <div style="margin-bottom: ${y?5:11}px;">
            ${y?`<div class="book-section-bar pj-h2c-no-lift" style="display: table; width: 100%; box-sizing: border-box; background: linear-gradient(90deg, ${t.cosmicNavy} 0%, #1E293B 70%, ${t.saffronDeep} 100%); color: #FFF8E7; padding: 4.5px 10px; border-radius: 6px; margin: 4px 0 3px 0; border-left: 3.5px solid ${t.templeGold}; border-bottom: 1.4px solid ${t.templeGold}; overflow: visible; font-family: ${G};">
                  <div class="pj-h2c-no-lift" style="display: table-cell; vertical-align: middle; white-space: nowrap; width: 1%; padding-right: 9px;">
                    <span class="pj-h2c-no-lift" style="display: inline-block; background: ${t.templeGold}; color: ${t.cosmicNavy}; font-weight: 800; font-size: 7.3px; line-height: 1.25; padding: 2px 7px; border-radius: 999px; white-space: nowrap;">${a(S.lordHindi)} महादशा</span>
                  </div>
                  <div class="pj-h2c-no-lift" style="display: table-cell; vertical-align: middle; text-align: left; padding-right: 8px; font-weight: 800; font-size: 8.4px; color: #FFFBEB; line-height: 1.38; direction: ltr; unicode-bidi: isolate;">
                    ${a(S.lordHindi)} महादशा के अंतर्गत सभी 9 अंतर्दशाएँ (${a(S.startDateHi)} – ${a(S.endDateHi)})
                  </div>
                  <div class="pj-h2c-no-lift" style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%; font-size: 7.2px; font-weight: 700; color: #FDE68A;">
                    ${S.isCurrent?"वर्तमान सक्रिय महादशा":`${S.durationYears.toFixed(1)} वर्ष`}
                  </div>
                </div>`:U(`${S.lordHindi} महादशा`,`${S.lordHindi} महादशा के अंतर्गत सभी 9 अंतर्दशाएँ (${S.startDateHi} – ${S.endDateHi})`,S.isCurrent?"वर्तमान सक्रिय महादशा":`${S.durationYears.toFixed(1)} वर्ष`)}
            <div class="pj-h2c-no-lift" style="font-size: ${y?7.2:8.1}px; color: ${t.saffronDeep}; font-weight: 700; margin-bottom: ${y?3:4}px; padding: 0 2px; line-height: 1.35;">
              महादशा प्रभाव: ${a(S.effectHi)}
            </div>
            <table class="book-table" style="font-size: ${y?7:7.9}px; width: 100%; table-layout: fixed; margin-bottom: ${y?2:6}px;">
              <thead>
                <tr>
                  <th style="width: 16%; padding: ${y?"3.5px 6px":"5px 7px"};">अंतर्दशा</th>
                  <th style="width: 16%; padding: ${y?"3.5px 6px":"5px 7px"};">आरंभ तिथि</th>
                  <th style="width: 16%; padding: ${y?"3.5px 6px":"5px 7px"};">समाप्ति तिथि</th>
                  <th style="width: 52%; padding: ${y?"3.5px 6px":"5px 7px"};">प्रमुख फल संकेत</th>
                </tr>
              </thead>
              <tbody>
                ${[...S.antardashas].sort((W,K)=>(W.startUtcMs??0)-(K.startUtcMs??0)).map((W,K)=>{const{startLabel:ht,endLabel:Tt}=ge(W.startDateHi,W.endDateHi,W.startUtcMs,W.endUtcMs);return`
                    <tr style="background:${W.isCurrent?t.emeraldSoft:K%2===0?"#FFFDF8":"#FEF6E4"};">
                      <td class="pj-h2c-no-lift" style="font-weight:700; color:${W.isCurrent?t.emerald:t.cosmicNavy}; padding: ${y?"3.2px 6px":"4.8px 7px"}; vertical-align: top; line-height: 1.38; direction: ltr; unicode-bidi: isolate;">
                        <div class="pj-h2c-no-lift" style="display: block; line-height: 1.38; white-space: nowrap;">${a(S.lordHindi)} – ${a(W.lordHindi)}${W.isCurrent?" (सक्रिय)":""}</div>
                      </td>
                      <td class="pj-h2c-no-lift" style="font-variant-numeric: tabular-nums; white-space: nowrap; padding: ${y?"3.2px 6px":"4.8px 7px"}; vertical-align: top; line-height: 1.38; direction: ltr; unicode-bidi: isolate; text-align: left; font-weight: 700;">
                        <div class="pj-h2c-no-lift" style="display: block; line-height: 1.38; direction: ltr; unicode-bidi: isolate;">${a(ht)}</div>
                      </td>
                      <td class="pj-h2c-no-lift" style="font-variant-numeric: tabular-nums; white-space: nowrap; padding: ${y?"3.2px 6px":"4.8px 7px"}; vertical-align: top; line-height: 1.38; direction: ltr; unicode-bidi: isolate; text-align: left; font-weight: 700;">
                        <div class="pj-h2c-no-lift" style="display: block; line-height: 1.38; direction: ltr; unicode-bidi: isolate;">${a(Tt)}</div>
                      </td>
                      <td class="pj-h2c-no-lift" style="padding: ${y?"3.2px 6px":"4.8px 7px"}; vertical-align: top; line-height: 1.38;">
                        <div class="pj-h2c-no-lift" style="display: block; line-height: 1.38; word-break: normal; overflow-wrap: break-word;">${a(ai[W.lordHindi]||"संतुलित कर्म व धैर्य से शुभ परिणाम।")}</div>
                      </td>
                    </tr>`}).join("")}
              </tbody>
            </table>
          </div>
        `).join("");g.push({sectionCode:A.code,sectionTag:A.tag,html:`
          ${Q(A.tag,p,i)}
          ${$}
        `})}}if(u){const n=`
      ${Q("खण्ड F6 : 36-वर्षीय योगिनी दशा एवं जैमिनी चर दशा",p,i)}
      ${U("F6a","योगिनी दशा चक्र (36-वर्षीय पाराशरी प्रणाली)",`सक्रिय: ${u.yogini.activeMahadasha.yoginiNameHi} → ${u.yogini.activeAntardasha.yoginiNameHi}`)}
      <table class="book-table" style="font-size: 7.4px; width: 100%; table-layout: fixed; font-family: ${G};">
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
          ${[...u.yogini.mahadashas].sort((m,A)=>(m.startUtcMs??0)-(A.startUtcMs??0)).slice(0,10).map((m,A)=>{const y=String(m.yoginiNameHi||"").replace(/थान्या|धान्य(?!ा)/g,"धान्या").trim(),$=y==="धान्या"?"गुरु":m.lordHindi,S=w.deduplicateParagraph(m.effectHi,"dasha",`yogini|${A}|${y}`),{startLabel:W,endLabel:K}=ge(m.startDateHi,m.endDateHi,m.startUtcMs,m.endUtcMs);return`
              <tr style="background:${m.isCurrent?t.emeraldSoft:A%2===0?"#FFFDF8":"#FEF6E4"};">
                <td class="pj-h2c-no-lift" style="font-weight:800; color:${m.isCurrent?t.emerald:t.cosmicNavy};">${a(y)} (${a($)})${m.isCurrent?" ★":""}</td>
                <td class="pj-h2c-no-lift" style="text-align:center; font-variant-numeric: tabular-nums;">${m.years}</td>
                <td class="pj-h2c-no-lift" style="font-weight:700; color:${m.natureHi==="शुभ"?t.emerald:m.natureHi==="मिश्रित"?t.saffronDeep:t.crimson};">${a(m.natureHi)}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; text-align: left;">${a(W)}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; text-align: left;">${a(K)}</td>
                <td class="pj-h2c-no-lift">${a(S)}</td>
              </tr>`}).join("")}
        </tbody>
      </table>

      ${U("F6b","जैमिनी सप्त चर कारक (AK–DK) एवं राशि चर दशा",`सक्रिय: ${u.jaimini.activeMahadasha.rashiNameHi} → ${u.jaimini.activeAntardasha.rashiNameHi}`)}
      <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 7px;">
        ${u.jaimini.karakas.map(m=>`
            <div style="background:${t.pureIvory}; border:1.1px solid ${t.templeGold}; border-radius:6px; padding:5px 7px; font-size:7.6px;">
              <div style="font-weight:800; color:${t.saffronDeep};">${a(m.code)} • ${a(m.nameHi)}</div>
              <div class="pj-h2c-no-lift" style="font-weight:800; color:${t.cosmicNavy}; font-size:8.6px;">${a(m.planetHindi)} <span class="pj-h2c-no-lift" style="font-family:'Segoe UI','Liberation Sans',Arial,sans-serif; font-variant-numeric:tabular-nums; font-weight:600; color:${t.inkMuted};">(${a(m.degDMS)})</span></div>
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
          ${u.jaimini.charaDasha.slice(0,8).map((m,A)=>{const{startLabel:y,endLabel:$}=ge(m.startDateHi,m.endDateHi,m.startUtcMs,m.endUtcMs);return`
              <tr style="background:${m.isCurrent?t.emeraldSoft:A%2===0?"#FFFDF8":"#FEF6E4"};">
                <td class="pj-h2c-no-lift" style="font-weight:800;">${m.rashiNumber}. ${a(m.rashiNameHi)}${m.isCurrent?" ★":""}</td>
                <td class="pj-h2c-no-lift">${a(m.effectiveLordHindi)}</td>
                <td class="pj-h2c-no-lift" style="text-align:center; font-family:monospace;">${m.durationYears}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; text-align: left;">${a(y)}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 700; direction: ltr; unicode-bidi: isolate; text-align: left;">${a($)}</td>
                <td class="pj-h2c-no-lift">${a(m.lordStrengthRuleNoteHi)}</td>
              </tr>`}).join("")}
        </tbody>
      </table>
      ${jt("dasha_yogini")}
    `;g.push({sectionCode:"F6",sectionTag:"खण्ड F : योगिनी एवं जैमिनी दशा",html:n})}const mt=e.deepAnalysis?.allTwelveBhavas||[],kt=n=>n.map(m=>`
        <div class="book-card" style="background: ${t.pureIvory}; border: 1.3px solid ${t.templeGold}; border-left: 4px solid ${m.strengthLabel==="प्रबल"?t.emerald:m.strengthLabel==="शुभ"?t.saffron:t.templeGoldDark}; border-radius: 8px; padding: 9px 11px; margin-bottom: 8px;">
          <div style="display: table; width: 100%; margin-bottom: 4px;">
            <div style="display: table-cell; vertical-align: middle; text-align: left; font-size: 9.8px; font-weight: 900; color: ${t.cosmicNavy}; padding-right: 8px;">
              भाव ${m.house} — ${a(m.bhavaName)} (${a(m.rashi)} राशि)
            </div>
            <div style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;">
              <span class="book-pill" style="${Vt} font-size: 7.8px; font-weight: 800; padding-left: 9px; padding-right: 9px; border-radius: 999px; white-space: nowrap; background: ${m.strengthLabel==="प्रबल"?t.emeraldSoft:t.saffronSoft}; color: ${m.strengthLabel==="प्रबल"?t.emerald:t.saffronDeep};">
                <span style="${Gt}">स्थिति: ${a(m.strengthLabel)}</span>
              </span>
            </div>
          </div>
          <div style="font-size: 8.1px; color: ${t.saffronDeep}; font-weight: 700; margin-bottom: 3px;">
            भावेश: ${a(m.lord)} (स्थित भाव: ${m.lordPlacementHouse}) &nbsp;|&nbsp; स्थित ग्रह: ${a(m.occupants||"रिक्त (भावेश व दृष्टि से फल)")}
          </div>
          <div style="font-size: 8.6px; color: ${t.inkPrimary}; line-height: 1.52;">
            ${a(w.deduplicateParagraph(m.prediction,"gochar",`bhava|${m.house}|${m.rashi}`))}
          </div>
        </div>`).join(""),X=`
    ${Q("खण्ड G1 : द्वादश भाव फल (प्रथम से षष्ठ भाव)",p,i)}
    ${U("G1","द्वादश भाव फल विश्लेषण — भाव 1 से भाव 6 (तनु, धन, पराक्रम, सुख, संतान, शत्रु)",`${e.panchang.lagnaName} लग्न`)}
    ${kt(mt.slice(0,6))}
    ${pe("भाव फल कैसे पढ़ें?","प्रत्येक भाव का फल तीन आधारों पर देखा जाता है: (1) उस भाव की राशि व स्वामी (भावेश) की स्थिति, (2) भाव में बैठे ग्रह, और (3) उस भाव पर पड़ने वाली शुभ या क्रूर ग्रहों की दृष्टि। रिक्त भाव का अर्थ अशुभ नहीं होता — उसका फल भावेश की स्थिति से मिलता है।","प्रबल व शुभ भाव जीवन के उन क्षेत्रों को दर्शाते हैं जहाँ कम प्रयास में भी उत्तम सफलता मिलती है।")}
  `;g.push({sectionCode:"G1",sectionTag:"खण्ड G : द्वादश भाव फल (1–6)",html:X});const dt=`
    ${Q("खण्ड G2 : द्वादश भाव फल (सप्तम से द्वादश भाव)",p,i)}
    ${U("G2","द्वादश भाव फल विश्लेषण — भाव 7 से भाव 12 (विवाह, आयु, भाग्य, कर्म, लाभ, व्यय)",`${e.panchang.lagnaName} लग्न`)}
    ${kt(mt.slice(6,12))}
  `;g.push({sectionCode:"G2",sectionTag:"खण्ड G : द्वादश भाव फल (7–12)",html:dt});const nt=n=>{const m=Object.entries(oi).find(([A])=>n.hindiName.includes(A))?.[1]||"जन्म कुंडली में विशिष्ट कर्मफल व जीवन दिशा प्रदान करने वाला ग्रह।";return`
      <div class="book-card pj-h2c-no-lift" style="background: ${t.pureIvory}; border: 1.3px solid ${t.templeGold}; border-radius: 9px; padding: 10px 12px; margin-bottom: 9px;">
        <div style="display: table; width: 100%; border-bottom: 1px solid ${t.borderMuted}; padding-bottom: 4px; margin-bottom: 5px;">
          <div class="pj-h2c-no-lift" style="display: table-cell; vertical-align: middle; text-align: left; font-size: 10px; font-weight: 900; color: ${t.cosmicNavy}; padding-right: 8px; direction: ltr; unicode-bidi: isolate;">
            ✦ ${a(n.hindiName)} विचार — ${a(n.rashiName)} राशि, भाव ${n.houseInLagna} ${ae(`(${n.fullDegreeDMS})`)}
          </div>
          <div style="display: table-cell; vertical-align: middle; text-align: right; white-space: nowrap; width: 1%;">
            <span class="book-pill pj-h2c-no-lift" style="${Vt} font-size: 7.8px; font-weight: 800; padding-left: 9px; padding-right: 9px; border-radius: 999px; white-space: nowrap; background: ${n.statusBadge==="shubh"?t.emeraldSoft:n.statusBadge==="upay"?t.crimsonSoft:t.saffronSoft}; color: ${n.statusBadge==="shubh"?t.emerald:n.statusBadge==="upay"?t.crimson:t.saffronDeep};">
              <span style="${Gt}">${a(n.dignity)}${n.id!=="rahu"&&n.id!=="ketu"&&n.isRetrograde?" • वक्री (*)":""}${n.isCombust?" • अस्त (^)":""}</span>
            </span>
          </div>
        </div>
        <div class="pj-h2c-no-lift" style="font-size: 8.2px; color: ${t.saffronDeep}; font-weight: 700; margin-bottom: 3px;">
          नक्षत्र: ${a(n.nakshatra)} (चरण ${n.pada}) &nbsp;|&nbsp; कारकत्व: ${a(m)}
        </div>
        <div class="pj-h2c-no-lift" style="font-size: 8.6px; color: ${t.inkPrimary}; line-height: 1.54; direction: ltr; unicode-bidi: isolate;">
          ${ae(w.deduplicateParagraph(n.houseEffect||`${n.hindiName} आपकी कुंडली के ${n.houseInLagna}वें भाव में ${n.rashiName} राशि में स्थित होकर ${n.dignity} अवस्था में फल प्रदान कर रहे हैं।`,"gochar",`graha|${n.id}|${n.houseInLagna}`))}
        </div>
      </div>`},it=`
    ${Q("खण्ड G3 : नवग्रह विचार (सूर्य से गुरु तक)",p,i)}
    ${U("G3","नवग्रह विचार (भाग 1/2) — सूर्य, चंद्र, मंगल, बुध एवं गुरु का विस्तृत प्रभाव","भाव एवं अवस्था आधारित")}
    ${e.planets.slice(0,5).map(nt).join("")}
  `;g.push({sectionCode:"G3",sectionTag:"खण्ड G : नवग्रह विचार (1–5)",html:it});const rt=`
    ${Q("खण्ड G4 : नवग्रह विचार (शुक्र से केतु) एवं शुभ राजयोग",p,i)}
    ${U("G4a","नवग्रह विचार (भाग 2/2) — शुक्र, शनि, राहु एवं केतु","भाव एवं अवस्था आधारित")}
    ${e.planets.slice(5,9).map(nt).join("")}
    ${U("G4b","कुंडली में निर्मित प्रमुख शास्त्रीय योग एवं राजयोग",`${e.rajYogas.length} योग पहचानित`)}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
      ${e.rajYogas.slice(0,6).map(n=>`
          <div class="book-card" style="background:${t.pureIvory}; border:1.2px solid ${t.templeGold}; border-radius:8px; padding:7.5px 9.5px; font-size:8px; line-height:1.45;">
            <div style="display:table; width:100%;">
              <div style="display:table-cell; vertical-align:middle; text-align:left; padding-right:4px;"><b style="color:${t.cosmicNavy}; font-size:8.8px;">${a(n.name)}</b></div>
              <div style="display:table-cell; vertical-align:middle; text-align:right; white-space:nowrap; width:1%;"><span class="book-pill" style="${Vt} padding-left: 7px; padding-right: 7px; border-radius: 999px; background: ${t.emeraldSoft}; color:${t.emerald}; font-weight:800; font-size:7.4px; white-space: nowrap;"><span style="${Gt}">${a(n.strength)}</span></span></div>
            </div>
            <div style="color:${t.saffronDeep}; font-size:7.4px; margin-top:1px;">${a(n.sanskritRule)}</div>
            <div style="margin-top:3px; color:${t.inkPrimary};">${a(n.description)}</div>
          </div>`).join("")}
    </div>
  `;if(g.push({sectionCode:"G4",sectionTag:"खण्ड G : नवग्रह व राजयोग",html:rt}),u){const n=`
      ${Q("खण्ड G5 : 5 शास्त्रीय दोष एवं परिहार (भंग) परीक्षण",p,i)}
      ${U("G5","नियम-आधारित 5 प्रमुख दोष परीक्षण — मंगल, कालसर्प, पितृ, ग्रहण एवं केमद्रुम","परिहार नियमों सहित निष्पक्ष विश्लेषण")}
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
          ${u.yogasAndDoshas.doshas.allList.map((y,$)=>{const S=y.effectiveStatus==="दोष मुक्त",W=y.pariharRulesHi.length>0?`<div style="margin-top:3px; color:${t.emerald}; font-weight:700;">✓ परिहार नियम: ${a(y.pariharRulesHi.join("; "))}</div>`:"";return`
                <tr style="background:${$%2===0?"#FFFDF8":"#FEF6E4"};">
                  <td style="font-weight:800; color:${t.cosmicNavy}; padding: 8px 7px;">${a(y.nameHi)}${y.subTypeHi?`<div style="font-size:7.4px; color:${t.inkMuted}; margin-top:2px;">${a(y.subTypeHi)}</div>`:""}</td>
                  <td style="font-weight:800; padding: 8px 7px; color:${S?t.emerald:y.effectiveStatus==="आंशिक / परिहार युक्त"?t.saffronDeep:t.crimson};">${a(y.effectiveStatus)}</td>
                  <td style="padding: 8px 7px; line-height:1.48;">${a(y.explanationHi)}${W}</td>
                  <td style="padding: 8px 7px; line-height:1.48;">${a(y.remedyHi)}</td>
                </tr>`}).join("")}
        </tbody>
      </table>
      ${jt("dosha_parihar_gochar")}
    `;g.push({sectionCode:"G5",sectionTag:"खण्ड G : 5 दोष व परिहार",html:n});const m=ii(e),A=`
      ${Q("खण्ड G6 : सम्पूर्ण जीवन साढ़ेसाती एवं लाइव ग्रह गोचर",p,i)}
      ${U("G6a",`सम्पूर्ण जीवन शनि साढ़ेसाती आवर्तन तालिका (${e.panchang.moonRashiName} चंद्र राशि)`,u.liveGochar.sadeSatiLabelHi)}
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
          ${m.slice(0,9).map((y,$)=>`
              <tr style="background:${$%2===0?"#FFFDF8":"#FEF6E4"};">
                <td style="font-weight:800; color:${t.cosmicNavy};">${a(y.cycleLabel)}</td>
                <td style="font-weight:700; color:${t.saffronDeep};">${a(y.phaseLabel)}</td>
                <td>${a(y.saturnRashi)}</td>
                <td style="font-variant-numeric: tabular-nums; font-weight:700; white-space: nowrap;">${a(y.approxPeriod)}</td>
                <td style="font-variant-numeric: tabular-nums; white-space: nowrap;">${a(y.ageSpan)}</td>
                <td>${a(y.guidanceHi)}</td>
              </tr>`).join("")}
        </tbody>
      </table>

      ${U("G6b",`लाइव निरयण ग्रह गोचर (${u.liveGochar.computedAtDateHi})`,"चंद्र एवं लग्न सापेक्ष")}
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
          ${u.liveGochar.grahaRows.map((y,$)=>`
              <tr style="background:${$%2===0?"#FFFDF8":"#FEF6E4"};">
                <td class="pj-h2c-no-lift" style="font-weight:700; color:${t.cosmicNavy};">${a(gt(y.nameHi).normalize("NFC"))}${y.id!=="rahu"&&y.id!=="ketu"&&y.isRetrograde?" (व)":""}${y.id!=="moon"&&y.isCombust?" (अ)":""}</td>
                <td class="pj-h2c-no-lift" style="white-space: nowrap; line-height: 1.5; padding: 5.5px 6px; overflow: visible;"><span style="font-family:${G}; font-weight:700; color:${t.cosmicNavy};">${a(gt(y.currentRashiNameHi).normalize("NFC"))}</span>&nbsp;<span style="font-family:'Segoe UI', 'Liberation Sans', Arial, sans-serif; font-variant-numeric: tabular-nums; font-weight:700; font-size:7.35px; color:${t.inkPrimary};">${a(ve(y.degDMS))}</span></td>
                <td style="text-align:center; font-weight:800; color:${t.emerald};">${y.houseFromNatalMoon}</td>
                <td style="text-align:center; font-weight:700;">${y.houseFromNatalLagna}</td>
                <td style="font-weight:700; color:${y.hasVedha?t.saffronDeep:y.isFavorableFromMoon?t.emerald:t.inkMuted};">${y.hasVedha?`वेध (${a(y.vedhaByHi.join(", "))})`:y.isFavorableFromMoon?"शुभ गोचर":"सामान्य"}</td>
                <td>${a(y.effectSummaryHi)}</td>
              </tr>`).join("")}
        </tbody>
      </table>
      ${Xt("after_gochar_g",l,d)}
    `;g.push({sectionCode:"G6",sectionTag:"खण्ड G : साढ़ेसाती एवं लाइव गोचर",html:A})}g.push(We(e,k));for(const n of qe(e,k))g.push(n);g.push(Oe(e,k));const Y=Ee(e),Bt={1:"mars",2:"venus",3:"mercury",4:"moon",5:"sun",6:"mercury",7:"venus",8:"mars",9:"jupiter",10:"saturn",11:"saturn",12:"jupiter"}[e.panchang.lagnaNumber]||"venus",Rt=e.planets.find(n=>n.id===Bt),Ct=e.shadbalaBhava?.planets?.find(n=>n.id===Bt),Nt=Ct?Math.round((Ct.strengthRatio||Ct.totalRupas/Math.max(1,Ct.requiredRupas))*100):null,pt=Nt!==null&&Nt>105&&!Rt?.isCombust&&!Rt?.isDebilitated,Ht=(e.panchang.lagnaLord||"लग्नेश").split(" (")[0].trim(),ct=pt?`लग्नेश ${Ht} षड्बल में पहले से अति बली (${Nt}%, अ-अस्त) होने के कारण ${Y.jeevanRatna.split(" (")[0]} रत्न धारण अनावश्यक है — इसके स्थान पर ${Ht} के मंत्र जप, इष्टदेव (${e.lucky.ishtaDevta.split(" (")[0]}) उपासना एवं सात्विक दान को प्राथमिकता दें।`:"",zt=/रत्न\s*धारण|हीरा|ओपल|माणिक्य|मोती|मूंगा|पन्ना|पुखराज|नीलम|जीवन\s*रत्न/u,Wt=(()=>{const n=w.deduplicateBullets(e.remedies.upayList,"remedy",`h1b|${e.panchang.lagnaNumber}`).slice(0,6);if(!pt)return n.map(y=>wt(ie(y)));let m=!1;const A=n.map(y=>!m&&zt.test(y)?(m=!0,wt(ct)):wt(ie(y)));return m||(A[0]=wt(ct)),A})(),Mt=`
    ${Q("खण्ड H1 : शुद्ध सात्विक वैदिक उपाय, रत्न एवं रुद्राक्ष",p,i)}
    ${U("H1a","लग्नेश आधारित प्रामाणिक रत्न, रुद्राक्ष एवं भाग्यवर्धक तत्व",`${e.panchang.lagnaName} लग्न`)}
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; margin-bottom: 9px;">
      <div class="book-card" style="background:${pt?"#FFF7ED":t.pureIvory}; border:1.4px solid ${pt?"#F59E0B":t.templeGold}; border-radius:9px; padding:9px 11px; font-size:8.3px; line-height:1.5;">
        <div style="font-weight:800; color:${t.saffronDeep};">${pt?"लग्नेश रत्न निर्णय (षड्बल आधारित)":"जीवन रत्न एवं भाग्य रत्न"}</div>
        ${pt?`<div style="font-weight:900; color:#9A3412; font-size:9.1px; margin-top:3px; line-height:1.38;">धारण अनावश्यक (षड्बल ${Nt}% — मंत्र व सात्विक दान श्रेष्ठ)</div>
               <div style="margin-top:3.5px; font-size:7.5px; color:${t.inkMuted}; line-height:1.42;">संदर्भित लग्नेश रत्न: ${a(Y.jeevanRatna)} — लग्नेश ${a(Ht)} स्वयं बली व अ-अस्त होने से रत्न धारण की आवश्यकता नहीं है।</div>`:`<div style="font-weight:900; color:${t.cosmicNavy}; font-size:9.3px; margin-top:2px;">${a(Y.jeevanRatna)}</div>
               <div style="margin-top:3px;"><b>भाग्य रत्न:</b> ${a(Y.bhagyaRatna)}</div><div><b>धारण विधि:</b> ${a(Y.metalAndFinger)}</div>`}
      </div>
      <div class="book-card" style="background:${t.pureIvory}; border:1.4px solid ${t.templeGold}; border-radius:9px; padding:9px 11px; font-size:8.3px; line-height:1.5;">
        <div style="font-weight:800; color:${t.saffronDeep};">कल्याणकारी रुद्राक्ष</div>
        <div style="font-weight:900; color:${t.cosmicNavy}; font-size:9.5px; margin-top:2px;">${a(Y.primaryRudraksha)}</div>
        <div style="margin-top:2px; font-size:7.9px;"><b>सहायक:</b> ${a(Y.secondaryRudraksha)}</div>
        <div style="margin-top:3px;"><b>इष्टदेव:</b> ${a(e.lucky.ishtaDevta)}</div>
        <div><b>शुभ वार / रंग:</b> ${a(e.lucky.luckyDays)} • ${a(e.lucky.luckyColors)}</div>
      </div>
      <div class="book-card" style="background:${t.pureIvory}; border:1.4px solid ${t.templeGold}; border-radius:9px; padding:9px 11px; font-size:8.3px; line-height:1.55;">
        <div style="font-weight:800; color:${t.saffronDeep};">दैनिक सिद्ध बीज मंत्र</div>
        <div class="book-beej-mantra" style="font-weight:700; color:${t.emerald}; font-size:9px; margin-top:4px; line-height:1.65; padding: 2px 0; overflow: visible;">
          ${a(ie(e.lucky.beejMantra))}
        </div>
        <div style="margin-top:4px;"><b>शुभ अंक व दिशा:</b> ${a(e.lucky.luckyNumbers)} • ${a(e.lucky.luckyDirection)}</div>
      </div>
    </div>

    ${U("H1b","व्यक्तिगत शुद्ध सात्विक वैदिक उपाय (कोई तांत्रिक या भय-आधारित क्रिया नहीं)","धार्मिक, सरल एवं शास्त्रसम्मत")}
    <div class="book-card" style="background:${t.pureIvory}; border:1.3px solid ${t.templeGold}; border-radius:9px; padding:10px 13px; font-size:8.4px; line-height:1.62; margin-bottom: 9px;">
      ${Wt.map((n,m)=>`<div style="margin-top:${m===0?0:4.5}px;"><b style="color:${t.saffronDeep};">${m+1}.</b> ${a(n)}</div>`).join("")}
    </div>

    ${U("H1c","नवग्रह सात्विक मंत्र एवं दान संदर्भ तालिका","आवश्यकतानुसार जप व दान")}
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
        ${ni.map((n,m)=>`
          <tr style="background:${m%2===0?"#FFFDF8":"#FEF6E4"};">
            <td class="pj-h2c-no-lift" style="font-weight:700; color:${t.cosmicNavy}; padding: 6px 7px; line-height: 1.55; white-space: nowrap;">${a(gt(n.graha).normalize("NFC"))}</td>
            <td class="book-beej-mantra pj-h2c-no-lift" style="font-weight:600; font-size: 8.05px; color:${t.emerald}; padding: 6px 8px; line-height: 1.7; overflow: visible; white-space: nowrap; word-break: keep-all; overflow-wrap: normal;"><span class="pj-h2c-no-lift" style="display: inline-block; white-space: nowrap; direction: ltr; unicode-bidi: isolate;">${a(ie(n.mantra))}</span></td>
            <td class="pj-h2c-no-lift" style="font-weight:500; color:${t.inkPrimary}; padding: 6px 8px; line-height: 1.55; white-space: normal;">${a(gt(n.daan).normalize("NFC"))}</td>
            <td class="pj-h2c-no-lift" style="font-weight:600; color:${t.saffronDeep}; padding: 6px 7px; line-height: 1.55; white-space: nowrap;">${a(gt(n.day).normalize("NFC"))}</td>
          </tr>`).join("")}
      </tbody>
    </table>
  `;g.push({sectionCode:"H",sectionTag:"खण्ड H : शुद्ध सात्विक वैदिक उपाय",html:Mt}),g.push(Je(e,k));const Lt=e.lagnaChart.find(n=>n.houseNumber===4),Et=e.planets.find(n=>n.id==="moon"),at=e.planets.find(n=>n.id==="venus"),Ft=Lt&&Et&&at?`चतुर्थ भाव में ${Lt.rashiName} राशि, मातृ-मन कारक चन्द्रमा (${Et.rashiName.split(" ")[0]} राशि, भाव ${Et.houseInLagna}) एवं सुख-वैभव कारक शुक्र (${at.rashiName.split(" ")[0]} राशि, भाव ${at.houseInLagna}) की वास्तविक D-1 स्थिति पारिवारिक सामंजस्य का मार्गदर्शन करती है।`:"",bt=[{title:e.predictions.personality.title,body:w.deduplicateParagraph(e.predictions.personality.summary,"gochar",`h2a|personality|${e.panchang.lagnaNumber}`),extra:e.predictions.personality.keyTraits.join(" • ")},{title:e.predictions.career.title,body:w.deduplicateParagraph(e.predictions.career.summary,"career",`h2a|career|${e.panchang.lagnaNumber}`),extra:e.predictions.career.peakYears},{title:e.predictions.wealth.title,body:w.deduplicateParagraph(e.predictions.wealth.summary,"finance",`h2a|wealth|${e.panchang.lagnaNumber}`),extra:e.predictions.wealth.highlights.join(" • ")},{title:e.predictions.marriage.title,body:w.deduplicateParagraph(`${e.predictions.marriage.summary}${Ft?` ${Ft}`:""}`,"family",`h2a|family|${e.panchang.lagnaNumber}`),extra:`जीवनसाथी स्वभाव: ${e.predictions.marriage.spouseNature}`},{title:e.predictions.education.title,body:w.deduplicateParagraph(e.predictions.education.summary,"dasha",`h2a|education|${e.panchang.lagnaNumber}`)},{title:e.predictions.health.title,body:w.deduplicateParagraph(e.predictions.health.summary,"health",`h2a|health|${e.panchang.lagnaNumber}`),extra:e.predictions.health.careAreas.join(" • ")}],lt=`
    ${Q("खण्ड H2 : सम्पूर्ण जीवन फलादेश एवं प्रमुख समय-सीमा",p,i)}
    ${U("H2a","जीवन के 6 प्रमुख क्षेत्रों का संतुलित वैदिक मार्गदर्शन",`${e.panchang.lagnaName} लग्न • ${e.panchang.moonRashiName} राशि`)}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 9px;">
      ${bt.map(n=>`
          <div class="book-card pj-h2c-no-lift" style="background:${t.pureIvory}; border:1.3px solid ${t.templeGold}; border-radius:9px; padding:9px 11px; font-size:8.2px; line-height:1.48;">
            <div class="pj-h2c-no-lift" style="font-weight:900; color:${t.cosmicNavy}; font-size:9.2px; border-bottom:1px solid ${t.borderMuted}; padding-bottom:3.5px; margin-bottom:4.5px;">
              ✦ ${a(wt(n.title))}
            </div>
            <div class="pj-h2c-no-lift" style="color:${t.inkPrimary}; direction: ltr; unicode-bidi: isolate;">${ae(wt(n.body))}</div>
            ${n.extra?`<div class="pj-h2c-no-lift" style="margin-top:4.5px; color:${t.saffronDeep}; font-weight:700; font-size:7.8px;">${ae(wt(n.extra))}</div>`:""}
          </div>`).join("")}
    </div>

    ${u&&u.lifeTimeline.length>0?`
          ${U("H2b","प्रमुख जीवन समय-सीमा एवं आवर्तन मील के पत्थर (Life Timeline)","महादशा, गुरु व शनि आवर्तन")}
          <table class="book-table" style="font-size: 7.7px;">
            <thead>
              <tr>
                <th style="width: 15%;">आयु / वर्ष</th>
                <th style="width: 33%;">चरण शीर्षक</th>
                <th style="width: 52%;">संक्षिप्त मार्गदर्शन</th>
              </tr>
            </thead>
            <tbody>
              ${u.lifeTimeline.filter(n=>n.phaseType!=="ANTARDASHA").slice(0,7).map((n,m)=>`
                  <tr style="background:${n.isCurrent?t.emeraldSoft:m%2===0?"#FFFDF8":"#FEF6E4"};">
                    <td style="font-variant-numeric: tabular-nums; font-weight:800; white-space: nowrap;">${n.startAge} – ${n.endAge} वर्ष</td>
                    <td style="font-weight:800; color:${n.isCurrent?t.emerald:t.cosmicNavy};">${a(n.titleHi)}</td>
                    <td>${a(n.summaryHi)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>`:""}
  `;g.push({sectionCode:"H2",sectionTag:"खण्ड H : जीवन फलादेश व समयरेखा",html:lt});const It=`
    ${Q("खण्ड I : आचार्य आशीर्वचन, प्रामाणिकता मुहर एवं समापन",p,i)}
    ${U("I1","जीवन के प्रबल पक्ष एवं विशेष सावधानियाँ","व्यक्तिगत सारांश")}
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 12px;">
      <div class="book-card" style="background: ${t.emeraldSoft}; border: 1.3px solid #10B981; border-radius: 9px; padding: 10px 12px; font-size: 8.5px; line-height: 1.55;">
        <div style="font-weight: 900; color: #065F46; font-size: 9.5px; margin-bottom: 5px;">✓ प्रमुख शक्तियाँ (Strengths)</div>
        ${w.deduplicateBullets(e.remedies.strengths.length>0?e.remedies.strengths:["लग्नेश व त्रिकोण भावों की शुभ स्थिति से जीवन में निरंतर उन्नति।"],"gochar","i1-str").slice(0,5).map(n=>`<div style="margin-top:3px;">• ${a(n)}</div>`).join("")}
      </div>
      <div class="book-card" style="background: ${t.saffronSoft}; border: 1.3px solid ${t.templeGold}; border-radius: 9px; padding: 10px 12px; font-size: 8.5px; line-height: 1.55;">
        <div style="font-weight: 900; color: ${t.saffronDeep}; font-size: 9.5px; margin-bottom: 5px;">✦ विवेकपूर्ण सावधानियाँ (Precautions)</div>
        ${(()=>{const n=w.deduplicateBullets(e.remedies.precautions.length>0?e.remedies.precautions:["महत्वपूर्ण निर्णयों में धैर्य, सात्विक आहार और दशा-गोचर का ध्यान रखें।"],"remedy","i1-pre").slice(0,5);if(!pt)return n.map(y=>`<div style="margin-top:3px;">• ${a(wt(y))}</div>`).join("");let m=!1;const A=n.map(y=>!m&&zt.test(y)?(m=!0,wt(ct)):wt(y));return m||A.splice(0,0,wt(ct)),A.slice(0,5).map(y=>`<div style="margin-top:3px;">• ${a(y)}</div>`).join("")})()}
      </div>
    </div>

    ${U("I2","आचार्य पण्डित शशांक शर्मा का आशीर्वचन एवं गणना प्रामाणिकता प्रमाण-पत्र","PANDIT JI ONLINE")}
    <div class="book-card" style="background: ${t.pureIvory}; border: 1.8px solid ${t.templeGold}; border-radius: 11px; padding: 14px 16px; text-align: center;">
      <div style="display: flex; justify-content: center; margin-bottom: 8px;">
        ${Jt(56,i,2.5)}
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
          <b>वेबसाइट:</b> ${ee(t.saffronDeep)}
        </div>
        <div style="text-align: right;">
          <b>${a(Dt.founderHi)}</b><br/>
          <span style="color:${t.inkMuted};">${a(Dt.locationHi)}</span>
        </div>
      </div>
    </div>

    ${Te(l,d)}
  `;return g.push({sectionCode:"I",sectionTag:"खण्ड I : आशीर्वचन एवं समापन",html:It}),g.map(n=>({...n,html:n.html.replace(/>([^<]+)</g,(m,A)=>A.includes("))")?`>${A.replace(/\){2,}/g,")")}<`:m)}))}const me=`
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
    font-family: ${G};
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
`;function ke(e,l,o){return e.isCover?`
      <div class="vedic-book-a4-page" style="padding: 16px 18px;">
        <div class="vedic-book-a4-body--cover">${e.html}</div>
      </div>
    `:`
    <div class="vedic-book-a4-page">
      <div class="vedic-book-a4-body${e.html.includes("book-banner-slot")||e.html.includes('class="book-banner"')?" vedic-book-a4-body--has-banner":""}">${e.html}</div>
      <div class="vedic-book-a4-footer">
        <span>पण्डित जी ऑनलाइन (PANDIT JI ONLINE) • ${a(Dt.founderHi)} • ${ee(t.inkMuted)}</span>
        <span style="color:${t.cosmicNavy}; font-weight:800; white-space: nowrap;">पृष्ठ ${l} / ${o}</span>
      </div>
    </div>
  `}function Fe(e,l){if(l==="hi")return;const o=(e.ownerDocument||document).createTreeWalker(e,NodeFilter.SHOW_TEXT),r=[];let d;for(;d=o.nextNode();)d.nodeType===Node.TEXT_NODE&&d.nodeValue&&/[\u0900-\u097F]/.test(d.nodeValue)&&r.push(d);for(const c of r)c.nodeValue&&(c.nodeValue=Me(c.nodeValue,l))}async function li(e){const l=e.ownerDocument||document,o=Array.from(e.querySelectorAll("svg"));for(const r of o)try{const d=parseFloat(r.getAttribute("width")||"240")||240,c=parseFloat(r.getAttribute("height")||"240")||240,i=r.cloneNode(!0);i.setAttribute("xmlns","http://www.w3.org/2000/svg"),i.setAttribute("width",String(d)),i.setAttribute("height",String(c));const p=new XMLSerializer().serializeToString(i),s="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(p),h=await new Promise(b=>{const u=new Image,g=window.setTimeout(()=>b(""),1800);u.onload=()=>{window.clearTimeout(g);try{const w=document.createElement("canvas");w.width=Math.max(120,Math.round(d*2.6)),w.height=Math.max(120,Math.round(c*2.6));const k=w.getContext("2d");if(k){k.fillStyle=t.warmIvory,k.fillRect(0,0,w.width,w.height),k.drawImage(u,0,0,w.width,w.height);const M=w.toDataURL("image/png");w.width=0,w.height=0,b(M);return}}catch{}b("")},u.onerror=()=>{window.clearTimeout(g),b("")},u.src=s});if(h){const b=l.createElement("img");b.src=h,b.width=d,b.height=c;const u=r.style?.display||"",g=u==="inline"||u==="inline-block";b.style.cssText=g?`width:${d}px;height:${c}px;display:inline-block;vertical-align:middle;`:`width:${d}px;height:${c}px;display:block;margin:0 auto;`,r.parentNode?.replaceChild(b,r)}}catch{}}function si(e,l,o,r,d,c){const i=Math.max(0,Math.min(c,r/2,d/2));e.beginPath(),e.moveTo(l+i,o),e.lineTo(l+r-i,o),e.arcTo(l+r,o,l+r,o+i,i),e.arcTo(l+r,o+d,l+r-i,o+d,i),e.lineTo(l+i,o+d),e.arcTo(l,o+d,l,o+d-i,i),e.arcTo(l,o,l+i,o,i),e.closePath()}function di(e){const l=e.ownerDocument||document,o=Array.from(e.querySelectorAll(".book-banner-badge, .book-pill, .book-banner-pill"));if(!o.length)return;const r=4;for(const d of o)try{const c=(d.textContent||"").replace(/\s+/g," ").trim();if(!c)continue;const i=d.classList.contains("book-banner-badge"),p=l.defaultView?.getComputedStyle(d),s=d.getBoundingClientRect(),h=Math.max(7,parseFloat(p?.fontSize||(i?"8":"8.2"))||8),b=p?.fontWeight||"800",u=p?.color||"#FFFFFF",g=p?.whiteSpace==="nowrap";if(!i&&!g&&s.height>h*3.6)continue;const w=d.getAttribute("data-badge-bg")||(p&&p.backgroundColor&&p.backgroundColor!=="rgba(0, 0, 0, 0)"?p.backgroundColor:i?"#FF6F00":"rgba(15, 23, 42, 0.9)"),k=parseFloat(p?.borderTopWidth||"0")||0,M=p?.borderTopColor||"transparent",E=parseFloat(p?.borderTopLeftRadius||"999")||0,T=Math.max(6,Math.round(parseFloat(p?.paddingLeft||(i?"10":"9"))||9)),x=l.createElement("canvas"),F=x.getContext("2d");if(!F)continue;const C=`${b} ${h}px ${G}`;F.font=C;const N=F.measureText(c),R=Math.ceil(Math.max(N.width,(N.actualBoundingBoxLeft||0)+(N.actualBoundingBoxRight||0))),v=i?Math.max(19,Math.round(s.height||19)):Math.max(19,Math.round(s.height||h+11)),H=Math.max(40,R+28),L=v+18;x.width=Math.round(H*r),x.height=Math.round(L*r),F.save(),F.scale(r,r),F.font=C,F.fillStyle=u,F.textAlign="center",F.textBaseline="middle",F.fillText(c,H/2,L/2),F.restore();let D=x.width,P=-1,V=x.height,q=-1;try{const X=F.getImageData(0,0,x.width,x.height).data,dt=x.width,nt=x.height;for(let it=0;it<nt;it++){const rt=it*dt*4;for(let Y=0;Y<dt;Y++)X[rt+Y*4+3]>20&&(Y<D&&(D=Y),Y>P&&(P=Y),it<V&&(V=it),it>q&&(q=it))}}catch{}const Z=P>=D&&q>=V,f=Z?(P-D+1)/r:R,j=Z?(q-V+1)/r:h*1.25,z=Math.max(v,Math.ceil(j+7+k*2)),B=Math.ceil(Math.max(f+T*2+k*2,i?0:s.width||0)),O=l.createElement("canvas");O.width=Math.round(B*r),O.height=Math.round(z*r);const I=O.getContext("2d");if(!I){x.width=0,x.height=0;continue}I.save(),I.scale(r,r);const ot=k>0?k/2:0,mt=E>=z/2?z/2:E;if(si(I,ot,ot,B-ot*2,z-ot*2,Math.max(0,mt-ot)),I.fillStyle=w,I.fill(),k>0&&M&&M!=="transparent"&&M!=="rgba(0, 0, 0, 0)"&&(I.lineWidth=k,I.strokeStyle=M,I.stroke()),I.restore(),Z){const X=(D+P)/2,dt=(V+q)/2,nt=Math.round((O.width-1)/2-X),it=Math.round((O.height-1)/2-dt);I.drawImage(x,nt,it)}else{I.save(),I.scale(r,r),I.font=C,I.fillStyle=u,I.textAlign="center",I.textBaseline="alphabetic";const X=I.measureText(c),dt=X.actualBoundingBoxAscent>0?X.actualBoundingBoxAscent:h*.72,nt=X.actualBoundingBoxDescent>=0?X.actualBoundingBoxDescent:h*.2;I.fillText(c,B/2,z/2+(dt-nt)/2),I.restore()}const kt=O.toDataURL("image/png");if(x.width=0,x.height=0,O.width=0,O.height=0,kt){const X=l.createElement("img");X.className=i?"book-banner-badge-img":"book-pill-img",X.src=kt,X.alt=c,X.width=B,X.height=z,i?X.style.cssText=`width:${B}px;height:${z}px;display:block;align-self:flex-start;margin-bottom:5px;flex-shrink:0;`:X.style.cssText=`width:${B}px;height:${z}px;display:inline-block;vertical-align:middle;flex-shrink:0;`,d.parentNode?.replaceChild(X,d)}}catch{}}function pi(){if(typeof document>"u"||!document.head)return;const e="pj-pdf-noto-devanagari-font";if(document.getElementById(e))return;const l=document.createElement("link");l.id=e,l.rel="stylesheet",l.href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&family=Noto+Sans+Symbols:wght@400;700&family=Noto+Sans+Symbols+2&display=swap",document.head.appendChild(l)}async function De(e){pi(),await Ie(e,3500)}async function ci(e){const l=Array.from(e.querySelectorAll("img"));await Promise.all(l.map(o=>new Promise(r=>{const d=()=>{typeof o.decode=="function"?o.decode().then(()=>r()).catch(()=>r()):r()};if(o.complete&&o.naturalWidth>0){d();return}const c=window.setTimeout(r,900);o.onload=()=>{window.clearTimeout(c),d()},o.onerror=()=>{window.clearTimeout(c),r()}})))}async function Ne(e,l={}){const o={cleanMode:!!l.cleanMode,chartStyle:l.chartStyle||"north",language:l.language||"hi"},r=await Qt(),d=oe(e,r,o),c=`PanditJiOnline_Kundali_Book_${xe(e.input.name)}`,i=d.map((g,w)=>`
      <section class="vector-print-page${!g.isCover&&(g.html.includes("book-banner-slot")||g.html.includes('class="book-banner"'))?" vector-print-page--has-banner":""}">
        ${g.html}
        ${g.isCover?"":`<div style="margin-top: 8px; border-top: 1px solid ${t.templeGold}; padding-top: 4px; display: flex; align-items: center; justify-content: space-between; font-size: 7.7px; font-weight: 700; color: ${t.inkMuted};">
                 <span>पण्डित जी ऑनलाइन (PANDIT JI ONLINE) • ${a(Dt.founderHi)} • ${ee(t.inkMuted)}</span>
                 <span style="white-space: nowrap;">पृष्ठ ${w+1} / ${d.length}</span>
               </div>`}
      </section>`).join(""),p=`<!DOCTYPE html>
<html lang="${o.language==="hi"?"hi":"en"}">
<head>
  <meta charset="utf-8" />
  <title>${a(c)}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&family=Noto+Sans+Symbols:wght@400;700&family=Noto+Sans+Symbols+2&display=swap" />
  <style>${me}</style>
</head>
<body>
  <div id="vector-book-root">${i}</div>
</body>
</html>`,s=document.getElementById("panditji-vector-print-iframe");s&&s.remove();const h=document.createElement("iframe");h.id="panditji-vector-print-iframe",h.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none;",document.body.appendChild(h);const b=h.contentDocument||h.contentWindow?.document;if(!b)return!1;b.open(),b.write(p),b.close();const u=b.getElementById("vector-book-root");return u&&o.language!=="hi"&&Fe(u,o.language),await De(b),setTimeout(()=>{try{h.contentWindow?.focus(),h.contentWindow?.print()}catch{}setTimeout(()=>{document.body.contains(h)&&document.body.removeChild(h)},6e4)},450),!0}function hi(){typeof window>"u"||(Qt().catch(()=>{}),ue().catch(()=>{}))}function ne(){return new Promise(e=>{typeof window<"u"&&typeof window.requestAnimationFrame=="function"?window.requestAnimationFrame(()=>window.setTimeout(e,16)):window.setTimeout(e,16)})}function gi(e,l){let o=Math.max(1,e),r=4,d=4,c=null;const i=document.createElement("div");i.id="panditji-book-pdf-progress",i.style.cssText=`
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
    font-family: ${G};
    color: #FFFDF7;
    box-sizing: border-box;
  `,i.innerHTML=`
    <div style="display:flex; align-items:center; gap:11px;">
      ${Jt(36,l,1.8)}
      <div style="flex:1; min-width:0;">
        <div style="font-size:12px; font-weight:800; color:#FFFDF7; line-height:1.3;">4K वैदिक कुंडली पुस्तक तैयार हो रही है</div>
        <div id="pj-pdf-prog-text" style="font-size:11px; color:#F1F5F9; margin-top:2px; font-weight:600;">कुंडली डेटा व QR तैयार हो रहे हैं...</div>
      </div>
      <div id="pj-pdf-prog-pct" style="font-size:12px; font-weight:900; color:color-mix(in srgb, var(--theme-accent, #FDE68A) 52%, #FFFDF7 48%); font-family:monospace; flex-shrink:0;">4%</div>
    </div>
    <div style="margin-top:9px; width:100%; height:7px; background:color-mix(in srgb, var(--theme-bg, #0F172A) 65%, rgba(255,253,247,0.16) 35%); border-radius:999px; overflow:hidden; border:1px solid color-mix(in srgb, var(--theme-primary, #D97706) 45%, #F59E0B 25%);">
      <div id="pj-pdf-prog-fill" style="width:4%; height:100%; background:linear-gradient(90deg, var(--theme-primary, ${t.saffron}), var(--theme-accent, ${t.templeGold}), #FDE68A); border-radius:999px; transition:width 180ms ease-out;"></div>
    </div>
  `;const p=(u,g)=>{const w=Math.max(r,Math.min(100,Math.round(u)));r=w;const k=i.querySelector("#pj-pdf-prog-text"),M=i.querySelector("#pj-pdf-prog-pct"),E=i.querySelector("#pj-pdf-prog-fill");g&&k&&(k.textContent=g),M&&(M.textContent=`${w}%`),E&&(E.style.width=`${w}%`)},s=()=>{c!==null&&(window.clearInterval(c),c=null)},h=()=>{c===null&&(c=window.setInterval(()=>{r<d&&p(r+1)},280))},b=(u,g,w)=>{p(u,g),d=Math.max(r,Math.min(99,Math.round(w??u))),d>r&&h()};return{root:i,setStage:b,updatePage:(u,g,w)=>{g>0&&(o=g);const k=28+(u-1)/o*68,M=28+u/o*68;if(w==="start"){const E=Math.max(r,Math.round(k+.35*(M-k))),T=Math.min(96,Math.max(E,Math.floor(M)));b(E,`पृष्ठ ${u} / ${o} तैयार हो रहा है...`,T)}else{const E=Math.min(96,Math.round(M));b(E,`पृष्ठ ${u} / ${o} तैयार`,E)}},stop:s}}function mi(e,l,o,r,d,c,i){const p=document.getElementById("panditji-book-pdf-ready-modal");p&&p.remove();const s=(e.size/(1024*1024)).toFixed(2),h=document.createElement("div");h.id="panditji-book-pdf-ready-modal",h.style.cssText="position:fixed;inset:0;z-index:2147483647;background:rgba(5,8,18,0.8);backdrop-filter:blur(7px);display:flex;align-items:center;justify-content:center;padding:16px;";const b=document.createElement("div");b.className="pj-velvet-glass-modal",b.style.cssText=`width:100%;max-width:440px;background:linear-gradient(135deg, rgba(255,255,255,0.095) 0%, rgba(255,253,247,0.02) 34%, transparent 60%), linear-gradient(155deg, var(--theme-velvet-modal-top, rgba(24,20,38,0.88)) 0%, var(--theme-velvet-modal-bottom, rgba(14,16,30,0.92)) 100%) !important;backdrop-filter:blur(12px) saturate(135%);-webkit-backdrop-filter:blur(12px) saturate(135%);border:1px solid var(--theme-velvet-border, rgba(255,223,140,0.36)) !important;border-radius:20px;padding:22px 20px;box-shadow:0 22px 54px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.18);color:#FFFDF7;font-family:${G};text-align:center;box-sizing:border-box;`,b.innerHTML=`
    <div style="display:flex; justify-content:center; margin-bottom:10px;">
      ${Jt(56,i,2.5)}
    </div>
    <div style="font-size:16.5px;font-weight:900;color:#FFFDF7;line-height:1.35;text-shadow:0 1px 2px rgba(0,0,0,0.35);">4K बृहत् कुंडली पुस्तक PDF तैयार है</div>
    <div style="display:inline-block;margin-top:6px;padding:4px 12px;border-radius:999px;background:var(--theme-velvet-subcard, #1d1a2f);border:1px solid var(--theme-velvet-subborder, rgba(255,223,140,0.26));font-size:11.5px;color:var(--theme-label-safe, #FDE68A);font-weight:800;">
      ${a(r.input.name)} • ${c} पृष्ठ • ${s} MB • ${d.cleanMode?"Clean PDF मोड":"ब्रांडेड वैदिक पुस्तक"}
    </div>
    <div style="font-size:11px;color:#F1F5F9;margin-top:9px;line-height:1.55;">
      यदि ऑटो-डाउनलोड शुरू न हुआ हो, तो नीचे दिए गए बटन पर टैप करके तुरंत सेव या WhatsApp पर शेयर करें।
    </div>
    <div style="display:flex;flex-direction:column;gap:9px;margin-top:15px;">
      <a id="pj-book-dl-link" href="${l}" download="${a(o)}" style="display:block;width:100%;padding:12px 14px;border-radius:12px;background:linear-gradient(135deg, color-mix(in srgb, var(--theme-primary, #D97706) 80%, #F59E0B 20%) 0%, color-mix(in srgb, var(--theme-accent, #F59E0B) 68%, var(--theme-primary, #B45309) 32%) 100%);color:#FFFDF7;font-weight:900;font-size:13px;text-decoration:none;border:1px solid color-mix(in srgb, var(--theme-accent, #FDE68A) 52%, #FFFDF7 24%);box-shadow:0 8px 22px rgba(0,0,0,0.4);text-shadow:0 1px 2px rgba(0,0,0,0.45);box-sizing:border-box;">
        ⬇ अभी कुंडली पुस्तक PDF डाउनलोड करें (${s} MB)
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
  `,h.appendChild(b),document.body.appendChild(h);const u=()=>{h.remove(),setTimeout(()=>URL.revokeObjectURL(l),6e4)};b.querySelector("#pj-book-close-btn")?.addEventListener("click",u),h.addEventListener("click",g=>{g.target===h&&u()}),b.querySelector("#pj-book-share-btn")?.addEventListener("click",async()=>{try{const g=new File([e],o,{type:"application/pdf"});if(navigator.canShare&&navigator.canShare({files:[g]})){await navigator.share({files:[g],title:`${r.input.name} — Janam Kundali Book`,text:`पण्डित जी ऑनलाइन बृहत् जन्म कुंडली पुस्तक (${Dt.websiteDisplay})`}),u();return}}catch{}b.querySelector("#pj-book-dl-link")?.click()}),b.querySelector("#pj-book-vector-btn")?.addEventListener("click",()=>{u(),Ne(r,d)})}async function bi(e,l={}){const o={cleanMode:!!l.cleanMode,chartStyle:l.chartStyle||"north",language:l.language||"hi"},r=gi(30,Pe());document.body.appendChild(r.root),r.setStage(8,"PDF इंजन व QR कोड तैयार हो रहे हैं...",18),await ne();let d,c=null,i=null;try{const[b,u]=await Promise.all([Qt(),ue()]);d=b,c=u.jsPDF,i=u.html2canvas}catch(b){throw r.stop(),document.body.contains(r.root)&&document.body.removeChild(r.root),b}if(typeof c!="function"||typeof i!="function")throw r.stop(),document.body.contains(r.root)&&document.body.removeChild(r.root),new Error("PDF libraries failed to initialize");r.setStage(20,"वैदिक फ़ॉन्ट व लेआउट तैयार हो रहा है...",23);const p=794,s=1123,h=document.createElement("iframe");h.id="panditji-book-pdf-capture-iframe",h.style.cssText=`position:fixed;left:-9999px;top:0;width:${p}px;height:${s}px;border:0;margin:0;padding:0;z-index:-1;pointer-events:none;background:${t.warmIvory};`,document.body.appendChild(h);try{const b=h.contentDocument||h.contentWindow?.document;if(!b)throw new Error("Could not create capture iframe document");b.open(),b.write(`<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800;900&family=Noto+Sans+Symbols:wght@400;700&family=Noto+Sans+Symbols+2&display=swap" />
  <style>${me}</style>
</head>
<body style="margin:0;padding:0;background:${t.warmIvory};">
  <div id="book-pdf-host" style="width:${p}px;height:${s}px;overflow:hidden;"></div>
</body>
</html>`),b.close();const u=b.getElementById("book-pdf-host");if(!u)throw new Error("Book PDF host missing");await De(b),r.setStage(24,"30 पृष्ठ व उच्च-गुणवत्ता कुंडली चार्ट बन रहे हैं...",27),await ne();const g=oe(e,d,o,!0);r.setStage(28,`पृष्ठ 1 / ${g.length} तैयार हो रहा है...`,30),await ne();const w=new c({orientation:"portrait",unit:"mm",format:"a4",compress:!0}),k=typeof window<"u"&&(window.innerWidth<768||typeof navigator<"u"&&typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<=4)?1.75:2;for(let N=0;N<g.length;N++){r.updatePage(N+1,g.length,"start"),u.innerHTML=ke(g[N],N+1,g.length);const R=u.querySelector(".vedic-book-a4-page");if(!R)continue;o.language!=="hi"&&Fe(R,o.language),await li(R),di(R),await ci(R),await new Promise(D=>setTimeout(D,N===0?20:8));const v=document.fonts;v?.ready&&await v.ready;const H=await i(R,{scale:k,useCORS:!0,allowTaint:!1,imageTimeout:2500,backgroundColor:t.warmIvory,width:p,height:s,windowWidth:p,windowHeight:s,logging:!1,onclone:D=>{Be(D,".vedic-book-a4-page")}}),L=H.toDataURL("image/jpeg",.85);N>0&&w.addPage(),w.addImage(L,"JPEG",0,0,210,297,void 0,"FAST"),H.width=0,H.height=0,u.innerHTML="",r.updatePage(N+1,g.length,"done")}r.setStage(98,"कुंडली पुस्तक PDF फ़ाइल सेव हो रही है...",99),await ne();const M=xe(e.input.name),E=o.cleanMode?"_Clean":"",T=`PanditJiOnline_Kundali_Book_${M}${E}.pdf`,x=w.output("arraybuffer"),F=new Blob([x],{type:"application/pdf"}),C=URL.createObjectURL(F);r.setStage(100,"कुंडली पुस्तक PDF तैयार है!");try{const N=document.createElement("a");N.href=C,N.download=T,N.style.display="none",document.body.appendChild(N),N.click(),setTimeout(()=>{document.body.contains(N)&&document.body.removeChild(N)},2e3)}catch{}return mi(F,C,T,e,o,g.length,d.appLogoDataUrl),!0}finally{r.stop(),document.body.contains(h)&&document.body.removeChild(h),document.body.contains(r.root)&&document.body.removeChild(r.root)}}async function ui(e,l={}){const o={cleanMode:!!l.cleanMode,chartStyle:l.chartStyle||"north",language:l.language||"hi"},r=await Qt(),d=oe(e,r,o),c=d.map((i,p)=>ke(i,p+1,d.length));return{pages:d,sharedCss:me,qrs:r,wrappedDiscretePages:c}}export{oe as buildAllKundaliBookPages,ui as buildKundaliBookPayload,bi as downloadKundaliBookPDF,hi as prewarmKundaliBookPdfAssets,Ne as printKundaliBookVectorPDF};
