const QUESTION_BANK = [
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "multiple_choice",
    prompt: "Asagidakilerden hangisi Native uygulama gelistirme icin kullanilan bir dil degildir?",
    options: [
      { id: "A", text: "Swift" },
      { id: "B", text: "Kotlin" },
      { id: "C", text: "Dart" },
      { id: "D", text: "Objective-C" }
    ],
    correctOptionId: "C",
    explanation: "Dart, Flutter'in dilidir; native gelistirme dilleri arasinda yer almaz."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "multiple_choice",
    prompt: 'Bir mobil uygulamanin "native", "cross-platform" veya "hybrid" olarak siniflandirilmasinda belirleyici olan temel faktor nedir?',
    options: [
      { id: "A", text: "Uygulamanin dosya boyutu" },
      { id: "B", text: "Uygulamanin hangi magazadan indirilecegi" },
      { id: "C", text: "Uygulamanin platforma ozgu API'lere nasil eristigi ve UI'i nasil cizdigi" },
      { id: "D", text: "Uygulamanin internet baglantisi gerektirip gerektirmedigi" }
    ],
    correctOptionId: "C",
    explanation: "Siniflandirmayi belirleyen sey platform API'lerine erisim ve arayuzun nasil render edildigidir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "true_false",
    prompt: "PWA (Progressive Web App), cihazin kamerasina ve GPS'ine erisemez.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "PWA'lar kamera ve GPS gibi ozelliklere sinirli de olsa erisebilir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "multiple_choice",
    prompt: "Asagidaki uygulama turlerinden hangisi tek bir kod tabaniyla hem iOS hem Android icin uygulama uretmeye olanak saglar?",
    options: [
      { id: "A", text: "Native Uygulama" },
      { id: "B", text: "Cross-Platform Uygulama" },
      { id: "C", text: "Hybrid Uygulama" },
      { id: "D", text: "B ve C" }
    ],
    correctOptionId: "D",
    explanation: "Hem cross-platform hem hybrid yaklasimlar tek kod tabanindan iki platforma cikabilir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "fill_blank",
    prompt: "Flutter, Google tarafindan gelistirilen bir cross-platform framework'tur ve _____ dilini kullanir. React Native ise Facebook tarafindan gelistirilmistir ve _____ dilini kullanir.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["dart"]
      },
      {
        label: "2. Bosluk",
        acceptedAnswers: ["javascript", "js"]
      }
    ],
    explanation: "Flutter = Dart, React Native = JavaScript."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "multiple_choice",
    prompt: "Mobil uygulama yasam dongusunde (SDLC) dogru siralama hangisidir?",
    options: [
      { id: "A", text: "Gelistirme -> Planlama -> Test -> Tasarim -> Yayinlama" },
      { id: "B", text: "Planlama -> Tasarim -> Gelistirme -> Test -> Yayinlama -> Bakim" },
      { id: "C", text: "Tasarim -> Planlama -> Test -> Gelistirme -> Bakim" },
      { id: "D", text: "Planlama -> Gelistirme -> Tasarim -> Yayinlama -> Test" }
    ],
    correctOptionId: "B",
    explanation: "Dogru SDLC akisi planlama, tasarim, gelistirme, test, yayinlama ve bakimdir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "classical",
    prompt: "Native uygulama gelistirmenin cross-platform'a gore iki avantajini ve iki dezavantajini yaziniz.",
    placeholder: "Avantajlari ve dezavantajlari yaz...",
    keywordGroups: [
      ["performans", "hiz", "verim"],
      ["platforma ozel", "native ui", "ui/ux", "yerel deneyim"],
      ["ayri kod tabani", "iki kod tabani", "ayri ekip", "iki ekip"],
      ["maliyet", "yuksek maliyet", "gelistirme maliyeti", "bakim maliyeti"]
    ],
    explanation: "Beklenen fikirler: en yuksek performans, platforma ozel UI/UX; ayri kod tabani/ekip ve yuksek maliyet."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "true_false",
    prompt: "Flutter uygulamalari, platformun native UI bilesenlerini (UIKit, Android Views) kullanarak arayuzu cizer.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "Flutter kendi render engine'i (Skia/Impeller) ile cizer."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "multiple_choice",
    prompt: "Asagidakilerden hangisi bir mobil uygulamanin backend tarafinda kullanilan bir teknoloji degildir?",
    options: [
      { id: "A", text: "Firebase" },
      { id: "B", text: "Node.js / Express" },
      { id: "C", text: "Jetpack Compose" },
      { id: "D", text: "MongoDB" }
    ],
    correctOptionId: "C",
    explanation: "Jetpack Compose Android arayuzu icin kullanilan bir UI toolkit'tir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "multiple_choice",
    prompt: "Asagidaki mobil uygulama sektorlerinden hangisi gercek zamanli veri isleme ihtiyaci en yuksek olan alandir?",
    options: [
      { id: "A", text: "E-ticaret" },
      { id: "B", text: "Fintech (bankacilik/odeme)" },
      { id: "C", text: "Egitim (e-learning)" },
      { id: "D", text: "Saglik (wellness)" }
    ],
    correctOptionId: "B",
    explanation: "Fintech uygulamalari anlik islem, canli kur ve real-time bildirim gibi ihtiyaclar tasir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "fill_blank",
    prompt: "Bir mobil uygulamayi iOS App Store'a yayinlamak icin _____ hesabi, Google Play Store'a yayinlamak icin ise _____ hesabi gereklidir.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["apple developer", "apple developer hesabi", "apple developer account"]
      },
      {
        label: "2. Bosluk",
        acceptedAnswers: ["google play developer", "google play developer hesabi", "google play developer account"]
      }
    ],
    explanation: "iOS icin Apple Developer, Android icin Google Play Developer hesabi gerekir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "true_false",
    prompt: "Kotlin Multiplatform (KMP), Flutter gibi kendi render engine'ini kullanarak UI cizer.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "KMP is mantigini paylasir, UI tarafinda native bilesenler kullanir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "multiple_choice",
    prompt: "CI/CD surecinde asagidakilerden hangisi kullanilmaz?",
    options: [
      { id: "A", text: "GitHub Actions" },
      { id: "B", text: "Fastlane" },
      { id: "C", text: "Figma" },
      { id: "D", text: "Codemagic" }
    ],
    correctOptionId: "C",
    explanation: "Figma bir UI/UX tasarim aracidir; CI/CD araci degildir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "classical",
    prompt: '"Responsive tasarim" ile "adaptive tasarim" arasindaki farki kisaca aciklayiniz.',
    placeholder: "Responsive ve adaptive farkini yaz...",
    keywordGroups: [
      ["responsive", "esnek", "ayni layout", "tek layout", "boyutlanir"],
      ["adaptive", "breakpoint", "farkli layout", "ayri layout", "ekrana gore ayri"]
    ],
    explanation: "Responsive: ayni layout esnek bicimde boyutlanir. Adaptive: belirli breakpoint'lerde farkli layout'lar kullanilir."
  },
  {
    week: "HAFTA 1",
    title: "Mobil Uygulama Dunyasina Giris",
    type: "multiple_choice",
    prompt: "MVC, MVVM, Clean Architecture gibi kavramlarin ortak amaci nedir?",
    options: [
      { id: "A", text: "Uygulamanin daha hizli calismasini saglamak" },
      { id: "B", text: "Kodun katmanlara ayrilarak bakimini ve test edilebilirligini artirmak" },
      { id: "C", text: "Veritabani baglantisini yonetmek" },
      { id: "D", text: "Kullanici arayuzunu guzellestirmek" }
    ],
    correctOptionId: "B",
    explanation: "Ortak hedef separation of concerns ile bakim ve test kolayligi saglamaktir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "multiple_choice",
    prompt: "pubspec.yaml dosyasinin temel gorevi nedir?",
    options: [
      { id: "A", text: "Uygulamanin renk temasini tanimlar" },
      { id: "B", text: "Proje bagimliliklarini, asset'leri ve meta bilgileri yonetir" },
      { id: "C", text: "Veritabani semasini tanimlar" },
      { id: "D", text: "Test senaryolarini listeler" }
    ],
    correctOptionId: "B",
    explanation: "pubspec.yaml bagimliliklar, asset'ler ve proje meta bilgileri icin kullanilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "multiple_choice",
    prompt: "Asagidaki Flutter proje dosyalarindan hangisi platform bagimsizdir?",
    options: [
      { id: "A", text: "android/build.gradle" },
      { id: "B", text: "ios/Runner.xcodeproj" },
      { id: "C", text: "lib/main.dart" },
      { id: "D", text: "AndroidManifest.xml" }
    ],
    correctOptionId: "C",
    explanation: "lib/ altindaki Dart kodlari platformdan bagimsizdir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "true_false",
    prompt: "StatelessWidget, olusturulduktan sonra hicbir sekilde gorunumu degismez.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "Kendi state'i yoktur ama parent'tan gelen yeni props ile yeniden build olabilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "classical",
    prompt: "Asagidaki kodda bir hata var. Hatayi bulunuz ve nedenini aciklayiniz.\n\nclass MyCounter extends StatelessWidget {\nint count = 0;\n@override\nWidget build ( BuildContext context ) {\nreturn ElevatedButton (\nonPressed : () { count ++; } ,\nchild : Text ('Sayac : $count') ,\n) ;\n}\n}",
    placeholder: "Hatanin ne oldugunu ve nedenini yaz...",
    keywordGroups: [
      ["statelesswidget", "stateless widget"],
      ["mutable", "degisken", "count", "state"],
      ["setstate", "state yok", "durum tutamaz"],
      ["statefulwidget", "stateful widget"]
    ],
    explanation: "Sorun, StatelessWidget icinde mutable degisken degistirilmeye calisilmasi; cozum StatefulWidget kullanmaktir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "multiple_choice",
    prompt: "StatefulWidget ve StatelessWidget arasindaki temel fark nedir?",
    options: [
      { id: "A", text: "StatefulWidget daha hizli calisir" },
      { id: "B", text: "StatefulWidget kendi ic durumunu (state) tutabilir ve degistirebilir" },
      { id: "C", text: "StatelessWidget yalnizca metin gosterir" },
      { id: "D", text: "StatefulWidget yalnizca butonlarda kullanilir" }
    ],
    correctOptionId: "B",
    explanation: "Temel fark StatefulWidget'in state tutup degistirebilmesidir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "fill_blank",
    prompt: "Flutter'da uygulamayi kapatmadan _____ ile anlik kod degisikliklerini gorebilirsiniz. State'in sifirlanmasi gerekiyorsa _____ kullanmalisiniz.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["hot reload"]
      },
      {
        label: "2. Bosluk",
        acceptedAnswers: ["hot restart"]
      }
    ],
    explanation: "Anlik degisiklik icin Hot Reload, state'i sifirlamak icin Hot Restart kullanilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "multiple_choice",
    prompt: "Hot Reload calismamasi durumunda ne yapilmalidir?",
    options: [
      { id: "A", text: "Uygulamayi silip yeniden yuklemek" },
      { id: "B", text: "Hot Restart kullanmak" },
      { id: "C", text: "Bilgisayari yeniden baslatmak" },
      { id: "D", text: "pubspec.yaml dosyasini silmek" }
    ],
    correctOptionId: "B",
    explanation: "Hot Reload yetmezse genelde Hot Restart ile state sifirlanip uygulama yeniden yuklenir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "classical",
    prompt: "Asagidaki widget agacinin ciktisi nasil gorunur?\n\nColumn (\nmainAxisAlignment : MainAxisAlignment.center,\nchildren : [\nText ('Merhaba'),\nSizedBox ( height : 16),\nText ('Dunya'),\n],\n)",
    placeholder: "Ekrandaki gorunumu tarif et...",
    keywordGroups: [
      ["dikey", "column", "alt alta"],
      ["ortada", "center", "merkez"],
      ["merhaba"],
      ["dunya"],
      ["16", "16px", "bosluk", "aralik"]
    ],
    explanation: "Beklenen gorunum: dikeyde ortalanmis, ustte 'Merhaba', altta 16px boslukla 'Dunya'."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "multiple_choice",
    prompt: "Scaffold widget'inin sagladigi temel yapi elemanlari hangileridir?",
    options: [
      { id: "A", text: "Yalnizca AppBar" },
      { id: "B", text: "AppBar, Body, FloatingActionButton, Drawer, BottomNavigationBar" },
      { id: "C", text: "Yalnizca Body ve BottomNavigationBar" },
      { id: "D", text: "Column, Row ve Stack" }
    ],
    correctOptionId: "B",
    explanation: "Scaffold temel sayfa iskeleti olarak AppBar, Body, FAB, Drawer ve BottomNavigationBar sunabilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "true_false",
    prompt: "React Native'de fonksiyonel component'ler state tutamaz; class component zorunludur.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "Hooks ile fonksiyonel component'ler state tutabilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "classical",
    prompt: "ElevatedButton ve TextButton arasindaki gorsel fark nedir?\n\nColumn ( children : [\nElevatedButton ( onPressed : () {} , child : Text ('Kaydet') ) ,\nTextButton ( onPressed : () {} , child : Text ('Iptal') ) ,\n])",
    placeholder: "Gorsel farki yaz...",
    keywordGroups: [
      ["elevatedbutton", "elevated button"],
      ["renkli", "arka plan", "dolgu", "golge"],
      ["textbutton", "text button"],
      ["sadece metin", "duz metin", "arka plansiz"]
    ],
    explanation: "ElevatedButton dolu/renkli arka plan ve golgeye sahiptir; TextButton daha sade, genelde sadece metin gorunumundedir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "multiple_choice",
    prompt: "Asagidaki kavramlardan hangisi BoxDecoration ile elde edilir?",
    options: [
      { id: "A", text: "Yalnizca arka plan rengi" },
      { id: "B", text: "Border radius, gradient, golge (shadow) ve border" },
      { id: "C", text: "Yalnizca yazi tipi degistirme" },
      { id: "D", text: "Sayfa navigasyonu" }
    ],
    correctOptionId: "B",
    explanation: "BoxDecoration ile border radius, gradient, golge ve border gibi gorsel ozellikler verilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "fill_blank",
    prompt: "Bir widget'a ic bosluk eklemek icin widget'i _____ ile sarmalarsiniz, dis bosluk (margin) icin ise Container'in _____ ozelligi kullanilir.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["padding", "padding widgeti", "padding widget"]
      },
      {
        label: "2. Bosluk",
        acceptedAnswers: ["margin"]
      }
    ],
    explanation: "Ic bosluk icin Padding, dis bosluk icin Container.margin kullanilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "classical",
    prompt: "StatefulWidget olusturulurken neden iki ayri sinif gerekir? Bu ayrimin amaci nedir?",
    placeholder: "Iki sinif olmasinin amacini yaz...",
    keywordGroups: [
      ["immutable", "degismez", "widget immutable"],
      ["state", "durum", "mutable"],
      ["yeniden olusturulabilir", "rebuild", "yeniden olusturulur"],
      ["state korunur", "bellekte kalir", "durum korunur"]
    ],
    explanation: "Widget immutable tanimdir; ayri State sinifi mutable veriyi tutar, rebuild olsa da state korunabilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "multiple_choice",
    prompt: "flutter pub add provider komutu ne yapar?",
    options: [
      { id: "A", text: "Provider paketinin kaynak kodunu indirir ve lib/ klasorune kopyalar" },
      { id: "B", text: "pubspec.yaml'a provider bagimliligini ekler ve paketi indirir" },
      { id: "C", text: "Provider sinifini otomatik olusturur" },
      { id: "D", text: "Mevcut state'i siler ve Provider'a donusturur" }
    ],
    correctOptionId: "B",
    explanation: "Bu komut bagimliligi pubspec.yaml'a ekler ve paketi indirir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "true_false",
    prompt: "TextStyle kullanilarak bir metnin font ailesi, boyutu, rengi ve kalinligi ayarlanabilir.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "dogru",
    explanation: "TextStyle ile fontFamily, fontSize, color ve fontWeight gibi ozellikler ayarlanabilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "classical",
    prompt: "Asagidaki kodun ciktisi nedir?\n\nContainer (\nwidth : 200 , height : 200 ,\ndecoration : BoxDecoration (\ncolor : Colors.blue ,\nborderRadius : BorderRadius.circular (100) ,\n) ,\nchild : Center ( child : Text ('Merhaba') ) ,\n)",
    placeholder: "Ciktinin nasil gorunecegini yaz...",
    keywordGroups: [
      ["200", "200x200"],
      ["mavi", "blue"],
      ["daire", "yuvarlak", "tam yuvarlak"],
      ["merhaba"],
      ["ortada", "center", "merkez"]
    ],
    explanation: "Beklenen gorunum: ortasinda 'Merhaba' yazan 200x200 mavi daire."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "multiple_choice",
    prompt: "flutter doctor komutu ne ise yarar?",
    options: [
      { id: "A", text: "Uygulamadaki bug'lari otomatik duzeltir" },
      { id: "B", text: "Gelistirme ortaminin kurulum durumunu kontrol eder ve eksikleri raporlar" },
      { id: "C", text: "Uygulamanin performans raporunu cikarir" },
      { id: "D", text: "Test sonuclarini gosterir" }
    ],
    correctOptionId: "B",
    explanation: "flutter doctor kurulum ve ortam eksiklerini raporlamak icin kullanilir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "classical",
    prompt: "Flutter'daki Widget kavraminin React Native'deki karsiligi nedir? Temel benzerligi aciklayiniz.",
    placeholder: "React Native karsiligini ve benzerligini yaz...",
    keywordGroups: [
      ["component", "bilesen"],
      ["react native"],
      ["yeniden kullanilabilir", "reusable", "tekrar kullanilabilir"],
      ["ui", "arayuz"]
    ],
    explanation: "React Native'deki karsiligi component'tir; ikisi de UI'nin yeniden kullanilabilir yapi taslaridir."
  },
  {
    week: "HAFTA 2",
    title: "Gelistirme Ortami ve Ilk Uygulama",
    type: "true_false",
    prompt: "pubspec.yaml'a paket eklendikten sonra flutter pub get calistirmak zorunlu degildir.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "pubspec.yaml elle duzenlendiyse paketleri almak icin flutter pub get gerekir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "multiple_choice",
    prompt: "Row widget'inin main axis yonu hangisidir?",
    options: [
      { id: "A", text: "Dikey (yukaridan asagiya)" },
      { id: "B", text: "Yatay (soldan saga)" },
      { id: "C", text: "Z ekseni" },
      { id: "D", text: "Diagonal (capraz)" }
    ],
    correctOptionId: "B",
    explanation: "Row'un main axis'i yataydir, yani soldan saga calisir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "classical",
    prompt: "Asagidaki kodda bir hata var. Hatayi bulunuz.\n\nRow (\nchildren : [\nText ('Sol') ,\nText ('Orta bolum cok uzun bir metin icerebilir') ,\nText ('Sag') ,\n] ,\n)",
    placeholder: "Hatayi ve cozumunu yaz...",
    keywordGroups: [
      ["row"],
      ["uzun text", "tasar", "overflow", "renderflex"],
      ["expanded", "flexible"]
    ],
    explanation: "Uzun metin Row icinde tasmaya neden olur; genelde Expanded veya Flexible ile cozulur."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "multiple_choice",
    prompt: "Expanded ve Flexible arasindaki temel fark nedir?",
    options: [
      { id: "A", text: "Expanded sadece Row'da, Flexible sadece Column'da calisir" },
      { id: "B", text: "Expanded tum alani doldurmaya zorlar; Flexible ihtiyaci kadar kullanmaya izin verir" },
      { id: "C", text: "Hicbir fark yoktur" },
      { id: "D", text: "Flexible sadece metin widget'larinda kullanilir" }
    ],
    correctOptionId: "B",
    explanation: "Expanded tight davranir ve alan doldurur; Flexible daha loose davranarak ihtiyac kadar alan kullanabilir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "fill_blank",
    prompt: "Widget'lari ust uste bindirmek icin _____, dikey siralama icin _____, yatay siralama icin _____ kullanilir.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["stack"]
      },
      {
        label: "2. Bosluk",
        acceptedAnswers: ["column"]
      },
      {
        label: "3. Bosluk",
        acceptedAnswers: ["row"]
      }
    ],
    explanation: "Ust uste bindirme icin Stack, dikey dizilim icin Column, yatay dizilim icin Row kullanilir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "multiple_choice",
    prompt: "ListView.builder ve ListView (children ile) arasindaki fark nedir?",
    options: [
      { id: "A", text: "Hicbir fark yoktur" },
      { id: "B", text: "ListView.builder sadece gorunen ogeleri olusturur (lazy loading); ListView tumunu olusturur" },
      { id: "C", text: "ListView.builder daha yavastir" },
      { id: "D", text: "ListView sadece 10 ogeye kadar calisir" }
    ],
    correctOptionId: "B",
    explanation: "ListView.builder lazy loading yapar; klasik ListView(children) tum ogeleri bir anda olusturur."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "classical",
    prompt: "spaceBetween ve spaceEvenly arasindaki farki aciklayiniz.",
    placeholder: "Farki kisaca yaz...",
    keywordGroups: [
      ["spacebetween", "space between"],
      ["ilk", "son", "kenara", "uc"],
      ["ara esit", "aralar esit", "sadece aralar"],
      ["spaceevenly", "space evenly"],
      ["her yerde esit", "kenarlar dahil esit", "tum bosluklar esit"]
    ],
    explanation: "spaceBetween ilk ve son elemani kenarlara yaslar, aradaki bosluklari esit dagitir; spaceEvenly ise kenarlar dahil tum bosluklari esit yapar."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "multiple_choice",
    prompt: "SafeArea widget'inin amaci nedir?",
    options: [
      { id: "A", text: "Uygulamayi viruslerden korur" },
      { id: "B", text: "Cocuk widget'larin centik, status bar gibi alanlara tasmamasini saglar" },
      { id: "C", text: "Widget'a border ekler" },
      { id: "D", text: "Hata mesaji gosterir" }
    ],
    correctOptionId: "B",
    explanation: "SafeArea, ekranin centik ve status bar gibi guvensiz alanlarina tasmayi engeller."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "classical",
    prompt: "Asagidaki iki yaklasimdan hangisi daha dogrudur? Neden?\n\n// Yaklasim A\nContainer ( padding : EdgeInsets.all (16) , child : Text ('Merhaba') )\n// Yaklasim B\nPadding ( padding : EdgeInsets.all (16) , child : Text ('Merhaba') )",
    placeholder: "Hangi yaklasim daha dogru ve neden?",
    keywordGroups: [
      ["b", "padding"],
      ["tek amacli", "daha hafif", "lightweight", "sade"],
      ["container", "gereksiz", "fazladan"]
    ],
    explanation: "Sadece padding gerekiyorsa Padding widget'i daha dogru ve hafif bir secimdir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "multiple_choice",
    prompt: "GridView.count(crossAxisCount: 2) ne anlama gelir?",
    options: [
      { id: "A", text: "Grid'de toplam 2 oge gosterilir" },
      { id: "B", text: "Her satirda 2 sutun olusturulur" },
      { id: "C", text: "Grid'in yuksekligi 2 piksel olur" },
      { id: "D", text: "Ogeler arasinda 2 piksel bosluk birakilir" }
    ],
    correctOptionId: "B",
    explanation: "crossAxisCount: 2, gridde her satirda 2 sutun olacagini belirtir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "true_false",
    prompt: "Column icinde Column kullanmak her zaman overflow hatasina neden olur.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "Icerideki Column uygun sekilde sinirlandirilirsa sorun cikmaz."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "multiple_choice",
    prompt: "Material Design ve Apple HIG arasindaki temel fark nedir?",
    options: [
      { id: "A", text: "Material Design yalnizca web icindir" },
      { id: "B", text: "Material Design component-bazli, HIG sayfa-bazli tasarim onerir" },
      { id: "C", text: "Material Design yogun gorsel katmanlar; HIG netlik ve tutarliliga odaklanir" },
      { id: "D", text: "Hicbir fark yoktur" }
    ],
    correctOptionId: "C",
    explanation: "Genel ayrim olarak Material daha katmanli bir gorsellik sunarken HIG daha netlik ve tutarliliga odaklanir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "fill_blank",
    prompt: "Scrollable icerik icin dikey liste icin _____, izgara duzen icin _____ kullanilir.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["listview"]
      },
      {
        label: "2. Bosluk",
        acceptedAnswers: ["gridview"]
      }
    ],
    explanation: "Dikey liste icin ListView, izgara duzen icin GridView kullanilir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "classical",
    prompt: "Asagidaki responsive tasarim kodunda ne yapilmaktadir?\n\nLayoutBuilder (\nbuilder : ( context , constraints ) {\nif ( constraints.maxWidth > 600) {\nreturn Row ( children : [ Sidebar() , Expanded ( child : Content() ) ]) ;\n}\nreturn Content() ;\n} ,\n)",
    placeholder: "Bu kodun ne yaptigini yaz...",
    keywordGroups: [
      ["600", "maxwidth", "genislik"],
      ["sidebar"],
      ["content"],
      ["row", "yan yana"],
      ["adaptive", "responsive", "genisse", "kucuk ekranda sadece content"]
    ],
    explanation: "Ekran genisligi 600'u asarsa Sidebar + Content yan yana gosterilir; degilse sadece Content doner."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "multiple_choice",
    prompt: "Asagidaki erisilebilirlik onlemlerinden hangisi uygulanmalidir?",
    options: [
      { id: "A", text: "Tum renkler siyah-beyaz olmali" },
      { id: "B", text: "Gorsellere Semantics ile aciklama eklenmeli" },
      { id: "C", text: "Yazi boyutu sabit 16px olmali" },
      { id: "D", text: "Animasyonlar tamamen kaldirilmali" }
    ],
    correctOptionId: "B",
    explanation: "Erisilebilirlik icin gorsellere Semantics ile aciklama eklemek dogru bir uygulamadir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "classical",
    prompt: '"Custom Widget" yazmanin avantajlarini ve ne zaman tercih edilmesi gerektigini aciklayiniz.',
    placeholder: "Avantajlarini ve tercih zamanini yaz...",
    keywordGroups: [
      ["tekrar eden", "yeniden kullanilabilir", "reusable"],
      ["ui kaliplari", "bilesen", "widget"],
      ["dry", "bakim kolayligi", "okunabilirlik", "temizlik"]
    ],
    explanation: "Custom widget tekrar eden UI kaliplarini yeniden kullanilabilir hale getirir; DRY, okunabilirlik ve bakim kolayligi saglar."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "multiple_choice",
    prompt: "Stack widget'inda cocuklarin konumunu belirlemek icin hangi widget kullanilir?",
    options: [
      { id: "A", text: "Align veya Positioned" },
      { id: "B", text: "Center" },
      { id: "C", text: "Padding" },
      { id: "D", text: "SizedBox" }
    ],
    correctOptionId: "A",
    explanation: "Stack icinde cocuklarin yerini belirlemek icin Align veya Positioned kullanilir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "true_false",
    prompt: "CrossAxisAlignment.stretch ile tum cocuklar ebeveynin tam genisligini kaplar.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "dogru",
    explanation: "CrossAxisAlignment.stretch, cocuklari cross axis boyunca mevcut alana yayar."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "classical",
    prompt: "Asagidaki kod neden hata verir?\n\nColumn (\nchildren : [\nListView ( children : [ Text ('A') , Text ('B') , Text ('C') ]) ,\n] ,\n)",
    placeholder: "Neden hata verdigini ve cozumunu yaz...",
    keywordGroups: [
      ["column"],
      ["listview"],
      ["sinirsiz yukseklik", "unbounded height", "height"],
      ["expanded", "sinirlandirmak", "boyut vermek"]
    ],
    explanation: "Column icindeki ListView sinirsiz yukseklik ister ve unbounded height hatasi olusur; Expanded gibi bir cozum gerekir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "multiple_choice",
    prompt: "Yalnizca sol ve sag tarafa 16 piksel bosluk ekleyen EdgeInsets hangisidir?",
    options: [
      { id: "A", text: "EdgeInsets.all(16)" },
      { id: "B", text: "EdgeInsets.symmetric(horizontal: 16)" },
      { id: "C", text: "EdgeInsets.only(top: 16)" },
      { id: "D", text: "EdgeInsets.symmetric(vertical: 16)" }
    ],
    correctOptionId: "B",
    explanation: "Yalnizca yatay bosluk icin EdgeInsets.symmetric(horizontal: 16) kullanilir."
  },
  {
    week: "HAFTA 3",
    title: "UI Temelleri ve Layout Sistemi",
    type: "fill_blank",
    prompt: "Bir listenin yatay kaydirilabilmesi icin ListView'in _____ ozelligi Axis.horizontal olarak ayarlanir.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["scrolldirection", "scroll direction"]
      }
    ],
    explanation: "Yatay kaydirma icin ListView'in scrollDirection ozelligi Axis.horizontal yapilir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "multiple_choice",
    prompt: "Stack Navigasyon (imperative) icin hangi yapi kullanilir?",
    options: [
      { id: "A", text: "GoRouter" },
      { id: "B", text: "Navigator.push / Navigator.pop" },
      { id: "C", text: "BottomNavigationBar" },
      { id: "D", text: "TabBarView" }
    ],
    correctOptionId: "B",
    explanation: "Imperative stack navigasyonda Navigator.push ve Navigator.pop kullanilir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "classical",
    prompt: "Navigator.push ve Navigator.pop nasil calisir? Adim adim aciklayiniz.\n\n// Ekran A'da:\nNavigator.push(context, MaterialPageRoute(builder: (_) => EkranB()));\n\n// Ekran B'de:\nNavigator.pop(context);",
    placeholder: "Adim adim acikla...",
    keywordGroups: [
      ["push"],
      ["stack", "yigin"],
      ["a b", "b gorunur", "ekran b", "a ustune b"],
      ["pop"],
      ["a ya donulur", "geri doner", "lifo", "b kaldirilir"]
    ],
    explanation: "push ile B ekrani stack'e eklenir ve gorunur; pop ile son ekran kaldirilir ve A'ya donulur."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "multiple_choice",
    prompt: "GoRouter gibi deklaratif routing'in avantaji nedir?",
    options: [
      { id: "A", text: "Daha az kod gerektirir" },
      { id: "B", text: "URL tabanli routing, deep linking ve route guard'lar daha kolay yonetilir" },
      { id: "C", text: "Sadece iOS'ta calisir" },
      { id: "D", text: "Animasyonlari otomatik ekler" }
    ],
    correctOptionId: "B",
    explanation: "Deklaratif routing URL tabanli yapi, deep linking ve guard mantigini daha duzenli yonetir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "fill_blank",
    prompt: "Yeni ekrana veri gondermek icin hedef widget'in _____ kullanilir. Geri donerken Navigator.pop(context, _____) ile sonuc dondurulur.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["constructor parametreleri", "constructor", "parametreleri", "yapici parametreleri"]
      },
      {
        label: "2. Bosluk",
        acceptedAnswers: ["sonuc", "result"]
      }
    ],
    explanation: "Ileri giderken constructor parametreleri, geri donerken Navigator.pop(context, result) kullanilir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "multiple_choice",
    prompt: "BottomNavigationBar ile tab degistirildiginde varsayilan olarak ne olur?",
    options: [
      { id: "A", text: "Onceki tab'in state'i korunur" },
      { id: "B", text: "Onceki tab'in state'i kaybolur ve widget yeniden olusturulur" },
      { id: "C", text: "Tum tab'lar ayni anda goruntulenir" },
      { id: "D", text: "Uygulama yeniden baslar" }
    ],
    correctOptionId: "B",
    explanation: "Varsayilan senaryoda tab degisince onceki tab yeniden olusabilir ve state kaybi yasanabilir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "true_false",
    prompt: "Deep linking sadece ana ekrani acar; belirli bir alt sayfaya yonlendirme yapilamaz.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "Deep linking belirli alt sayfalari ve icerikleri dogrudan acabilir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "multiple_choice",
    prompt: "GoRouter'da route guard ne icin kullanilir?",
    options: [
      { id: "A", text: "Uygulamanin hizini artirmak" },
      { id: "B", text: "Belirli sayfalara erisimi kosullu olarak kontrol etmek" },
      { id: "C", text: "Sayfalar arasi animasyonlari duzenlemek" },
      { id: "D", text: "Veritabani baglantisini yonetmek" }
    ],
    correctOptionId: "B",
    explanation: "Route guard, erisimi giris durumu gibi kosullara gore denetlemek icin kullanilir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "classical",
    prompt: " /product/42 URL'ine gidildiginde ne olur?\n\nGoRouter ( routes : [\nGoRoute ( path : '/', builder : (_ , __ ) => HomeScreen() ) ,\nGoRoute (\npath : '/product/:id',\nbuilder : (_ , state ) => ProductScreen (\nid : state.pathParameters['id']! ,\n) ,\n) ,\n])",
    placeholder: "Ne oldugunu yaz...",
    keywordGroups: [
      ["42", "id 42", "id=42"],
      ["pathparameter", "path parameter", "parametre"],
      ["productscreen", "product screen"],
      ["olusur", "acilir", "eslesir"]
    ],
    explanation: "/product/42 rotasi eslesir, id parametresi 42 olarak okunur ve ProductScreen(id: '42') olusturulur."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "multiple_choice",
    prompt: "Drawer navigasyonun en uygun kullanim senaryosu hangisidir?",
    options: [
      { id: "A", text: "2-3 ana sekme arasinda sik gecis" },
      { id: "B", text: "5+ kategorili, hiyerarsik menu yapisi" },
      { id: "C", text: "Tek ekranli uygulamalar" },
      { id: "D", text: "Oyun uygulamalarinin ana menusu" }
    ],
    correctOptionId: "B",
    explanation: "Drawer, cok kategorili ve hiyerarsik menu yapilarinda daha uygundur."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "true_false",
    prompt: "Navigator.pushReplacement ile mevcut ekran stack'ten kaldirilir ve yerine yeni ekran konur.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "dogru",
    explanation: "pushReplacement mevcut route'u stack'ten cikarip yerine yenisini koyar."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "multiple_choice",
    prompt: "Nested Navigation ne demektir?",
    options: [
      { id: "A", text: "Navigasyonun tek seviyede olmasi" },
      { id: "B", text: "Bir tab'in icinde kendi bagimsiz navigasyon stack'inin olmasi" },
      { id: "C", text: "Tum ekranlarin tek stack'te yonetilmesi" },
      { id: "D", text: "Drawer icinde drawer kullanmak" }
    ],
    correctOptionId: "B",
    explanation: "Nested Navigation, bir bolumun veya tab'in kendi bagimsiz navigation stack'ine sahip olmasidir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "classical",
    prompt: "Asagidaki kodda bir anti-pattern var. Sorunu tespit ediniz.\n\nNavigator.push(context, MaterialPageRoute(builder: (_) => EkranB()));\nNavigator.push(context, MaterialPageRoute(builder: (_) => EkranB()));\nNavigator.push(context, MaterialPageRoute(builder: (_) => EkranB()));",
    placeholder: "Sorunu yaz...",
    keywordGroups: [
      ["ayni ekran", "ekran b"],
      ["3 kez", "uc kez", "tekrar"],
      ["stack", "route"],
      ["duplicate", "anti pattern", "gereksiz"]
    ],
    explanation: "Ayni ekranin stack'e tekrar tekrar eklenmesi duplicate route anti-pattern'idir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "fill_blank",
    prompt: "StatefulShellRoute kullanilmasinin temel nedeni, tab'lar arasinda geciste her tab'in _____ korunmasidir.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["state inin", "state'inin", "state", "durumunun"]
      }
    ],
    explanation: "StatefulShellRoute, tab'lar arasi geciste her tab'in state'ini korumak icin kullanilir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "multiple_choice",
    prompt: "pushNamedAndRemoveUntil icin uygun senaryo hangisidir?",
    options: [
      { id: "A", text: "Urun listesinden detaya gecis" },
      { id: "B", text: "Basarili odeme sonrasi tum stack'i temizleyip ana sayfaya donme" },
      { id: "C", text: "Tab'lar arasi gecis" },
      { id: "D", text: "Dialog gosterme" }
    ],
    correctOptionId: "B",
    explanation: "Bu yontem odeme gibi akislardan sonra stack'i temizleyip ana sayfaya donmek icin uygundur."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "classical",
    prompt: "Imperative ve deklaratif navigasyon arasindaki farki bir benzetme ile aciklayiniz.",
    placeholder: "Bir benzetmeyle farki yaz...",
    keywordGroups: [
      ["imperative", "adim adim", "komut"],
      ["deklaratif", "niyet", "hedef durum"],
      ["benzetme", "siparis", "mutfak", "talimat", "menu"]
    ],
    explanation: "Imperative adim adim talimat vermek gibidir; deklaratif ise hedefi/niyeti tanimlamak gibidir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "true_false",
    prompt: "context.go('/home') (GoRouter) ile Navigator.push ayni islevi gorur.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "go() mevcut stack durumunu degistirir; push() ise stack'in ustune yeni route ekler."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "multiple_choice",
    prompt: "Custom sayfa gecis animasyonu icin GoRouter'da ne kullanilir?",
    options: [
      { id: "A", text: "redirect" },
      { id: "B", text: "pageBuilder ile CustomTransitionPage" },
      { id: "C", text: "onExit" },
      { id: "D", text: "parentNavigatorKey" }
    ],
    correctOptionId: "B",
    explanation: "GoRouter'da ozel gecis animasyonu icin pageBuilder ve CustomTransitionPage kullanilir."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "classical",
    prompt: "Asagidaki redirect fonksiyonu ne yapar? Adim adim aciklayiniz.\n\nGoRouter (\nredirect : ( context , state ) {\nfinal isLoggedIn = authProvider.isLoggedIn ;\nfinal isLoginPage = state.matchedLocation == '/login';\nif (!isLoggedIn && !isLoginPage) return '/login';\nif (isLoggedIn && isLoginPage) return '/home';\nreturn null;\n} ,\n)",
    placeholder: "Adim adim ne yaptigini yaz...",
    keywordGroups: [
      ["giris yapmamis", "loggedin", "login degilse", "/login"],
      ["giris yapmis", "login sayfasi", "/home"],
      ["null", "yonlendirme yok", "diger durum"]
    ],
    explanation: "Kullanici giris yapmadiysa login'e yonlendirir; giris yaptiysa login sayfasindan home'a atar; diger durumlarda yonlendirme yapmaz."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "multiple_choice",
    prompt: "Universal Links (iOS) ve App Links (Android) ortak amaci nedir?",
    options: [
      { id: "A", text: "Uygulamayi magazadan indirmek" },
      { id: "B", text: "Bir web URL'inin uygulamadaki ilgili sayfayi dogrudan acmasini saglamak" },
      { id: "C", text: "Uygulamalar arasi dosya paylasimi" },
      { id: "D", text: "Push notification gondermek" }
    ],
    correctOptionId: "B",
    explanation: "Universal Links ve App Links, web URL'lerinin uygulama icindeki ilgili sayfayi acmasini saglar."
  },
  {
    week: "HAFTA 4",
    title: "Navigasyon ve Routing",
    type: "fill_blank",
    prompt: "Ileri yonde veri _____ ile gonderilir, geri donuste Navigator.pop(context, result) ile _____ alinir.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["constructor", "constructor ile", "constructor parametreleri", "parametrelerle"]
      },
      {
        label: "2. Bosluk",
        acceptedAnswers: ["sonuc", "result"]
      }
    ],
    explanation: "Ileri veri genelde constructor ile gonderilir; geri donuste result alinir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: '"State" kavrami mobil uygulamada neyi ifade eder?',
    options: [
      { id: "A", text: "Uygulamanin kaynak kodunu" },
      { id: "B", text: "Uygulamanin belirli bir andaki verilerini ve durumunu" },
      { id: "C", text: "Uygulamanin dosya boyutunu" },
      { id: "D", text: "Kullanicinin cihaz ayarlarini" }
    ],
    correctOptionId: "B",
    explanation: "State, uygulamanin belirli andaki veri ve durum bilgisini ifade eder."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: "setState neden gereklidir? Olmadan ne olur?\n\nint _count = 0;\n// YANLIS:\nonPressed : () { _count++; }\n// DOGRU:\nonPressed : () { setState(() { _count++; }); }",
    placeholder: "setState'in neden gerekli oldugunu yaz...",
    keywordGroups: [
      ["setstate"],
      ["build", "rebuild", "yeniden build"],
      ["ui guncellenmez", "guncellenmez", "ekran degismez"]
    ],
    explanation: "setState olmadan rebuild tetiklenmez; veri degisse de UI guncellenmez."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: "Asagidakilerden hangisi local state icin uygun bir ornektir?",
    options: [
      { id: "A", text: "Kullanicinin giris durumu" },
      { id: "B", text: "Sepetteki urun listesi" },
      { id: "C", text: "Bir TextField'daki anlik yazi icerigi" },
      { id: "D", text: "Uygulamanin tema tercihi" }
    ],
    correctOptionId: "C",
    explanation: "TextField'in anlik icerigi genelde sadece o widget'i ilgilendiren local state'tir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "true_false",
    prompt: "context.watch ve context.read ayni islevi gorur.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "watch dinler ve rebuild eder; read ise tek seferlik okur."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: "Asagidaki kodda bir hata var. Hatayi ve cozumunu aciklayiniz.\n\n@override\nWidget build ( BuildContext context ) {\nfinal cart = context.read<CartProvider>();\nreturn Text ('Sepet : ${cart.itemCount} urun');\n}",
    placeholder: "Hatayi ve cozumunu yaz...",
    keywordGroups: [
      ["build"],
      ["read"],
      ["state degisince guncellenmez", "rebuild olmaz", "dinlemez"],
      ["watch", "context.watch"]
    ],
    explanation: "build icinde read kullanildigi icin state degisince widget guncellenmez; watch kullanilmalidir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: '"Lifting State Up" ne zaman kullanilmalidir?',
    options: [
      { id: "A", text: "State'in tek bir widget'ta kullanildigi durumda" },
      { id: "B", text: "2+ kardes widget'in ayni state'e ihtiyaci oldugunda" },
      { id: "C", text: "Tum ekranlarin ayni veriye erismesi gerektiginde" },
      { id: "D", text: "Veritabanina veri yazilmasi gerektiginde" }
    ],
    correctOptionId: "B",
    explanation: "Ayni state birden fazla kardes widget tarafindan kullaniliyorsa state yukari tasinir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "fill_blank",
    prompt: "State degisikligini dinleyen widget'lara haber vermek icin ChangeNotifier'daki _____ metodu cagrilir.",
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["notifylisteners", "notify listeners", "notifyListeners()"]
      }
    ],
    explanation: "ChangeNotifier icinde degisiklikleri yaymak icin notifyListeners() kullanilir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: "ChangeNotifierProvider widget agacinda nereye yerlestirilmelidir?",
    options: [
      { id: "A", text: "State'i kullanan widget'in icine" },
      { id: "B", text: "State'i kullanan tum widget'larin ustunde (ortak atada)" },
      { id: "C", text: "Sadece main.dart'in build metodunda" },
      { id: "D", text: "Her widget'in kendi build metodunda ayri ayri" }
    ],
    correctOptionId: "B",
    explanation: "Provider, onu kullanacak tum widget'larin ulasabilecegi ortak bir ataya konmalidir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: "Asagidaki addItem metodunda bir mantik hatasi var. Hatayi bulunuz.\n\nvoid addItem ( Product product ) {\n_items.add ( CartItem ( product : product ) ) ;\nnotifyListeners() ;\n}",
    placeholder: "Mantik hatasini yaz...",
    keywordGroups: [
      ["ayni urun", "her seferinde yeni"],
      ["yeni satir", "duplicate", "tekrar ekleniyor"],
      ["indexwhere", "kontrol", "varsa artir", "adet"]
    ],
    explanation: "Ayni urunu hep yeni satir olarak ekliyor; once var mi diye kontrol edilip quantity artirilmalidir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: "MultiProvider'in \"tek buyuk Provider\"a gore avantaji nedir?",
    options: [
      { id: "A", text: "Daha az kod yazilir" },
      { id: "B", text: "Her Provider bagimsiz calisir, sadece ilgili widget'lar rebuild olur" },
      { id: "C", text: "Sadece estetik bir fark vardir" },
      { id: "D", text: "MultiProvider'da state kaybolmaz" }
    ],
    correctOptionId: "B",
    explanation: "Ayri provider'lar ile bagimsizlik saglanir ve yalnizca ilgili alt agac rebuild olur."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "true_false",
    prompt: "ChangeNotifier yalnizca tek bir Provider ile kullanilabilir; birden fazla ChangeNotifier olusturulamaz.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "yanlis",
    explanation: "MultiProvider ile birden fazla ChangeNotifier rahatlikla kullanilabilir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: '"Prop Drilling" problemi nerede ortaya cikiyor? Aciklayiniz.\n\nclass _AppState extends State<App> {\nList<Product> cart = [];\nWidget build ( context ) => ScreenA ( cart : cart , onAdd : addToCart ) ;\n}\nclass ScreenA extends StatelessWidget {\nfinal List<Product> cart;\nfinal Function onAdd;\nWidget build ( context ) => ScreenB ( cart : cart , onAdd : onAdd ) ;\n}\nclass ScreenB extends StatelessWidget {\nfinal List<Product> cart;\nfinal Function onAdd;\nWidget build ( context ) => ProductCard ( cart : cart , onAdd : onAdd ) ;\n}',
    placeholder: "Prop drilling'in nerede oldugunu yaz...",
    keywordGroups: [
      ["cart", "onadd"],
      ["app", "screena", "screenb", "productcard"],
      ["tasiniyor", "aktariliyor", "iletmek"],
      ["a ve b kullanmiyor", "gereksiz ara katman", "provider"]
    ],
    explanation: "cart ve onAdd degeri App'ten ScreenA ve ScreenB uzerinden ProductCard'a tasiniyor; ara katmanlar bu veriyi kullanmiyorsa prop drilling vardir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: "Asagidakilerden hangisi bir side effect ornegidir?",
    options: [
      { id: "A", text: "Widget'in build() metodunun calismasi" },
      { id: "B", text: "Text widget'inda metin gosterilmesi" },
      { id: "C", text: "State degisikliginden sonra SnackBar gosterilmesi" },
      { id: "D", text: "Container'a renk verilmesi" }
    ],
    correctOptionId: "C",
    explanation: "SnackBar gostermek UI rebuild disi bir yan etkidir (side effect)."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "fill_blank",
    prompt: '"Single Source of Truth" prensibi: veri _____ yerde tutulur ve tum widget\'lar bu kaynagi _____ .' ,
    blanks: [
      {
        label: "1. Bosluk",
        acceptedAnswers: ["tek bir", "tek", "bir"]
      },
      {
        label: "2. Bosluk",
        acceptedAnswers: ["dinler", "watch eder", "izler"]
      }
    ],
    explanation: "Single Source of Truth, verinin tek bir yerde tutulup tum ilgili widget'lar tarafindan dinlenmesini ifade eder."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: "Asagidaki checkout fonksiyonunda neden map().toList() ile deep copy yapiliyor?\n\nvoid checkout () {\nfinal order = Order (\nitems : _items.map(( item ) =>\nCartItem ( product : item.product , quantity : item.quantity )\n).toList() ,\ntotalPrice : totalPrice ,\n) ;\n_orders.add ( order ) ;\n_items.clear() ;\n}",
    placeholder: "Neden deep copy yapildigini yaz...",
    keywordGroups: [
      ["referans", "same reference"],
      ["items clear", "clear", "silinir"],
      ["snapshot", "bagimsiz kopya", "deep copy", "ayri liste"]
    ],
    explanation: "Siparis gecmisi, _items.clear() sonrasinda etkilenmesin diye bagimsiz bir kopya (snapshot) olusturulur."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: "Asagidakilerden hangisi build() icinde yapilmamalidir?",
    options: [
      { id: "A", text: "context.watch ile state okumak" },
      { id: "B", text: "Text ile UI olusturmak" },
      { id: "C", text: "showSnackBar cagirmak" },
      { id: "D", text: "const SizedBox kullanmak" }
    ],
    correctOptionId: "C",
    explanation: "showSnackBar gibi side effect'ler build icinde olmamalidir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: "Asagidaki verilerin hangisi local, hangisi global state olmalidir? Gerekcelendirin.\n(a) Urun detaydaki secili tab\n(b) Sepet icerigi\n(c) Arama kutusundaki metin\n(d) Tema (dark/light)",
    placeholder: "Local ve global olarak ayir...",
    keywordGroups: [
      ["a", "tab", "local"],
      ["b", "sepet", "global"],
      ["c", "arama", "local"],
      ["d", "tema", "global"]
    ],
    explanation: "Secili tab ve arama metni local; sepet ve tema global state olmalidir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: "Consumer'in context.watch'a gore avantaji nedir?",
    options: [
      { id: "A", text: "Consumer daha hizlidir" },
      { id: "B", text: "Consumer sadece kendi alt agacini rebuild eder" },
      { id: "C", text: "watch() hata verir" },
      { id: "D", text: "Consumer sadece Provider 6+ ile calisir" }
    ],
    correctOptionId: "B",
    explanation: "Consumer rebuild alanini daha dar tutarak sadece ilgili alt agaci gunceller."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "true_false",
    prompt: "notifyListeners() cagrilmazsa, state degisse bile hicbir widget guncellenmez.",
    options: [
      { id: "dogru", text: "Dogru" },
      { id: "yanlis", text: "Yanlis" }
    ],
    correctOptionId: "dogru",
    explanation: "ChangeNotifier degisikligi yayinlamazsa dinleyen widget'lar rebuild olmaz."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: "Provider neden bulunamiyor? (ProviderNotFoundException)\n\nvoid main () {\nrunApp ( MaterialApp (\nhome : ChangeNotifierProvider (\ncreate : ( _ ) => CartProvider() ,\nchild : ProductListScreen() ,\n) ,\n) ) ;\n}\nclass CartScreen extends StatelessWidget {\nWidget build ( context ) {\nfinal cart = context.watch<CartProvider>(); // HATA !\nreturn Text ('${cart.itemCount}') ;\n}\n}",
    placeholder: "Neden bulunamadigini ve cozumunu yaz...",
    keywordGroups: [
      ["materialapp"],
      ["productlistscreen"],
      ["cartscreen"],
      ["provider agacinin disinda", "ulasmiyor", "ustune tasimak", "provider not found"]
    ],
    explanation: "Provider sadece ProductListScreen altinda tanimliysa CartScreen ona ulasamaz; Provider daha yukariya, ornegin MaterialApp'in ustune alinmalidir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: "Asagidakilerden hangisi state debugging araci degildir?",
    options: [
      { id: "A", text: "Flutter DevTools" },
      { id: "B", text: "debugPrint()" },
      { id: "C", text: "pubspec.yaml" },
      { id: "D", text: "Performance Overlay" }
    ],
    correctOptionId: "C",
    explanation: "pubspec.yaml bir debugging araci degildir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: '"Reactive Programming" kavramini ve state management ile iliskisini aciklayiniz.',
    placeholder: "Reactive programming'i acikla...",
    keywordGroups: [
      ["veri akis", "data flow", "veri akisi"],
      ["paradigma", "yaklasim"],
      ["veri degisince", "otomatik guncelle", "bagimli bilesenler"],
      ["provider", "notify", "consumer"]
    ],
    explanation: "Reactive programming, veri akislarina dayali bir yaklasimdir; veri degistiginde bagimli bilesenler otomatik guncellenir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "multiple_choice",
    prompt: "Asagidaki state cozumlerinden hangisi Flutter'a ozel degildir?",
    options: [
      { id: "A", text: "Provider" },
      { id: "B", text: "Riverpod" },
      { id: "C", text: "Bloc" },
      { id: "D", text: "Redux" }
    ],
    correctOptionId: "D",
    explanation: "Redux platform bagimsiz bir state management yaklasimidir."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: "ThemeProvider ile tema degistirme yapilmak isteniyor ama calismiyor. Hatayi bulunuz.\n\nvoid main () {\nrunApp ( MultiProvider (\nproviders : [\nChangeNotifierProvider ( create : ( _ ) => ThemeProvider() ) ,\n] ,\nchild : MaterialApp (\nthemeMode : ThemeProvider().mode , // BURAYA DIKKAT\nhome : HomeScreen() ,\n) ,\n) ) ;\n}",
    placeholder: "Hatayi ve cozumunu yaz...",
    keywordGroups: [
      ["themeprovider()", "yeni ornek", "ayni degil"],
      ["multiprovider", "provider icindeki", "mevcut provider"],
      ["consumer", "watch", "sarmak"]
    ],
    explanation: "ThemeProvider().mode ile yeni bir nesne olusturuluyor; Provider'daki mevcut instance dinlenmeli, ornegin Consumer ile."
  },
  {
    week: "HAFTA 5",
    title: "State Management Temeller",
    type: "classical",
    prompt: "Bir e-ticaret uygulamasinin state mimarisini tasarlayiniz: Hangi Provider'lar olacak, sorumluluklari ne olacak, hangi veriler local/global tutulacak?",
    placeholder: "Onerdigin state mimarisini yaz...",
    keywordGroups: [
      ["authprovider", "auth"],
      ["cartprovider", "sepet"],
      ["favoritesprovider", "favori"],
      ["themeprovider", "tema"],
      ["local", "tab", "arama", "form"],
      ["global", "sepet", "favori", "tema", "auth"]
    ],
    explanation: "Ornek mimari: AuthProvider, CartProvider, FavoritesProvider, ThemeProvider. Local: tab, arama, form. Global: auth, sepet, favori, tema."
  }
];

const state = {
  questions: [],
  currentIndex: 0,
  selectedOptionId: null,
  answered: false,
  autoNextTimer: null
};

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const startButton = document.getElementById("start-button");
const checkButton = document.getElementById("check-button");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");
const shuffleQuestionsInput = document.getElementById("shuffle-questions");
const shuffleOptionsInput = document.getElementById("shuffle-options");
const weekLabel = document.getElementById("week-label");
const questionTitle = document.getElementById("question-title");
const progressPill = document.getElementById("progress-pill");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const questionMeta = document.getElementById("question-meta");
const answerArea = document.getElementById("answer-area");
const feedbackBox = document.getElementById("feedback-box");

function shuffleArray(items) {
  const clone = [...items];

  for (let index = clone.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [clone[index], clone[swapIndex]] = [clone[swapIndex], clone[index]];
  }

  return clone;
}

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function cloneQuestions({ shuffleQuestions, shuffleOptions }) {
  const cloned = QUESTION_BANK.map((question) => {
    const draft = structuredClone(question);

    if ((draft.type === "multiple_choice" || draft.type === "true_false") && shuffleOptions) {
      draft.options = shuffleArray(draft.options);
    }

    return draft;
  });

  return shuffleQuestions ? shuffleArray(cloned) : cloned;
}

function showScreen(screenName) {
  startScreen.classList.toggle("active", screenName === "start");
  quizScreen.classList.toggle("active", screenName === "quiz");
}

function resetFeedback() {
  feedbackBox.textContent = "";
  feedbackBox.className = "feedback-box";
  nextButton.classList.add("hidden");
}

function clearAutoNext() {
  if (state.autoNextTimer) {
    clearTimeout(state.autoNextTimer);
    state.autoNextTimer = null;
  }
}

function getCurrentQuestion() {
  return state.questions[state.currentIndex];
}

function renderQuestion() {
  clearAutoNext();
  state.selectedOptionId = null;
  state.answered = false;
  resetFeedback();

  const question = getCurrentQuestion();
  const currentNumber = state.currentIndex + 1;
  const total = state.questions.length;

  weekLabel.textContent = question.week;
  questionTitle.textContent = `Soru ${currentNumber}`;
  progressPill.textContent = `${currentNumber} / ${total}`;
  progressBar.style.width = `${(currentNumber / total) * 100}%`;
  questionText.textContent = question.prompt;
  questionMeta.textContent = getQuestionTypeLabel(question.type);
  answerArea.innerHTML = "";

  if (question.type === "multiple_choice" || question.type === "true_false") {
    renderChoiceQuestion(question);
  }

  if (question.type === "fill_blank") {
    renderFillBlankQuestion(question);
  }

  if (question.type === "classical") {
    renderClassicalQuestion(question);
  }
}

function getQuestionTypeLabel(type) {
  if (type === "multiple_choice") return "Coktan secmeli";
  if (type === "true_false") return "Dogru / Yanlis";
  if (type === "fill_blank") return "Bosluk doldurma";
  return "Klasik";
}

function renderChoiceQuestion(question) {
  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.dataset.optionId = option.id;
    button.textContent = `${option.id}) ${option.text}`;

    button.addEventListener("click", () => {
      if (state.answered) return;

      state.selectedOptionId = option.id;
      [...answerArea.querySelectorAll(".option-button")].forEach((item) => {
        item.classList.toggle("selected", item.dataset.optionId === option.id);
      });
    });

    answerArea.appendChild(button);
  });
}

function renderFillBlankQuestion(question) {
  const wrapper = document.createElement("div");
  wrapper.className = "blank-grid";

  question.blanks.forEach((blank, index) => {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "text-input";
    input.placeholder = blank.label;
    input.dataset.blankIndex = String(index);
    wrapper.appendChild(input);
  });

  answerArea.appendChild(wrapper);
}

function renderClassicalQuestion(question) {
  const textarea = document.createElement("textarea");
  textarea.className = "textarea-input";
  textarea.placeholder = question.placeholder || "Cevabini yaz...";
  textarea.id = "classical-answer";
  answerArea.appendChild(textarea);
}

function evaluateCurrentQuestion() {
  const question = getCurrentQuestion();

  if (question.type === "multiple_choice" || question.type === "true_false") {
    return evaluateChoiceQuestion(question);
  }

  if (question.type === "fill_blank") {
    return evaluateFillBlankQuestion(question);
  }

  return evaluateClassicalQuestion(question);
}

function evaluateChoiceQuestion(question) {
  if (!state.selectedOptionId) {
    return {
      valid: false,
      message: "Bir secenek secmen gerekiyor."
    };
  }

  const isCorrect = state.selectedOptionId === question.correctOptionId;
  return {
    valid: true,
    isCorrect,
    message: isCorrect
      ? `Dogru. ${question.explanation}`
      : `Yanlis. Dogru cevap: ${question.correctOptionId}. ${question.explanation}`
  };
}

function evaluateFillBlankQuestion(question) {
  const inputs = [...answerArea.querySelectorAll(".text-input")];

  if (inputs.some((input) => !input.value.trim())) {
    return {
      valid: false,
      message: "Tum bosluklari doldurman gerekiyor."
    };
  }

  const isCorrect = inputs.every((input, index) => {
    const normalized = normalizeText(input.value);
    return question.blanks[index].acceptedAnswers.some((answer) => normalizeText(answer) === normalized);
  });

  const correctAnswers = question.blanks
    .map((blank) => blank.acceptedAnswers[0])
    .join(" / ");

  return {
    valid: true,
    isCorrect,
    message: isCorrect
      ? `Dogru. ${question.explanation}`
      : `Yanlis. Beklenen cevap: ${correctAnswers}. ${question.explanation}`
  };
}

function evaluateClassicalQuestion(question) {
  const textarea = document.getElementById("classical-answer");
  const rawAnswer = textarea.value.trim();

  if (!rawAnswer) {
    return {
      valid: false,
      message: "Cevap alanini bos birakamazsin."
    };
  }

  const normalized = normalizeText(rawAnswer);
  const matchedGroups = question.keywordGroups.filter((group) =>
    group.some((keyword) => normalized.includes(normalizeText(keyword)))
  );
  const minimumGroupCount = Math.max(question.keywordGroups.length - 1, 2);
  const isCorrect = matchedGroups.length >= minimumGroupCount;

  return {
    valid: true,
    isCorrect,
    message: isCorrect
      ? `Dogru kabul edildi. ${question.explanation}`
      : `Tam beklenen cevaba ulasmadi. ${question.explanation}`
  };
}

function applyChoiceStyles(result) {
  const question = getCurrentQuestion();
  const buttons = [...answerArea.querySelectorAll(".option-button")];

  buttons.forEach((button) => {
    const optionId = button.dataset.optionId;
    button.classList.remove("selected");

    if (optionId === question.correctOptionId) {
      button.classList.add("correct");
    }

    if (!result.isCorrect && optionId === state.selectedOptionId && optionId !== question.correctOptionId) {
      button.classList.add("wrong");
    }
  });
}

function lockInputs() {
  [...answerArea.querySelectorAll("button, input, textarea")].forEach((element) => {
    element.disabled = true;
  });
}

function handleCheck() {
  if (state.answered) return;

  const result = evaluateCurrentQuestion();

  if (!result.valid) {
    feedbackBox.textContent = result.message;
    feedbackBox.className = "feedback-box wrong";
    return;
  }

  state.answered = true;
  lockInputs();
  feedbackBox.textContent = result.message;
  feedbackBox.className = `feedback-box ${result.isCorrect ? "correct" : "wrong"}`;

  const currentQuestion = getCurrentQuestion();
  if (currentQuestion.type === "multiple_choice" || currentQuestion.type === "true_false") {
    applyChoiceStyles(result);
  }

  if (result.isCorrect) {
    nextButton.classList.add("hidden");
    state.autoNextTimer = setTimeout(goToNextQuestion, 3000);
  } else {
    nextButton.classList.remove("hidden");
  }
}

function goToNextQuestion() {
  clearAutoNext();

  if (state.currentIndex >= state.questions.length - 1) {
    showCompletion();
    return;
  }

  state.currentIndex += 1;
  renderQuestion();
}

function showCompletion() {
  questionTitle.textContent = "Tum sorular tamamlandi";
  progressPill.textContent = `${state.questions.length} / ${state.questions.length}`;
  progressBar.style.width = "100%";
  questionText.textContent = "Bu set bitti. Yeni haftalari gonderdikce ayni yapinin icine ekleyecegim.";
  questionMeta.textContent = "Hazirsan basa donup tekrar cozmeye devam edebilirsin.";
  answerArea.innerHTML = "";
  feedbackBox.textContent = "Harika. Tum sorulari bitirdin.";
  feedbackBox.className = "feedback-box correct";
  checkButton.classList.add("hidden");
  nextButton.classList.add("hidden");
}

function startQuiz() {
  state.questions = cloneQuestions({
    shuffleQuestions: shuffleQuestionsInput.checked,
    shuffleOptions: shuffleOptionsInput.checked
  });
  state.currentIndex = 0;
  checkButton.classList.remove("hidden");
  nextButton.classList.add("hidden");
  showScreen("quiz");
  renderQuestion();
}

function restartQuiz() {
  clearAutoNext();
  showScreen("start");
}

startButton.addEventListener("click", startQuiz);
checkButton.addEventListener("click", handleCheck);
nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", restartQuiz);
