import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { CATEGORIES, PRODUCTS_DATA, RENTALS_DATA } from '../data/homeData';
import { MACHINERY_DATA } from '../data/machineryData';
import BottomTabBar from '../components/BottomTabBar';

const SUBCATEGORIES_BY_ID = {
  machinery: [
    { name: 'ट्रैक्टर', icon: '🚜' },
    { name: 'कंबाइन हार्वेस्टर', icon: '🌾' },
    { name: 'रोटावेटर', icon: '⚙️' },
    { name: 'सीड ड्रिल', icon: '🛠️' },
    { name: 'थ्रेशर', icon: '⚙️' },
    { name: 'पावर टिलर', icon: '🚜' },
    { name: 'स्प्रेयर पंप', icon: '💦' },
    { name: 'ट्रैक्टर ट्रॉली', icon: '🚛' },
    { name: 'खुरपी / फावड़ा', icon: '⛏️' },
  ],
  grains: [
    { name: 'शरबती गेहूं', icon: '🌾' },
    { name: 'लोकवन गेहूं', icon: '🌾' },
    { name: 'देसी गेहूं', icon: '🌾' },
    { name: 'काला गेहूं', icon: '🌾' },
    { name: 'बासमती चावल', icon: '🍚' },
    { name: 'धान / चावल', icon: '🌾' },
    { name: 'ब्राउन राइस', icon: '🍚' },
    { name: 'सोना मसूरी चावल', icon: '🍚' },
    { name: 'कोलम् चावल', icon: '🍚' },
    { name: 'पोहा / चिवड़ा', icon: '🥣' },
    { name: 'मक्का (पीली)', icon: '🌽' },
    { name: 'सफ़ेद मक्का', icon: '🌽' },
    { name: 'बाजरा', icon: '🌾' },
    { name: 'ज्वार', icon: '🌾' },
    { name: 'जौ', icon: '🌾' },
    { name: 'रागी / मंडुआ', icon: '🌾' },
    { name: 'कोदो मिलेट', icon: '🌾' },
    { name: 'कुटकी मिलेट', icon: '🌾' },
    { name: 'सांवा मिलेट', icon: '🌾' },
    { name: 'कंगनी मिलेट', icon: '🌾' },
    { name: 'राजगिरा / चौलाई', icon: '🌿' },
    { name: 'ओट्स / जई', icon: '🥣' },
  ],
  pulses: [
    { name: 'देसी चना', icon: '🫘' },
    { name: 'काबुली चना', icon: '🫘' },
    { name: 'चना दाल', icon: '🫘' },
    { name: 'हरा चना', icon: '🫛' },
    { name: 'मूंग साबुत', icon: '🫘' },
    { name: 'मूंग दाल (पीली)', icon: '🫘' },
    { name: 'मूंग छिलका', icon: '🫘' },
    { name: 'उड़द साबुत', icon: '🫘' },
    { name: 'उड़द दाल (धोली)', icon: '🫘' },
    { name: 'उड़द छिलका', icon: '🫘' },
    { name: 'मसूर साबुत', icon: '🫘' },
    { name: 'लाल मसूर दाल', icon: '🫘' },
    { name: 'तुअर / अरहर दाल', icon: '🫘' },
    { name: 'राजमा (लाल)', icon: '🫘' },
    { name: 'राजमा (चित्रा)', icon: '🫘' },
    { name: 'लोबिया', icon: '🫘' },
    { name: 'मोठ साबुत', icon: '🫘' },
    { name: 'मटर दाल (पीली)', icon: '🫛' },
    { name: 'सफ़ेद मटर', icon: '🫛' },
    { name: 'कुलथी दाल', icon: '🫘' },
  ],
  vegetables: [
    { name: 'आलू', icon: '🥔' },
    { name: 'प्याज़', icon: '🧅' },
    { name: 'टमाटर', icon: '🍅' },
    { name: 'लहसुन', icon: '🧄' },
    { name: 'अदरक', icon: '🫚' },
    { name: 'हरी मिर्च', icon: '🌶️' },
    { name: 'शिमला मिर्च (हरी)', icon: '🫑' },
    { name: 'शिमला मिर्च (लाल)', icon: '🫑' },
    { name: 'फूलगोभी', icon: '🥦' },
    { name: 'पत्तागोभी', icon: '🥬' },
    { name: 'ब्रोकली', icon: '🥦' },
    { name: 'गांठगोभी', icon: '🥬' },
    { name: 'बैंगन (गोल)', icon: '🍆' },
    { name: 'बैंगन (लंबा)', icon: '🍆' },
    { name: 'भिंडी', icon: '🌿' },
    { name: 'हरी मटर', icon: '🫛' },
    { name: 'गाजर', icon: '🥕' },
    { name: 'मूली', icon: '🌿' },
    { name: 'चुकंदर', icon: '🌿' },
    { name: 'शलगम', icon: '🌿' },
    { name: 'शकरकंद', icon: '🍠' },
    { name: 'अरबी', icon: '🥔' },
    { name: 'रतालू / जिमीकंद', icon: '🥔' },
    { name: 'लौकी', icon: '🌿' },
    { name: 'तोरई', icon: '🌿' },
    { name: 'करेला', icon: '🌿' },
    { name: 'टिंडा', icon: '🌿' },
    { name: 'परवल', icon: '🌿' },
    { name: 'कुंदरू', icon: '🌿' },
    { name: 'चिचिंडा', icon: '🌿' },
    { name: 'कद्दू', icon: '🎃' },
    { name: 'पेठा', icon: '🎃' },
    { name: 'खीरा', icon: '🥒' },
    { name: 'ककड़ी', icon: '🥒' },
    { name: 'पालक', icon: '🥬' },
    { name: 'मेथी', icon: '🌿' },
    { name: 'सरसों साग', icon: '🥬' },
    { name: 'बथुआ', icon: '🥬' },
    { name: 'चौलाई साग', icon: '🥬' },
    { name: 'लाल साग', icon: '🥬' },
    { name: 'हरा धनिया', icon: '🌿' },
    { name: 'पुदीना', icon: '🌿' },
    { name: 'कड़ी पत्ता', icon: '🌿' },
    { name: 'हरा प्याज़', icon: '🧅' },
    { name: 'फ्रेन्च बीन्स', icon: '🫛' },
    { name: 'ग्वार फली', icon: '🫛' },
    { name: 'सेम फली', icon: '🫛' },
    { name: 'सहजन', icon: '🌿' },
    { name: 'कच्चा केला', icon: '🍌' },
    { name: 'कटहल', icon: '🍈' },
  ],
  crops: [
    { name: 'गेहूं', icon: '🌾' },
    { name: 'धान / चावल', icon: '🌾' },
    { name: 'सोयाबीन', icon: '🫘' },
    { name: 'सरसों', icon: '🌼' },
    { name: 'गन्ना', icon: '🎋' },
    { name: 'कपास', icon: '☁️' },
    { name: 'मूंगफली', icon: '🥜' },
    { name: 'मक्का', icon: '🌽' },
    { name: 'बाजरा', icon: '🌾' },
    { name: 'ज्वार', icon: '🌾' },
    { name: 'जौ', icon: '🌾' },
    { name: 'रागी', icon: '🌾' },
    { name: 'चना', icon: '🫘' },
    { name: 'मूंग', icon: '🫘' },
    { name: 'उड़द', icon: '🫘' },
    { name: 'तुअर / अरहर', icon: '🫘' },
    { name: 'मसूर', icon: '🫘' },
    { name: 'राजमा', icon: '🫘' },
    { name: 'मटर', icon: '🫛' },
    { name: 'तिल', icon: '🌿' },
    { name: 'अलसी', icon: '🌿' },
    { name: 'सूरजमुखी', icon: '🌻' },
    { name: 'अरंडी', icon: '🌿' },
    { name: 'तम्बाकू', icon: '🌿' },
    { name: 'जूट / पटसन', icon: '🌿' },
    { name: 'चाय', icon: '🍵' },
    { name: 'कॉफ़ी', icon: '☕' },
    { name: 'रबर', icon: '🌳' },
    { name: 'हल्दी', icon: '🟡' },
    { name: 'अदरक', icon: '🫚' },
    { name: 'लहसुन', icon: '🧄' },
    { name: 'प्याज़', icon: '🧅' },
    { name: 'आलू', icon: '🥔' },
    { name: 'टमाटर', icon: '🍅' },
    { name: 'मिर्च', icon: '🌶️' },
    { name: 'धनिया', icon: '🌿' },
    { name: 'जीरा', icon: '🌿' },
    { name: 'सौंफ', icon: '🌿' },
    { name: 'मेथी', icon: '🌿' },
    { name: 'अजवाइन', icon: '🌿' },
    { name: 'काली मिर्च', icon: '⚫' },
    { name: 'इलायची', icon: '🌿' },
    { name: 'केसर', icon: '🌸' },
    { name: 'ईसबगोल', icon: '🌿' },
    { name: 'अश्वगंधा', icon: '🌿' },
    { name: 'एलोवेरा', icon: '🪴' },
    { name: 'लेमनग्रास', icon: '🌿' },
    { name: 'तुलसी', icon: '🌿' },
    { name: 'अफीम', icon: '🌸' },
    { name: 'ग्वार फली', icon: '🫛' },
  ],
  seeds: [
    { name: 'गेहूं बीज', icon: '🌾' },
    { name: 'धान / चावल बीज', icon: '🌾' },
    { name: 'मक्का बीज', icon: '🌽' },
    { name: 'बाजरा बीज', icon: '🌾' },
    { name: 'ज्वार बीज', icon: '🌾' },
    { name: 'जौ बीज', icon: '🌾' },
    { name: 'रागी बीज', icon: '🌾' },
    { name: 'चना बीज', icon: '🫘' },
    { name: 'सोयाबीन बीज', icon: '🫘' },
    { name: 'मूंग बीज', icon: '🫘' },
    { name: 'उड़द बीज', icon: '🫘' },
    { name: 'तुअर / अरहर बीज', icon: '🫘' },
    { name: 'मसूर बीज', icon: '🫘' },
    { name: 'राजमा बीज', icon: '🫘' },
    { name: 'लोबिया बीज', icon: '🫘' },
    { name: 'सरसों बीज', icon: '🌼' },
    { name: 'मूंगफली बीज', icon: '🥜' },
    { name: 'तिल बीज', icon: '🌿' },
    { name: 'सूरजमुखी बीज', icon: '🌻' },
    { name: 'अलसी बीज', icon: '🌿' },
    { name: 'कपास बीज', icon: '☁️' },
    { name: 'गन्ना बीज', icon: '🎋' },
    { name: 'टमाटर बीज', icon: '🍅' },
    { name: 'प्याज़ बीज', icon: '🧅' },
    { name: 'आलू बीज', icon: '🥔' },
    { name: 'लहसुन बीज', icon: '🧄' },
    { name: 'हरी मिर्च बीज', icon: '🌶️' },
    { name: 'शिमला मिर्च बीज', icon: '🫑' },
    { name: 'बैंगन बीज', icon: '🍆' },
    { name: 'भिंडी बीज', icon: '🌿' },
    { name: 'फूलगोभी बीज', icon: '🥦' },
    { name: 'पत्तागोभी बीज', icon: '🥬' },
    { name: 'हरी मटर बीज', icon: '🫛' },
    { name: 'गाजर बीज', icon: '🥕' },
    { name: 'मूली बीज', icon: '🌿' },
    { name: 'शलगम बीज', icon: '🌿' },
    { name: 'चुकंदर बीज', icon: '🌿' },
    { name: 'पालक बीज', icon: '🥬' },
    { name: 'मेथी बीज', icon: '🌿' },
    { name: 'धनिया बीज', icon: '🌿' },
    { name: 'जीरा बीज', icon: '🌿' },
    { name: 'सौंफ बीज', icon: '🌿' },
    { name: 'अजवाइन बीज', icon: '🌿' },
    { name: 'खीरा बीज', icon: '🥒' },
    { name: 'लौकी बीज', icon: '🌿' },
    { name: 'तोरई बीज', icon: '🌿' },
    { name: 'करेला बीज', icon: '🌿' },
    { name: 'कद्दू बीज', icon: '🎃' },
    { name: 'तरबूज बीज', icon: '🍉' },
    { name: 'खरबूजा बीज', icon: '🍈' },
  ],
  fertilizer: [
    { name: 'जैविक खाद', icon: '🌿' },
    { name: 'वर्मीकम्पोस्ट', icon: '🪱' },
    { name: 'यूरिया (46%)', icon: '🧪' },
    { name: 'नीम कोटेड यूरिया', icon: '🧪' },
    { name: 'नैनो यूरिया', icon: '💧' },
    { name: 'डी.ए.पी. (DAP)', icon: '🧪' },
    { name: 'एन.पी.के. 19-19-19', icon: '⚗️' },
    { name: 'एन.पी.के. 12-32-16', icon: '⚗️' },
    { name: 'पोटाश (MOP)', icon: '🧪' },
    { name: 'सुपर फॉस्फेट (SSP)', icon: '🧪' },
    { name: 'बायो-फर्टिलाइज़र', icon: '🦠' },
    { name: 'नीम खली', icon: '🍃' },
    { name: 'सरसों खली', icon: '🌼' },
    { name: 'ह्यूमिक एसिड', icon: '💧' },
    { name: 'समुद्री शैवाल खाद', icon: '🌊' },
    { name: 'जिंक सल्फेट', icon: '🧪' },
    { name: 'सल्फर (90%)', icon: '🟡' },
    { name: 'बोरॉन (20%)', icon: '🧪' },
    { name: 'माइक्रोन्यूट्रिएंट', icon: '⚗️' },
    { name: 'कैल्शियम नाइट्रेट', icon: '🧪' },
  ],
  pesticides: [
    { name: 'इमिडाक्लोप्रिड', icon: '🛡️' },
    { name: 'थायामेथोक्साम', icon: '🛡️' },
    { name: 'क्लोरपायरीफॉस', icon: '🛡️' },
    { name: 'सायपरमेथ्रिन', icon: '🛡️' },
    { name: 'लैम्ब्डा-सायहेलोथ्रिन', icon: '🛡️' },
    { name: 'इमामेक्टिन बेंजोएट', icon: '🛡️' },
    { name: 'प्रोफेनोफॉस + सायपर', icon: '🛡️' },
    { name: 'फिप्रोनिल', icon: '🛡️' },
    { name: 'एबामेक्टिन', icon: '🛡️' },
    { name: 'एसिटामिप्रिड', icon: '🛡️' },
    { name: 'क्विनालफॉस', icon: '🛡️' },
    { name: 'मोनोक्रोटोफॉस', icon: '🛡️' },
    { name: 'कार्बेन्डाजिम', icon: '💧' },
    { name: 'मैंकोजेब', icon: '💧' },
    { name: 'कॉपर ऑक्सीक्लोराइड', icon: '💧' },
    { name: 'सल्फर फफूंदनाशक', icon: '🟡' },
    { name: 'ग्लाइफोसेट', icon: '🌿' },
    { name: 'पेंडिमेथालिन', icon: '🌿' },
    { name: 'जैविक नीम तेल', icon: '🍃' },
    { name: 'ट्राइकोडर्मा', icon: '🔬' },
  ],
  irrigation: [
    { name: 'ड्रिप सिंचाई किट', icon: '💧' },
    { name: 'स्प्रिंकलर सिस्टम', icon: '🚿' },
    { name: 'रेन गन सिंचाई', icon: '💦' },
    { name: 'माइक्रो स्प्रिंकलर', icon: '🚿' },
    { name: 'फॉगर सिस्टम', icon: '🌫️' },
    { name: 'सोलर पंप (3 HP)', icon: '☀️' },
    { name: 'सोलर पंप (5 HP)', icon: '☀️' },
    { name: 'सोलर पंप (7.5 HP)', icon: '☀️' },
    { name: 'सोलर पैनल सेट', icon: '🔋' },
    { name: 'सबमर्सिबल पंप', icon: '⚡' },
    { name: 'मोनोब्लॉक पंप', icon: '⚡' },
    { name: 'डीजल वाटर पंप', icon: '⛽' },
    { name: 'एचडीपीई पाइप', icon: '🚰' },
    { name: 'पीवीसी पाइप', icon: '🚰' },
    { name: 'डिलीवरी पाइप', icon: '🚰' },
    { name: 'झटका मशीन', icon: '⚡' },
    { name: 'वाटर फिल्टर', icon: '💧' },
    { name: 'वेंटुरी यूनिट', icon: '💧' },
    { name: 'सिंचाई टाइमर', icon: '⏱️' },
    { name: 'तालाब तिरपाल', icon: '🏊' },
  ],
  dairy: [
    { name: 'गाय का दूध', icon: '🥛' },
    { name: 'A2 देसी दूध', icon: '🥛' },
    { name: 'भैंस का दूध', icon: '🥛' },
    { name: 'बकरी का दूध', icon: '🥛' },
    { name: 'गाय का घी', icon: '🫙' },
    { name: 'भैंस का घी', icon: '🫙' },
    { name: 'बिलोना घी', icon: '🫙' },
    { name: 'ताज़ा पनीर', icon: '🧀' },
    { name: 'दही / छाछ', icon: '🥣' },
    { name: 'मक्खन / लस्सी', icon: '🧈' },
    { name: 'खोया / मावा', icon: '🍨' },
    { name: 'देसी अंडे', icon: '🥚' },
    { name: 'ब्राउन अंडे', icon: '🥚' },
    { name: 'कड़कनाथ अंडे', icon: '🥚' },
    { name: 'कड़कनाथ मुर्गी', icon: '🐓' },
    { name: 'हरा चारा', icon: '🌿' },
    { name: 'सूखा भूसा', icon: '🌾' },
    { name: 'बिनौला खली', icon: '📦' },
    { name: 'पशु दाना', icon: '🥣' },
    { name: 'मिल्किंग मशीन', icon: '⚙️' },
  ],
  animals: [
    { name: 'गिर गाय', icon: '🐄' },
    { name: 'साहीवाल गाय', icon: '🐄' },
    { name: 'थारपारकर गाय', icon: '🐄' },
    { name: 'राठी गाय', icon: '🐄' },
    { name: 'रेड सिंधी गाय', icon: '🐄' },
    { name: 'कांकरेज गाय', icon: '🐄' },
    { name: 'हरियाणवी गाय', icon: '🐄' },
    { name: 'ओंगोल गाय', icon: '🐄' },
    { name: 'एच.एफ. गाय', icon: '🐄' },
    { name: 'जर्सी गाय', icon: '🐄' },
    { name: 'देशी गाय', icon: '🐄' },
    { name: 'बछिया / बछड़ा', icon: '🐮' },
    { name: 'मुर्रा भैंस', icon: '🐃' },
    { name: 'जाफराबादी भैंस', icon: '🐃' },
    { name: 'मेहसाणा भैंस', icon: '🐃' },
    { name: 'भदावरी भैंस', icon: '🐃' },
    { name: 'नीली-रावी भैंस', icon: '🐃' },
    { name: 'सुरती भैंस', icon: '🐃' },
    { name: 'बन्नी भैंस', icon: '🐃' },
    { name: 'पंढरपुरी भैंस', icon: '🐃' },
    { name: 'नागपुरी भैंस', icon: '🐃' },
    { name: 'पाड़ा / कटिया', icon: '🐃' },
    { name: 'बैल', icon: '🐂' },
    { name: 'जमुनापारी बकरी', icon: '🐐' },
    { name: 'बीटल बकरी', icon: '🐐' },
    { name: 'सिरोही बकरी', icon: '🐐' },
    { name: 'बरबरी बकरी', icon: '🐐' },
    { name: 'ब्लैक बंगाल बकरी', icon: '🐐' },
    { name: 'सोजत बकरी', icon: '🐐' },
    { name: 'उस्मानाबादी बकरी', icon: '🐐' },
    { name: 'बकरा', icon: '🐐' },
    { name: 'भेड़', icon: '🐑' },
    { name: 'मारवाड़ी भेड़', icon: '🐑' },
    { name: 'चोकला भेड़', icon: '🐑' },
    { name: 'मारवाड़ी घोड़ा', icon: '🐎' },
    { name: 'काठियावाड़ी घोड़ा', icon: '🐎' },
    { name: 'सिंधी घोड़ा', icon: '🐎' },
    { name: 'ऊँट', icon: '🐫' },
    { name: 'गधा / खच्चर', icon: '🐴' },
    { name: 'सूअर', icon: '🐖' },
    { name: 'खरगोश', icon: '🐇' },
    { name: 'देशी मुर्गी', icon: '🐓' },
    { name: 'कड़कनाथ मुर्गी', icon: '🐓' },
    { name: 'ब्रॉयलर मुर्गी', icon: '🐔' },
    { name: 'लेयर मुर्गी', icon: '🐔' },
    { name: 'असील मुर्गा', icon: '🐓' },
    { name: 'बतख', icon: '🦆' },
    { name: 'टर्की पक्षी', icon: '🦃' },
    { name: 'बटेर', icon: '🐦' },
    { name: 'अन्य पक्षी', icon: '🦜' },
  ],
  vehicles: [
    { name: 'ट्रैक्टर', icon: '🚜' },
    { name: 'मिनी ट्रैक्टर', icon: '🚜' },
    { name: '4WD ट्रैक्टर', icon: '🚜' },
    { name: 'ट्रॉली / टिपर', icon: '🚛' },
    { name: 'हाइड्रोलिक ट्रॉली', icon: '🚛' },
    { name: 'मैक्स पिकअप', icon: '🛻' },
    { name: 'बोलेरो पिकअप', icon: '🛻' },
    { name: 'अशोक लेलैंड दोस्त', icon: '🚚' },
    { name: 'छोटा हाथी', icon: '🚚' },
    { name: 'टाटा इंट्रा', icon: '🚚' },
    { name: 'टाटा 407', icon: '🚛' },
    { name: 'आयशर ट्रक', icon: '🚛' },
    { name: 'मिनी ट्रक', icon: '🚚' },
    { name: 'लोडेड ट्रक', icon: '🚛' },
    { name: 'टेम्पो लोडर', icon: '🛺' },
    { name: 'ई-रिक्शा लोडर', icon: '🛺' },
    { name: 'बैलगाड़ी', icon: '🐂' },
    { name: 'ऊँटगाड़ी', icon: '🐫' },
    { name: 'घोड़ागाड़ी', icon: '🐎' },
    { name: 'जेसीबी (JCB)', icon: '🚧' },
    { name: 'पोकलेन', icon: '🚧' },
    { name: 'बैकहो लोडर', icon: '🚧' },
    { name: 'हाइड्रा क्रेन', icon: '🏗️' },
    { name: 'रोड रोलर', icon: '🚧' },
    { name: 'बोरवेल ट्रक', icon: '🚛' },
    { name: 'पानी का टैंकर', icon: '🚚' },
    { name: 'दूध का टैंकर', icon: '🥛' },
    { name: 'डीजल टैंकर', icon: '⛽' },
    { name: 'ग्रेन क्लीनर वैन', icon: '🚐' },
    { name: 'रीफ़र वैन', icon: '🚐' },
    { name: 'ड्रोन कैरियर वैन', icon: '🚐' },
    { name: 'इको कार्गो', icon: '🚐' },
    { name: 'महिंद्रा सुप्रो', icon: '🚐' },
    { name: 'बड़ा दोस्त', icon: '🚚' },
    { name: 'ट्रैक्टर फ्रंट टायर', icon: '🛞' },
    { name: 'ट्रैक्टर रियर टायर', icon: '🛞' },
    { name: 'ट्रॉली टायर', icon: '🛞' },
    { name: 'पिकअप टायर', icon: '🛞' },
    { name: 'ट्यूब व रिम', icon: '🛞' },
    { name: 'ट्रैक्टर बैटरी', icon: '🔋' },
    { name: 'ट्रैक्टर छतरी', icon: '🚜' },
    { name: 'ट्रैक्टर बम्पर', icon: '🚜' },
    { name: 'ट्रैक्टर लाइट', icon: '💡' },
    { name: 'ट्रॉली जैक', icon: '🔧' },
    { name: 'ऑटो / जीप', icon: '🚙' },
    { name: 'लोडर बाइक', icon: '🏍️' },
    { name: 'स्कूटी / मोपेड', icon: '🛵' },
    { name: 'ई-कार्गो बाइक', icon: '🛵' },
    { name: 'थ्री-व्हीलर', icon: '🛺' },
    { name: 'अन्य वाहन', icon: '🚗' },
  ],
  land: [
    { name: 'कृषि भूमि (खरीद)', icon: '🏞️' },
    { name: 'खेत किराए / लीज़', icon: '📄' },
    { name: 'कमर्शियल ज़मीन', icon: '🏢' },
    { name: 'आवासीय प्लॉट', icon: '🏡' },
    { name: 'फार्म हाउस ज़मीन', icon: '🌳' },
    { name: 'सिंचित ज़मीन', icon: '💧' },
    { name: 'असिंचित ज़मीन', icon: '🏜️' },
    { name: 'काली मिट्टी खेत', icon: '🌾' },
    { name: 'लाल मिट्टी खेत', icon: '🌾' },
    { name: 'दोमट / उपजाऊ खेत', icon: '🌱' },
    { name: 'नदी किनारे ज़मीन', icon: '🌊' },
    { name: 'हाईवे से लगी ज़मीन', icon: '🛣️' },
    { name: 'बाग / बगीचा', icon: '🥭' },
    { name: 'नर्सरी ज़मीन', icon: '🌿' },
    { name: 'पॉलीहाउस / ग्रीनहाउस', icon: '🏡' },
    { name: 'डेयरी फार्म ज़मीन', icon: '🐄' },
    { name: 'पोल्ट्री फार्म ज़मीन', icon: '🐔' },
    { name: 'मछली पालन तालाब', icon: '🐟' },
    { name: 'गोदाम ज़मीन', icon: '🏭' },
    { name: 'सोलर प्लांट ज़मीन', icon: '☀️' },
  ],
  fruits: [
    { name: 'आम', icon: '🥭' },
    { name: 'केला', icon: '🍌' },
    { name: 'सेब', icon: '🍎' },
    { name: 'संतरा', icon: '🍊' },
    { name: 'अंगूर', icon: '🍇' },
  ],
};

export default function CategoriesScreen({ onSelectTab }) {
  const [selectedCat, setSelectedCat] = useState(null);
  const [selectedSub, setSelectedSub] = useState('');
  const [dealTab, setDealTab] = useState('all');

  if (selectedCat) {
    const subs = SUBCATEGORIES_BY_ID[selectedCat.id] || [
      { name: 'सभी', icon: selectedCat.icon },
      { name: 'लोकप्रिय', icon: '🔥' },
      { name: 'थोक सौदे', icon: '📦' },
    ];
    const hasRentSell = ['machinery', 'vehicles', 'land'].includes(selectedCat.id);
    const baseItems =
      selectedCat.id === 'machinery'
        ? selectedSub
          ? MACHINERY_DATA.filter((m) => m.title.includes(selectedSub) || selectedSub.includes(m.title))
          : MACHINERY_DATA
        : [...PRODUCTS_DATA, ...RENTALS_DATA];
    const items = hasRentSell && dealTab !== 'all'
      ? baseItems.filter((item) =>
          dealTab === 'rent'
            ? item.badge?.includes('किरा')
            : item.badge?.includes('बिक्री')
        )
      : baseItems;

    return (
      <View style={styles.root}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => { setSelectedCat(null); setSelectedSub(''); }} style={styles.backBtn}>
            <Text style={styles.backText}>← वापस</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{selectedCat.hi}</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView contentContainerStyle={styles.detailScroll} showsVerticalScrollIndicator={false}>
          {hasRentSell && (
            <View style={styles.dealToggle}>
              {[
                { id: 'all', label: 'सभी' },
                { id: 'rent', label: '🚜 किराए पर (Rent)' },
                { id: 'sell', label: '🏷️ बिक्री (Sell)' },
              ].map((t) => (
                <TouchableOpacity
                  key={t.id}
                  style={[styles.dealBtn, dealTab === t.id && styles.dealBtnActive]}
                  onPress={() => setDealTab(t.id)}
                >
                  <Text style={[styles.dealText, dealTab === t.id && styles.dealTextActive]}>{t.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Horizontal Subcategory Pills with Icons */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.subScroll}>
            <TouchableOpacity
              style={[styles.subPill, selectedSub === '' && styles.subPillActive]}
              onPress={() => setSelectedSub('')}
            >
              <Text style={[styles.subText, selectedSub === '' && styles.subTextActive]}>
                {selectedCat.icon} सभी
              </Text>
            </TouchableOpacity>
            {subs.map((sub) => (
              <TouchableOpacity
                key={sub.name}
                style={[styles.subPill, selectedSub === sub.name && styles.subPillActive]}
                onPress={() => setSelectedSub(sub.name)}
              >
                <Text style={[styles.subText, selectedSub === sub.name && styles.subTextActive]}>
                  {sub.icon} {sub.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* 2-Column Product / Machinery Grid */}
          <View style={styles.prodGrid}>
            {items.map((item) => (
              <View key={item.id} style={styles.prodCard}>
                <Image
                  source={typeof item.image === 'string' ? { uri: item.image } : item.image}
                  style={styles.prodImg}
                />
                <View style={styles.prodBody}>
                  <Text style={styles.badge}>{item.badge}</Text>
                  <Text style={styles.prodTitle} numberOfLines={2}>
                    {selectedSub ? `${selectedSub} — ${item.title}` : item.title}
                  </Text>
                  <Text style={styles.prodPrice}>{item.price}</Text>
                  <Text style={styles.prodLoc} numberOfLines={1}>📍 {item.location}</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        <BottomTabBar active="categories" onSelect={onSelectTab} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>सभी श्रेणियाँ / All Categories</Text>
      </View>

      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.card, { backgroundColor: cat.bg }]}
            onPress={() => {
              setSelectedCat(cat);
              setSelectedSub('');
            }}
          >
            <Text style={styles.icon}>{cat.icon}</Text>
            <Text style={[styles.title, { color: cat.color }]}>{cat.title}</Text>
            <Text style={styles.hi}>{cat.hi}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <BottomTabBar active="categories" onSelect={onSelectTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f3f7f3',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 28 : 44,
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e0ebe0',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0ebe0',
  },
  backBtn: {
    backgroundColor: '#eaf5e9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  backText: { color: '#1b7a3d', fontWeight: '800', fontSize: 13 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: '#115429' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 28,
    gap: 12,
  },
  card: {
    width: '47%',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
  },
  icon: { fontSize: 34, marginBottom: 8 },
  title: { fontSize: 14.5, fontWeight: '800' },
  hi: { fontSize: 13, color: '#3b4e3e', marginTop: 2, fontWeight: '600' },
  detailScroll: { paddingBottom: 28 },
  dealToggle: {
    flexDirection: 'row',
    backgroundColor: '#e4ece4',
    borderRadius: 999,
    padding: 3,
    marginHorizontal: 14,
    marginTop: 12,
  },
  dealBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: 'center',
  },
  dealBtnActive: { backgroundColor: '#1b7a3d' },
  dealText: { fontSize: 12, fontWeight: '700', color: '#2b3d2e' },
  dealTextActive: { color: '#ffffff' },
  subScroll: { paddingHorizontal: 14, paddingVertical: 12, gap: 8 },
  subPill: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cfe0ce',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  subPillActive: { backgroundColor: '#1b7a3d', borderColor: '#1b7a3d' },
  subText: { fontSize: 13, fontWeight: '700', color: '#243527' },
  subTextActive: { color: '#ffffff' },
  prodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    gap: 12,
  },
  prodCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e0ebe0',
  },
  prodImg: { width: '100%', height: 118, resizeMode: 'cover' },
  prodBody: { padding: 10 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#eaf5e9',
    color: '#1b7a3d',
    fontSize: 10.5,
    fontWeight: '800',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
    marginBottom: 4,
  },
  prodTitle: { fontSize: 13, fontWeight: '800', color: '#141d15', minHeight: 34 },
  prodPrice: { fontSize: 14, fontWeight: '900', color: '#1b7a3d', marginTop: 4 },
  prodLoc: { fontSize: 11, color: '#5b6c5d', marginTop: 2 },
});
