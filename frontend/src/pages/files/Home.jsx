import { useState, useRef, useEffect } from 'react';
import '../style/Home.css';
import CategoryPage from './CategoryPage.jsx';
import LoginPage from './LoginPage.jsx';
import AboutPage from './AboutPage.jsx';
import CreatePostPage from './CreatePostPage.jsx';
import ProductDetailPage from './ProductDetailPage.jsx';
import ProfilePage from './ProfilePage.jsx';
import Footer from './Footer.jsx';
import { LANGUAGES, UI_TEXT, FOOTER_TEXT, EXTRA_TEXT } from '../../i18n.js';
import heroFarmer from '../../assets/hero-farmer.jpg';
import empoweringFarmers from '../../assets/empowering-farmers.jpg';
import dairyImg from '../../assets/dairy.jpg';
import grainsImg from '../../assets/grains.jpg';
import fertilizerImg from '../../assets/fertilizer.jpg';

const NAV_DROPDOWNS = {
  उत्पाद: ['अनाज व दालें', 'सब्ज़ियां व फल', 'बीज व उर्वरक', 'डेयरी व पशुधन'],
  मशीनरी: ['ट्रैक्टर किराए पर', 'हार्वेस्टर', 'सीड ड्रिल व हल', 'स्प्रेयर व पंप'],
};

const FEATURES = [
  {
    title: 'ताज़े उत्पाद खरीदें',
    subtitle: 'सीधे किसानों से',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    title: 'अपनी उपज बेचें',
    subtitle: 'पाएं बेहतर दाम',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
  },
  {
    title: 'कृषि मशीनरी किराए पर',
    subtitle: 'सबसे सही दरों पर',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="7" cy="17" r="3" />
        <circle cx="18" cy="17" r="2" />
        <path d="M10 17h6M4 17V9h7l2 4h5v4" />
        <path d="M7 9V5h4" />
      </svg>
    ),
  },
  {
    title: 'भरोसेमंद व सत्यापित',
    subtitle: 'सुरक्षित लेन-देन',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'नज़दीक खोजें',
    subtitle: 'स्थानीय सौदे पाएं',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

const CATEGORIES = [
  {
    title: 'कृषि मशीनरी व उपकरण',
    image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=600&q=80',
    subcategories: [
      'ट्रैक्टर',
      'मिनी ट्रैक्टर',
      'कंबाइन हार्वेस्टर',
      'रोटावेटर',
      'कल्टीवेटर',
      'हैरो (डिस्क हैरो)',
      'प्लाऊ / हल',
      'एमबी प्लाऊ',
      'सीड ड्रिल',
      'मल्टी-क्रॉप प्लांटर',
      'जीरो टिल सीड ड्रिल',
      'थ्रेशर',
      'धान थ्रेशर',
      'गेहूं थ्रेशर',
      'मक्का थ्रेशर',
      'पावर टिलर',
      'पावर वीडर',
      'ब्रश कटर',
      'चाफ कटर / कुट्टी मशीन',
      'रीपर / बाइंडर',
      'लेज़र लैंड लेवलर',
      'स्ट्रॉ रीपर (भूसा मशीन)',
      'बेलर मशीन',
      'मल्चर मशीन',
      'पोस्ट होल डिगर (गड्ढा मशीन)',
      'आलू बोने की मशीन',
      'आलू खुदाई मशीन',
      'गन्ना कटर मशीन',
      'स्प्रेयर मशीन',
      'बैटरी स्प्रेयर पंप',
      'पावर स्प्रेयर',
      'ट्रैक्टर माउंटेड बूम स्प्रेयर',
      'वाटर पंप / डीजल इंजन',
      'सबमर्सिबल पंप',
      'सोलर वाटर पंप',
      'ड्रिप सिंचाई किट',
      'स्प्रिंकलर सेट',
      'ट्रैक्टर ट्रॉली',
      'हाइड्रोलिक टिपर',
      'सीड ग्रेडिंग मशीन',
      'आटा चक्की',
      'दाल मिल मशीन',
      'ऑयल एक्सपेलर (कोल्हू)',
      'हैप्पी सीडर',
      'सुपर सीडर',
      'खुरपी',
      'फावड़ा / कुदाल',
      'दरांती / हंसिया',
      'कुल्हाड़ी',
      'प्रूनिंग कैंची / कटर',
      'गार्डन रेक / पंजा',
      'हैंड स्प्रेयर',
    ],
  },
  {
    title: 'अनाज',
    image: grainsImg,
    subcategories: [
      'शरबती गेहूं',
      'लोकवन गेहूं',
      'देसी गेहूं',
      'काला गेहूं',
      'बासमती चावल',
      'धान / गैर-बासमती चावल',
      'ब्राउन राइस',
      'सोना मसूरी चावल',
      'कोलम् चावल',
      'पोहा / चिवड़ा',
      'मक्का (पीली)',
      'सफ़ेद मक्का',
      'बाजरा',
      'ज्वार (सफ़ेद / पीली)',
      'जौ',
      'रागी / मंडुआ',
      'कोदो मिलेट',
      'कुटकी मिलेट',
      'सांवा मिलेट',
      'कंगनी मिलेट',
      'राजगिरा / चौलाई',
      'ओट्स / जई',
    ],
  },
  {
    title: 'दालें',
    image: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=600&q=80',
    subcategories: [
      'देसी चना',
      'काबुली चना',
      'चना दाल',
      'हरा चना (छोलिया)',
      'मूंग साबुत (हरी)',
      'मूंग दाल (पीली)',
      'मूंग छिलका',
      'उड़द साबुत (काली)',
      'उड़द दाल (धोली)',
      'उड़द छिलका',
      'मसूर साबुत (खड़ी)',
      'लाल मसूर दाल',
      'तुअर / अरहर दाल',
      'राजमा (लाल)',
      'राजमा (चित्रा)',
      'लोबिया (चौला)',
      'मोठ साबुत',
      'मटर दाल (पीली)',
      'सफ़ेद मटर',
      'कुलथी दाल',
    ],
  },
  {
    title: 'फसलें',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    subcategories: [
      'गेहूं',
      'धान / चावल',
      'सोयाबीन',
      'सरसों',
      'गन्ना',
      'कपास',
      'मूंगफली',
      'मक्का',
      'बाजरा',
      'ज्वार',
      'जौ',
      'रागी / मंडुआ',
      'चना',
      'मूंग',
      'उड़द',
      'तुअर / अरहर',
      'मसूर',
      'राजमा',
      'मटर',
      'तिल',
      'अलसी',
      'सूरजमुखी',
      'अरंडी (कैस्टर)',
      'तम्बाकू',
      'जूट / पटसन',
      'चाय',
      'कॉफ़ी',
      'रबर',
      'हल्दी',
      'अदरक',
      'लहसुन',
      'प्याज़',
      'आलू',
      'टमाटर',
      'मिर्च',
      'धनिया',
      'जीरा',
      'सौंफ',
      'मेथी',
      'अजवाइन',
      'काली मिर्च',
      'इलायची',
      'केसर',
      'ईसबगोल',
      'अश्वगंधा',
      'एलोवेरा',
      'लेमनग्रास',
      'तुलसी',
      'अफीम',
      'ग्वार फली',
    ],
  },
  {
    title: 'सब्ज़ियां',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    subcategories: [
      'आलू',
      'प्याज़',
      'टमाटर',
      'लहसुन',
      'अदरक',
      'हरी मिर्च',
      'शिमला मिर्च (हरी)',
      'शिमला मिर्च (लाल / पीली)',
      'फूलगोभी',
      'पत्तागोभी',
      'ब्रोकली',
      'गांठगोभी',
      'बैंगन (गोल)',
      'बैंगन (लंबा)',
      'भिंडी',
      'हरी मटर',
      'गाजर',
      'मूली',
      'चुकंदर',
      'शलगम',
      'शकरकंद',
      'अरबी (घुइयां)',
      'रतालू / जिमीकंद',
      'लौकी (घीया)',
      'तोरई (नेनुआ)',
      'करेला',
      'टिंडा',
      'परवल',
      'कुंदरू',
      'चिचिंडा',
      'कद्दू (सीताफल)',
      'पेठा',
      'खीरा',
      'ककड़ी',
      'पालक',
      'मेथी',
      'सरसों साग',
      'बथुआ',
      'चौलाई साग',
      'लाल साग',
      'हरा धनिया',
      'पुदीना',
      'कड़ी पत्ता',
      'हरा प्याज़',
      'फ्रेन्च बीन्स',
      'ग्वार फली',
      'सेम फली',
      'सहजन (मोरिंगा)',
      'कच्चा केला',
      'कटहल',
    ],
  },
  {
    title: 'फल',
    image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80',
    subcategories: ['आम', 'केला', 'सेब', 'संतरा', 'अंगूर', 'पपीता', 'अनार'],
  },
  {
    title: 'बीज',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80',
    subcategories: [
      'गेहूं बीज',
      'धान / चावल बीज',
      'मक्का बीज',
      'बाजरा बीज',
      'ज्वार बीज',
      'जौ बीज',
      'रागी बीज',
      'चना बीज',
      'सोयाबीन बीज',
      'मूंग बीज',
      'उड़द बीज',
      'तुअर / अरहर बीज',
      'मसूर बीज',
      'राजमा बीज',
      'लोबिया बीज',
      'सरसों बीज',
      'मूंगफली बीज',
      'तिल बीज',
      'सूरजमुखी बीज',
      'अलसी बीज',
      'कपास बीज',
      'गन्ना बीज',
      'टमाटर बीज',
      'प्याज़ बीज',
      'आलू बीज',
      'लहसुन बीज',
      'हरी मिर्च बीज',
      'शिमला मिर्च बीज',
      'बैंगन बीज',
      'भिंडी बीज',
      'फूलगोभी बीज',
      'पत्तागोभी बीज',
      'हरी मटर बीज',
      'गाजर बीज',
      'मूली बीज',
      'शलगम बीज',
      'चुकंदर बीज',
      'पालक बीज',
      'मेथी बीज',
      'धनिया बीज',
      'जीरा बीज',
      'सौंफ बीज',
      'अजवाइन बीज',
      'खीरा बीज',
      'लौकी बीज',
      'तोरई बीज',
      'करेला बीज',
      'कद्दू बीज',
      'तरबूज बीज',
      'खरबूजा बीज',
    ],
  },
  {
    title: 'उर्वरक / खाद',
    image: fertilizerImg,
    subcategories: [
      'जैविक खाद (गोबर खाद)',
      'वर्मीकम्पोस्ट (केंचुआ खाद)',
      'यूरिया (46% नाइट्रोजन)',
      'नीम कोटेड यूरिया',
      'नैनो यूरिया (लिक्विड)',
      'डी.ए.पी. (DAP 18-46-0)',
      'एन.पी.के. 19-19-19',
      'एन.पी.के. 12-32-16',
      'एम.ओ.पी. (पोटाश)',
      'सिंगल सुपर फॉस्फेट (SSP)',
      'बायो-फर्टिलाइज़र',
      'नीम खली',
      'सरसों खली',
      'ह्यूमिक एसिड',
      'समुद्री शैवाल खाद (Seaweed)',
      'जिंक सल्फेट',
      'सल्फर (90% WDG)',
      'बोरॉन (20%)',
      'माइक्रोन्यूट्रिएंट मिश्रण',
      'कैल्शियम नाइट्रेट',
    ],
  },
  {
    title: 'कीटनाशक',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80',
    subcategories: [
      'इमिडाक्लोप्रिड (Imidacloprid)',
      'थायामेथोक्साम (Thiamethoxam)',
      'क्लोरपायरीफॉस (Chlorpyrifos)',
      'सायपरमेथ्रिन (Cypermethrin)',
      'लैम्ब्डा-सायहेलोथ्रिन',
      'इमामेक्टिन बेंजोएट',
      'प्रोफेनोफॉस + सायपरमेथ्रिन',
      'फिप्रोनिल (Fipronil)',
      'एबामेक्टिन (Abamectin)',
      'एसिटामिप्रिड (Acetamiprid)',
      'क्विनालफॉस (Quinalphos)',
      'मोनोक्रोटोफॉस',
      'कार्बेन्डाजिम (फफूंदनाशक)',
      'मैंकोजेब (Mancozeb)',
      'कॉपर ऑक्सीक्लोराइड',
      'सल्फर फफूंदनाशक',
      'ग्लाइफोसेट (खरपतवारनाशक)',
      'पेंडिमेथालिन (खरपतवारनाशक)',
      'जैविक नीम तेल (Neem Oil)',
      'ट्राइकोडर्मा (बायो-फफूंदनाशक)',
    ],
  },
  {
    title: 'सिंचाई और सोलर',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80',
    subcategories: [
      'ड्रिप सिंचाई किट',
      'स्प्रिंकलर सिस्टम',
      'रेन गन सिंचाई',
      'माइक्रो स्प्रिंकलर',
      'मिस्ट / फॉगर सिस्टम',
      'सोलर वाटर पंप (3 HP)',
      'सोलर वाटर पंप (5 HP)',
      'सोलर वाटर पंप (7.5 HP)',
      'सोलर पैनल सेट',
      'सबमर्सिबल पंप',
      'मोनोब्लॉक वाटर पंप',
      'डीजल वाटर पंप',
      'एचडीपीई (HDPE) पाइप',
      'पीवीसी (PVC) पाइप',
      'ले-फ्लैट डिलीवरी पाइप',
      'सोलर फेंसिंग / झटका मशीन',
      'वाटर फिल्टर (स्क्रीन / डिस्क)',
      'वेंटुरी फर्टिगेशन यूनिट',
      'ऑटोमैटिक सिंचाई टाइमर',
      'पॉन्ड लाइनर (तालाब तिरपाल)',
    ],
  },
  {
    title: 'डेयरी, अंडे व पशुधन',
    image: dairyImg,
    subcategories: [
      'ताज़ा गाय का दूध',
      'A2 देसी गाय का दूध',
      'भैंस का दूध',
      'बकरी का दूध',
      'देसी घी (गाय)',
      'देसी घी (भैंस)',
      'बिलोना घी',
      'ताज़ा पनीर',
      'दही / मट्ठा (छाछ)',
      'मक्खन / लस्सी',
      'खोया / मावा',
      'देसी फार्म अंडे',
      'ब्राउन अंडे',
      'कड़कनाथ अंडे',
      'कड़कनाथ मुर्गी',
      'पशु चारा (हरा चारा)',
      'सूखा चारा / भूसा',
      'खल / बिनौला खली',
      'पशु दाना / फीड',
      'मिल्किंग मशीन',
    ],
  },
  {
    title: 'पशु और पक्षी',
    image: dairyImg,
    subcategories: [
      'गिर गाय',
      'साहीवाल गाय',
      'थारपारकर गाय',
      'राठी गाय',
      'रेड सिंधी गाय',
      'कांकरेज गाय',
      'हरियाणवी गाय',
      'ओंगोल गाय',
      'एच.एफ. (HF) गाय',
      'जर्सी गाय',
      'देशी गाय',
      'बछिया / बछड़ा',
      'मुर्रा भैंस',
      'जाफराबादी भैंस',
      'मेहसाणा भैंस',
      'भदावरी भैंस',
      'नीली-रावी भैंस',
      'सुरती भैंस',
      'बन्नी भैंस',
      'पंढरपुरी भैंस',
      'नागपुरी भैंस',
      'पाड़ा / कटिया',
      'बैल (खेती योग्य)',
      'जमुनापारी बकरी',
      'बीटल बकरी',
      'सिरोही बकरी',
      'बरबरी बकरी',
      'ब्लैक बंगाल बकरी',
      'सोजत बकरी',
      'उस्मानाबादी बकरी',
      'बकरा (खस्सी)',
      'मेढ़ा / भेड़',
      'मारवाड़ी भेड़',
      'चोकला भेड़',
      'मारवाड़ी घोड़ा',
      'काठियावाड़ी घोड़ा',
      'सिंधी घोड़ा',
      'ऊँट (बीकानेरी / जैसलमेरी)',
      'गधा / खच्चर',
      'सूअर (यॉर्कशायर / देसी)',
      'खरगोश',
      'देशी मुर्गी / मुर्गा',
      'कड़कनाथ मुर्गी',
      'ब्रॉयलर मुर्गी',
      'लेयर मुर्गी',
      'असील मुर्गा',
      'बतख (डक्स)',
      'टर्की पक्षी',
      'बटेर (क्वेल)',
      'कबूतर / तोता / अन्य पक्षी',
    ],
  },
  {
    title: 'वाहन',
    image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=600&q=80',
    subcategories: [
      'ट्रैक्टर',
      'मिनी ट्रैक्टर',
      '4WD ट्रैक्टर',
      'ट्रॉली / टिपर',
      'हाइड्रोलिक ट्रॉली',
      'मैक्स पिकअप',
      'महिंद्रा बोलेरो पिकअप',
      'अशोक लेलैंड दोस्त',
      'टाटा ऐस (छोटा हाथी)',
      'टाटा इंट्रा',
      'टाटा 407',
      'आयशर ट्रक',
      'मिनी ट्रक',
      'लोडेड ट्रक (10/12 चक्का)',
      'टेम्पो / थ्री-व्हीलर लोडर',
      'ई-रिक्शा लोडर',
      'बैलगाड़ी',
      'ऊँटगाड़ी',
      'घोड़ागाड़ी',
      'जेसीबी (JCB)',
      'पोकलेन',
      'बैकहो लोडर',
      'हाइड्रा क्रेन',
      'रोड रोलर',
      'बोरवेल मशीन ट्रक',
      'पानी का टैंकर',
      'दूध का टैंकर',
      'डीजल टैंकर',
      'मोबाइल ग्रेन क्लीनर वैन',
      'कोल्ड स्टोरेज वैन (रीफ़र)',
      'एग्री ड्रोन कैरियर वैन',
      'मारुति इको कार्गो',
      'महिंद्रा सुप्रो',
      'अशोक लेलैंड बड़ा दोस्त',
      'ट्रैक्टर फ्रंट टायर',
      'ट्रैक्टर रियर टायर',
      'ट्रॉली टायर',
      'पिकअप टायर',
      'ट्रैक्टर ट्यूब व रिम',
      'ट्रैक्टर बैटरी',
      'ट्रैक्टर हुड / छतरी',
      'ट्रैक्टर बम्पर',
      'ट्रैक्टर लाइट / LED बार',
      'ट्रॉली जैक / हाइड्रोलिक किट',
      'ऑटो / जीप',
      'बाइक / लोडर बाइक',
      'स्कूटी / मोपेड',
      'इलेक्ट्रिक कार्गो बाइक',
      'थ्री-व्हीलर पैसेंजर',
      'अन्य वाहन',
    ],
  },
  {
    title: 'ज़मीन और खेत',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    subcategories: [
      'कृषि भूमि (खरीद)',
      'खेत किराए पर / बटाई / लीज़',
      'कमर्शियल / व्यावसायिक ज़मीन',
      'आवासीय / प्लॉट ज़मीन',
      'फार्म हाउस ज़मीन',
      'सिंचित ज़मीन (नहर / बोरवेल)',
      'असिंचित / बारानी ज़मीन',
      'काली मिट्टी वाला खेत',
      'लाल / पीली मिट्टी वाला खेत',
      'दोमट / उपजाऊ खेत',
      'नदी किनारे की ज़मीन',
      'हाईवे / मेन रोड से लगी ज़मीन',
      'बाग / बगीचा (आम, संतरा, सेब)',
      'नर्सरी ज़मीन',
      'पॉलीहाउस / ग्रीनहाउस',
      'डेयरी फार्म ज़मीन',
      'पोल्ट्री फार्म ज़मीन',
      'मछली पालन तालाब / फिश फार्म',
      'वेयरहाउस / गोदाम ज़मीन',
      'सोलर प्लांट के लिए ज़मीन',
    ],
  },
];

const LISTINGS = {
  All: [
    {
      title: 'शरबती गेहूं (ग्रेड A)',
      price: '₹2,450 / क्विंटल',
      location: 'सीहोर, मध्य प्रदेश',
      badge: 'बिक्री के लिए',
      badgeType: 'sale',
      action: 'विक्रेता से संपर्क करें',
      image: grainsImg,
    },
    {
      title: 'महिंद्रा 575 DI ट्रैक्टर (45 HP)',
      price: '₹800 / घंटा',
      location: 'लुधियाना, पंजाब',
      badge: 'किराए के लिए',
      badgeType: 'rent',
      action: 'मालिक से संपर्क करें',
      image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'शुद्ध A2 गाय का दूध व घी',
      price: '₹65 / लीटर',
      location: 'करनाल, हरियाणा',
      badge: 'बिक्री के लिए',
      badgeType: 'sale',
      action: 'विक्रेता से संपर्क करें',
      image: dairyImg,
    },
    {
      title: 'कंबाइन हार्वेस्टर (मल्टी-क्रॉप)',
      price: '₹2,200 / एकड़',
      location: 'हिसार, हरियाणा',
      badge: 'किराए के लिए',
      badgeType: 'rent',
      action: 'मालिक से संपर्क करें',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80',
    },
  ],
  Buy: [
    {
      title: 'शरबती गेहूं (ग्रेड A)',
      price: '₹2,450 / क्विंटल',
      location: 'सीहोर, मध्य प्रदेश',
      badge: 'बिक्री के लिए',
      badgeType: 'sale',
      action: 'विक्रेता से संपर्क करें',
      image: grainsImg,
    },
    {
      title: 'जैविक कम्पोस्ट पैक (50kg)',
      price: '₹620 / बोरी',
      location: 'इंदौर, मध्य प्रदेश',
      badge: 'बिक्री के लिए',
      badgeType: 'sale',
      action: 'विक्रेता से संपर्क करें',
      image: fertilizerImg,
    },
    {
      title: 'शुद्ध A2 गाय का दूध व घी',
      price: '₹65 / लीटर',
      location: 'करनाल, हरियाणा',
      badge: 'बिक्री के लिए',
      badgeType: 'sale',
      action: 'विक्रेता से संपर्क करें',
      image: dairyImg,
    },
    {
      title: 'ताज़े टमाटर और प्याज़ (थोक)',
      price: '₹1,800 / क्विंटल',
      location: 'नासिक, महाराष्ट्र',
      badge: 'बिक्री के लिए',
      badgeType: 'sale',
      action: 'विक्रेता से संपर्क करें',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    },
  ],
  Rent: [
    {
      title: 'महिंद्रा 575 DI ट्रैक्टर (45 HP)',
      price: '₹800 / घंटा',
      location: 'लुधियाना, पंजाब',
      badge: 'किराए के लिए',
      badgeType: 'rent',
      action: 'मालिक से संपर्क करें',
      image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'कंबाइन हार्वेस्टर (मल्टी-क्रॉप)',
      price: '₹2,200 / एकड़',
      location: 'हिसार, हरियाणा',
      badge: 'किराए के लिए',
      badgeType: 'rent',
      action: 'मालिक से संपर्क करें',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'हैवी ड्यूटी रोटावेटर (7 फीट)',
      price: '₹550 / घंटा',
      location: 'जयपुर, राजस्थान',
      badge: 'किराए के लिए',
      badgeType: 'rent',
      action: 'मालिक से संपर्क करें',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'सोलर ड्रिप सिंचाई किट',
      price: '₹4,500 / माह',
      location: 'पुणे, महाराष्ट्र',
      badge: 'किराए के लिए',
      badgeType: 'rent',
      action: 'मालिक से संपर्क करें',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    },
  ],
};

const MANDI_RATES = [
  { crop: 'गेहूं (शरबती)', mandi: 'इंदौर, मध्य प्रदेश', price: '₹2,420', unit: '/ क्विंटल', change: '+2.4%', up: true },
  { crop: 'बासमती चावल', mandi: 'करनाल, हरियाणा', price: '₹3,980', unit: '/ क्विंटल', change: '+1.8%', up: true },
  { crop: 'सरसों', mandi: 'अलवर, राजस्थान', price: '₹5,450', unit: '/ क्विंटल', change: '-0.6%', up: false },
  { crop: 'लाल प्याज़', mandi: 'नासिक, महाराष्ट्र', price: '₹1,850', unit: '/ क्विंटल', change: '+4.1%', up: true },
  { crop: 'आलू', mandi: 'आगरा, उत्तर प्रदेश', price: '₹1,240', unit: '/ क्विंटल', change: '+0.9%', up: true },
];

const RENTALS = [
  {
    name: 'जॉन डियर 5310 ट्रैक्टर',
    rate: '₹850 / घंटा',
    location: 'बठिंडा, पंजाब',
    image: '/machinery/01_tractor.jpg',
  },
  {
    name: 'मल्टी-क्रॉप हार्वेस्टर',
    rate: '₹2,400 / एकड़',
    location: 'करनाल, हरियाणा',
    image: '/machinery/03_combine_harvester.jpg',
  },
  {
    name: 'पावर रोटावेटर 7 फीट',
    rate: '₹500 / घंटा',
    location: 'भोपाल, मध्य प्रदेश',
    image: '/machinery/04_rotavator.jpg',
  },
];

const STATS_BY_LANG = {
  hi: [
    { value: '50,000+', label: 'सक्रिय किसान' },
    { value: '12,000+', label: 'सत्यापित लिस्टिंग' },
    { value: '500+', label: 'शहर व मंडियां' },
    { value: '100%', label: 'भरोसेमंद उपयोगकर्ता' },
  ],
  en: [
    { value: '50,000+', label: 'Active Farmers' },
    { value: '12,000+', label: 'Verified Listings' },
    { value: '500+', label: 'Cities & Mandis' },
    { value: '100%', label: 'Verified Users' },
  ],
};

const TESTIMONIALS_BY_LANG = {
  hi: [
    {
      name: 'महेश नागर',
      district: 'सीहोर, मध्य प्रदेश',
      quote: 'खेती बाज़ार से मुझे अपने गेहूं का सीधा खरीदार मिला और मंडी से ₹180 प्रति क्विंटल ज़्यादा दाम मिला।',
      image: heroFarmer,
    },
    {
      name: 'हरप्रीत सिंह',
      district: 'लुधियाना, पंजाब',
      quote: 'हार्वेस्टर किराए पर देना बहुत आसान हो गया। सीज़न में मेरी कमाई दोगुनी हो गई।',
      image: empoweringFarmers,
    },
    {
      name: 'सुरेश देशमुख',
      district: 'नासिक, महाराष्ट्र',
      quote: 'सत्यापित खरीदार होने से भुगतान सुरक्षित रहता है और सीधे फ़ोन पर सौदा पक्का हो जाता है।',
      image: heroFarmer,
    },
  ],
  en: [
    {
      name: 'Mahesh Nagar',
      district: 'Sehore, Madhya Pradesh',
      quote: 'Kheti Bazar helped me find a direct buyer for my wheat and earn ₹180 more per quintal than mandi rates.',
      image: heroFarmer,
    },
    {
      name: 'Harpreet Singh',
      district: 'Ludhiana, Punjab',
      quote: 'Renting out my harvester became super easy. My seasonal income doubled.',
      image: empoweringFarmers,
    },
    {
      name: 'Suresh Deshmukh',
      district: 'Nashik, Maharashtra',
      quote: 'Verified buyers keep payments safe and deals are finalized directly over phone.',
      image: heroFarmer,
    },
  ],
};

function KhetiLogo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 42C24 42 8 34 8 20C14 20 20 24 24 31C28 24 34 20 40 20C40 34 24 42 24 42Z" fill="#087D28" />
      <path d="M24 30V10" stroke="#76b947" strokeWidth="4" strokeLinecap="round" />
      <path d="M24 18C19 16 16 12 16 7C21 8 24 12 24 18Z" fill="#76b947" />
      <path d="M24 18C29 16 32 12 32 7C27 8 24 12 24 18Z" fill="#46a32e" />
      <circle cx="24" cy="6" r="2.6" fill="#F1C94A" />
    </svg>
  );
}

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [activeCategory, setActiveCategory] = useState(null);
  const [viewCategoryPage, setViewCategoryPage] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedListing, setSelectedListing] = useState(null);
  const [lang, setLang] = useState('hi');
  const [toast, setToast] = useState('');
  const catGridRef = useRef(null);

  useEffect(() => {
    const el = catGridRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  if (showProfile) {
    return (
      <ProfilePage
        lang={lang}
        onLangChange={(next) => setLang(next)}
        onBack={() => setShowProfile(false)}
        onLogout={() => {
          setShowProfile(false);
          setShowAuth(true);
        }}
        onCreatePost={() => {
          setShowProfile(false);
          setShowCreatePost(true);
        }}
      />
    );
  }

  if (selectedListing) {
    return (
      <ProductDetailPage
        product={selectedListing}
        categoryTitle={selectedListing.badge}
        lang={lang}
        onBack={() => setSelectedListing(null)}
      />
    );
  }

  if (showAbout) {
    return <AboutPage lang={lang} onBack={() => setShowAbout(false)} />;
  }

  if (showCreatePost) {
    return <CreatePostPage categories={CATEGORIES} onBack={() => setShowCreatePost(false)} />;
  }

  if (showAuth) {
    return (
      <LoginPage
        onBack={() => setShowAuth(false)}
        onSuccess={(u) => {
          setCurrentUser(u);
          setShowAuth(false);
        }}
      />
    );
  }

  if (viewCategoryPage) {
    return (
      <CategoryPage
        categoryTitle={viewCategoryPage.title}
        subcategoryTitle={viewCategoryPage.subcategory || ''}
        categories={CATEGORIES}
        lang={lang}
        onBack={() => setViewCategoryPage(null)}
      />
    );
  }

  const t = UI_TEXT[lang] || UI_TEXT.hi;
  const f = FOOTER_TEXT[lang] || FOOTER_TEXT.hi;
  const ex = EXTRA_TEXT[lang] || EXTRA_TEXT.hi;
  const activeStats = STATS_BY_LANG[lang] || STATS_BY_LANG.hi;
  const activeTestimonials = TESTIMONIALS_BY_LANG[lang] || TESTIMONIALS_BY_LANG.hi;

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.__kbToastTimer);
    window.__kbToastTimer = window.setTimeout(() => setToast(''), 2800);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchQuery.trim();
    notify(term ? `Searching for "${term}" (route placeholder)` : 'Enter a product or machinery name to search');
  };

  return (
    <div className="kb-page" onClick={() => openDropdown && setOpenDropdown(null)}>
      {/* Hero Banner with integrated transparent navbar */}
      <section className="kb-hero" id="home">
        <img
          className="kb-hero-bg-img"
          src={heroFarmer}
          alt="Smiling Indian farmer holding fresh green wheat with tractor in farm field"
        />
        <div className="kb-hero-gradient" aria-hidden="true" />

        <header className="kb-navbar" onClick={(e) => e.stopPropagation()}>
          <div className="kb-nav-inner">
            <a href="#home" className="kb-brand" onClick={() => notify('Home')}>
              <KhetiLogo size={40} />
              <span className="kb-brand-name">
                <span className="kb-brand-green">खेती</span> बाज़ार
              </span>
            </a>

            <ul className="kb-nav-links">
              <li className="kb-nav-item">
                <a href="#home" className="kb-nav-link active">{t.navHome}</a>
              </li>
              {Object.keys(NAV_DROPDOWNS).map((menu) => (
                <li key={menu} className="kb-nav-item">
                  <button
                    type="button"
                    className="kb-nav-link"
                    onClick={() => setOpenDropdown(openDropdown === menu ? null : menu)}
                    aria-expanded={openDropdown === menu}
                  >
                    {menu} ▾
                  </button>
                  {openDropdown === menu && (
                    <div className="kb-dropdown" role="menu">
                      {NAV_DROPDOWNS[menu].map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => {
                            setOpenDropdown(null);
                            notify(`${sub} खोला जा रहा है`);
                          }}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              ))}
              <li className="kb-nav-item">
                <button type="button" className="kb-nav-link" onClick={() => setShowCreatePost(true)}>
                  {t.navCreatePost}
                </button>
              </li>
              <li className="kb-nav-item">
                <button type="button" className="kb-nav-link" onClick={() => setShowAbout(true)}>
                  {t.navAbout}
                </button>
              </li>
              <li className="kb-nav-item">
                <button type="button" className="kb-nav-link" onClick={() => notify(t.navContact)}>
                  {t.navContact}
                </button>
              </li>
            </ul>

            <div className="kb-nav-actions">
              <form className="kb-search" onSubmit={handleSearch}>
                <svg className="kb-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label="Search products or machinery"
                />
                <button className="kb-search-btn" type="submit" aria-label="Search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </button>
              </form>

              <select
                value={lang}
                onChange={(e) => {
                  const next = e.target.value;
                  setLang(next);
                  const found = LANGUAGES.find((l) => l.code === next);
                  notify(`🌐 ${found?.label || next}`);
                }}
                aria-label="Select language"
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.4)',
                  borderRadius: 999,
                  padding: '7px 12px',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} style={{ color: '#141d15', background: '#ffffff' }}>
                    🌐 {l.label}
                  </option>
                ))}
              </select>

              {currentUser ? (
                <div style={{ position: 'relative' }}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUserMenuOpen((v) => !v);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      background: '#ffffff',
                      color: '#141d15',
                      border: '1.5px solid #d5e2d5',
                      borderRadius: 999,
                      padding: '4px 12px 4px 5px',
                      fontSize: 13.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      boxShadow: userMenuOpen ? '0 0 0 3px rgba(8,125,40,0.18)' : 'none',
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 999,
                        background: '#f7e5d8',
                        color: '#2c1e16',
                        fontSize: 11.5,
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {currentUser.initials}
                    </span>
                    <span>{currentUser.name}</span>
                    <span style={{ fontSize: 11, color: '#4d5d4f' }}>⌄</span>
                  </button>

                  {userMenuOpen && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 8px)',
                        right: 0,
                        width: 220,
                        background: '#ffffff',
                        borderRadius: 16,
                        border: '1px solid #e1e8e0',
                        boxShadow: '0 14px 36px rgba(12, 34, 16, 0.16)',
                        padding: '8px 6px',
                        zIndex: 1000,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                      }}
                    >
                      {[
                        { icon: '👤', label: lang === 'hi' ? 'प्रोफ़ाइल' : 'Profile', action: () => setShowProfile(true) },
                        { icon: '📋', label: lang === 'hi' ? 'मेरी पोस्ट' : 'My Posts', action: () => setShowProfile(true) },
                        { icon: '♡', label: lang === 'hi' ? 'सेव की हुई पोस्ट' : 'Saved Posts', action: () => setShowProfile(true) },
                        { icon: '✨', label: lang === 'hi' ? 'मेरे विज्ञापन' : 'My Ads', action: () => notify(lang === 'hi' ? 'मेरे विज्ञापन' : 'My Ads') },
                        { icon: '👛', label: lang === 'hi' ? 'वॉलेट' : 'Wallet', action: () => notify(lang === 'hi' ? 'वॉलेट' : 'Wallet') },
                        { icon: '🔔', label: lang === 'hi' ? 'सूचनाएं' : 'Notifications', action: () => notify(lang === 'hi' ? 'कोई नई सूचना नहीं' : 'No new notifications') },
                        { icon: '❓', label: lang === 'hi' ? 'मदद' : 'Help', action: () => notify(lang === 'hi' ? 'मदद केंद्र' : 'Help Center') },
                        {
                          icon: '↪',
                          label: lang === 'hi' ? 'लॉग आउट' : 'Logout',
                          action: () => {
                            setCurrentUser(null);
                            notify(lang === 'hi' ? 'लॉग आउट हो गया' : 'Logged out');
                          },
                        },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            item.action();
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            width: '100%',
                            padding: '10px 14px',
                            borderRadius: 10,
                            border: 'none',
                            background: 'transparent',
                            color: '#1b241c',
                            fontSize: 14,
                            fontWeight: 600,
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontFamily: 'inherit',
                          }}
                        >
                          <span style={{ width: 20, textAlign: 'center', fontSize: 15 }}>{item.icon}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button className="kb-login-btn" type="button" onClick={() => setShowAuth(true)}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v2h20v-2c0-3.3-6.7-5-10-5z" />
                  </svg>
                  <span>{t.loginBtn}</span>
                </button>
              )}

              <button
                type="button"
                className="kb-hamburger"
                aria-label="Toggle menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="kb-mobile-menu">
              <a href="#home" onClick={() => setMobileMenuOpen(false)}>{lang === 'hi' ? 'होम' : 'Home'}</a>
              <a href="#categories" onClick={() => setMobileMenuOpen(false)}>{lang === 'hi' ? 'उत्पाद' : 'Products'}</a>
              <a href="#machinery" onClick={() => setMobileMenuOpen(false)}>{lang === 'hi' ? 'मशीनरी' : 'Machinery'}</a>
              <button type="button" onClick={() => { setMobileMenuOpen(false); setShowCreatePost(true); }}>{lang === 'hi' ? '+ पोस्ट बनाएं' : '+ Create Post'}</button>
              <button type="button" onClick={() => { setMobileMenuOpen(false); setShowAbout(true); }}>{lang === 'hi' ? 'हमारे बारे में' : 'About Us'}</button>
              <button type="button" onClick={() => { setMobileMenuOpen(false); notify(lang === 'hi' ? 'संपर्क करें' : 'Contact'); }}>{lang === 'hi' ? 'संपर्क' : 'Contact'}</button>
              <button type="button" onClick={() => { setMobileMenuOpen(false); setShowAuth(true); }}>{lang === 'hi' ? 'लॉगिन / रजिस्टर' : 'Login / Register'}</button>
            </div>
          )}
        </header>

        <div className="kb-hero-content">
          <h1 className="kb-hero-title">
            {t.heroTitle1}
            <span>{t.heroTitle2}</span>
          </h1>
          <p className="kb-hero-tags">{t.heroTags}</p>
          <p className="kb-hero-desc">
            {t.heroDesc}
          </p>
          <div className="kb-hero-btns">
            <button
              className="kb-btn-primary"
              type="button"
              onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t.heroBtnExplore} <span>&rarr;</span>
            </button>
            <button
              className="kb-btn-secondary"
              type="button"
              onClick={() => document.getElementById('download-app')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
              {t.heroBtnApp}
            </button>
          </div>
        </div>
      </section>

      {/* Trust / Service Strip */}
      <section className="kb-features-wrap">
        <div className="kb-features-bar">
          {FEATURES.map((item, idx) => {
            const label = ex.features[idx] || [item.title, item.subtitle];
            return (
              <button
                key={item.title}
                type="button"
                className="kb-feature-item"
                onClick={() => notify(label[0])}
              >
                <span className="kb-feature-icon">{item.icon}</span>
                <span>
                  <span className="kb-feature-title">{label[0]}</span>
                  <br />
                  <span className="kb-feature-sub">{label[1]}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Category Section */}
      <section className="kb-categories-section" id="categories">
        <div className="kb-categories-layout">
          <div className="kb-cat-intro">
            <h2>
              {t.catIntroTitle1}
              <br />
              {t.catIntroTitle2}
            </h2>
            <p>{t.catIntroDesc}</p>
            <button
              className="kb-cat-intro-btn"
              type="button"
              onClick={() => setViewCategoryPage({ title: 'Vegetables & Fruits' })}
            >
              {t.catIntroBtn} <span>&rarr;</span>
            </button>
          </div>

          <div style={{ position: 'relative', minWidth: 0 }}>
            <button
              type="button"
              aria-label="Scroll categories left"
              onClick={() => catGridRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
              style={{
                position: 'absolute',
                left: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 5,
                width: 38,
                height: 38,
                borderRadius: 999,
                border: '1px solid #b91c1c',
                background: '#dc2626',
                color: '#4ade80',
                fontSize: 22,
                fontWeight: 900,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(0,0,0,0.14)',
              }}
            >
              ‹
            </button>

            <div className="kb-cat-grid" ref={catGridRef}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.title}
                  type="button"
                  className="kb-cat-card"
                  onClick={() => setViewCategoryPage({ title: cat.title })}
                >
                  <img src={cat.image} alt={cat.title} />
                  <span className="kb-cat-overlay">
                    <span className="kb-cat-label">{cat.title}</span>
                    <span className="kb-cat-arrow">&rarr;</span>
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label="Scroll categories right"
              onClick={() => catGridRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
              style={{
                position: 'absolute',
                right: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 5,
                width: 38,
                height: 38,
                borderRadius: 999,
                border: '1px solid #b91c1c',
                background: '#dc2626',
                color: '#4ade80',
                fontSize: 22,
                fontWeight: 900,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(0,0,0,0.14)',
              }}
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* 1. Trending / Featured Listings */}
      <section className="kb-section">
        <div className="kb-section-head">
          <div>
            <h2>{t.trendingTitle}</h2>
            <p>{t.trendingDesc}</p>
          </div>
          <button
            type="button"
            className="kb-cat-intro-btn"
            onClick={() => setViewCategoryPage({ title: 'All Categories' })}
          >
            {t.trendingBtn} <span>&rarr;</span>
          </button>
        </div>
        <div className="kb-listings-grid">
          {LISTINGS[activeTab].map((item) => (
            <article
              key={item.title}
              className="kb-listing-card"
              onClick={() => setSelectedListing(item)}
              style={{ cursor: 'pointer' }}
            >
              <div className="kb-listing-media">
                <img src={item.image} alt={item.title} />
                <span className="kb-verified-pill">✓ {item.badge}</span>
              </div>
              <div className="kb-listing-body">
                <h3>{item.title}</h3>
                <div className="kb-listing-price">{item.price}</div>
                <div className="kb-listing-loc">{item.location}</div>
                <button
                  type="button"
                  className="kb-outline-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedListing(item);
                  }}
                >
                  {item.action}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Live Mandi Rates */}
      <section className="kb-section">
        <div className="kb-section-head">
          <div>
            <h2>{t.mandiTitle}</h2>
            <p>{t.mandiDesc}</p>
          </div>
        </div>
        <div className="kb-mandi-grid">
          {MANDI_RATES.map((rate) => (
            <div key={rate.crop} className="kb-mandi-card">
              <div className="kb-mandi-top">
                <strong>{rate.crop}</strong>
                <span className={`kb-trend ${rate.up ? 'up' : 'down'}`}>{rate.change}</span>
              </div>
              <div className="kb-mandi-price">
                {rate.price} <span>{rate.unit}</span>
              </div>
              <small>{rate.mandi}</small>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Nearby Farm Machinery Rentals */}
      <section className="kb-section">
        <div className="kb-section-head">
          <div>
            <h2>{t.rentalTitle}</h2>
            <p>{t.rentalDesc}</p>
          </div>
        </div>
        <div className="kb-rental-grid">
          {RENTALS.map((r) => (
            <article key={r.name} className="kb-rental-card">
              <img src={r.image} alt={r.name} />
              <div className="kb-rental-info">
                <h3>{r.name}</h3>
                <p>{r.location}</p>
                <div className="kb-rental-foot">
                  <strong>{r.rate}</strong>
                  <button type="button" className="kb-promo-btn" onClick={() => notify(`${r.name}`)}>
                    {t.bookNow}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Trusted Stats Bar */}
      <section className="kb-section">
        <div className="kb-stats-bar">
          {activeStats.map((s) => (
            <div key={s.label} className="kb-stat-item">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Farmer Testimonials */}
      <section className="kb-section">
        <div className="kb-section-head">
          <div>
            <h2>{t.testTitle}</h2>
            <p>{t.testDesc}</p>
          </div>
          <button
            type="button"
            className="kb-cat-intro-btn"
            onClick={() => notify(t.viewAll)}
          >
            {t.viewAll} <span>&rarr;</span>
          </button>
        </div>
        <div className="kb-testimonials-grid">
          {activeTestimonials.map((item) => (
            <article key={item.name} className="kb-testimonial-card">
              <p className="kb-quote">&ldquo;{item.quote}&rdquo;</p>
              <div className="kb-testimonial-author">
                <img src={item.image} alt={item.name} />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.district}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Post Your Listing CTA Banner */}
      <section className="kb-section">
        <div className="kb-cta-banner">
          <div>
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaDesc}</p>
          </div>
          <button
            type="button"
            className="kb-cta-banner-btn"
            onClick={() => setShowCreatePost(true)}
          >
            {t.ctaBtn} &rarr;
          </button>
        </div>
      </section>

      {/* Bottom Promotional Grid */}
      <section className="kb-promo-section" id="machinery">
        <div className="kb-promo-grid">
          {/* Card A: Empowering Farmers */}
          <article className="kb-promo-card kb-promo-farmers">
            <img src={empoweringFarmers} alt="तीन भारतीय किसान खेत में मोबाइल देखते हुए" />
            <div className="kb-promo-farmers-badge">
              <KhetiLogo size={34} />
              <strong>
                {t.empower1}
                <br />
                {t.empower2}
              </strong>
            </div>
          </article>

          {/* Card B: Smart & Easy Platform */}
          <article className="kb-promo-card kb-promo-platform" id="services">
            <h3>{t.platformTitle}</h3>
            <div className="kb-platform-body">
              <ul className="kb-checklist">
                <li>
                  <span className="kb-check-dot">✓</span>
                  {t.check1}
                </li>
                <li>
                  <span className="kb-check-dot">✓</span>
                  {t.check2}
                </li>
                <li>
                  <span className="kb-check-dot">✓</span>
                  {t.check3}
                </li>
              </ul>

              <svg className="kb-growth-chart" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                <rect x="8" y="86" width="14" height="28" rx="3" fill="#b7e1a1" />
                <rect x="28" y="72" width="14" height="42" rx="3" fill="#90d270" />
                <rect x="48" y="56" width="14" height="58" rx="3" fill="#63bc43" />
                <rect x="68" y="42" width="14" height="72" rx="3" fill="#3da329" />
                <rect x="88" y="28" width="14" height="86" rx="3" fill="#087D28" />
                <path d="M10 66 L36 48 L56 54 L96 14" stroke="#087D28" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M82 14 H96 V28" stroke="#087D28" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </article>

          {/* Card C: Rent Farm Machinery */}
          <article className="kb-promo-card kb-promo-machinery">
            <div>
              <h3>
                {ex.rentCardTitle1}
                <br />
                {ex.rentCardTitle2}
              </h3>
              <p>{ex.rentCardSub}</p>
            </div>
            <button
              className="kb-promo-btn"
              type="button"
              onClick={() => notify(ex.rentCardBtn)}
            >
              {ex.rentCardBtn} <span>&rarr;</span>
            </button>
          </article>

          {/* Card D: Download Our App */}
          <article className="kb-promo-card kb-promo-app" id="download-app">
            <div className="kb-phone-mock">
              <div className="kb-phone-screen">
                <KhetiLogo size={30} />
                <strong>{ex.phoneBrand}</strong>
                <span>{ex.phoneTag}</span>
                <div className="kb-phone-cta">{ex.phoneCta} &rarr;</div>
              </div>
            </div>
            <div className="kb-app-copy">
              <h3>
                {ex.appCardTitle1}
                <br />
                {ex.appCardTitle2}
              </h3>
              <button
                type="button"
                className="kb-store-btn"
                onClick={() => notify('Google Play link not configured yet')}
              >
                <svg className="kb-store-icon" width="20" height="22" viewBox="0 0 24 26" aria-hidden="true">
                  <path d="M1.2 1.1C0.8 1.5 0.6 2.1 0.6 2.9v20.2c0 0.8 0.2 1.4 0.6 1.8l0.1 0.1 11.3-11.3v-0.3L1.3 1l-0.1 0.1z" fill="#00D2FF" />
                  <path d="M16.4 17.5l-3.8-3.8v-0.3l3.8-3.8 0.1 0.1 4.5 2.6c1.3 0.7 1.3 1.9 0 2.6l-4.5 2.6h-0.1z" fill="#FFCE00" />
                  <path d="M16.5 17.4L12.6 13.5 1.2 24.9c0.4 0.4 1.1 0.5 1.9 0l13.4-7.5z" fill="#FF3A44" />
                  <path d="M16.5 9.6L3.1 2.1C2.3 1.6 1.6 1.7 1.2 2.1l11.4 11.4 3.9-3.9z" fill="#00F076" />
                </svg>
                <span className="kb-store-text">
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </button>
              <button
                type="button"
                className="kb-store-btn"
                onClick={() => notify('App Store link not configured yet')}
              >
                <svg className="kb-store-icon" width="20" height="22" viewBox="0 0 24 28" fill="#FFFFFF" aria-hidden="true">
                  <path d="M19.6 14.8c0-3.1 2.5-4.6 2.6-4.7-1.4-2.1-3.6-2.4-4.4-2.4-1.9-0.2-3.6 1.1-4.6 1.1-1 0-2.5-1.1-4.1-1.1-2.1 0-4.1 1.2-5.1 3.1-2.2 3.8-0.6 9.4 1.6 12.5 1 1.5 2.3 3.2 3.9 3.1 1.6-0.1 2.2-1 4.1-1 1.9 0 2.4 1 4.1 1 1.7 0 2.8-1.5 3.8-3 1.2-1.7 1.7-3.4 1.7-3.5 0 0-3.4-1.3-3.4-5zM16.6 5.8c0.9-1.1 1.5-2.6 1.3-4.1-1.3 0.1-2.8 0.9-3.7 1.9-0.8 0.9-1.5 2.5-1.3 3.9 1.4 0.1 2.8-0.7 3.7-1.7z" />
                </svg>
                <span className="kb-store-text">
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </span>
              </button>
            </div>
          </article>
        </div>
      </section>

      <Footer
        lang={lang}
        onAbout={() => setShowAbout(true)}
        onCategories={() => setViewCategoryPage({ title: 'अनाज' })}
        onCreatePost={() => setShowCreatePost(true)}
        onNotify={notify}
      />

      {toast && (
        <div className="kb-toast" role="status">
          <span>{toast}</span>
          <button type="button" onClick={() => setToast('')}>✕</button>
        </div>
      )}
    </div>
  );
}

export default Home;
