import type { Localized } from '../i18n'
import { servicesEn } from './services.en'

export type ServiceSlug = 'web-design' | 'e-commerce' | 'social-media' | 'digital-solutions'

export interface ServiceContent {
  /** Short name used in nav, footer, form */
  title: string
  /** The page's single H1: what the service is, in the words customers search for */
  h1: string
  /** Google title (≈50–60 chars) and description (≈140–160 chars) */
  seoTitle: string
  seoDescription: string
  /** One-line value statement (home cards) */
  short: string
  /** Value headline (H2 on /services, lead line on the service page) */
  headline: string
  /** Paragraphs for the overview */
  description: string[]
  /** 4–6 short capability tags (home + overview) */
  capabilities: string[]
  included: string[]
  benefits: { title: string; text: string }[]
  /** In-depth sections (H2 + H3s); `link` points to a related service */
  sections: { title: string; text: string; items: { title: string; text: string; link?: ServiceSlug }[] }[]
  suitable: string[]
  process: string[]
  faq: { q: string; a: string }[]
}

export interface Service {
  slug: ServiceSlug
  index: string
  content: Localized<ServiceContent>
}

export const services: Service[] = [
  {
    slug: 'web-design',
    index: '01',
    content: {
      sq: {
        title: 'Dizajn & Zhvillim Faqesh Interneti',
        h1: 'Krijim dhe dizajn faqesh interneti për biznese',
        seoTitle: 'Krijim Faqesh Interneti & Web Design në Shqipëri | WebLab',
        seoDescription: 'Krijojmë faqe interneti për biznese në Shqipëri: faqe prezantuese, korporative dhe landing pages, të shpejta, të lexueshme në telefon dhe gati për Google.',
        short: 'Faqe interneti që e prezantojnë biznesin tuaj me besueshmëri dhe i kthejnë vizitorët në kontakte.',
        headline: 'Faqe interneti që punojnë për biznesin tuaj, edhe kur ju nuk jeni aty.',
        description: [
          'Faqja juaj e internetit është shpesh kontakti i parë që një klient ka me biznesin tuaj. Në pak sekonda ai vendos nëse ju beson. Ne dizajnojmë dhe ndërtojmë faqe që e fitojnë këtë besim: të qarta, të shpejta dhe të menduara për t’u dukur mirë në çdo ekran.',
          'Nga një faqe prezantuese me disa seksione te një faqe korporative me shumë nënfaqe, çdo projekt ndërtohet mbi strukturën, mesazhin dhe objektivat e biznesit tuaj — jo mbi një shabllon të gatshëm.',
        ],
        capabilities: ['Faqe korporative', 'Faqe prezantuese biznesi', 'Landing pages', 'Faqe të personalizuara', 'Zhvillim responsive'],
        included: [
          'Analizë e objektivave dhe e strukturës së faqes',
          'Dizajn UI/UX unik, i miratuar nga ju para zhvillimit',
          'Zhvillim responsive për telefon, tablet dhe desktop',
          'Formularë kontakti dhe thirrje për veprim të qarta',
          'Optimizim bazë SEO: tituj, përshkrime, strukturë semantike',
          'Optimizim i imazheve dhe i shpejtësisë së ngarkimit',
          'Lidhje me Google Maps, rrjetet sociale dhe mjete të tjera',
          'Udhëzim për përditësimin e përmbajtjes pas lançimit',
        ],
        benefits: [
          { title: 'Imazh profesional', text: 'Një faqe që e paraqet biznesin tuaj në nivelin e cilësisë që ofroni.' },
          { title: 'Më shumë kontakte', text: 'Struktura dhe thirrjet për veprim udhëheqin vizitorin drejt telefonatës, mesazhit ose kërkesës për ofertë.' },
          { title: 'Gjetje më e lehtë', text: 'Bazë teknike e pastër që i ndihmon motorët e kërkimit ta kuptojnë faqen tuaj.' },
          { title: 'Gati për rritje', text: 'Nënfaqe, gjuhë të reja ose funksione shtesë mund të shtohen pa e rindërtuar faqen.' },
        ],
        sections: [
          {
            title: 'Çfarë lloj faqesh interneti ndërtojmë',
            text: 'Lloji i duhur varet nga ajo që doni të bëjë vizitori: t’ju telefonojë, t’ju kërkojë ofertë apo të blejë.',
            items: [
              { title: 'Faqe prezantuese', text: 'Shpjegon qartë kush jeni, çfarë ofroni dhe si ju kontaktojnë. E përshtatshme për zyra, klinika, salone dhe shërbime vendore.' },
              { title: 'Faqe korporative', text: 'Disa nënfaqe për shërbimet, ekipin, lajmet ose degët, me një strukturë që mund të zgjerohet me kalimin e kohës.' },
              { title: 'Landing page', text: 'Një faqe e vetme për një ofertë, një fushatë ose një produkt të ri, e ndërtuar rreth një veprimi të vetëm.' },
              { title: 'Faqe për shitje online', text: 'Nëse doni të merrni edhe porosi, faqja ndërtohet si dyqan, me shportë dhe panel administrimi.', link: 'e-commerce' },
            ],
          },
          {
            title: 'Dizajni dhe zhvillimi, nga i njëjti ekip',
            text: 'Dizajni vendos si duket dhe si lexohet faqja. Zhvillimi vendos sa shpejt hapet dhe sa mirë punon në çdo pajisje.',
            items: [
              { title: 'Dizajni', text: 'Përcaktojmë strukturën, renditjen e informacionit, ngjyrat dhe tipografinë. Ju e miratoni pamjen para se të fillojë programimi.' },
              { title: 'Zhvillimi', text: 'E kthejmë dizajnin në kod të pastër, që përshtatet me çdo ekran dhe ka formularët dhe lidhjet që ju duhen.' },
              { title: 'Përgatitja për Google', text: 'Çdo faqe merr titullin, përshkrimin dhe strukturën e vet, që motorët e kërkimit të kuptojnë për çfarë flet.' },
              { title: 'Pas lançimit', text: 'Përditësimet, kopjet rezervë dhe përmirësimet mund të vazhdojnë me ne.', link: 'digital-solutions' },
            ],
          },
          {
            title: 'Çfarë ndikon te kostoja e një faqeje interneti',
            text: 'Nuk japim çmim pa e kuptuar projektin. Këta janë faktorët që e ndryshojnë më shumë ofertën.',
            items: [
              { title: 'Numri i faqeve dhe i gjuhëve', text: 'Një faqe me pesë seksione në shqip kërkon më pak punë se një faqe me shumë nënfaqe në dy ose tre gjuhë.' },
              { title: 'Funksionet', text: 'Një panel administrimi, një sistem rezervimesh ose lidhja me sisteme të tjera shtojnë kohë zhvillimi.' },
              { title: 'Përmbajtja', text: 'Kur tekstet dhe fotot janë gati, puna ecën më shpejt. Nëse mungojnë, ju ndihmojmë t’i strukturoni.' },
            ],
          },
        ],
        suitable: ['Biznese vendore & shërbime', 'Kompani & zyra profesionale', 'Klinika, studio & salone', 'Restorante & turizëm', 'Startup-e & projekte të reja', 'Profesionistë të pavarur'],
        process: ['Takim zbulimi & objektiva', 'Struktura e faqes & përmbajtja', 'Dizajni vizual për miratim', 'Zhvillimi & testimi', 'Lançimi & udhëzimi'],
        faq: [
          { q: 'Sa kohë duhet për një faqe interneti?', a: 'Varet nga madhësia dhe përmbajtja. Afatin e saktë jua japim në ofertë, pasi të kuptojmë projektin.' },
          { q: 'A mund ta përditësoj vetë përmbajtjen?', a: 'Po. Në varësi të nevojave, faqja mund të ndërtohet me një sistem menaxhimi përmbajtjeje dhe ju tregojmë si ta përdorni.' },
          { q: 'Po nëse nuk kam ende tekste dhe foto?', a: 'Ju ndihmojmë të strukturoni përmbajtjen dhe ju sugjerojmë si ta përgatitni, që faqja të mos vonohet.' },
          { q: 'A do të dalë faqja ime në Google?', a: 'Faqen e ndërtojmë që Google ta lexojë dhe ta kuptojë pa pengesa. Renditja varet edhe nga konkurrenca, përmbajtja dhe koha, ndaj nuk premtojmë pozicione të caktuara.' },
        ],
      },
    },
  },
  {
    slug: 'e-commerce',
    index: '02',
    content: {
      sq: {
        title: 'Dyqane Online & E-commerce',
        h1: 'Krijim dyqani online për biznesin tuaj',
        seoTitle: 'Krijim Dyqani Online në Shqipëri | E-commerce | WebLab',
        seoDescription: 'Ndërtojmë dyqane online për biznese në Shqipëri: katalog produktesh, shportë, pagesë në dorëzim ose me kartë dhe panel për menaxhimin e porosive.',
        short: 'Dyqane online të ndërtuara për të shitur: katalog i qartë, produkte bindëse dhe blerje pa pengesa.',
        headline: 'Dyqane online që e bëjnë blerjen të lehtë dhe shitjen të vazhdueshme.',
        description: [
          'Një dyqan online i suksesshëm nuk është vetëm një listë produktesh. Është një përvojë që e udhëheq klientin nga zbulimi te pagesa, pa hapa të panevojshëm dhe pa dyshime.',
          'Ndërtojmë dyqane me katalogë të organizuar mirë, faqe produktesh që shesin, shportë dhe proces pagese të thjeshtë. Kur shërbimet dhe kredencialet e nevojshme janë në dispozicion, integrojmë edhe pagesat online.',
        ],
        capabilities: ['Dyqane online', 'Katalogë produktesh', 'Shportë blerjeje', 'Faqe produktesh', 'Proces pagese', 'Integrim pagesash'],
        included: [
          'Strukturë e kategorive dhe e filtrave të produkteve',
          'Dizajn i faqeve të produkteve me fokus te konvertimi',
          'Shportë blerjeje dhe proces pagese i optimizuar',
          'Integrim i pagesave online (kur shërbimi dhe kredencialet janë në dispozicion)',
          'Opsione dërgese, pagesë në dorëzim dhe njoftime porosie',
          'Panel për menaxhimin e produkteve dhe porosive',
          'Optimizim për telefon, ku ndodhin shumica e blerjeve',
          'SEO bazë për kategori dhe produkte',
        ],
        benefits: [
          { title: 'Shitje 24/7', text: 'Dyqani juaj është i hapur edhe kur dyqani fizik është i mbyllur.' },
          { title: 'Blerje pa pengesa', text: 'Më pak hapa deri te pagesa do të thotë më pak shporta të braktisura.' },
          { title: 'Menaxhim i thjeshtë', text: 'Shtoni produkte, ndryshoni çmime dhe ndiqni porositë pa njohuri teknike.' },
          { title: 'Markë më e fortë', text: 'Një dyqan me identitet të qartë ndërton besim më shumë se një profil i thjeshtë në rrjete sociale.' },
        ],
        sections: [
          {
            title: 'Çfarë përmban dyqani juaj online',
            text: 'Klienti sheh një dyqan të thjeshtë. Ju merrni mjetet për ta drejtuar çdo ditë.',
            items: [
              { title: 'Katalogu', text: 'Kategori dhe filtra që e çojnë klientin te produkti me pak klikime.' },
              { title: 'Faqja e produktit', text: 'Fotot, çmimi, variantet dhe informacioni i dërgesës në një vend, me një buton blerjeje të dukshëm.' },
              { title: 'Porosia', text: 'Shportë dhe proces blerjeje me pak hapa, të menduara fillimisht për telefonin.' },
              { title: 'Paneli i administrimit', text: 'Shtoni produkte, ndryshoni çmime dhe ndiqni porositë pa pasur nevojë për programues.' },
            ],
          },
          {
            title: 'Pagesat dhe dërgesat në Shqipëri',
            text: 'Këto vendime është mirë të merren herët, sepse ndikojnë te mënyra si ndërtohet dyqani.',
            items: [
              { title: 'Pagesë në dorëzim', text: 'Klienti porosit online dhe paguan kur merr produktin. Mund ta nisni dyqanin edhe pa pagesa me kartë.' },
              { title: 'Pagesë me kartë', text: 'Kërkon marrëveshje me një bankë ose ofrues pagesash që e pranon biznesin tuaj. Kur kredencialet janë gati, bëjmë integrimin.' },
              { title: 'Dërgesa', text: 'Përcaktojmë zonat, kostot dhe njoftimet e porosisë sipas korrierit ose mënyrës që përdorni.' },
            ],
          },
          {
            title: 'Kur ia vlen të kaloni nga rrjetet sociale te një dyqan online',
            text: 'Shumë biznese nisin duke shitur me mesazhe. Një faqe për shitje online bëhet e dobishme kur:',
            items: [
              { title: 'Mesazhet janë shumë', text: 'Çmimi, masat dhe disponueshmëria shkruhen në faqe, ndaj klienti nuk ka nevojë t’ju pyesë për to.' },
              { title: 'Katalogu po rritet', text: 'Çdo produkt ka vendin e vet dhe nuk humbet mes postimeve të vjetra.' },
              { title: 'Doni klientë nga Google', text: 'Faqet e kategorive dhe të produkteve mund t’i gjejnë edhe njerëz që nuk ju ndjekin në rrjetet sociale.' },
              { title: 'Doni t’i përdorni të dyja', text: 'Rrjetet sociale sjellin vizitorë, ndërsa dyqani merr porositë.', link: 'social-media' },
            ],
          },
        ],
        suitable: ['Dyqane me pakicë', 'Marka mode & aksesorësh', 'Kozmetikë & produkte natyrale', 'Ushqime & pije artizanale', 'Mobilje & dekor shtëpie', 'Biznese që shesin vetëm në rrjete sociale'],
        process: ['Analizë e produkteve & klientëve', 'Struktura e katalogut', 'Dizajni i dyqanit', 'Zhvillimi, pagesat & dërgesat', 'Testim porosish & lançim'],
        faq: [
          { q: 'Cilat metoda pagese mund të përdor?', a: 'Varet nga vendi dhe banka juaj. Mund të integrojmë pagesa me kartë përmes ofruesve të disponueshëm, si dhe pagesë në dorëzim.' },
          { q: 'A mund t’i menaxhoj vetë produktet?', a: 'Po. Dyqani vjen me panel administrimi ku shtoni produkte, foto, çmime dhe ndiqni porositë.' },
          { q: 'Kam shumë produkte. A mund t’i importojmë?', a: 'Po, në shumicën e rasteve produktet mund të importohen nga një skedar Excel ose CSV.' },
          { q: 'Sa kushton një dyqan online?', a: 'Varet nga numri i produkteve, mënyrat e pagesës, dërgesa dhe funksionet e panelit. Pasi na i tregoni këto, ju dërgojmë një ofertë të qartë.' },
        ],
      },
    },
  },
  {
    slug: 'social-media',
    index: '03',
    content: {
      sq: {
        title: 'Menaxhim i Rrjeteve Sociale',
        h1: 'Menaxhim i rrjeteve sociale për biznese',
        seoTitle: 'Menaxhim i Rrjeteve Sociale për Biznese në Shqipëri | WebLab',
        seoDescription: 'Menaxhim i Instagram dhe Facebook për biznese në Shqipëri: strategji, kalendar përmbajtjeje, dizajn postimesh dhe stories, publikim dhe raport mujor.',
        short: 'Prani e qëndrueshme në Instagram dhe Facebook, me përmbajtje që duket profesionale dhe flet me audiencën tuaj.',
        headline: 'Rrjete sociale me strategji, stil të qartë dhe ritëm të qëndrueshëm.',
        description: [
          'Rrjetet sociale janë vitrina juaj e përditshme. Kur postimet janë të rastësishme ose pa identitet, marka humbet besueshmëri. Kur janë të planifikuara dhe konsistente, ato ndërtojnë njohje dhe besim.',
          'Menaxhojmë Instagram-in dhe Facebook-un tuaj me një plan të qartë përmbajtjeje, dizajn kreativ për postime dhe stories dhe një gjuhë vizuale që lidhet me faqen tuaj të internetit.',
        ],
        capabilities: ['Instagram & Facebook', 'Planifikim përmbajtjeje', 'Dizajn postimesh & stories', 'Konsistencë vizuale', 'Strategji sociale', 'Angazhim audience'],
        included: [
          'Analizë e profileve aktuale dhe e konkurrencës',
          'Strategji përmbajtjeje dhe kalendar mujor',
          'Dizajn kreativ për postime, karusele dhe stories',
          'Shabllone vizuale në përputhje me identitetin e markës',
          'Shkrim i përshkrimeve (captions) dhe hashtag-eve',
          'Publikim dhe planifikim i postimeve',
          'Menaxhim i komenteve dhe mesazheve sipas marrëveshjes',
          'Raport mujor me performancën dhe sugjerime',
        ],
        benefits: [
          { title: 'Kohë e kursyer', text: 'Ju fokusoheni te biznesi, ne kujdesemi që profili të jetë aktiv dhe i rregullt.' },
          { title: 'Identitet i njohur', text: 'Ngjyra, tipografi dhe stil që e bëjnë markën tuaj të dallueshme në feed.' },
          { title: 'Audiencë më e angazhuar', text: 'Përmbajtje e menduar për njerëzit që doni të arrini, jo vetëm postime për të qenë aktivë.' },
          { title: 'Vendime me të dhëna', text: 'Raporte të thjeshta që tregojnë çfarë funksionon dhe çfarë duhet përmirësuar.' },
        ],
        sections: [
          {
            title: 'Si duket një muaj pune me ne',
            text: 'Çdo muaj ndjek të njëjtin ritëm, që ta dini gjithmonë çfarë po ndodh me profilet tuaja.',
            items: [
              { title: 'Plani', text: 'Përgatisim kalendarin me temat, datat dhe formatet. Asgjë nuk publikohet pa miratimin tuaj.' },
              { title: 'Përmbajtja', text: 'Dizajnojmë postimet, karuselet dhe stories dhe shkruajmë përshkrimet me gjuhën e markës suaj.' },
              { title: 'Publikimi', text: 'Postimet dalin sipas kalendarit. Komentet dhe mesazhet i menaxhojmë sipas marrëveshjes.' },
              { title: 'Raporti', text: 'Në fund të muajit shihni çfarë funksionoi dhe çfarë sugjerojmë të ndryshojë.' },
            ],
          },
          {
            title: 'Instagram dhe Facebook kanë role të ndryshme',
            text: 'I njëjti postim rrallë funksionon njësoj në të dyja, ndaj përmbajtjen e përshtatim për secilin.',
            items: [
              { title: 'Menaxhim Instagram', text: 'Është vitrina vizuale e markës. Fokusohemi te pamja e profilit, karuselet, stories dhe një stil që njihet lehtë.' },
              { title: 'Menaxhim Facebook', text: 'Përshtatet për informacion praktik, ngjarje dhe komunikim me klientët, që aty kërkojnë shpesh orarin dhe kontaktin.' },
              { title: 'Lidhja me faqen tuaj', text: 'Profili zgjon interesin, ndërsa faqja e internetit jep detajet dhe merr kërkesën.', link: 'web-design' },
            ],
          },
          {
            title: 'Çfarë na duhet nga ju',
            text: 'Pak gjëra në fillim, që përmbajtja të tregojë biznesin tuaj të vërtetë.',
            items: [
              { title: 'Akses në profile', text: 'E drejta për të publikuar në faqen e Facebook-ut dhe në llogarinë e Instagram-it që doni të menaxhojmë.' },
              { title: 'Foto dhe informacion', text: 'Foto të produkteve, të ambientit ose të punës suaj, si dhe ofertat dhe ngjarjet që doni të njoftoni.' },
              { title: 'Një person kontakti', text: 'Dikush që miraton kalendarin dhe u përgjigjet pyetjeve tona për biznesin.' },
            ],
          },
        ],
        suitable: ['Restorante, kafene & piceri', 'Salone bukurie & estetikë', 'Marka mode & kozmetike', 'Palestra & studio fitnesi', 'Hotele & turizëm', 'Biznese vendore në rritje'],
        process: ['Auditim i profileve', 'Strategji & identitet vizual', 'Kalendar përmbajtjeje', 'Krijim & publikim', 'Raportim & optimizim'],
        faq: [
          { q: 'Sa postime në muaj përfshihen?', a: 'Paketat përshtaten sipas nevojave. Numri i postimeve dhe stories përcaktohet bashkë me ju në ofertë.' },
          { q: 'A i miratoj postimet para publikimit?', a: 'Po. Kalendari mujor ndahet me ju për miratim përpara se postimet të publikohen.' },
          { q: 'A menaxhoni edhe reklamat me pagesë?', a: 'Mund t’ju ndihmojmë me fushata të thjeshta reklamuese, sipas objektivave dhe buxhetit tuaj.' },
        ],
      },
    },
  },
  {
    slug: 'digital-solutions',
    index: '04',
    content: {
      sq: {
        title: 'Ridizajn, Mirëmbajtje & SEO',
        h1: 'Ridizajn, mirëmbajtje dhe SEO për faqe interneti',
        seoTitle: 'Ridizajn, Mirëmbajtje & SEO për Faqe Interneti | WebLab',
        seoDescription: 'Ridizajn faqesh interneti, optimizim shpejtësie, mirëmbajtje e rregullt dhe SEO bazë, që faqja juaj të duket mirë dhe të gjendet në Google.',
        short: 'Ridizajn, mirëmbajtje, shpejtësi dhe SEO bazë për faqe që duhet të performojnë më mirë.',
        headline: 'Faqja juaj ekziston. Tani le ta bëjmë të performojë.',
        description: [
          'Shumë biznese kanë një faqe interneti që dikur funksiononte, por sot duket e vjetër, ngarkohet ngadalë ose nuk gjendet në Google. Nuk keni gjithmonë nevojë të nisni nga zero.',
          'Analizojmë faqen tuaj ekzistuese, gjejmë çfarë e pengon dhe e përmirësojmë: nga një ridizajn i plotë te optimizimi i shpejtësisë, mirëmbajtja e rregullt dhe bazat e SEO-së.',
        ],
        capabilities: ['Ridizajn faqesh', 'Mirëmbajtje', 'Optimizim performance', 'SEO bazë', 'Prani digjitale e markës'],
        included: [
          'Auditim i faqes ekzistuese: dizajn, shpejtësi, strukturë, SEO',
          'Ridizajn i plotë ose i pjesshëm i faqes',
          'Optimizim i shpejtësisë dhe i imazheve',
          'Përditësime sigurie, kopje rezervë dhe monitorim',
          'Konfigurim i Google Search Console dhe Google Business Profile',
          'Optimizim bazë i titujve, përshkrimeve dhe strukturës',
          'Ndryshime dhe përmirësime të vazhdueshme sipas nevojës',
          'Këshillim për praninë digjitale të markës',
        ],
        benefits: [
          { title: 'Faqe më e shpejtë', text: 'Vizitorët nuk presin. Një faqe e shpejtë mban më shumë njerëz dhe renditet më mirë.' },
          { title: 'Qetësi', text: 'Përditësime, kopje rezervë dhe kontrolle të rregullta, pa pasur nevojë të mendoni ju për to.' },
          { title: 'Dukshmëri më e mirë', text: 'Bazat e SEO-së dhe profili i biznesit në Google ju ndihmojnë të gjendeni nga klientët vendorë.' },
          { title: 'Investim i ruajtur', text: 'Përmirësojmë atë që keni, pa e hedhur poshtë punën e mëparshme kur nuk është e nevojshme.' },
        ],
        sections: [
          {
            title: 'Si ta kuptoni që faqja juaj ka nevojë për përmirësim',
            text: 'Hapeni faqen në telefon dhe shikoni nëse vini re ndonjërën nga këto.',
            items: [
              { title: 'Nuk punon mirë në telefon', text: 'Tekstet janë të vogla, butonat shtypen me vështirësi ose duhet ta zmadhoni faqen për ta lexuar.' },
              { title: 'Hapet ngadalë', text: 'Imazhet e rënda dhe kodi i vjetër i largojnë vizitorët para se të shohin çfarë ofroni.' },
              { title: 'Nuk gjendet në Google', text: 'Faqja nuk shfaqet as kur kërkohet emri i biznesit, ose shfaqet me një titull që nuk thotë asgjë.' },
              { title: 'Askush nuk e përditëson', text: 'Çmimet, kontaktet ose shërbimet kanë ndryshuar, por faqja tregon ende të vjetrat.' },
            ],
          },
          {
            title: 'Ridizajn apo faqe e re?',
            text: 'Përgjigjen e japim pas auditimit. Zakonisht vendosin këto:',
            items: [
              { title: 'Kur mjafton ridizajni', text: 'Baza teknike është e shëndetshme dhe duhen përmirësuar pamja, struktura ose shpejtësia.' },
              { title: 'Kur ia vlen një faqe e re', text: 'Platforma nuk mbështetet më, çdo ndryshim i vogël kushton shumë ose biznesi ka ndryshuar.', link: 'web-design' },
              { title: 'Çfarë duhet ruajtur', text: 'Adresat e vjetra duhen ridrejtuar te të rejat, që të mos humbisni vizitorët që vijnë nga Google.' },
            ],
          },
          {
            title: 'Çfarë përfshin SEO bazë',
            text: 'SEO është puna që e ndihmon Google ta kuptojë faqen dhe klientët ta gjejnë.',
            items: [
              { title: 'Titujt dhe përshkrimet', text: 'Çdo faqe e shpjegon qartë përmbajtjen e vet, me fjalët që përdorin klientët tuaj.' },
              { title: 'Google Search Console', text: 'E konfigurojmë, që të shihni cilat faqe janë indeksuar dhe me cilat kërkime ju gjejnë.' },
              { title: 'Google Business Profile', text: 'Ju ndihmojmë ta plotësoni profilin që shfaqet në Google dhe në Maps me të dhëna të sakta.' },
            ],
          },
        ],
        suitable: ['Biznese me faqe të vjetruar', 'Faqe që ngarkohen ngadalë', 'Biznese që nuk gjenden në Google', 'Kompani pa ekip teknik', 'Marka që po rinovojnë imazhin', 'Faqe që kanë nevojë për mirëmbajtje'],
        process: ['Auditim & diagnozë', 'Plan përmirësimi me prioritete', 'Zbatim i ndryshimeve', 'Matje & testim', 'Mirëmbajtje e vazhdueshme'],
        faq: [
          { q: 'A mund ta përmirësoni një faqe që nuk e keni ndërtuar ju?', a: 'Po. Fillimisht bëjmë një auditim dhe ju tregojmë nëse ia vlen ta përmirësojmë apo ta rindërtojmë.' },
          { q: 'Çfarë përfshin mirëmbajtja?', a: 'Përditësime, kopje rezervë, kontrolle sigurie dhe ndryshime të vogla përmbajtjeje, sipas paketës që zgjidhni.' },
          { q: 'A garantoni vendin e parë në Google?', a: 'Jo, dhe askush nuk mund ta garantojë me ndershmëri. Ne ndërtojmë bazën teknike dhe strukturën që e bëjnë faqen tuaj më të gjetshme.' },
        ],
      },
    },
  },
]

// Attach English content (kept in its own file for easier translation)
for (const s of services) s.content.en = servicesEn[s.slug]

export const getService = (slug: string | undefined) => services.find((s) => s.slug === slug)
