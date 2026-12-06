// ISO 639 language codes; direction is metadata for a future translation layer.
export const languages = [
  ['en','English'], ['sv','Svenska'], ['ar','العربية','rtl'], ['zh','中文'], ['ja','日本語'], ['ko','한국어'],
  ['de','Deutsch'], ['fr','Français'], ['es','Español'], ['pt','Português'], ['ru','Русский'], ['tr','Türkçe'],
  ['hi','हिन्दी'], ['bn','বাংলা'], ['fa','فارسی','rtl'], ['sw','Kiswahili'], ['af','Afrikaans'], ['zu','isiZulu'],
  ['sq','Shqip'], ['am','አማርኛ'], ['hy','Հայերեն'], ['as','অসমীয়া'], ['az','Azərbaycanca'], ['eu','Euskara'],
  ['be','Беларуская'], ['bs','Bosanski'], ['bg','Български'], ['my','မြန်မာစာ'], ['ca','Català'], ['hr','Hrvatski'],
  ['cs','Čeština'], ['da','Dansk'], ['nl','Nederlands'], ['et','Eesti'], ['fi','Suomi'], ['fil','Filipino'],
  ['gl','Galego'], ['ka','ქართული'], ['el','Ελληνικά'], ['gu','ગુજરાતી'], ['ha','Hausa'], ['he','עברית','rtl'],
  ['hu','Magyar'], ['is','Íslenska'], ['id','Bahasa Indonesia'], ['ga','Gaeilge'], ['it','Italiano'], ['jv','Basa Jawa'],
  ['kn','ಕನ್ನಡ'], ['kk','Қазақша'], ['km','ខ្មែរ'], ['ku','Kurdî'], ['ky','Кыргызча'], ['lo','ລາວ'],
  ['lv','Latviešu'], ['lt','Lietuvių'], ['mk','Македонски'], ['ms','Bahasa Melayu'], ['ml','മലയാളം'], ['mt','Malti'],
  ['mi','Te reo Māori'], ['mr','मराठी'], ['mn','Монгол'], ['ne','नेपाली'], ['no','Norsk'], ['or','ଓଡ଼ିଆ'],
  ['ps','پښتو','rtl'], ['pl','Polski'], ['pa','ਪੰਜਾਬੀ'], ['ro','Română'], ['sr','Српски'], ['si','සිංහල'],
  ['sk','Slovenčina'], ['sl','Slovenščina'], ['so','Soomaali'], ['ta','தமிழ்'], ['te','తెలుగు'], ['th','ไทย'],
  ['uk','Українська'], ['ur','اردو','rtl'], ['uz','Oʻzbekcha'], ['vi','Tiếng Việt'], ['cy','Cymraeg'],
  ['xh','isiXhosa'], ['yo','Yorùbá'], ['ig','Igbo'], ['rw','Ikinyarwanda'], ['sn','ChiShona'], ['ny','Chichewa'],
  ['om','Afaan Oromoo'], ['ti','ትግርኛ'], ['sd','سنڌي','rtl'], ['ug','ئۇيغۇرچە','rtl'], ['yi','ייִדיש','rtl'],
].map(([code, name, direction = 'ltr']) => ({ code, name, direction }));

const orderedCodes = ['en','es','zh','hi','ar','pt','fr','de','ja','ru','bn','ko','it','tr','id','vi','sv','nl','pl','uk','fa','ur','th','sw','af','sq','am','az','bg','ca','hr','cs','da','et','fi','fil','el','gu','ha','he','hu','is','kn','kk','km','lt','lv','ms','ml','mr','ne','no','pa','ro','sr','si','sk','sl','so','ta','te','uz','yo','zu'];
languages.sort((a, b) => orderedCodes.indexOf(a.code) - orderedCodes.indexOf(b.code));
languages.splice(0, languages.findIndex(item => orderedCodes.includes(item.code)));
