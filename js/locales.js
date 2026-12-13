/* Appachchi's Box — lightweight translations for the shared family flow. */
(function (g) {
  'use strict';
  const DATA = {
    en: {
      language: 'Language',
      completeBy: 'Complete by (optional)',
      newBox: 'A new box from Appachchi is here!',
      login: 'Log in to Appachchi\'s Box',
      appachchiLogin: 'Appachchi e-mail',
      kidsLogin: 'Kids\' e-mail',
      password: 'Password',
      pdfReport: 'PDF + WhatsApp',
      elderAccess: 'Manage elder access',
      inviteElder: 'Authorize another elder',
      research: 'Anonymous research export',
      consent: 'Allow anonymous research export'
    },
    si: {
      language: 'භාෂාව',
      completeBy: 'අවසන් කිරීමට දිනය (විකල්ප)',
      newBox: 'අප්පච්චිගෙන් නව පෙට්ටියක්!',
      login: 'අප්පච්චිගේ පෙට්ටියට පිවිසීම',
      appachchiLogin: 'අප්පච්චිගේ විද්‍යුත් තැපෑල',
      kidsLogin: 'ළමයින්ගේ විද්‍යුත් තැපෑල',
      password: 'මුරපදය',
      pdfReport: 'PDF + WhatsApp',
      elderAccess: 'වැඩිහිටි පිවිසුම් කළමනාකරණය',
      inviteElder: 'තවත් වැඩිහිටියෙකුට අවසර දෙන්න',
      research: 'නිර්නාමික පර්යේෂණ නිර්යාතය',
      consent: 'නිර්නාමික පර්යේෂණ නිර්යාතයට අවසර දෙන්න'
    },
    ta: {
      language: 'மொழி',
      completeBy: 'முடிக்க வேண்டிய நாள் (விருப்பம்)',
      newBox: 'அப்பச்சியிடமிருந்து புதிய பெட்டி!',
      login: 'அப்பச்சியின் பெட்டியில் உள்நுழையுங்கள்',
      appachchiLogin: 'அப்பச்சி மின்னஞ்சல்',
      kidsLogin: 'குழந்தைகள் மின்னஞ்சல்',
      password: 'கடவுச்சொல்',
      pdfReport: 'PDF + WhatsApp',
      elderAccess: ' பெரியவர் அணுகலை நிர்வகிக்கவும்',
      inviteElder: 'மற்றொரு பெரியவருக்கு அனுமதி',
      research: 'பெயரில்லா ஆராய்ச்சி ஏற்றுமதி',
      consent: 'பெயரில்லா ஆராய்ச்சி ஏற்றுமதியை அனுமதிக்கவும்'
    }
  };
  const LANGS = { en: 'English', si: 'සිංහල', ta: 'தமிழ்' };
  let lang = 'en';
  try { lang = DATA[localStorage.getItem('pp.language')] ? localStorage.getItem('pp.language') : 'en'; } catch (e) { /* ignore */ }
  function t(key) {
    return (DATA[lang] && DATA[lang][key]) || DATA.en[key] || key;
  }
  function setLanguage(next, persist) {
    lang = DATA[next] ? next : 'en';
    if (persist !== false) { try { localStorage.setItem('pp.language', lang); } catch (e) { /* ignore */ } }
    g.dispatchEvent(new CustomEvent('pp:language', { detail: lang }));
    return lang;
  }
  function picker(onChange) {
    const sel = g.PP.el('select', { 'aria-label': t('language') });
    Object.entries(LANGS).forEach(([value, label]) => sel.append(g.PP.el('option', { value, selected: value === lang }, label)));
    sel.addEventListener('change', () => {
      setLanguage(sel.value);
      if (onChange) onChange(sel.value);
    });
    return sel;
  }
  g.PP_LOCALES = { DATA, LANGS, t, setLanguage, picker };
  g.PP.t = t;
  g.PP.language = () => lang;
  g.PP.setLanguage = setLanguage;
  g.PP.languagePicker = picker;
})(window);
