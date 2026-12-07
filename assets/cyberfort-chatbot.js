/*! Cyberfort IT – unified site assistant (SV / EN)
 *  One shared script used by: / , /business-websites/ , /restaurant-solutions/
 *  Rule-based (not a connected AI service). Answers only from the website's own content.
 *  v2: conversation context (follow-ups), smart suggestion chips, lead form (instant e-mail), saved chat (localStorage, 7 days), privacy notice, mobile sheet.
 *  Phone / e-mail are suggested ONLY when the website has no answer.
 */
(function (root) {
  'use strict';
  if (root.__cfBotLoaded) return;
  root.__cfBotLoaded = true;

  /* ------------------------------------------------------------------ DATA */
  var DATA = {"services":{"en":[["🛡️","Cybersecurity Assessment","Identify vulnerabilities, evaluate risks and build a practical security improvement plan."],["⌁","Authorised Penetration Testing","Controlled security testing to uncover weaknesses in websites, applications and systems."],["🔐","Security Policies & Risk Management","Security policies, risk registers, procedures and governance support."],["☁️","Cloud & Microsoft 365 Security","Secure configuration and administration for Microsoft 365, Entra ID and cloud environments."],["🖧","IT Infrastructure Management","Planning, maintenance and optimisation of networks, servers, devices and IT environments."],["📡","Network Security","Firewall configuration, secure Wi-Fi, network segmentation and access controls."],["🚨","Incident Response Guidance","Practical support with incident handling, recovery planning and lessons learned."],["💻","IT Support & Troubleshooting","Technical support for computers, software, operating systems and everyday IT issues."],["🖥️","Computer Repair","Diagnostics, repair, upgrades, virus removal and maintenance for desktop and laptop computers."],["📱","Mobile Phone Repair","Screen, battery and charging-port repairs, plus troubleshooting and setup for mobile phones."],["📲","Tablet Repair","Diagnostics and repair of tablets, including screens, batteries and software problems."],["🏢","Employee Training for Companies","Tailored cybersecurity and digital-safety training that helps your staff spot phishing and handle data safely."],["🎓","Training for Schools","Age-appropriate education for students and teachers on online safety, passwords, phishing and digital habits."],["🌐","Web Design & Development","Modern, responsive websites designed around your organisation and customers."],["📈","SEO & Digital Visibility","Technical SEO, website performance and improvements to search visibility."],["🛡️","Compliance & Standards Support","Guidance related to ISO 27001, GDPR, NIS2 and recognised security frameworks."],["💾","Backup & Recovery Planning","Backup strategy, recovery procedures and business continuity preparation."],["🔎","IT Audit & Documentation","Review of IT environments, asset documentation and prioritised recommendations."]],"sv":[["🛡️","Cybersäkerhetsanalys","Identifiering av sårbarheter, riskbedömning och en praktisk plan för förbättrad säkerhet."],["⌁","Auktoriserade penetrationstester","Kontrollerade säkerhetstester för att hitta svagheter i webbplatser, applikationer och system."],["🔐","Säkerhetspolicy & riskhantering","Stöd med säkerhetspolicyer, riskregister, rutiner och styrning."],["☁️","Moln- & Microsoft 365-säkerhet","Säker konfiguration och administration av Microsoft 365, Entra ID och molnmiljöer."],["🖧","IT-infrastruktur & drift","Planering, underhåll och optimering av nätverk, servrar, enheter och IT-miljöer."],["📡","Nätverkssäkerhet","Brandväggar, säkert Wi-Fi, nätverkssegmentering och åtkomstkontroller."],["🚨","Stöd vid säkerhetsincidenter","Praktiskt stöd vid incidenthantering, återställning och uppföljning."],["💻","IT-support & felsökning","Teknisk support för datorer, programvara, operativsystem och vardagliga IT-problem."],["🖥️","Datorreparation","Felsökning, reparation, uppgraderingar, virusborttagning och underhåll av stationära och bärbara datorer."],["📱","Mobilreparation","Byte av skärm, batteri och laddport samt felsökning och installation för mobiltelefoner."],["📲","Surfplattereparation","Felsökning och reparation av surfplattor, inklusive skärm, batteri och programvaruproblem."],["🏢","Personalutbildning för företag","Anpassad utbildning i cybersäkerhet och digital säkerhet som hjälper personalen att upptäcka nätfiske och hantera data säkert."],["🎓","Utbildning för skolor","Åldersanpassad utbildning för elever och lärare om nätsäkerhet, lösenord, nätfiske och digitala vanor."],["🌐","Webbdesign & utveckling","Moderna, responsiva webbplatser anpassade efter er verksamhet och era kunder."],["📈","SEO & digital synlighet","Teknisk SEO, webbplatsprestanda och förbättrad synlighet i sökmotorer."],["🛡️","Stöd för regelefterlevnad","Vägledning kring ISO 27001, GDPR, NIS2 och etablerade säkerhetsramverk."],["💾","Säkerhetskopiering & återställning","Strategi för säkerhetskopiering, återställningsrutiner och kontinuitetsplanering."],["🔎","IT-granskning & dokumentation","Genomgång av IT-miljöer, dokumentation av tillgångar och prioriterade rekommendationer."]]},"details":{"en":[["A cybersecurity assessment gives you a clear, honest picture of how well your organisation is protected today. We review your systems, settings and working habits, identify the weaknesses that matter most and turn them into a practical, prioritised improvement plan.",["Review of networks, servers, workstations and cloud services","Vulnerability identification and risk rating","Check of passwords, access rights and multi-factor authentication","Review of backups, updates and protection against malware","Assessment of staff awareness and everyday security routines"],["A written report in plain language, not just technical findings","Priorities ordered by risk, so the most important things are fixed first","A realistic roadmap that fits your budget and resources"],"Businesses, schools and organisations that want to know where they stand before an incident, an audit or a major IT change."],["Penetration testing means safely simulating an attack to find weaknesses before a real attacker does. All testing is carried out only with your written authorisation, within an agreed scope and time window, and in a way designed to avoid disrupting your operations.",["Web application and website testing","External and internal network testing","Wi-Fi and remote-access testing","Written scope, rules of engagement and authorisation before any test starts","Report with findings, evidence and step-by-step remediation advice","Optional retest to confirm that issues have been fixed"],["Real-world evidence of what an attacker could reach","Findings explained with clear fixes, ranked by severity","A stronger position when customers, partners or auditors ask questions"],"Organisations with websites, customer portals or networks that handle sensitive data."],["Good security starts with clear rules and a clear view of risk. We help you write practical policies and procedures that people will actually follow, and set up a simple way to identify, record and manage risks over time.",["Information security and acceptable-use policies","Risk register with owners, likelihood and impact","Procedures for access, onboarding and offboarding, backup and incident handling","Roles, responsibilities and governance structure","Alignment with relevant frameworks such as ISO/IEC 27001, NIST CSF and GDPR requirements"],["Everyone knows what is expected and who is responsible","Risks are visible and managed instead of discovered by surprise","A solid foundation if you later pursue certification or meet customer requirements"],"Growing companies and organisations with no formal security documentation, or with documents that are out of date."],["Microsoft 365 and cloud services hold much of your organisation's data, so a few weak settings can create large risks. We secure and administer your cloud environment so that it is both safe and easy for your staff to use.",["Review and hardening of Microsoft 365 and Entra ID (Azure AD)","Multi-factor authentication and conditional access","Device management and security with Intune","Email protection against phishing and spoofing, including SPF, DKIM and DMARC","User, group and permission management","Data-sharing controls for Teams, SharePoint and OneDrive"],["Fewer account takeovers and phishing incidents","Company data protected on laptops and phones, also when working remotely","Clean, well-organised administration that is easier to maintain"],"Any organisation that uses Microsoft 365 or other cloud services."],["Reliable infrastructure is the foundation of everyday work. We plan, set up and maintain your networks, servers, devices and IT environment so that everything runs smoothly, securely and with as little downtime as possible.",["Planning and installation of networks, servers and workstations","Regular updates, patching and maintenance","Monitoring of availability and performance","Administration of user accounts, printers, shared files and software","Documentation of your equipment and configuration","Advice on upgrades and lifecycle planning"],["Fewer interruptions and faster fixes","Predictable IT costs without unpleasant surprises","Your own staff can focus on their work instead of IT problems"],"Small and medium-sized businesses, schools and organisations without a full-time IT department."],["Your network is the front door to your systems. We design and secure it so that the right people can get in, and nobody else can.",["Firewall configuration and rule review","Secure Wi-Fi setup, including separate guest networks","Network segmentation to limit how far a problem can spread","VPN and secure remote access","Access control and device authentication","Review of network equipment settings and firmware"],["Reduced risk of intrusion and unauthorised access","Problems on one device or area stay contained","Safe and stable connectivity for staff, guests and remote workers"],"Offices, schools, clinics and shops that rely on a stable and secure network."],["When something goes wrong, calm and structured action matters. We guide you through the critical steps — containing the problem, recovering your systems and learning from what happened — and help you prepare so that you are ready next time.",["Initial assessment and advice on containing the problem","Guidance on investigation and preserving evidence","Recovery planning and return to normal operation","Advice on notification obligations, such as GDPR reporting requirements","Incident response plan and contact checklists","Post-incident review with improvement actions"],["Less panic and a clear order of action","Faster return to normal operation","Fewer repeat incidents thanks to lessons learned"],"Organisations dealing with a suspected breach, malware or ransomware, and those who want a plan in place before it happens. If an attack is happening right now, call us straight away."],["Everyday IT problems cost time and patience. We provide friendly, practical technical support that gets you working again and explains what went wrong in plain language.",["Troubleshooting of computers, software and operating systems","Email, printer and network problems","Installation, setup and configuration of new equipment and software","Virus and malware removal","Data transfer when you change computer","Remote or on-site assistance by agreement"],["Problems solved quickly, with clear explanations","Less downtime for you and your staff","One familiar contact instead of searching for help every time"],"Private customers, small businesses and organisations of all sizes."],["We diagnose and repair desktop and laptop computers, from slow performance to hardware failures. We tell you honestly what is wrong and what your options are before any work begins.",["Fault diagnosis for hardware and software","Replacement of parts such as storage drives, memory, batteries, screens and keyboards","Operating system reinstallation and system recovery","Virus and malware removal","Performance upgrades such as SSD and extra memory","Cleaning, maintenance and data transfer"],["A clear assessment before you decide","A longer life for the computer you already own","Careful handling of your data"],"Private customers, students and companies with desktop or laptop computers. We always recommend having a backup before a repair."],["A cracked screen or a battery that will not last should not mean buying a new phone. We repair mobile phones and help with setup and troubleshooting.",["Screen replacement","Battery replacement","Charging-port repair","Software problems, updates and troubleshooting","Setup of a new phone and transfer of data","Advice on protecting your phone and accounts"],["Often more affordable than replacing the phone","Honest advice if a repair is not worthwhile","Your data and privacy handled with care"],"Private customers and companies with staff phones. Parts availability depends on the model, so contact us with your model for details."],["Tablets are used everywhere, from classrooms to counters, and a broken one slows everyone down. We diagnose and repair tablets and help get them working properly again.",["Screen and glass replacement","Battery replacement","Charging and connection problems","Software, update and account problems","Setup, configuration and data transfer","Advice on securing tablets used by staff or students"],["Often a lower cost than a new device","A clear diagnosis before any work begins","Less downtime for the people who rely on the device"],"Families, schools and organisations that use tablets in daily work. Parts availability depends on the model."],["Your staff are your first line of defence — and, without training, an easy target. We deliver clear, practical training that helps employees recognise phishing and other threats and handle data safely, adapted to your organisation and industry.",["Recognising phishing, fake invoices and social-engineering attempts","Strong passwords, password managers and multi-factor authentication","Safe use of email, cloud services and public Wi-Fi","Handling personal and confidential data, including GDPR basics","Secure remote working and device use","What to do, and who to tell, when something looks suspicious","Live sessions on site or online, with practical exercises"],["Fewer successful phishing attempts and mistakes","A security-aware culture at every level","Training material and routines you can reuse"],"Companies of any size, from small teams to larger organisations."],["Young people and teachers live online, so digital safety is a core skill. We offer age-appropriate sessions for students and teachers on staying safe, protecting privacy and using technology responsibly.",["Online safety and privacy for students, adapted to age group","Passwords, accounts and two-step verification","Recognising phishing, scams and fake messages","Responsible behaviour on social media, including cyberbullying awareness","Security guidance for teachers and school staff, including handling of student data","Sessions at school or online, planned together with the school"],["Students who make safer choices online","Teachers who feel confident handling digital risks","A shared language for digital safety across the school"],"Primary and secondary schools and other educational organisations."],["Your website is often the first impression customers get. We design and build modern, fast, responsive websites that look professional on every screen and are built with security in mind.",["Design tailored to your brand and audience","Responsive layout for phones, tablets and computers","Contact forms, maps and multilingual content","Fast loading and clean, maintainable code","Basic security measures and privacy-friendly practices","Guidance on hosting, domain and publishing"],["A professional online presence that builds trust","A site that works well for customers on any device","Easy for you to keep up to date"],"New and established businesses, associations and organisations."],["A good website only helps if people can find it. We improve the technical and content foundations that help your site show up in search results.",["Technical SEO review: speed, mobile-friendliness and structure","Page titles, descriptions and headings","Structured data and local business information","Guidance on Google Business Profile and local visibility","Content recommendations based on what your customers search for","Straightforward performance reporting"],["More relevant visitors finding your site","A better user experience as a side effect","A solid base for long-term growth"],"Businesses with a website that want to be more visible locally or in their field. We cannot guarantee specific rankings, because search engines decide those; we focus on proven, honest improvements."],["Regulations and standards can feel complicated. We help you understand which ones apply to you, see where you stand and plan the steps to move closer. Our support is advisory: it does not by itself make your organisation certified or compliant.",["Gap analysis against ISO/IEC 27001, NIST CSF and CIS Controls","GDPR guidance: records, data handling and security measures","NIS2 awareness and readiness","Help preparing policies, procedures and supporting evidence","Preparation for customer security questionnaires and audits","Improvement plan with priorities"],["Clarity about what is actually required","Less time lost on unclear requirements","Stronger documentation and greater customer trust"],"Companies that supply larger customers, handle personal data or fall under new regulations."],["Backups only matter if they work when you need them. We design a backup strategy that fits your data and test that you can really restore it.",["Identification of critical data and systems","Backup solution design, including offline or separate copies","Automated schedules and monitoring","Restore testing","Written recovery procedures and responsibilities","Business continuity basics: what to do if systems are unavailable"],["Protection against hardware failure, mistakes and ransomware","Faster recovery and less downtime","Peace of mind that your data is safe"],"Anyone who depends on their data: companies, schools and private customers."],["You cannot protect or manage what you do not know you have. We review your IT environment, document it and give you a prioritised list of recommendations.",["Inventory of devices, software, accounts and services","Review of configuration, licences and security settings","Network diagrams and system documentation","Identification of risks, single points of failure and outdated systems","Prioritised recommendations with effort and impact","Handover documentation that anyone can understand"],["A complete overview of your IT","Easier support, upgrades and staff changes","Better decisions about IT investment"],"Organisations taking over IT, preparing for growth or lacking documentation."]],"sv":[["En cybersäkerhetsanalys ger dig en tydlig och ärlig bild av hur väl skyddad din verksamhet är i dag. Vi går igenom system, inställningar och arbetssätt, identifierar de svagheter som är viktigast och omvandlar dem till en praktisk, prioriterad förbättringsplan.",["Genomgång av nätverk, servrar, arbetsstationer och molntjänster","Identifiering av sårbarheter och riskbedömning","Kontroll av lösenord, behörigheter och multifaktorautentisering","Genomgång av säkerhetskopiering, uppdateringar och skydd mot skadlig kod","Bedömning av personalens medvetenhet och dagliga säkerhetsrutiner"],["En skriftlig rapport på begripligt språk, inte bara tekniska fynd","Prioriteringar efter risk, så att det viktigaste åtgärdas först","En realistisk färdplan som passar din budget och dina resurser"],"Företag, skolor och organisationer som vill veta var de står innan en incident, en granskning eller en större IT-förändring."],["Penetrationstest innebär att vi på ett säkert sätt simulerar ett angrepp för att hitta svagheter innan en verklig angripare gör det. Allt testarbete utförs endast med ditt skriftliga godkännande, inom en överenskommen omfattning och tidsram, och på ett sätt som är utformat för att inte störa din verksamhet.",["Test av webbapplikationer och webbplatser","Test av externa och interna nätverk","Test av Wi-Fi och fjärråtkomst","Skriftlig omfattning, spelregler och godkännande innan något test startar","Rapport med fynd, underlag och steg-för-steg-råd för åtgärder","Möjlighet till omtest för att bekräfta att bristerna är åtgärdade"],["Verkligt underlag för vad en angripare skulle kunna nå","Fynd som förklaras med tydliga åtgärder, rangordnade efter allvarlighetsgrad","Starkare underlag när kunder, partners eller revisorer ställer frågor"],"Organisationer med webbplatser, kundportaler eller nätverk som hanterar känsliga uppgifter."],["God säkerhet börjar med tydliga regler och en klar bild av riskerna. Vi hjälper dig ta fram praktiska policyer och rutiner som människor faktiskt följer, och bygger upp ett enkelt sätt att identifiera, dokumentera och hantera risker över tid.",["Informationssäkerhetspolicy och riktlinjer för acceptabel användning","Riskregister med ansvariga, sannolikhet och konsekvens","Rutiner för behörigheter, nyanställning och avslut, säkerhetskopiering och incidenthantering","Roller, ansvar och styrning","Anpassning till relevanta ramverk som ISO/IEC 27001, NIST CSF och GDPR-krav"],["Alla vet vad som förväntas och vem som ansvarar för vad","Risker är synliga och hanteras i stället för att upptäckas av en slump","En stabil grund om du senare vill certifiera dig eller möta kundkrav"],"Växande företag och organisationer som saknar formell säkerhetsdokumentation eller har föråldrade dokument."],["Microsoft 365 och molntjänster innehåller en stor del av verksamhetens data, så några svaga inställningar kan skapa stora risker. Vi säkrar och administrerar din molnmiljö så att den både är trygg och enkel för personalen att använda.",["Genomgång och härdning av Microsoft 365 och Entra ID (Azure AD)","Multifaktorautentisering och villkorsstyrd åtkomst","Enhetshantering och säkerhet med Intune","E-postskydd mot nätfiske och förfalskade avsändare, inklusive SPF, DKIM och DMARC","Hantering av användare, grupper och behörigheter","Kontroll över delning av data i Teams, SharePoint och OneDrive"],["Färre kontoövertaganden och nätfiskeincidenter","Företagsdata skyddas på datorer och mobiler, även vid distansarbete","Ordnad administration som är lättare att underhålla"],"Alla verksamheter som använder Microsoft 365 eller andra molntjänster."],["Pålitlig infrastruktur är grunden för det dagliga arbetet. Vi planerar, installerar och underhåller nätverk, servrar, enheter och IT-miljön så att allt fungerar smidigt, säkert och med så lite driftstopp som möjligt.",["Planering och installation av nätverk, servrar och arbetsstationer","Regelbundna uppdateringar, patchning och underhåll","Övervakning av tillgänglighet och prestanda","Administration av användarkonton, skrivare, delade filer och programvara","Dokumentation av utrustning och konfiguration","Rådgivning om uppgraderingar och livscykelplanering"],["Färre avbrott och snabbare felavhjälpning","Förutsägbara IT-kostnader utan obehagliga överraskningar","Din egen personal kan fokusera på sitt arbete i stället för på IT-problem"],"Små och medelstora företag, skolor och organisationer utan egen IT-avdelning."],["Ditt nätverk är ingången till dina system. Vi utformar och säkrar det så att rätt personer kommer in – och ingen annan.",["Konfiguration och granskning av brandväggsregler","Säker Wi-Fi-installation, inklusive separata gästnätverk","Nätverkssegmentering för att begränsa hur långt ett problem kan spridas","VPN och säker fjärråtkomst","Åtkomstkontroll och autentisering av enheter","Genomgång av inställningar och firmware i nätverksutrustning"],["Lägre risk för intrång och obehörig åtkomst","Problem på en enhet eller i ett område hålls avgränsade","Säker och stabil uppkoppling för personal, gäster och distansarbetare"],"Kontor, skolor, kliniker och butiker som är beroende av ett stabilt och säkert nätverk."],["När något går fel är lugna och strukturerade åtgärder avgörande. Vi vägleder dig genom de kritiska stegen – att begränsa problemet, återställa systemen och lära av det som hänt – och hjälper dig att förbereda dig så att ni är redo nästa gång.",["Första bedömning och råd om hur problemet avgränsas","Vägledning kring utredning och säkrande av bevis","Återställningsplanering och återgång till normal drift","Råd om anmälningsskyldighet, till exempel krav på GDPR-rapportering","Incidenthanteringsplan och kontaktlistor","Uppföljning efter incidenten med förbättringsåtgärder"],["Mindre panik och en tydlig ordning på åtgärderna","Snabbare återgång till normal drift","Färre upprepade incidenter tack vare lärdomar"],"Organisationer som hanterar ett misstänkt intrång, skadlig kod eller ransomware, och de som vill ha en plan på plats innan det händer. Pågår ett angrepp just nu – ring oss direkt."],["Vardagliga IT-problem kostar tid och tålamod. Vi erbjuder vänlig och praktisk teknisk support som får dig att arbeta igen och förklarar vad som gick fel på ett begripligt sätt.",["Felsökning av datorer, programvara och operativsystem","Problem med e-post, skrivare och nätverk","Installation, inställning och konfiguration av ny utrustning och programvara","Borttagning av virus och skadlig kod","Flytt av data vid byte av dator","Support på distans eller på plats enligt överenskommelse"],["Problem som löses snabbt med tydliga förklaringar","Mindre stillestånd för dig och din personal","En välbekant kontakt i stället för att leta hjälp varje gång"],"Privatpersoner, småföretag och organisationer av alla storlekar."],["Vi felsöker och reparerar stationära och bärbara datorer, från sega system till hårdvarufel. Vi berättar ärligt vad som är fel och vilka alternativ som finns innan något arbete påbörjas.",["Felsökning av hård- och mjukvara","Byte av delar som hårddiskar, minne, batterier, skärmar och tangentbord","Ominstallation av operativsystem och systemåterställning","Borttagning av virus och skadlig kod","Prestandauppgraderingar som SSD och mer minne","Rengöring, underhåll och flytt av data"],["En tydlig bedömning innan du bestämmer dig","Längre livslängd för datorn du redan äger","Varsam hantering av dina uppgifter"],"Privatpersoner, studenter och företag med stationära eller bärbara datorer. Vi rekommenderar alltid att du har en säkerhetskopia innan en reparation."],["En sprucken skärm eller ett batteri som inte håller ska inte behöva innebära att du köper en ny telefon. Vi reparerar mobiltelefoner och hjälper till med installation och felsökning.",["Byte av skärm","Byte av batteri","Reparation av laddport","Programvaruproblem, uppdateringar och felsökning","Installation av ny telefon och överföring av data","Råd om hur du skyddar telefonen och dina konton"],["Ofta billigare än att byta telefon","Ärliga råd om en reparation inte är lönsam","Dina uppgifter och din integritet hanteras varsamt"],"Privatpersoner och företag med mobiler till personalen. Tillgången på delar beror på modell, så kontakta oss med din modell för mer information."],["Surfplattor används överallt, från klassrum till kassor, och en trasig surfplatta bromsar alla. Vi felsöker och reparerar surfplattor och hjälper dig att få dem att fungera som de ska igen.",["Byte av skärm och glas","Byte av batteri","Problem med laddning och anslutning","Problem med programvara, uppdateringar och konton","Installation, konfiguration och överföring av data","Råd om hur surfplattor som används av personal eller elever kan skyddas"],["Ofta lägre kostnad än en ny enhet","En tydlig diagnos innan något arbete påbörjas","Mindre stillestånd för dem som är beroende av enheten"],"Familjer, skolor och organisationer som använder surfplattor i det dagliga arbetet. Tillgången på delar beror på modell."],["Din personal är den första försvarslinjen – och utan utbildning ett lätt mål. Vi håller tydliga, praktiska utbildningar som hjälper medarbetare att känna igen nätfiske och andra hot och hantera data på ett säkert sätt, anpassade efter din verksamhet och bransch.",["Att känna igen nätfiske, falska fakturor och försök till social manipulation","Starka lösenord, lösenordshanterare och multifaktorautentisering","Säker användning av e-post, molntjänster och öppet Wi-Fi","Hantering av personuppgifter och konfidentiell information, med GDPR-grunder","Säkert distansarbete och säker användning av enheter","Vad man gör – och vem man berättar för – när något ser misstänkt ut","Utbildning på plats eller online, med praktiska övningar"],["Färre lyckade nätfiskeförsök och misstag","En säkerhetsmedveten kultur på alla nivåer","Utbildningsmaterial och rutiner som du kan återanvända"],"Företag i alla storlekar, från små team till större organisationer."],["Unga och lärare lever på nätet, så digital säkerhet är en grundläggande färdighet. Vi erbjuder åldersanpassade pass för elever och lärare om hur man håller sig säker, skyddar sin integritet och använder tekniken ansvarsfullt.",["Nätsäkerhet och integritet för elever, anpassat efter åldersgrupp","Lösenord, konton och tvåstegsverifiering","Att känna igen nätfiske, bedrägerier och falska meddelanden","Ansvarsfullt beteende i sociala medier, inklusive medvetenhet om nätmobbning","Säkerhetsvägledning för lärare och skolpersonal, inklusive hantering av elevuppgifter","Pass i skolan eller online, planerade tillsammans med skolan"],["Elever som gör tryggare val på nätet","Lärare som känner sig säkra på att hantera digitala risker","Ett gemensamt språk för digital säkerhet i hela skolan"],"Grundskolor, gymnasier och andra utbildningsorganisationer."],["Din webbplats är ofta det första intrycket kunderna får. Vi utformar och bygger moderna, snabba och responsiva webbplatser som ser professionella ut på alla skärmar och som är byggda med säkerhet i åtanke.",["Design anpassad efter ditt varumärke och din målgrupp","Responsiv layout för mobil, surfplatta och dator","Kontaktformulär, kartor och flerspråkigt innehåll","Snabb laddning och ren, lättunderhållen kod","Grundläggande säkerhetsåtgärder och integritetsvänliga lösningar","Vägledning om webbhotell, domän och publicering"],["En professionell närvaro på nätet som skapar förtroende","En webbplats som fungerar bra för kunder på alla enheter","Enkel för dig att hålla uppdaterad"],"Nya och etablerade företag, föreningar och organisationer."],["En bra webbplats gör bara nytta om människor hittar den. Vi förbättrar de tekniska och innehållsmässiga grunderna som hjälper din webbplats att synas i sökresultaten.",["Teknisk SEO-genomgång: hastighet, mobilanpassning och struktur","Sidtitlar, beskrivningar och rubriker","Strukturerad data och information om lokal verksamhet","Vägledning om Google Business Profile och lokal synlighet","Innehållsrekommendationer utifrån vad dina kunder söker efter","Enkel rapportering av resultat"],["Fler relevanta besökare som hittar din webbplats","Bättre användarupplevelse som en bonus","En stabil grund för långsiktig tillväxt"],"Företag med en webbplats som vill synas bättre lokalt eller inom sin bransch. Vi kan inte garantera specifika placeringar, eftersom sökmotorerna avgör dessa, utan fokuserar på beprövade och ärliga förbättringar."],["Regelverk och standarder kan kännas krångliga. Vi hjälper dig att förstå vilka som gäller för dig, se var du står och planera stegen för att komma närmare. Vårt stöd är rådgivande: det gör inte i sig att din organisation blir certifierad eller uppfyller kraven.",["Gapanalys mot ISO/IEC 27001, NIST CSF och CIS Controls","Vägledning om GDPR: register, datahantering och säkerhetsåtgärder","Medvetenhet och beredskap inför NIS2","Hjälp att ta fram policyer, rutiner och underlag","Förberedelse inför kunders säkerhetsenkäter och granskningar","Förbättringsplan med prioriteringar"],["Tydlighet kring vad som faktiskt krävs","Mindre tid som går åt till oklara krav","Bättre dokumentation och ökat kundförtroende"],"Företag som levererar till större kunder, hanterar personuppgifter eller omfattas av nya regelverk."],["Säkerhetskopior är värdelösa om de inte fungerar när du behöver dem. Vi utformar en backupstrategi som passar din data och testar att du verkligen kan återställa den.",["Identifiering av kritiska data och system","Utformning av backuplösning, inklusive offline- eller separata kopior","Automatiska scheman och övervakning","Test av återställning","Skriftliga återställningsrutiner och ansvarsfördelning","Grunder i kontinuitetsplanering: vad man gör om systemen inte är tillgängliga"],["Skydd mot hårdvarufel, misstag och ransomware","Snabbare återställning och mindre driftstopp","Trygghet i att din data är säker"],"Alla som är beroende av sin data: företag, skolor och privatpersoner."],["Du kan inte skydda eller förvalta det du inte vet att du har. Vi går igenom din IT-miljö, dokumenterar den och ger dig en prioriterad lista med rekommendationer.",["Inventering av enheter, programvara, konton och tjänster","Granskning av konfiguration, licenser och säkerhetsinställningar","Nätverksscheman och systemdokumentation","Identifiering av risker, kritiska enskilda felkällor och föråldrade system","Prioriterade rekommendationer med insats och effekt","Överlämningsdokumentation som vem som helst kan förstå"],["Full överblick över din IT","Enklare support, uppgraderingar och personalbyten","Bättre beslut om IT-investeringar"],"Organisationer som tar över IT, förbereder tillväxt eller saknar dokumentation."]]},"why":{"en":[["01 / CLEAR ADVICE","Understandable recommendations without unnecessary jargon."],["02 / SECURITY FIRST","Security considered as part of every technology decision."],["03 / RIGHT-SIZED SOLUTIONS","Practical services shaped around your needs and resources."],["04 / LOCAL PRESENCE","Support in Uppsala, Stockholm and surrounding areas."]],"sv":[["01 / TYDLIGA RÅD","Begripliga rekommendationer utan onödigt fackspråk."],["02 / SÄKERHET FÖRST","Säkerhet finns med i varje tekniskt beslut."],["03 / RÄTT NIVÅ","Praktiska tjänster anpassade efter era behov och resurser."],["04 / LOKAL NÄRVARO","Tjänster i Uppsala, Stockholm och närliggande områden."]]},"steps":{"en":[["Contact","Tell us about your needs by phone, email or the form below."],["Assessment","We review your situation and agree on scope and priorities."],["Solution","We repair, implement, secure or train — with clear communication throughout."],["Follow-up","Documentation, recommendations and support so the result lasts."]],"sv":[["Kontakt","Berätta om ditt behov via telefon, e-post eller formuläret nedan."],["Analys","Vi går igenom din situation och bestämmer omfattning och prioriteringar."],["Lösning","Vi reparerar, implementerar, säkrar eller utbildar — med tydlig kommunikation hela vägen."],["Uppföljning","Dokumentation, rekommendationer och support så att resultatet håller."]]},"strengths":{"en":["One partner for security, IT support, repairs and training","Services for businesses, schools and private customers","Advice in plain language — no unnecessary jargon","Security built into every solution, not added afterwards","Local presence in Uppsala with service across Stockholm","Support in Swedish, English and Persian"],"sv":["En partner för säkerhet, IT-support, reparationer och utbildning","Tjänster för företag, skolor och privatpersoner","Råd på ett begripligt språk — utan onödigt fackspråk","Säkerhet inbyggd i varje lösning, inte påbyggd i efterhand","Lokalt i Uppsala med service i hela Stockholm","Support på svenska, engelska och persiska"]},"sub":{"biz":[["WEBBPLATSER FÖR FÖRETAG","BUSINESS WEBSITES"],["En professionell webbplats. En starkare digital närvaro.","A professional website. A stronger digital presence."],["Vi skapar moderna, mobilanpassade webbplatser som hjälper dina kunder att hitta dig, förstå dina tjänster och ta nästa steg. Design, innehåll och funktioner anpassas efter din verksamhet.","We create modern, mobile-friendly websites that help customers find you, understand your services and take the next step. Design, content and features are tailored to your business."],["BEGÄR EN KOSTNADSFRI DIALOG ↗","REQUEST A FREE DISCUSSION ↗"],["SE LÖSNINGAR","EXPLORE SOLUTIONS"],["SVENSKA SOM GRUND • RESPONSIV DESIGN • BYGGT EFTER DINA BEHOV","SWEDISH AS THE BASE LANGUAGE • RESPONSIVE DESIGN • BUILT AROUND YOUR NEEDS"],["https://dittforetag.se","https://yourbusiness.com"],["DITT FÖRETAG","YOUR BUSINESS"],["MENY TJÄNSTER KONTAKT","MENU SERVICES CONTACT"],["VÄLKOMMEN TILL OSS","WELCOME TO US"],["En tydlig digital första kontakt.","A clear digital first impression."],["Informationen dina kunder behöver – samlad på ett ställe.","The information your customers need – gathered in one place."],["RESPONSIV DESIGN","RESPONSIVE DESIGN"],["SV / EN + VALFRITT SPRÅK","SV / EN + ANY LANGUAGE"],["VARFÖR EN EGEN WEBBPLATS","WHY HAVE YOUR OWN WEBSITE"],["En webbplats ska göra mer än att bara se bra ut.","A website should do more than look good."],["Dina kunder ska enkelt kunna förstå vad du erbjuder, hitta rätt information och kontakta dig – oavsett om de använder mobil, surfplatta eller dator.","Your customers should be able to understand what you offer, find the right information and contact you – whether they use a phone, tablet or computer."],["CYBERFORT IT","CYBERFORT IT"],["Din verksamhet. Ditt varumärke. Din webbplats.","Your business. Your brand. Your website."],["Vi utgår från dina mål och skapar en lösning som kan växa med verksamheten. Du behöver inte köpa funktioner du inte har nytta av idag.","We start with your goals and create a solution that can grow with your business. You do not need to pay for features you do not need today."],["VAD VI ERBJUDER","WHAT WE OFFER"],["Det här kan vi bygga","What we can build"],["En tydlig och genomtänkt webbplats med funktioner som passar din verksamhet.","A clear, considered website with features that fit the way your business works."],["FLERSPRÅKIG WEBBPLATS","MULTILINGUAL WEBSITE"],["Nå dina kunder på deras språk","Reach customers in their language"],["Cyberforts egna webbplats finns på svenska och engelska. När vi bygger en webbplats åt dig är svenska grundspråket. Du väljer sedan det andra språket utifrån din målgrupp – till exempel arabiska, persiska, engelska, turkiska eller ett annat språk. Fler språk kan läggas till efter överenskommelse.","Cyberfort’s own website is available in Swedish and English. When we build a website for your business, Swedish is the base language. You choose the second language based on your audience – for example Arabic, Persian, English, Turkish or another language. Additional languages can be added by agreement."],["FLEXIBELT OCH TYDLIGT","FLEXIBLE AND CLEAR"],["Du väljer var webbplatsen ska ligga","Choose where your website is hosted"],["Vi kan hjälpa dig att välja en lämplig lösning. Du kan använda ditt eget webbhotell eller få hjälp att ordna hosting. Vi testar webbplatsen före lansering och kontrollerar den igen efter flytten. Kostnader för domän och webbhotell redovisas separat.","We can help you choose a suitable option. You can use your own hosting provider or ask us to help arrange hosting. We test the website before launch and check it again after migration. Domain and hosting costs are shown separately."],["Webbhotell väljs utifrån webbplatsens teknik, trafik och funktioner. Vissa funktioner kan kräva särskilda serverlösningar.","Hosting is selected according to the website’s technology, traffic and features. Some features may require specific server capabilities."],["BRANSCHANPASSAT","BUILT FOR YOUR INDUSTRY"],["Webbplatser för olika verksamheter","Websites for different businesses"],["Vi anpassar webbplatsen efter hur dina kunder söker information och hur din verksamhet arbetar.","We adapt the website to how your customers look for information and how your business operates."],["SALONGER & SKÖNHETSSALONGER","SALONS & BEAUTY STUDIOS"],["Smarta digitala lösningar för salonger","Smart digital solutions for salons"],["Smarta digitala lösningar för salonger med onlinebokning, digitala prislistor, kundhantering och presentkort.","Smart digital solutions for salons, including online booking, digital price lists, customer management and gift cards."],["Onlinebokning","Online booking"],["Bokningssystem","Booking system"],["Digital prislista","Digital price list"],["Kundhantering","Customer management"],["Presentkort","Gift cards"],["SALONGER","SALONS"],["Gör det enkelt för kunder att boka och se behandlingar","Make it easy for clients to book and view treatments"],["Presentera dina behandlingar, tider och priser tydligt i mobilen och gör det smidigt för kunder att boka eller ge bort presentkort.","Present your treatments, availability and prices clearly on mobile while making booking and gift cards effortless."],["KONTAKTA OSS OM SALONG ↗","CONTACT US ABOUT SALONS ↗"],["SERVICEFÖRETAG","SERVICE COMPANIES"],["Professionella webblösningar för serviceföretag","Professional web solutions for service companies"],["Professionella webblösningar för serviceföretag med offertförfrågningar, bokningsformulär, tjänstepresentation och kundkontakt.","Professional web solutions for service businesses, including quote requests, booking forms, service presentations and customer communication."],["Offertförfrågningar","Quote requests"],["Kontaktformulär","Contact form"],["Tjänstepresentation","Service presentation"],["Fler tydliga förfrågningar och smidig kundkontakt","Clearer enquiries and smoother client communication"],["Visa upp dina tjänster och referenser på ett trovärdigt sätt och låt kunder skicka offertförfrågningar eller boka direkt.","Showcase your services and projects clearly while letting clients request quotes or book directly."],["KONTAKTA OSS OM FÖRETAG ↗","CONTACT US ABOUT BUSINESS ↗"],["VÅR PROCESS","OUR PROCESS"],["Ett tydligt arbetssätt","A clear process"],["Från första samtal till publicerad webbplats – med avstämningar längs vägen.","From the first conversation to launch, with review points along the way."],["Berätta vad ditt företag behöver","Tell us what your business needs"],["Vi börjar med ett samtal och föreslår en lösning utifrån dina mål och din budget.","We start with a conversation and suggest an approach based on your goals and budget."],["KONTAKTA CYBERFORT ↗","CONTACT CYBERFORT ↗"],["Cyberfort IT","Cyberfort IT"]],"rest":[["DIGITALA LÖSNINGAR FÖR RESTAURANGER","DIGITAL SOLUTIONS FOR RESTAURANTS"],["Mer tid för gästerna. Mindre tid på rutin.","More time for guests. Less time on routine."],["Vi hjälper restauranger och pizzerior att ta emot beställningar via en egen webbplats, visa menyn tydligt och hantera order digitalt. Tekniken ska avlasta personalen – inte ersätta det personliga bemötandet.","We help restaurants and pizzerias take orders through their own website, present their menu clearly and manage orders digitally. Technology should support the team – not replace personal hospitality."],["SE ETNA PIZZERIA ↗","VIEW ETNA PIZZERIA ↗"],["DIREKTBESTÄLLNING • ONLINEBETALNING • ORDERNOTISER","DIRECT ORDERS • ONLINE PAYMENTS • ORDER NOTIFICATIONS"],["restaurangensnamn.se / bestall","yourrestaurant.com / order"],["DIN RESTAURANG","YOUR RESTAURANT"],["MENY BESTÄLL KONTAKT","MENU ORDER CONTACT"],["BESTÄLL DIREKT FRÅN OSS","ORDER DIRECTLY FROM US"],["Favoriterna. Enkelt beställda.","Your favorites. Easy to order."],["En tydlig meny och ett smidigt beställningsflöde.","A clear menu and a smooth ordering flow."],["ONLINEBESTÄLLNING","ONLINE ORDERING"],["BETALNING ONLINE","ONLINE PAYMENT"],["EN EGEN DIGITAL KANAL","YOUR OWN DIGITAL CHANNEL"],["Låt kunderna beställa direkt från din restaurang","Let customers order directly from your restaurant"],["En egen beställningssida gör det enklare för kunder att hitta menyn och lägga en beställning. Du får en direkt kanal till dina kunder och bättre kontroll över hur beställningen tas emot.","Your own ordering page makes it easier for customers to find the menu and place an order. You get a direct channel to your customers and more control over how orders are received."],["ETT VERKLIGT PROJEKT","A REAL PROJECT"],["Etna Pizzeria – ett exempel från Uppsala","Etna Pizzeria – a project in Uppsala"],["Vi har byggt en webbplats med digital meny, onlinebeställning, Stripe Checkout och ordernotiser via Telegram. Det är ett konkret exempel på hur en restaurang kan ta emot och hantera beställningar digitalt.","We built a website with a digital menu, online ordering, Stripe Checkout and order notifications through Telegram. It is a concrete example of how a restaurant can receive and manage orders digitally."],["Digital meny med produkter och priser","Digital menu with products and prices"],["Beställningsflöde för avhämtning","Ordering flow for collection"],["Betalning via Stripe Checkout","Payments through Stripe Checkout"],["Ordernotiser till restaurangens Telegram","Order notifications to the restaurant’s Telegram"],["Funktioner och integrationer anpassas efter varje restaurangs behov och tekniska förutsättningar.","Features and integrations are adapted to each restaurant’s needs and technical setup."],["BESÖK ETNAPIZZA.SE ↗","VISIT ETNAPIZZA.SE ↗"],["Tekniken ska stötta personalen – inte ersätta den.","Technology should support people – not replace them."],["När återkommande moment blir enklare kan personalen lägga mer tid på gästerna, maten och servicen. Den mänskliga kontakten ska finnas kvar.","When repetitive tasks become easier, staff can spend more time with guests, food and service. The human connection should remain."],["MÖJLIGA TILLVAL","OPTIONAL ADD-ONS"],["Börja enkelt – bygg vidare när du behöver","Start simple – expand when you need to"],["Vi kan börja med en egen webbplats och direktbeställning. Andra funktioner kan planeras och offereras separat.","We can start with your own website and direct ordering. Other features can be planned and quoted separately."],["QR-beställning vid bord, lojalitetsfunktioner och köksskärm är möjliga vidareutvecklingar och ingår inte automatiskt i grundlösningen.","Table QR ordering, loyalty features and kitchen displays are possible future extensions and are not automatically included in the standard solution."],["SÅ FUNGERAR DET","HOW IT WORKS"],["Ett enkelt flöde för restaurangen","A straightforward flow for your restaurant"],["BETALNING OCH KONTROLL","PAYMENTS AND CONTROL"],["Betalningen går via restaurangens betallösning","Payments use the restaurant’s payment account"],["När Stripe används kopplas restaurangens eget Stripe-konto till lösningen. Restaurangens betalningar ska inte passera Cyberforts konto. Transaktionsavgifter och villkor från betalleverantören gäller separat.","When Stripe is used, the restaurant’s own Stripe account is connected to the solution. Restaurant payments do not pass through Cyberfort’s account. Payment-provider fees and terms apply separately."],["Betalningsmetoder, utbetalningstider och avgifter bestäms av betalleverantören och restaurangens avtal.","Payment methods, payout timing and fees are determined by the payment provider and the restaurant’s agreement."],["Vill du se hur det kan fungera för din restaurang?","Want to see how this could work for your restaurant?"],["Kontakta oss så går vi igenom din meny, dina beställningar och vilket upplägg som passar.","Contact us and we’ll review your menu, ordering process and the setup that fits your business."],["BOKA EN DEMO ↗","BOOK A DEMO ↗"],["Cyberfort IT","Cyberfort IT"]]}};

  var CO = {
    name: 'Cyberfort IT',
    phone: '076-411 35 89', tel: '+46764113589',
    email: 'info@cyberfortit.se',
    address: 'Bäverns gränd 12, 753 19 Uppsala',
    maps: 'https://www.google.com/maps/search/?api=1&query=B%C3%A4verns%20gr%C3%A4nd%2012%2C%2075319%20Uppsala',
    ceo: 'Abbas Fathali', ceoEmail: 'abbas.fattali@cyberfortit.se',
    secretary: 'Mojgan Abolhasani',
    etna: 'https://etnapizza.se',
    social: [
      ['Instagram', 'https://www.instagram.com/cyberfort_it.swedish?lqvp=Y3QyMWRncXQ2dTV4&utm_source=qr'],
      ['TikTok', 'https://www.tiktok.com/@cyberfort.it.swedish?_r=1&_t=ZN-9BfdkWBqit4'],
      ['Facebook', 'https://www.facebook.com/share/1dnYBNWk2E/?mibextid=wwXIfr'],
      ['YouTube', 'https://youtube.com/@cyberfortit?si=KmVAo2_C7pKN9HIi']
    ]
  };

  /* Short alias keywords per service (index = same order as DATA.services). */
  var SERVICE_ALIASES = [
    'säkerhetsanalys sakerhetsanalys säkerhetsgenomgång cybersäkerhetsanalys sårbarhet sarbarhet vulnerability risk assessment säkerhetsgranskning security review analys',
    'pentest penetration penetrationstest hacking etisk hacker ethical',
    'policy policyer riskregister riskhantering governance styrning rutiner',
    'microsoft 365 m365 office365 entra azure moln cloud onedrive teams sharepoint',
    'infrastruktur drift server servrar infrastructure managed',
    'nätverk network firewall brandvägg brandvagg vpn wifi wi-fi trådlöst',
    'incident intrång intrang attack hackad hacked ransomware utpressning virus dataintrång dataintrang',
    'support hjälp hjalp felsökning felsokning troubleshooting helpdesk fjärrhjälp fjarrhjalp remote problem',
    'dator datorer laptop pc dator reparera repair mac windows långsam langsam slow',
    'mobil telefon iphone samsung skärm skarm display mobilreparation phone screen',
    'surfplatta ipad tablet platta',
    'utbildning företag foretag medarbetare personal anställda anstallda awareness training employees phishing',
    'skola skolor elever lärare larare school schools students teachers',
    'webbdesign webbutveckling hemsida webbsida webbplats website web design development',
    'seo sökmotor sokmotor google synlighet ranking visibility sökoptimering',
    'compliance efterlevnad standard iso gdpr nis2 standarder regelverk',
    'backup säkerhetskopia sakerhetskopia återställning aterstallning recovery katastrof disaster',
    'revision audit dokumentation documentation it-revision'
  ];

  var STOP = ('och att det som en ett är ar av för for på pa med till har ni vi du jag kan ska vill har inte om den de ' +
    'the a an and or is are of for to in on with do you your we our can i it this that what how where when which who ' +
    'does have has be me my please hej hello hi vad hur var när nar vilka vilken vilket finns finnas jag mig er ert ' +
    'ni oss ocksa också också any some there ar får far cyberfort cyberforts cyberfortit').split(' ');

  /* ------------------------------------------------------- TEXT UTILITIES */
  function norm(s) {
    s = String(s || '').toLowerCase();
    s = s.replace(/[åä]/g, 'a').replace(/ö/g, 'o').replace(/é|è|ê/g, 'e').replace(/ü/g, 'u').replace(/ß/g, 'ss');
    try { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) {}
    return s.replace(/[^a-z0-9؀-ۿ\s\-\/\.@+]/g, ' ').replace(/[\-\/\.@+]/g, function (c) { return c === '+' ? ' plus ' : ' '; }).replace(/\s+/g, ' ').trim();
  }
  function tokens(s) {
    var t = norm(s).split(' '), out = [];
    for (var i = 0; i < t.length; i++) if (t[i] && STOPN.indexOf(t[i]) < 0 && (t[i].length > 1)) out.push(t[i]);
    return out;
  }
  var STOPN = STOP.map(norm);
  function tokMatch(a, b) {
    if (a === b) return true;
    var m = Math.min(a.length, b.length);
    if (m < 4) return false;
    var diff = Math.abs(a.length - b.length);
    if ((a.indexOf(b) === 0 || b.indexOf(a) === 0) && (m >= 5 || diff <= 2)) return true;
    return (m >= 6 && a.slice(0, 5) === b.slice(0, 5) && Math.abs(a.length - b.length) <= 4);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function stripHtml(s) {
    return String(s || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;|&rsquo;/g, "'").replace(/\s+/g, ' ').trim();
  }

  /* ------------------------------------------------------ LANGUAGE DETECT */
  var SV_W = ' och eller vad hur var vilka vilken vilket tjänster tjanster webbplats hemsida företag foretag restaurang beställ bestall kontakt pris priser kostar erbjuder område omrade jag vi ni är ar inte finns kan ni hjälp hjalp tack hej tjena behöver behover vill ha göra gora ligger öppettider oppettider hur mycket vilka språk sprak nätverk natverk säkerhet sakerhet reparera dator mobil till på pa med för om det den ett en ';
  var EN_W = ' and or what how where which services website business restaurant order contact price prices cost offer area i we you are is not can do does help thanks hello hi need want have make located opening hours languages language security repair computer phone about the of to for with a an it this that your our ';
  function detectLang(q, fallback) {
    var raw = String(q || '');
    if (/[؀-ۿ]/.test(raw)) return 'fa';
    var n = ' ' + raw.toLowerCase().replace(/[^a-zåäöéü0-9\s]/g, ' ').replace(/\s+/g, ' ') + ' ';
    var sv = 0, en = 0, w = n.trim().split(' ');
    for (var i = 0; i < w.length; i++) {
      if (!w[i]) continue;
      var k = ' ' + w[i] + ' ';
      if (SV_W.indexOf(k) >= 0) sv++;
      if (EN_W.indexOf(k) >= 0) en++;
    }
    if (/[åäö]/.test(n)) sv += 2;
    if (sv > en) return 'sv';
    if (en > sv) return 'en';
    return fallback || 'sv';
  }

  /* ---------------------------------------------- BUILD KNOWLEDGE ENTRIES */
  function deepDecode(x) { if (typeof x === 'string') return stripHtml(x); if (Array.isArray(x)) return x.map(deepDecode); return x; }
  DATA.services.sv = deepDecode(DATA.services.sv); DATA.services.en = deepDecode(DATA.services.en);
  DATA.details.sv = deepDecode(DATA.details.sv); DATA.details.en = deepDecode(DATA.details.en);
  DATA.why.sv = deepDecode(DATA.why.sv); DATA.why.en = deepDecode(DATA.why.en);
  DATA.steps.sv = deepDecode(DATA.steps.sv); DATA.steps.en = deepDecode(DATA.steps.en);
  DATA.strengths.sv = deepDecode(DATA.strengths.sv); DATA.strengths.en = deepDecode(DATA.strengths.en);
  var SERVICES = DATA.services.sv.map(function (s, i) {
    var d = { sv: DATA.details.sv[i], en: DATA.details.en[i] };
    var e = DATA.services.en[i];
    return {
      i: i, icon: s[0],
      title: { sv: s[1], en: e[1] },
      desc: { sv: s[2], en: e[2] },
      det: d,
      tTok: tokens(s[1] + ' ' + e[1] + ' ' + SERVICE_ALIASES[i]),
      bTok: tokens(s[2] + ' ' + e[2] + ' ' + stripHtml(JSON.stringify(d)))
    };
  });

  /* Hand-written topics. kw = keywords/phrases (SV + EN). Answers: functions of (lang) → HTML. */
  function L(lang, sv, en) { return lang === 'sv' ? sv : en; }
  function a(href, text, ext) { return '<a href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(text) + '</a>'; }
  function phoneA() { return a('tel:' + CO.tel, CO.phone); }
  function mailA() { return a('mailto:' + CO.email, CO.email); }
  function p(s) { return '<p>' + s + '</p>'; }
  function ul(items) { return '<ul>' + items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }

  var TOWNS = 'Uppsala, Stockholm, Västerås, Enköping, Knivsta, Sigtuna, Märsta, Norrtälje';

  var TOPICS = [
    { id: 'greet', w: 10, kw: ['hej', 'hejsan', 'tjena', 'hallo', 'hello', 'hi', 'hey', 'god morgon', 'good morning', 'god dag', 'good evening', 'god kvall'], exact: true,
      ans: function (l) { return p(L(l, 'Hej! Jag är Cyberfort IT:s assistent. Fråga mig om tjänster, webbplatser, restauranglösningar, områden eller kontakt – på svenska eller engelska.', 'Hi! I am the Cyberfort IT assistant. Ask me about services, websites, restaurant solutions, coverage areas or contact details – in Swedish or English.')); } },
    { id: 'thanks', w: 10, kw: ['tack', 'tackar', 'thanks', 'thank you', 'thx', 'tusen tack', 'perfekt tack'], exact: true,
      ans: function (l) { return p(L(l, 'Varsågod! Fråga gärna fler frågor.', 'You are welcome! Feel free to ask more questions.')); } },
    { id: 'bye', w: 10, kw: ['hejda', 'adjo', 'bye', 'goodbye', 'vi hors', 'see you'], exact: true,
      ans: function (l) { return p(L(l, 'Hej då! Välkommen tillbaka när som helst.', 'Goodbye! Welcome back any time.')); } },
    { id: 'who', w: 6, kw: ['vem ar du', 'who are you', 'ar du en bot', 'are you a bot', 'are you ai', 'ar du ai', 'robot', 'chatbot', 'chattbot', 'mansklig', 'human'],
      ans: function (l) { return p(L(l, 'Jag är en regelbaserad assistent som svarar utifrån innehållet på cyberfortit.se (startsidan, webbplatser för företag och restauranglösningar). Jag är ingen ansluten AI-tjänst.', 'I am a rule-based assistant that answers from the content on cyberfortit.se (the main page, business websites and restaurant solutions). I am not a connected AI service.')); } },
    { id: 'contact', w: 5, kw: ['kontakt', 'kontakta', 'contact', 'ring', 'ringa', 'call', 'telefon', 'telefonnummer', 'phone', 'nummer', 'number', 'mejl', 'mail', 'email', 'e-post', 'epost', 'e post', 'mejla', 'skicka meddelande', 'send message', 'nå er', 'na er', 'reach you', 'get in touch', 'adress', 'address', 'var ligger', 'where are you', 'located', 'hitta er', 'find you', 'kontor', 'office', 'our office', 'ert kontor', 'where is your', 'besok', 'visit you', 'karta', 'map', 'kontaktuppgifter', 'contact details', 'kontaktformular', 'contact form', 'formular', 'form'],
      ans: function (l) {
        return p(L(l, 'Så når du Cyberfort IT:', 'How to reach Cyberfort IT:')) + ul([
          L(l, 'Telefon: ', 'Phone: ') + phoneA(),
          L(l, 'E-post (allmänna frågor): ', 'Email (general enquiries): ') + mailA(),
          L(l, 'Adress: ', 'Address: ') + esc(CO.address) + ' – ' + a(CO.maps, L(l, 'öppna i Google Maps', 'open in Google Maps'), 1),
          L(l, 'Kontaktformulär: ', 'Contact form: ') + a('/#contact', L(l, 'startsidan → Kontakt', 'main page → Contact')),
          L(l, 'Verksamhetsområde: Uppsala • Stockholm • hela Sverige på distans', 'Service area: Uppsala • Stockholm • all of Sweden remotely')
        ]);
      } },
    { id: 'ceo', w: 5, kw: ['vd', 'ceo', 'chef', 'ledning', 'abbas', 'fathali', 'grundare', 'founder', 'agare', 'owner', 'vem driver', 'who runs', 'sekreterare', 'secretary', 'mojgan', 'abolhasani'],
      ans: function (l) {
        return p(L(l, 'Ledning och kontakt:', 'Leadership and contact:')) + ul([
          esc(CO.ceo) + ' – Cyber Security Engineer & ' + L(l, 'VD', 'CEO') + ' (' + a('mailto:' + CO.ceoEmail, CO.ceoEmail) + ')',
          esc(CO.secretary) + ' – ' + L(l, 'Bolagssekreterare', 'Company Secretary')
        ]);
      } },
    { id: 'team', w: 4, kw: ['team', 'personal', 'medarbetare', 'anstallda', 'staff', 'employees', 'vilka jobbar', 'who works', 'om oss', 'about us', 'om foretaget', 'about the company', 'om cyberfort', 'about cyberfort', 'who is cyberfort', 'vilka ar ni', 'who are you guys', 'vad ar cyberfort', 'what is cyberfort', 'berätta om', 'tell me about'],
      ans: function (l) {
        return p(L(l, '<b>Cyberfort IT</b> hjälper företag, föreningar, skolor och privatpersoner med cybersäkerhet, infrastruktur, webblösningar, reparationer, utbildning och teknisk support. Fokus ligger på begripliga råd, rimliga lösningar och långsiktig digital motståndskraft – ”Technology should empower you — not worry you”.', '<b>Cyberfort IT</b> supports businesses, associations, schools and individuals with cybersecurity, infrastructure, web solutions, repairs, training and technical support. The focus is on understandable advice, sensible solutions and long-term digital resilience – “Technology should empower you — not worry you”.')) +
          p(L(l, 'Vad som skiljer oss åt:', 'What makes us different:')) + ul(DATA.strengths[l].map(esc)) +
          p(L(l, 'VD: ', 'CEO: ') + esc(CO.ceo) + ' · ' + L(l, 'Bolagssekreterare: ', 'Company Secretary: ') + esc(CO.secretary));
      } },
    { id: 'area', w: 5, kw: ['omrade', 'omraden', 'area', 'areas', 'coverage', 'distans', 'remote', 'hela sverige', 'all of sweden', 'across sweden', 'pa plats', 'on site', 'onsite', 'on-site', 'hembesok', 'home visit', 'ni kommer', 'do you come', 'uppsala', 'stockholm', 'vasteras', 'enkoping', 'knivsta', 'sigtuna', 'marsta', 'norrtalje', 'lokalt', 'local', 'gothenburg', 'goteborg', 'malmo', 'var jobbar', 'where do you work', 'servicearea', 'service area', 'hela landet', 'nationwide', 'ort', 'orter', 'stad', 'stader', 'city', 'town', 'towns', 'tacker', 'cover', 'covers', 'kommuner', 'municipalities'],
      ans: function (l) {
        return p(L(l, '<b>På distans i hela Sverige</b> – webbutveckling, digitalisering, IT-support, cybersäkerhet och rådgivning via fjärråtkomst, telefon och video.', '<b>Remote across all of Sweden</b> – web development, digitalisation, IT support, cybersecurity and advice via remote access, phone and video.')) +
          p(L(l, '<b>På plats i Uppsala, Stockholm och närområden</b> – installation, felsökning, nätverk och säkerhetsgenomgångar hos dig: ' + TOWNS + ' med flera orter.', '<b>On site in Uppsala, Stockholm and surroundings</b> – installation, troubleshooting, networks and security reviews at your location: ' + TOWNS + ' and more.')) +
          p(L(l, 'Svenska är vårt huvudspråk – vi hjälper dig även på engelska, persiska, arabiska och spanska.', 'Swedish is our main language – we also support you in English, Persian, Arabic and Spanish.'));
      } },
    { id: 'lang', w: 5, kw: ['sprak', 'language', 'languages', 'svenska', 'swedish', 'engelska', 'english', 'persiska', 'persian', 'farsi', 'arabiska', 'arabic', 'spanska', 'spanish', 'talar ni', 'do you speak', 'speak', 'tolk', 'interpreter'],
      ans: function (l) { return p(L(l, 'Support och rådgivning finns på <b>svenska</b> (huvudspråk), <b>engelska</b>, <b>persiska</b>, <b>arabiska</b> och <b>spanska</b>. Webbplatsen finns på svenska och engelska.', 'Support and advice are available in <b>Swedish</b> (main language), <b>English</b>, <b>Persian</b>, <b>Arabic</b> and <b>Spanish</b>. The website itself is available in Swedish and English.')); } },
    { id: 'services', w: 4, kw: ['tjanster', 'tjanst', 'services', 'service', 'erbjuder', 'offer', 'offers', 'vad gor ni', 'what do you do', 'vad kan ni', 'what can you', 'vad hjalper', 'what do you help', 'alla tjanster', 'all services', 'portfolj', 'lista', 'list', 'it-tjanster', 'it services', 'sortiment', 'produkter'],
      ans: function (l) {
        return p(L(l, 'Cyberfort IT erbjuder <b>' + SERVICES.length + ' tjänster</b>. Fråga mig om någon av dem för detaljer:', 'Cyberfort IT offers <b>' + SERVICES.length + ' services</b>. Ask me about any of them for details:')) +
          ul(SERVICES.map(function (s) { return s.icon + ' <b>' + esc(s.title[l]) + '</b> – ' + esc(s.desc[l]); })) +
          p(L(l, 'Se alla på ', 'See them all on ') + a('/#services', L(l, 'startsidan → Tjänster', 'main page → Services')) + '.');
      } },
    { id: 'standards', w: 6, kw: ['iso', 'iso 27001', '27001', 'iso 9001', '9001', '20000', '22301', '27017', '27018', '27701', '42001', 'nist', 'cis', 'cis controls', 'nis2', 'nis 2', 'gdpr', 'dataskydd', 'data protection', 'standard', 'standarder', 'standards', 'ramverk', 'frameworks', 'framework', 'certifiering', 'certifierad', 'certified', 'certification', 'certifikat', 'certificate', 'ackreditering', 'accredited', 'regelverk', 'regulation', 'regulatory'],
      ans: function (l) {
        return p(L(l, 'Vi arbetar med <b>erkända säkerhetsstandarder och ramverk</b> som referenspunkter när vi bedömer nuläge, identifierar brister och planerar förbättringar:', 'We use <b>recognised security standards and frameworks</b> as reference points when assessing current practices, identifying gaps and planning improvements:')) +
          ul(['ISO/IEC 27001', 'ISO 9001', 'ISO/IEC 20000-1', 'ISO 22301', 'ISO/IEC 27017', 'ISO/IEC 27018', 'ISO/IEC 27701', 'ISO/IEC 42001', 'NIST CSF', 'CIS Controls', 'NIS2', 'GDPR']) +
          p(L(l, '<b>Viktigt:</b> stöd innebär inte att din organisation automatiskt är certifierad eller uppfyller kraven. Vi hävdar ingen certifiering om det inte uttryckligen anges.', '<b>Important:</b> support does not mean your organisation is automatically certified or compliant. We do not claim certification unless explicitly stated.'));
      } },
    { id: 'process', w: 4, kw: ['process', 'arbetssatt', 'hur jobbar', 'how do you work', 'how it works', 'sa fungerar', 'hur fungerar', 'steg', 'steps', 'forsta kontakt', 'first contact', 'komma igang', 'get started', 'how to start', 'hur borjar', 'workflow', 'tillvagagangssatt', 'uppfoljning', 'follow-up', 'follow up'],
      ans: function (l) {
        return p(L(l, '<b>Så arbetar vi – från första kontakt till varaktig säkerhet:</b>', '<b>How we work – from first contact to lasting security:</b>')) +
          '<ol>' + DATA.steps[l].map(function (s) { return '<li><b>' + esc(s[0]) + '</b> – ' + esc(s[1]) + '</li>'; }).join('') + '</ol>' +
          p(L(l, 'För webbplatser börjar vi med ett samtal, föreslår en lösning utifrån dina mål och din budget och testar webbplatsen före lansering.', 'For websites we start with a conversation, suggest an approach based on your goals and budget, and test the website before launch.'));
      } },
    { id: 'why', w: 4, kw: ['varfor ni', 'why you', 'why choose', 'varfor valja', 'skillnad', 'different', 'fordelar', 'benefits', 'styrkor', 'strengths', 'unique', 'unikt', 'battre', 'better', 'approach', 'tillvagagang', 'fordel', 'advantage'],
      ans: function (l) {
        return p(L(l, '<b>Cyberfort-metoden:</b>', '<b>The Cyberfort approach:</b>')) + ul(DATA.why[l].map(function (w) { return '<b>' + esc(w[0]) + '</b> – ' + esc(w[1]); })) +
          p(L(l, 'Det som skiljer oss åt:', 'What makes us different:')) + ul(DATA.strengths[l].map(esc));
      } },
    { id: 'hours', w: 10, kw: ['vad har ni for oppettider', 'vilka ar era oppettider', 'era oppettider', 'ert oppettider', 'er oppettid', 'ni har oppet', 'nar har ni oppet', 'nar ar ni oppna', 'nar oppnar ni', 'nar stanger ni', 'what are your opening hours', 'your opening hours', 'your hours', 'when are you open', 'what time do you open', 'what time do you close', 'opening hours of the salon', 'opening hours of cyberfort', 'business hours', 'opening times'],
      ans: function (l) { return fallback(l); } },
    { id: 'salon', w: 7, kw: ['salong', 'salonger', 'salongen', 'salon', 'salons', 'skonhetssalong', 'skonhetssalonger', 'skonhet', 'beauty', 'beauty salon', 'beauty studio', 'beauty studios', 'frisor', 'frisorer', 'frisorsalong', 'hairdresser', 'hairdressers', 'hair salon', 'barberare', 'barber', 'nagelstudio', 'nail studio', 'nails', 'hudvard', 'skincare', 'fransar', 'bryn', 'lashes', 'brows', 'massage', 'studio', 'studios', 'behandling', 'behandlingar', 'treatment', 'treatments', 'prislista', 'price list', 'digital prislista', 'galleri', 'gallery', 'portfolio', 'bokning', 'bokningar', 'bokningssystem', 'booking', 'bookings', 'booking system', 'onlinebokning', 'online booking', 'boka tid', 'book an appointment', 'appointment', 'appointments', 'tidsbokning', 'presentkort', 'gift card', 'gift cards', 'giftcard', 'kundregister', 'customer database', 'kampanjer', 'erbjudanden', 'offers', 'salongslosningar', 'salon solutions', 'salon website', 'salongswebbplats'],
      ans: function (l) {
        return p(L(l, '<b>Digitala lösningar för skönhetssalonger</b> – vi skapar moderna webbplatser för frisörer, skönhetssalonger och studios. Visa behandlingar och priser, presentera dina arbeten och gör det enkelt för kunder att hitta rätt information och boka en tid.', '<b>Digital solutions for beauty salons</b> – we create modern websites for hairdressers, beauty salons and studios. Present treatments and prices, showcase your work and make it easy for clients to find the right information and book an appointment.')) +
          ul([
            L(l, '<b>Onlinebokning:</b> låt kunder se lediga tider och skicka bokningsförfrågningar direkt från webbplatsen. Bokningssystem kan integreras eller länkas efter val av leverantör.', '<b>Online booking:</b> let clients view available times and submit booking requests from your website. A booking system can be integrated or linked depending on the provider you choose.'),
            L(l, '<b>Behandlingar & priser:</b> presentera behandlingar, beskrivningar, priser och ungefärlig tidsåtgång på ett lättöverskådligt sätt.', '<b>Treatments & pricing:</b> present treatments, descriptions, prices and estimated appointment durations in a clear, easy-to-browse format.'),
            L(l, '<b>Galleri & presentkort:</b> visa upp dina arbeten i ett bildgalleri och informera om presentkort och aktuella erbjudanden.', '<b>Gallery & gift cards:</b> showcase your work in a visual gallery and provide information about gift cards and current offers.'),
            L(l, '<b>Anpassat efter salongen:</b> färger, bildspråk, innehåll och struktur följer din identitet. Fungerar på mobil, surfplatta och dator, och gör det enkelt att hitta öppettider, adress och kontaktuppgifter.', '<b>Built around your salon:</b> colours, imagery, content and structure follow your identity. Works on phones, tablets and desktops, and makes opening hours, location and contact details easy to find.'),
            L(l, '<b>För olika inriktningar:</b> frisör, barberare, nagelstudio, hudvård, fransar och bryn, massage eller en bredare skönhetsstudio.', '<b>For different specialities:</b> hairdresser, barber, nail studio, skincare, lashes and brows, massage or a broader beauty studio.')
          ]) +
          p(L(l, '<b>Möjliga tillval</b> (planeras och offereras separat): integrerat bokningssystem (koppla ett externt system eller länka till det salongen redan använder), presentkort online (onlinebetalning kan offereras som separat funktion) samt kampanjer & nyheter.', '<b>Possible add-ons</b> (planned and quoted separately): an integrated booking system (connect an external system or link to the one your salon already uses), online gift cards (online payment can be quoted as a separate feature) and offers & news.')) +
          p(L(l, 'Bokningssystem, kundregister, presentkortsbetalning och andra externa integrationer beror på vald leverantör och avtalas separat – de ingår inte automatiskt i en grundläggande webbplats. Du får ett tydligt upplägg, inklusive eventuella löpande kostnader från externa leverantörer, innan arbetet börjar.', 'Booking systems, customer databases, gift-card payments and other external integrations depend on the selected provider and are agreed separately – they are not automatically included in a standard website. You receive a clear proposal, including any ongoing third-party costs, before work begins.')) +
          p(L(l, '<b>Så går det till:</b> 1) vi går igenom salongen, 2) vi skapar webbplatsen och justerar efter din feedback, 3) vi testar på olika skärmar och publicerar när du har godkänt.', '<b>How it works:</b> 1) we learn about your salon, 2) we build the website and refine it from your feedback, 3) we test on different screens and launch once you approve.')) +
          p(a('/salon-solutions/', L(l, 'Salongslösningar', 'Salon solutions')) + ' · ' + a('mailto:' + CO.email + '?subject=Salon%20Solutions%20Enquiry', L(l, 'Diskutera din salong', 'Discuss your salon')));
      } },
    { id: 'websites', w: 6, kw: ['webbplats', 'webbplatser', 'hemsida', 'hemsidor', 'webbsida', 'webbsidor', 'website', 'websites', 'web site', 'webbdesign', 'web design', 'webbutveckling', 'web development', 'foretagswebb', 'business website', 'business websites', 'skapa hemsida', 'build website', 'bygga hemsida', 'make a website', 'responsiv', 'responsive', 'mobilanpassad', 'mobile-friendly', 'wordpress', 'landing page', 'webshop', 'e-handel', 'ecommerce', 'webbhotell', 'hosting', 'domän', 'doman', 'domain', 'webbyra', 'web agency', 'lansering', 'launch', 'serviceforetag', 'service company', 'service companies', 'offertforfragan', 'quote request', 'kontaktformular'],
      ans: function (l) {
        return p(L(l, '<b>Webbplatser för företag</b> – vi skapar moderna, mobilanpassade webbplatser som hjälper kunder att hitta dig, förstå dina tjänster och ta nästa steg. Svenska är grundspråket; du väljer sedan ett andra språk (t.ex. engelska).', '<b>Business websites</b> – we build modern, mobile-friendly websites that help customers find you, understand your services and take the next step. Swedish is the base language; you then choose a second language (e.g. English).')) +
          ul([
            L(l, '<b>Salonger & skönhetssalonger:</b> onlinebokning, bokningssystem, digitala prislistor, kundhantering och presentkort.', '<b>Salons & beauty studios:</b> online booking, booking systems, digital price lists, customer management and gift cards.'),
            L(l, '<b>Serviceföretag:</b> offertförfrågningar, bokningsformulär, kontaktformulär, tjänstepresentation och referenser.', '<b>Service companies:</b> quote requests, booking forms, contact forms, service presentation and references.'),
            L(l, '<b>Flexibelt:</b> du kan använda ditt eget webbhotell eller få hjälp att ordna hosting. Webbhotell väljs utifrån teknik, trafik och funktioner, och vi testar webbplatsen före lansering.', '<b>Flexible:</b> use your own web hosting or get help arranging it. Hosting is selected according to the website’s technology, traffic and features, and we test the website before launch.'),
            L(l, 'Du behöver inte köpa funktioner du inte har nytta av idag – lösningen kan växa med verksamheten.', 'You do not need to buy features you do not use today – the solution can grow with your business.')
          ]) +
          p(L(l, 'Mer: ', 'More: ') + a('/business-websites/', L(l, 'Webbplatser för företag', 'Business websites')) + ' · ' + a('mailto:' + CO.email + '?subject=Webbf%C3%B6rfr%C3%A5gan', L(l, 'Begär en kostnadsfri dialog', 'Request a free discussion')));
      } },
    { id: 'restaurant', w: 6, kw: ['restaurang', 'restauranger', 'restaurant', 'restaurants', 'pizzeria', 'pizzerior', 'pizzeria', 'pizza', 'meny', 'menu', 'digital meny', 'digital menu', 'bestall', 'bestalla', 'bestallning', 'order', 'ordering', 'online ordering', 'onlinebestallning', 'direktbestallning', 'direct order', 'avhamtning', 'takeaway', 'take away', 'collection', 'cafe', 'kafe', 'krog', 'matstalle', 'qr', 'qr-kod', 'bord', 'table', 'lojalitet', 'loyalty', 'kokssk', 'kitchen display', 'koksskarm', 'tillval', 'add-ons', 'addons', 'optional', 'betalning', 'betala', 'payment', 'pay', 'stripe', 'swish', 'kort', 'card', 'ordernotis', 'notiser', 'notifications', 'order notification', 'avgift', 'transaktionsavgift', 'fees', 'transaction', 'demo', 'boka demo', 'book a demo', 'kassa', 'checkout', 'leverans', 'delivery'],
      ans: function (l) {
        return p(L(l, '<b>Digitala lösningar för restauranger</b> – vi hjälper restauranger och pizzerior att ta emot beställningar via en egen webbplats, visa menyn tydligt och hantera order digitalt. Tekniken ska avlasta personalen – inte ersätta det personliga bemötandet.', '<b>Digital solutions for restaurants</b> – we help restaurants and pizzerias take orders through their own website, show the menu clearly and handle orders digitally. Technology should support staff – not replace the personal touch.')) +
          ul([
            L(l, 'Egen beställningssida med digital meny och smidigt beställningsflöde (t.ex. avhämtning)', 'Your own ordering page with a digital menu and a smooth ordering flow (e.g. collection)'),
            L(l, 'Betalning online via <b>Stripe Checkout</b> – restaurangens eget Stripe-konto kopplas till lösningen, betalningarna passerar inte Cyberforts konto', 'Online payment via <b>Stripe Checkout</b> – the restaurant’s own Stripe account is connected; payments do not pass through Cyberfort’s account'),
            L(l, 'Ordernotiser till restaurangens Telegram', 'Order notifications to the restaurant’s Telegram'),
            L(l, 'Transaktionsavgifter, utbetalningstider och villkor bestäms av betalleverantören och restaurangens avtal', 'Transaction fees, payout timing and terms are set by the payment provider and the restaurant’s agreement'),
            L(l, '<b>Möjliga tillval</b> (ingår inte automatiskt, offereras separat): QR-beställning vid bord, lojalitetsfunktioner och köksskärm', '<b>Possible add-ons</b> (not included automatically, quoted separately): table QR ordering, loyalty features and kitchen display')
          ]) +
          p(L(l, 'Vi kan börja enkelt med en egen webbplats och direktbeställning och bygga vidare när du behöver. Exempel: ', 'We can start simple with your own website and direct ordering and expand when you need to. Example: ') + a(CO.etna, 'Etna Pizzeria (etnapizza.se)', 1) + '.') +
          p(a('/restaurant-solutions/', L(l, 'Restauranglösningar', 'Restaurant solutions')) + ' · ' + a('mailto:' + CO.email + '?subject=Restaurangdemo', L(l, 'Boka en demo', 'Book a demo')));
      } },
    { id: 'etna', w: 7, kw: ['etna', 'etna pizzeria', 'etnapizza', 'referens', 'referenser', 'reference', 'references', 'case', 'case study', 'kundcase', 'tidigare projekt', 'previous projects', 'portfolio', 'exempel', 'example', 'examples', 'projekt', 'project', 'kunder', 'customers', 'clients', 'testimonial', 'omdome'],
      ans: function (l) {
        return p(L(l, '<b>Referens: Etna Pizzeria, Uppsala</b> – en modern, mobilanpassad webbplats med digital meny och onlinebeställning, Stripe Checkout och ordernotiser via Telegram. Kunderna beställer direkt på webbplatsen utan telefonsamtal.', '<b>Reference: Etna Pizzeria, Uppsala</b> – a modern, mobile-friendly website with a digital menu and online ordering, Stripe Checkout and order notifications via Telegram. Customers order directly on the website without a phone call.')) +
          p(L(l, 'Levererades 2026-11-23 – på bara två dagar. Medägaren säger att resultatet är tydligt, enkelt för kunderna och stärker den dagliga digitala närvaron.', 'Delivered 2026-11-23 – in just two days. The co-owner says the result is clear, easy for customers and strengthens their daily digital presence.')) +
          p(a(CO.etna, L(l, 'Besök etnapizza.se', 'Visit etnapizza.se'), 1) + ' · ' + a('/#references', L(l, 'Se referensen på startsidan', 'See the reference on the main page')));
      } },
    { id: 'price', w: 10, kw: ['pris', 'priser', 'price', 'prices', 'pricing', 'kostnad', 'kostnader', 'kostar', 'cost', 'costs', 'how much', 'hur mycket', 'offert', 'quote', 'quotation', 'budget', 'timpris', 'hourly', 'rate', 'taxa', 'prislista', 'price list', 'avgifter', 'fixed price', 'fastpris', 'rabatt', 'discount', 'gratis', 'free', 'kostnadsfri', 'prisuppgift'],
      ans: function (l) {
        return p(L(l, 'Några priser publiceras inte på webbplatsen – lösningen anpassas efter dina mål, din budget och dina behov. Du kan begära en offert eller en kostnadsfri dialog:', 'Prices are not published on the website – each solution is tailored to your goals, budget and needs. You can request a quote or a free discussion:')) +
          ul([L(l, 'Telefon: ', 'Phone: ') + phoneA(), L(l, 'E-post: ', 'Email: ') + mailA(), L(l, 'Formulär: ', 'Form: ') + a('/#contact', L(l, 'startsidan → Kontakt', 'main page → Contact'))]) +
          p(L(l, 'Observera: betalleverantörers transaktionsavgifter (t.ex. Stripe) gäller separat.', 'Note: payment providers’ transaction fees (e.g. Stripe) apply separately.'));
      } },
    { id: 'booking', w: 6, kw: ['boka mote', 'book a meeting', 'boka radgivning', 'book a consultation', 'konsultation', 'consultation', 'radgivning', 'advice', 'komma i kontakt', 'begara', 'request', 'start a project', 'starta projekt', 'projekt start', 'ny kund', 'new customer', 'hur bestaller jag', 'how do i order', 'hur gar jag tillvaga', 'how do i get started', 'jag vill anlita', 'i want to hire', 'anlita', 'hire', 'behover hjalp', 'need help'],
      ans: function (l) {
        return p(L(l, 'Så kommer du igång: berätta om ditt behov så går vi igenom din situation och föreslår en lösning.', 'To get started: tell us about your needs and we will review your situation and propose a solution.')) +
          ul([L(l, 'Ring: ', 'Call: ') + phoneA(), L(l, 'Mejla: ', 'Email: ') + mailA(), L(l, 'Skicka formuläret: ', 'Send the form: ') + a('/#contact', L(l, 'startsidan → Kontakt', 'main page → Contact'))]);
      } },
    { id: 'duration', w: 6, kw: ['hur lang tid', 'how long', 'leveranstid', 'delivery time', 'lead time', 'hur snabbt', 'how fast', 'how quickly', 'tidsplan', 'timeline', 'hur lang tid tar', 'ar det klart', 'turnaround'],
      ans: function (l) {
        return p(L(l, 'Leveranstider anges inte generellt på webbplatsen – de beror på omfattning och funktioner. Som exempel levererades webbplatsen med digital meny och onlinebeställning till Etna Pizzeria på <b>två dagar</b>.', 'Delivery times are not stated generally on the website – they depend on scope and features. As an example, the website with digital menu and online ordering for Etna Pizzeria was delivered in <b>two days</b>.')) +
          p(L(l, 'För en tidsuppskattning till ditt projekt: ', 'For a time estimate for your project: ') + phoneA() + ' · ' + mailA());
      } },
    { id: 'reviews', w: 5, kw: ['recension', 'recensioner', 'review', 'reviews', 'omdomen', 'betyg', 'rating', 'kundrost', 'customer voices', 'what customers say', 'vad sager kunder', 'feedback', 'lamna omdome', 'leave a review', 'dela erfarenhet', 'share your experience'],
      ans: function (l) {
        return p(L(l, 'Vi publicerar bara riktiga omdömen (med godkännande) som granskats innan publicering. Har du jobbat med Cyberfort IT kan du dela din erfarenhet via ”Dela din erfarenhet” i sektionen Omdömen på ', 'We only publish real reviews (with permission), checked before publication. If you have worked with Cyberfort IT you can share your experience via “Share your experience” in the Reviews section on the ') + a('/#reviews', L(l, 'startsidan', 'main page')) + '.') +
          p(L(l, 'Ett konkret exempel finns under referenser: ', 'A concrete example is under references: ') + a('/#references', 'Etna Pizzeria'));
      } },
    { id: 'social', w: 6, kw: ['sociala medier', 'social media', 'instagram', 'tiktok', 'facebook', 'youtube', 'insta', 'fb', 'folj oss', 'follow us', 'linkedin', 'twitter', 'x.com', 'kanal', 'channel', 'video', 'videor', 'videos'],
      ans: function (l) {
        return p(L(l, 'Här finns vi på sociala medier:', 'Find us on social media:')) + ul(CO.social.map(function (s) { return a(s[1], s[0], 1); }));
      } },
    { id: 'security', w: 3, kw: ['cybersakerhet', 'cyber security', 'cybersecurity', 'it-sakerhet', 'it security', 'sakerhet', 'security', 'skydd', 'protect', 'skydda', 'hot', 'threat', 'threats', 'hacker', 'hackare', 'dataintrang', 'dataskydd', 'ransomware', 'phishing', 'natfiske'],
      ans: function (l) {
        var sec = SERVICES.filter(function (s) { return [0, 1, 2, 3, 5, 6, 11, 12, 15, 16].indexOf(s.i) >= 0; });
        return p(L(l, '<b>Cybersäkerhet</b> är kärnan i vår verksamhet. Säkerhet är med i varje tekniskt beslut. Våra säkerhetsrelaterade tjänster:', '<b>Cybersecurity</b> is at the core of what we do. Security is part of every technical decision. Our security-related services:')) +
          ul(sec.map(function (s) { return '<b>' + esc(s.title[l]) + '</b> – ' + esc(s.desc[l]); })) + p(L(l, 'Fråga mig om någon av dem för mer detaljer.', 'Ask me about any of them for more details.'));
      } }
  ];

  /* --------------------------------------------------------- PAGE CHUNKS */
  var CHUNKS = [];       // {sv,en,page,key}
  var chunkKeys = {};
  function addChunk(sv, en, page) {
    sv = stripHtml(sv); en = stripHtml(en);
    if (!sv && !en) return;
    if (!sv) sv = en; if (!en) en = sv;
    var key = norm(sv).slice(0, 120) + '|' + norm(en).slice(0, 60);
    if (chunkKeys[key]) return;
    chunkKeys[key] = 1;
    if (sv.length < 14 && en.length < 14) return;
    CHUNKS.push({ sv: sv, en: en, page: page, tok: tokens(sv + ' ' + en) });
  }
  (DATA.sub.biz || []).forEach(function (x) { addChunk(x[0], x[1], '/business-websites/'); });
  (DATA.sub.rest || []).forEach(function (x) { addChunk(x[0], x[1], '/restaurant-solutions/'); });
  var SALON_PAIRS = [["DIGITALA LÖSNINGAR FÖR SKÖNHETSSALONGER","DIGITAL SOLUTIONS FOR BEAUTY SALONS"],["Fler bokningar. En starkare salongsnärvaro.","More bookings. A stronger salon presence."],["Vi skapar moderna webbplatser för frisörer, skönhetssalonger och studios. Visa behandlingar och priser, presentera dina arbeten och gör det enkelt för kunder att hitta rätt information och boka en tid.","We create modern websites for hairdressers, beauty salons and studios. Present treatments and prices, showcase your work, and make it easy for clients to find the right information and book an appointment."],["DISKUTERA DIN SALONG ↗","DISCUSS YOUR SALON ↗"],["SE MÖJLIGHETERNA","EXPLORE THE FEATURES"],["ONLINEBOKNING • DIGITAL PRISLISTA • GALLERI • MOBILANPASSAD DESIGN","ONLINE BOOKING • DIGITAL PRICE LIST • GALLERY • MOBILE-FRIENDLY DESIGN"],["DIN SALONG","YOUR SALON"],["BEHANDLINGAR BOKA KONTAKT","TREATMENTS BOOK CONTACT"],["VÄLKOMMEN TILL OSS","WELCOME TO OUR SALON"],["Skönhet börjar med en bokning.","Your next visit starts with a booking."],["Se våra behandlingar och hitta en tid som passar dig.","Explore our treatments and find a time that works for you."],["BEHANDLINGAR","TREATMENTS"],["BOKA ONLINE ↗","BOOK ONLINE ↗"],["EN WEBBPLATS SOM ARBETAR FÖR DIG","A WEBSITE THAT WORKS FOR YOU"],["Allt kunderna behöver – tydligt samlat","Everything clients need – clearly presented"],["En genomtänkt salongswebbplats gör det enklare att upptäcka dina tjänster, förstå dina priser och ta kontakt när det passar kunden.","A well-designed salon website makes it easier to discover your services, understand your prices and get in touch at a time that suits the client."],["BOKNING","BOOKING"],["Onlinebokning","Online Booking"],["Låt kunder se lediga tider och skicka bokningsförfrågningar direkt från webbplatsen. Bokningssystem kan integreras eller länkas efter val av leverantör.","Let clients view available times and submit booking requests from your website. A booking system can be integrated or linked depending on the provider you choose."],["TJÄNSTER","SERVICES"],["Behandlingar & priser","Treatments & Pricing"],["Presentera behandlingar, beskrivningar, priser och ungefärlig tidsåtgång på ett lättöverskådligt sätt.","Present treatments, descriptions, prices and estimated appointment durations in a clear, easy-to-browse format."],["INSPIRATION","INSPIRATION"],["Galleri & presentkort","Gallery & Gift Cards"],["Visa upp dina arbeten i ett bildgalleri och informera om presentkort och aktuella erbjudanden.","Showcase your work in a visual gallery and provide information about gift cards and current offers."],["BYGGD EFTER DIN VERKSAMHET","BUILT AROUND YOUR BUSINESS"],["Din salong ska kännas igen – även online","Your salon should feel recognisable – online too"],["Vi anpassar färger, bildspråk, innehåll och struktur efter salongens identitet. Webbplatsen fungerar på mobil, surfplatta och dator och gör det enkelt att hitta öppettider, adress och kontaktuppgifter.","We adapt colours, imagery, content and structure to your salon’s identity. The website works on phones, tablets and desktops, making opening hours, location and contact details easy to find."],["FÖR OLIKA SALONGER","FOR DIFFERENT SALON TYPES"],["En lösning som passar din inriktning","A solution shaped around your speciality"],["Frisör, barberare, nagelstudio, hudvård, fransar och bryn, massage eller en bredare skönhetsstudio – innehållet byggs kring dina behandlingar och dina kunder.","Hairdresser, barber, nail studio, skincare, lashes and brows, massage or a broader beauty studio – the content is built around your treatments and clients."],["MÖJLIGA TILLVAL","OPTIONAL ADD-ONS"],["Börja med det viktigaste – bygg vidare senare","Start with the essentials – expand later"],["Vi börjar med de funktioner salongen behöver nu. Ytterligare funktioner kan planeras och offereras separat.","We start with the features your salon needs today. Additional functionality can be planned and quoted separately."],["Integrerat bokningssystem","Integrated Booking System"],["Koppla ett externt bokningssystem eller länka till den tjänst salongen redan använder.","Connect an external booking system or link to the service your salon already uses."],["Presentkort online","Online Gift Cards"],["Visa presentkort och information om hur kunder kan köpa eller lösa in dem. Onlinebetalning kan offereras som separat funktion.","Display gift cards and explain how clients can purchase or redeem them. Online payment can be quoted as a separate feature."],["Kampanjer & nyheter","Offers & News"],["Lyft fram säsongserbjudanden, nyheter och särskilda behandlingar på webbplatsen.","Highlight seasonal offers, news and selected treatments on the website."],["Bokningssystem, kundregister, presentkortsbetalning och andra externa integrationer beror på vald leverantör och avtalas separat. De ingår inte automatiskt i en grundläggande webbplats.","Booking systems, customer databases, gift-card payments and other external integrations depend on the selected provider and are agreed separately. They are not automatically included in a standard website."],["SÅ FUNGERAR DET","HOW IT WORKS"],["Från idé till publicerad salongswebbplats","From idea to a live salon website"],["1. Vi går igenom salongen","1. We learn about your salon"],["Vi pratar om behandlingar, målgrupp, stil och vilka funktioner du behöver.","We discuss treatments, audience, style and the features you need."],["2. Vi skapar webbplatsen","2. We build the website"],["Vi tar fram design och innehåll för din granskning och justerar efter din feedback.","We prepare the design and content for your review and refine it based on your feedback."],["3. Test och publicering","3. Testing and launch"],["Vi testar webbplatsen på olika skärmar och publicerar när du har godkänt resultatet.","We test the website on different screens and publish once you approve the result."],["TYDLIGA VILLKOR","CLEAR EXPECTATIONS"],["Du väljer funktioner och omfattning","You choose the features and scope"],["Vi går igenom vad som ingår i webbplatsen, vilka tjänster som eventuellt behöver kopplas in och vilka löpande kostnader som kan tillkomma från externa leverantörer. Du får ett tydligt upplägg innan arbetet börjar.","We clarify what is included in the website, which external services may need to be connected and what ongoing third-party costs may apply. You receive a clear proposal before work begins."],["Vill du ge din salong en starkare digital närvaro?","Ready to give your salon a stronger online presence?"],["Berätta om din salong så går vi igenom en lösning som passar dina kunder och ditt arbetssätt.","Tell us about your salon and we’ll discuss a solution that fits your clients and the way you work."],["KONTAKTA OSS ↗","CONTACT US ↗"],["Cyberfort IT","Cyberfort IT"]];
  SALON_PAIRS.forEach(function (x) { addChunk(x[0], x[1], '/salon-solutions/'); });

  function scanDocument(doc, page) {
    try {
      var els = doc.querySelectorAll('[data-sv][data-en]');
      for (var i = 0; i < els.length; i++) {
        if (els[i].closest && els[i].closest('.cfbot')) continue;
        addChunk(els[i].getAttribute('data-sv'), els[i].getAttribute('data-en'), page);
      }
      /* Blocks rendered by JS (feature cards, steps...) – only the current language is visible */
      var lang = (doc.documentElement.getAttribute('lang') || 'sv').toLowerCase().indexOf('en') === 0 ? 'en' : 'sv';
      var blocks = doc.querySelectorAll('main article, main li, main .card, main .step, main .feature');
      for (var j = 0; j < blocks.length; j++) {
        if (blocks[j].closest && blocks[j].closest('.cfbot')) continue;
        var t = (blocks[j].textContent || '').replace(/\s+/g, ' ').trim();
        if (t.length < 14 || t.length > 600) continue;
        if (lang === 'sv') addChunk(t, '', page); else addChunk('', t, page);
      }
    } catch (e) {}
  }
  var otherPagesLoaded = false;
  function loadOtherPages() {
    if (otherPagesLoaded || typeof fetch !== 'function' || typeof DOMParser === 'undefined') return Promise.resolve();
    otherPagesLoaded = true;
    var here = (root.location && root.location.pathname) || '/';
    var pages = ['/business-websites/', '/restaurant-solutions/', '/salon-solutions/', '/'];
    return Promise.all(pages.map(function (pg) {
      if (here.replace(/index\.html$/, '') === pg) return null;
      return fetch(pg, { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
        if (!html) return;
        var d = new DOMParser().parseFromString(html, 'text/html');
        scanDocument(d, pg);
      }).catch(function () {});
    }));
  }

  /* --------------------------------------------------------------- SCORING */
  function kwHit(nq, qTok, kw) {
    var k = norm(kw);
    if (!k) return 0;
    if (k.indexOf(' ') >= 0) { return (' ' + nq + ' ').indexOf(' ' + k + ' ') >= 0 || nq.indexOf(k) >= 0 ? 2 + k.length / 6 : 0; }
    for (var i = 0; i < qTok.length; i++) {
      var q = qTok[i];
      if (q === k) return 2 + Math.min(k.length, 10) / 5;
      if (k.length >= 5 && q.length >= 5 && (q.indexOf(k) === 0 || k.indexOf(q) === 0)) return 1.6;
    }
    return 0;
  }
  function rawTok(q) { return norm(q).split(' ').filter(Boolean); }

  function scoreTopic(t, nq, rq) {
    var s = 0, hits = 0;
    for (var i = 0; i < t.kw.length; i++) { var h = kwHit(nq, rq, t.kw[i]); if (h) { s += h; hits++; } }
    if (t.exact) { /* greetings only count if the message is short */ if (rq.length > 4) return 0; }
    return s ? s * (t.w || 4) / 4 + hits * 0.3 : 0;
  }
  function scoreService(sv, qTok) {
    var s = 0, tHits = 0;
    for (var i = 0; i < qTok.length; i++) {
      var q = qTok[i], th = false, bh = false, j;
      var ex = false;
      for (j = 0; j < sv.tTok.length; j++) { if (sv.tTok[j] === q) { ex = true; th = true; break; } if (tokMatch(q, sv.tTok[j])) th = true; }
      if (th) { s += ex ? 5 : 3.2; tHits++; continue; }
      for (j = 0; j < sv.bTok.length; j++) if (tokMatch(q, sv.bTok[j])) { bh = true; break; }
      if (bh) s += 0.7;
    }
    return tHits ? s : (s >= 2.8 ? s * 0.6 : 0);
  }
  function scoreChunk(c, qTok) {
    var hits = 0;
    for (var i = 0; i < qTok.length; i++) {
      if (qTok[i].length < 4) continue;
      for (var j = 0; j < c.tok.length; j++) if (tokMatch(qTok[i], c.tok[j])) { hits++; break; }
    }
    if (!hits) return 0;
    return hits >= 2 ? hits * 1.6 / Math.pow(c.tok.length, 0.2) : 0;
  }

  /* ---------------------------------------------------------------- ANSWER */
  function serviceAnswer(sv, l) {
    var d = sv.det[l];
    var out = p(sv.icon + ' <b>' + esc(sv.title[l]) + '</b>') + p(esc(d[0]));
    if (d[1] && d[1].length) out += p('<b>' + L(l, 'Det här ingår', 'What is included') + '</b>') + ul(d[1].map(esc));
    if (d[2] && d[2].length) out += p('<b>' + L(l, 'Fördelar', 'Benefits') + '</b>') + ul(d[2].map(esc));
    if (d[3]) out += p('<b>' + L(l, 'Passar för', 'Who it is for') + '</b> ' + esc(d[3]));
    return out + p(a('/#services', L(l, 'Se alla tjänster', 'See all services')) + ' · ' + a('/#contact', L(l, 'Kontakta oss', 'Contact us')));
  }
  function chunkAnswer(list, l) {
    var out = '';
    list.forEach(function (c) { out += p(esc(c[l] || c.sv)); });
    var pg = list[0].page;
    var label = pg === '/business-websites/' ? L(l, 'Webbplatser för företag', 'Business websites') : pg === '/restaurant-solutions/' ? L(l, 'Restauranglösningar', 'Restaurant solutions') : pg === '/salon-solutions/' ? L(l, 'Salongslösningar', 'Salon solutions') : L(l, 'Startsidan', 'Main page');
    return out + p(L(l, 'Läs mer: ', 'Read more: ') + a(pg, label));
  }
  function fallback(l) {
    return p(L(l, 'Det där hittar jag tyvärr inte på webbplatsen. Kontakta oss gärna direkt så hjälper vi dig:', 'I am sorry, I cannot find that on the website. Please contact us directly and we will help you:')) +
      ul([L(l, 'Telefon: ', 'Phone: ') + phoneA(), L(l, 'E-post: ', 'Email: ') + mailA()]);
  }

  var lastLang = null;
  /** Main entry: returns {lang, html, topic} */
  function answerCore(question, siteLang) {
    var q = String(question || '').trim();
    var l = detectLang(q, lastLang || siteLang || 'sv');
    var note = '';
    if (l === 'fa') {
      l = 'en';
      note = p('<i>Jag svarar på svenska och engelska. / I answer in Swedish and English.</i>');
    }
    lastLang = l;
    var nq = norm(q), rq = rawTok(q), qTok = tokens(q);
    if (!nq) return { lang: l, html: fallback(l), topic: 'empty' };

    var best = null, bestS = 0, i, s;
    for (i = 0; i < TOPICS.length; i++) { s = scoreTopic(TOPICS[i], nq, rq); if (s > bestS) { bestS = s; best = { type: 'topic', t: TOPICS[i] }; } }
    /* Opening hours / price questions always get their own answer, even when they mention a product (salon, restaurant, website...) */
    ['hours', 'price'].some(function (pid) {
      for (var k = 0; k < TOPICS.length; k++) {
        if (TOPICS[k].id === pid) { var ps = scoreTopic(TOPICS[k], nq, rq); if (ps >= 2) { best = { type: 'topic', t: TOPICS[k] }; bestS = Math.max(bestS, ps); return true; } }
      }
      return false;
    });

    var bestSv = null, bestSvS = 0, second = 0;
    for (i = 0; i < SERVICES.length; i++) {
      s = scoreService(SERVICES[i], qTok);
      if (s > bestSvS) { second = bestSvS; bestSvS = s; bestSv = SERVICES[i]; } else if (s > second) second = s;
    }

    var chunks = [], bestCh = 0;
    for (i = 0; i < CHUNKS.length; i++) { s = scoreChunk(CHUNKS[i], qTok); if (s > 0) { chunks.push({ c: CHUNKS[i], s: s }); if (s > bestCh) bestCh = s; } }
    chunks.sort(function (x, y) { return y.s - x.s; });

    /* Greeting / thanks short-circuit */
    if (best && best.t.exact && bestS > 0) return { lang: l, html: best.t.ans(l), topic: best.t.id };

    /* A specific service beats a generic topic */
    if (bestSv && bestSvS >= 3.2 && bestSvS >= bestS * 0.9 && bestSvS > second * 1.15) {
      return { lang: l, html: note + serviceAnswer(bestSv, l), topic: 'service:' + bestSv.i };
    }
    if (best && bestS >= 2) {
      /* Generic security / webdesign words may also be a specific service */
      if (bestSv && bestSvS > bestS * 1.5) return { lang: l, html: note + serviceAnswer(bestSv, l), topic: 'service:' + bestSv.i };
      return { lang: l, html: note + best.t.ans(l), topic: best.t.id };
    }
    if (bestSv && bestSvS >= 3.2) return { lang: l, html: note + serviceAnswer(bestSv, l), topic: 'service:' + bestSv.i };
    if (chunks.length && bestCh >= 3.2) {
      var top = chunks.slice(0, 2).filter(function (x) { return x.s >= bestCh * 0.7; }).map(function (x) { return x.c; });
      return { lang: l, html: note + chunkAnswer(top, l), topic: 'chunk' };
    }
    if (bestSv && bestSvS >= 2.8) return { lang: l, html: note + serviceAnswer(bestSv, l), topic: 'service:' + bestSv.i };
    return { lang: l, html: note + fallback(l), topic: 'fallback' };
  }

  /* ------------------------------------------------- CONVERSATION CONTEXT */
  /* Remembers the current service/topic so follow-ups like "what does it cost?" or "and how long?" make sense. */
  var ctx = { service: null, topic: null, leadOffered: false };

  function hasAny(nq, list) {
    var h = ' ' + nq + ' ';
    for (var i = 0; i < list.length; i++) { var k = norm(list[i]); if (k && h.indexOf(' ' + k + ' ') >= 0) return true; }
    return false;
  }
  var LEAD_L = ['kontakta mig', 'ring mig', 'ring upp mig', 'mejla mig', 'be om offert', 'begar offert', 'begär offert', 'jag vill ha offert', 'jag vill ha en offert',
    'skicka forfragan', 'skicka förfrågan', 'skicka en forfragan', 'contact me', 'call me', 'email me', 'request a quote', 'get a quote', 'i want a quote',
    'send an enquiry', 'send enquiry', 'send a request', 'boka demo', 'boka en demo', 'book a demo', 'boka mote', 'boka möte', 'book a meeting',
    'jag vill bli kontaktad', 'i want to be contacted', 'i would like to be contacted', 'lamna kontaktuppgifter', 'leave my details'];
  var YES_L = ['ja', 'ja tack', 'yes', 'yes please', 'gärna', 'gärna det', 'visst', 'javisst', 'absolut', 'okej', 'ok', 'okay', 'sure', 'please', 'do it', 'gör det'];
  var PRICE_L = ['pris', 'priser', 'kostar', 'kostnad', 'vad kostar', 'price', 'prices', 'cost', 'how much', 'hur mycket', 'what does it cost'];
  var TIME_L = ['hur lång tid', 'hur lang tid', 'how long', 'leveranstid', 'delivery time', 'hur snabbt', 'how fast', 'how quickly'];
  var MORE_L = ['andra tjänster', 'andra tjanster', 'andra', 'vad mer', 'annat', 'what else', 'other services', 'other', 'others', 'what other'];

  function maxServiceScore(q) {
    var qt = tokens(q), m = 0;
    for (var i = 0; i < SERVICES.length; i++) { var s = scoreService(SERVICES[i], qt); if (s > m) m = s; }
    return m;
  }
  function leadResult(l) {
    return { lang: l, topic: 'lead', action: 'lead', keepService: true,
      html: p(L(l, 'Gärna! Fyll i uppgifterna nedan så skickas din förfrågan direkt till Cyberfort IT.', 'Gladly! Fill in the details below and your enquiry goes straight to Cyberfort IT.')) };
  }
  function followUp(q, l) {
    var nq = norm(q), rq = rawTok(q);
    if (!nq) return null;
    if (hasAny(nq, LEAD_L)) return leadResult(l);
    if (ctx.leadOffered && rq.length <= 3 && hasAny(nq, YES_L)) return leadResult(l);
    if (ctx.service !== null && rq.length <= 6 && maxServiceScore(q) < 3.2) {
      var sv = SERVICES[ctx.service], head = p(sv.icon + ' <b>' + esc(sv.title[l]) + '</b>');
      if (hasAny(nq, PRICE_L)) {
        return { lang: l, topic: 'price', keepService: true, html: head +
          p(L(l, 'Priset för den här tjänsten publiceras inte på webbplatsen – det beror på omfattning och behov. Berätta vad du behöver så föreslår vi en lösning utifrån dina mål och din budget.',
                 'The price for this service is not published on the website – it depends on scope and needs. Tell us what you need and we will suggest a solution based on your goals and budget.')) };
      }
      if (hasAny(nq, TIME_L)) {
        return { lang: l, topic: 'duration', keepService: true, html: head +
          p(L(l, 'Leveranstider anges inte generellt på webbplatsen – de beror på omfattning. Berätta om ditt behov så får du en tidsuppskattning.',
                 'Delivery times are not stated generally on the website – they depend on scope. Tell us about your needs and you will get a time estimate.')) };
      }
      if (rq.length <= 4 && hasAny(nq, MORE_L)) {
        var others = SERVICES.filter(function (s) { return s.i !== ctx.service; });
        return { lang: l, topic: 'services', html: p(L(l, 'Andra tjänster vi erbjuder:', 'Other services we offer:')) +
          ul(others.map(function (s) { return s.icon + ' <b>' + esc(s.title[l]) + '</b>'; })) + p(L(l, 'Skriv namnet på en tjänst så berättar jag mer.', 'Type the name of a service and I will tell you more.')) };
      }
    }
    return null;
  }

  /* Smart suggestion buttons shown under each answer */
  function LEADCHIP(l, t) { return { t: '✉ ' + (t || L(l, 'Be om offert', 'Request a quote')), act: 'lead' }; }
  function Q(l, sv, en, qsv, qen) { return { t: L(l, sv, en), q: L(l, qsv || sv, qen || en) }; }
  function suggestionsFor(topic, l) {
    var id = String(topic || '').indexOf('service:') === 0 ? 'service' : topic;
    var price = Q(l, 'Vad kostar det?', 'What does it cost?');
    var time = Q(l, 'Hur lång tid tar det?', 'How long does it take?');
    var svcs = Q(l, 'Alla tjänster', 'All services', 'Vilka tjänster erbjuder ni?', 'What services do you offer?');
    var contact = Q(l, 'Kontaktuppgifter', 'Contact details', 'Hur kontaktar jag er?', 'How do I contact you?');
    var other = Q(l, 'Andra tjänster', 'Other services', 'Vilka andra tjänster finns?', 'What other services are there?');
    switch (id) {
      case 'greet': case 'thanks': case 'bye': case 'empty': return null;
      case 'service': return [price, time, other, LEADCHIP(l)];
      case 'services': return [Q(l, 'Cybersäkerhet', 'Cybersecurity', 'Cybersäkerhet', 'Cybersecurity'),
        Q(l, 'IT-support', 'IT support', 'IT-support', 'IT support'),
        Q(l, 'Webbdesign', 'Web design', 'Webbdesign', 'Web design'), LEADCHIP(l)];
      case 'websites': return [Q(l, 'Salonger', 'Salons', 'Vad ingår för salonger?', 'What is included for salons?'), price, time, LEADCHIP(l)];
      case 'salon': return [Q(l, 'Tillval', 'Add-ons', 'Vilka tillval finns för salonger?', 'Which add-ons are available for salons?'), Q(l, 'Så går det till', 'How it works', 'Hur jobbar ni?', 'How do you work?'), price, LEADCHIP(l, L(l, 'Diskutera din salong', 'Discuss your salon'))];
      case 'restaurant': return [Q(l, 'Etna Pizzeria', 'Etna Pizzeria', 'Visa referensen Etna Pizzeria', 'Show the Etna Pizzeria reference'),
        Q(l, 'Betalning', 'Payment', 'Hur fungerar betalning med Stripe?', 'How does payment with Stripe work?'), price, LEADCHIP(l, L(l, 'Boka demo', 'Book a demo'))];
      case 'etna': return [Q(l, 'Restauranglösningar', 'Restaurant solutions', 'Hur fungerar beställning för restauranger?', 'How does ordering work for restaurants?'), price, LEADCHIP(l, L(l, 'Boka demo', 'Book a demo'))];
      case 'price': return [LEADCHIP(l), svcs, Q(l, 'Så arbetar vi', 'How we work', 'Hur jobbar ni?', 'How do you work?')];
      case 'duration': case 'booking': return [LEADCHIP(l), price, svcs];
      case 'contact': return [LEADCHIP(l, L(l, 'Kontakta mig', 'Contact me')), Q(l, 'Var jobbar ni?', 'Where do you work?'), svcs];
      case 'process': return [price, LEADCHIP(l), svcs];
      case 'area': return [contact, svcs, LEADCHIP(l)];
      case 'lang': case 'social': return [svcs, contact];
      case 'team': case 'ceo': return [contact, LEADCHIP(l)];
      case 'why': return [svcs, LEADCHIP(l)];
      case 'standards': return [Q(l, 'Stöd för efterlevnad', 'Compliance support', 'Regelefterlevnad', 'Compliance support'), LEADCHIP(l)];
      case 'security': return [Q(l, 'Säkerhetsanalys', 'Security assessment', 'Cybersäkerhetsanalys', 'Cybersecurity assessment'), Q(l, 'Pentest', 'Pentest', 'Penetrationstest', 'Penetration testing'), LEADCHIP(l)];
      case 'lead': return [svcs, contact, Q(l, 'Referenser', 'References', 'Visa era referenser', 'Show your references')];
      case 'reviews': return [Q(l, 'Referens: Etna', 'Reference: Etna', 'Visa referensen Etna Pizzeria', 'Show the Etna Pizzeria reference'), LEADCHIP(l)];
      case 'fallback': return [svcs, contact, LEADCHIP(l)];
      default: return [svcs, contact, LEADCHIP(l)];
    }
  }

  function answer(question, siteLang) {
    var q = String(question || '').trim();
    var l = detectLang(q, lastLang || siteLang || 'sv'); if (l === 'fa') l = 'en';
    var res = followUp(q, l);
    if (res) lastLang = l; else res = answerCore(question, siteLang);
    var t = res.topic || '';
    if (t.indexOf('service:') === 0) ctx.service = parseInt(t.slice(8), 10);
    else if (!res.keepService && ['greet', 'thanks', 'bye', 'empty', 'fallback', 'lead'].indexOf(t) < 0) ctx.service = null;
    ctx.topic = t;
    res.sugg = suggestionsFor(t, res.lang);
    ctx.leadOffered = !!(res.sugg && res.sugg.some(function (s) { return s.act === 'lead'; })) && t !== 'lead';
    return res;
  }
  function getContext() {
    return { service: ctx.service === null ? '' : SERVICES[ctx.service].title.sv, topic: ctx.topic || '' };
  }
  function resetContext() { ctx.service = null; ctx.topic = null; ctx.leadOffered = false; lastLang = null; }
  function restoreContext(o) {
    o = o || {};
    ctx.service = (typeof o.service === 'number' && SERVICES[o.service]) ? o.service : null;
    ctx.topic = typeof o.topic === 'string' ? o.topic : null;
    ctx.leadOffered = !!o.leadOffered;
  }

  /* Public API (also used by tests) */
  root.CFBot = { _score: scoreService, _tokens: tokens, answer: answer, detectLang: detectLang, _norm: norm, chunks: CHUNKS, services: SERVICES,
    _ctx: ctx, reset: resetContext, _restore: restoreContext, _resetLang: function () { lastLang = null; }, suggestions: suggestionsFor, context: getContext };

  /* ===================================================================== UI */
  if (typeof document === 'undefined') return;

  var STORE_KEY = 'cf-bot-v2', STORE_TTL = 7 * 24 * 3600 * 1000, MAX_MSGS = 40;

  var UI = {
    sv: {
      title: 'Cyberfort IT Assistent', sub: 'Svenska · English',
      ph: 'Skriv din fråga på svenska eller engelska…', send: 'Skicka', open: 'Öppna chatt', close: 'Stäng',
      clear: 'Rensa chatt', clearAsk: 'Vill du rensa hela chatten?', privacy: 'Integritet', back: 'Tillbaka till chatten',
      foot: 'Regelbaserad assistent – ingen AI',
      welcome: {
        home: 'Hej! 👋 Jag är Cyberfort IT:s assistent och har läst hela webbplatsen. Fråga mig om tjänster, områden, referenser eller kontakt – på svenska eller engelska. Vill du ha en offert kan jag skicka din förfrågan direkt till oss.',
        business: 'Hej! 👋 Funderar du på en ny webbplats? Fråga mig om vad vi kan bygga, hur processen ser ut eller hur du kommer igång – eller be om en kostnadsfri dialog.',
        restaurant: 'Hej! 👋 Vill du ta emot beställningar direkt via din egen webbplats? Fråga mig om digital meny, betalning, ordernotiser eller Etna Pizzeria – eller boka en demo.',
        salon: 'Hej! 👋 Funderar du på en webbplats för din salong? Fråga mig om onlinebokning, behandlingar och priser, presentkort eller tillval – eller diskutera din salong med oss.'
      },
      note: 'Chatten är regelbaserad och sparas bara i din webbläsare i 7 dagar. Läs mer under Integritet.',
      teaser: {
        home: 'Behöver du hjälp med IT eller cybersäkerhet? Fråga mig 👋',
        business: 'Vill du ha en ny webbplats? Fråga mig om process och offert 👋',
        restaurant: 'Vill du ta emot beställningar online? Fråga mig 👋',
        salon: 'Vill du ha fler bokningar till din salong? Fråga mig 👋'
      },
      chips: {
        home: [['Våra tjänster', 'Vilka tjänster erbjuder ni?'], ['Webbplatser', 'Vad kan ni bygga för min webbplats?'], ['Restauranger', 'Hur fungerar beställning för restauranger?'], ['Områden', 'Var jobbar ni?'], ['✉ Be om offert', 'LEAD']],
        business: [['Vad kan ni bygga?', 'Vad kan ni bygga för min webbplats?'], ['Salonger', 'Vad ingår för salonger?'], ['Så arbetar vi', 'Hur jobbar ni?'], ['Vad kostar det?', 'Vad kostar det?'], ['✉ Be om offert', 'LEAD']],
        restaurant: [['Så fungerar det', 'Hur fungerar beställning för restauranger?'], ['Etna Pizzeria', 'Visa referensen Etna Pizzeria'], ['Betalning', 'Hur fungerar betalning med Stripe?'], ['Vad kostar det?', 'Vad kostar det?'], ['✉ Boka demo', 'LEAD']],
        salon: [['Onlinebokning', 'Hur fungerar onlinebokning för salonger?'], ['Behandlingar & priser', 'Kan jag visa behandlingar och priser?'], ['Presentkort', 'Kan ni göra presentkort för salongen?'], ['Tillval', 'Vilka tillval finns för salonger?'], ['✉ Diskutera din salong', 'LEAD']]
      },
      lead: {
        title: 'Skicka förfrågan till Cyberfort IT',
        name: 'Namn *', email: 'E-post *', phone: 'Telefon (valfritt)', msg: 'Vad behöver du hjälp med? *',
        consent: 'Jag godkänner att Cyberfort IT behandlar mina uppgifter och en kopia av chatten för att svara på min förfrågan.',
        privLink: 'Läs integritetsinformationen', submit: 'Skicka förfrågan ↗', sending: 'Skickar…',
        ok: 'Tack! Din förfrågan har skickats till Cyberfort IT. Vi återkommer så snart vi kan.',
        err: 'Det gick inte att skicka just nu. Försök igen, eller kontakta oss direkt: ',
        req: 'Fyll i namn, e-post och meddelande.', badEmail: 'Ange en giltig e-postadress.', needConsent: 'Du behöver godkänna behandlingen för att kunna skicka.',
        prefillSvc: 'Jag är intresserad av: ', prefillRest: 'Jag vill veta mer om restauranglösningar.', prefillWeb: 'Jag vill veta mer om en ny webbplats.', prefillSalon: 'Jag vill veta mer om en webbplats för min salong.'
      },
      privTitle: 'Integritet & samtycke',
      priv: [
        '<b>Ingen AI-tjänst.</b> Assistenten är regelbaserad: dina frågor skickas inte till någon AI eller tredje part. Svaren skapas i din webbläsare utifrån webbplatsens innehåll.',
        '<b>Sparad chatt.</b> Konversationen sparas lokalt i din webbläsare (localStorage) i upp till 7 dagar så att du kan fortsätta på andra sidor. Den lämnar inte din enhet. Du kan rensa den med papperskorgen högst upp i chatten.',
        '<b>Skickar du en förfrågan</b> skickas ditt namn, din e-postadress, ev. telefonnummer, ditt meddelande och en kopia av chatten till Cyberfort IT via e-post. Leveransen sker via formulärtjänsten Web3Forms (eller Netlify Forms). Syftet är att besvara din förfrågan och rättslig grund är ditt samtycke.',
        '<b>Dina rättigheter.</b> Du kan begära tillgång, rättelse eller radering genom att mejla {MAIL}. Du kan också lämna klagomål till Integritetsskyddsmyndigheten (IMY).'
      ]
    },
    en: {
      title: 'Cyberfort IT Assistant', sub: 'Svenska · English',
      ph: 'Ask your question in English or Swedish…', send: 'Send', open: 'Open chat', close: 'Close',
      clear: 'Clear chat', clearAsk: 'Do you want to clear the whole chat?', privacy: 'Privacy', back: 'Back to chat',
      foot: 'Rule-based assistant – no AI',
      welcome: {
        home: 'Hi! 👋 I am the Cyberfort IT assistant and I have read the whole website. Ask me about services, coverage areas, references or contact details – in English or Swedish. If you would like a quote, I can send your enquiry straight to us.',
        business: 'Hi! 👋 Thinking about a new website? Ask me what we can build, how the process works or how to get started – or ask for a free discussion.',
        restaurant: 'Hi! 👋 Want to take orders directly through your own website? Ask me about digital menus, payments, order notifications or Etna Pizzeria – or book a demo.',
        salon: 'Hi! 👋 Thinking about a website for your salon? Ask me about online booking, treatments and prices, gift cards or add-ons – or discuss your salon with us.'
      },
      note: 'This chat is rule-based and is only saved in your browser for 7 days. Read more under Privacy.',
      teaser: {
        home: 'Need help with IT or cybersecurity? Ask me 👋',
        business: 'Want a new website? Ask me about process and quotes 👋',
        restaurant: 'Want to take orders online? Ask me 👋',
        salon: 'Want more bookings for your salon? Ask me 👋'
      },
      chips: {
        home: [['Our services', 'What services do you offer?'], ['Websites', 'What can you build for my website?'], ['Restaurants', 'How does ordering work for restaurants?'], ['Coverage', 'Where do you work?'], ['✉ Request a quote', 'LEAD']],
        business: [['What can you build?', 'What can you build for my website?'], ['Salons', 'What is included for salons?'], ['How we work', 'How do you work?'], ['What does it cost?', 'What does it cost?'], ['✉ Request a quote', 'LEAD']],
        restaurant: [['How it works', 'How does ordering work for restaurants?'], ['Etna Pizzeria', 'Show the Etna Pizzeria reference'], ['Payment', 'How does payment with Stripe work?'], ['What does it cost?', 'What does it cost?'], ['✉ Book a demo', 'LEAD']],
        salon: [['Online booking', 'How does online booking work for salons?'], ['Treatments & prices', 'Can I show treatments and prices?'], ['Gift cards', 'Can you do gift cards for the salon?'], ['Add-ons', 'Which add-ons are available for salons?'], ['✉ Discuss your salon', 'LEAD']]
      },
      lead: {
        title: 'Send an enquiry to Cyberfort IT',
        name: 'Name *', email: 'Email *', phone: 'Phone (optional)', msg: 'What do you need help with? *',
        consent: 'I agree that Cyberfort IT processes my details and a copy of this chat in order to answer my enquiry.',
        privLink: 'Read the privacy information', submit: 'Send enquiry ↗', sending: 'Sending…',
        ok: 'Thank you! Your enquiry has been sent to Cyberfort IT. We will get back to you as soon as we can.',
        err: 'Sorry, it could not be sent right now. Please try again, or contact us directly: ',
        req: 'Please fill in name, email and message.', badEmail: 'Please enter a valid email address.', needConsent: 'You need to agree to the processing to send this.',
        prefillSvc: 'I am interested in: ', prefillRest: 'I would like to know more about restaurant solutions.', prefillWeb: 'I would like to know more about a new website.', prefillSalon: 'I would like to know more about a website for my salon.'
      },
      privTitle: 'Privacy & consent',
      priv: [
        '<b>No AI service.</b> The assistant is rule-based: your questions are not sent to any AI or third party. Answers are generated in your browser from the website content.',
        '<b>Saved chat.</b> The conversation is saved locally in your browser (localStorage) for up to 7 days so you can continue on other pages. It does not leave your device. You can clear it with the trash icon at the top of the chat.',
        '<b>If you send an enquiry</b>, your name, email address, optional phone number, your message and a copy of the chat are sent to Cyberfort IT by email. Delivery goes through the form service Web3Forms (or Netlify Forms). The purpose is to answer your enquiry and the legal basis is your consent.',
        '<b>Your rights.</b> You can request access, correction or deletion by emailing {MAIL}. You can also file a complaint with the Swedish Authority for Privacy Protection (IMY).'
      ]
    }
  };

  var CSS = [
    '.cfbot,.cfbot *{box-sizing:border-box}',
    '.cfbot-btn{position:fixed;right:23px;bottom:calc(22px + env(safe-area-inset-bottom,0px));z-index:2147483000;width:58px;height:58px;border:0;border-radius:50%;cursor:pointer;background:linear-gradient(135deg,#2db4ff,#0b6fb8);color:#fff;box-shadow:0 8px 28px rgba(45,180,255,.35),0 0 0 1px rgba(169,220,255,.25);display:flex;align-items:center;justify-content:center;padding:0;transition:transform .15s;-webkit-tap-highlight-color:transparent}',
    '.cfbot-btn:hover{transform:scale(1.06)}.cfbot-btn:focus-visible,.cfbot-send:focus-visible,.cfbot-ib:focus-visible,.cfbot-chip:focus-visible,.cfbot-link:focus-visible,.cfbot-tx:focus-visible{outline:2px solid #a9dcff;outline-offset:2px}',
    '.cfbot-panel{position:fixed;right:23px;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:2147483000;width:min(390px,calc(100vw - 35px));height:min(600px,calc(100vh - 120px));display:none;flex-direction:column;background:#050e1c;border:1px solid rgba(45,180,255,.35);border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.55);font:14px/1.5 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#eef7ff}',
    '.cfbot-panel.open{display:flex}',
    '.cfbot-head{display:flex;align-items:center;gap:8px;padding:12px 10px 12px 14px;background:#08213a;border-bottom:1px solid rgba(45,180,255,.22);flex:none}',
    '.cfbot-head img{width:30px;height:30px;border-radius:8px;object-fit:contain;background:#020610}',
    '.cfbot-ht{flex:1;min-width:0}.cfbot-ht b{display:block;font:600 13px Inter,system-ui,sans-serif;color:#a9dcff}.cfbot-ht small{font:11px "DM Mono",ui-monospace,monospace;color:#9fb1c2}',
    '.cfbot-ib{background:none;border:0;color:#cfe6f7;cursor:pointer;width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;padding:0;font-size:22px;line-height:1;-webkit-tap-highlight-color:transparent}.cfbot-ib:hover{background:rgba(255,255,255,.08);color:#fff}',
    '.cfbot-body{flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}',
    '.cfbot-m{max-width:92%;padding:10px 12px;border-radius:12px;font-size:13.5px;word-wrap:break-word;overflow-wrap:anywhere}',
    '.cfbot-m p{margin:0 0 7px}.cfbot-m p:last-child{margin-bottom:0}.cfbot-m ul,.cfbot-m ol{margin:4px 0 8px;padding-left:18px}.cfbot-m li{margin:2px 0}',
    '.cfbot-m a{color:#6cc7ff;text-decoration:underline}.cfbot-m b{color:#fff}',
    '.cfbot-m .cfbot-note{font-size:12px;color:#9fb1c2}',
    '.cfbot-m.bot{align-self:flex-start;background:#0a1b30;border:1px solid rgba(45,180,255,.22);color:#dcebf7}',
    '.cfbot-m.user{align-self:flex-end;background:#2db4ff;color:#021018;font-weight:500}',
    '.cfbot-m.lead{width:100%;max-width:100%}',
    '.cfbot-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px;flex:none}',
    '.cfbot-chip{background:transparent;border:1px solid rgba(45,180,255,.4);color:#a9dcff;border-radius:999px;padding:5px 11px;font:12px Inter,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}.cfbot-chip:hover{background:rgba(45,180,255,.15)}',
    '.cfbot-chip.lead{background:rgba(45,180,255,.16);border-color:#2db4ff;color:#fff}',
    '.cfbot-form{display:flex;gap:7px;padding:10px;border-top:1px solid rgba(45,180,255,.22);background:#050e1c;flex:none}',
    '.cfbot-in{min-width:0;flex:1;background:#020710;border:1px solid #234563;color:#fff;padding:10px;border-radius:8px;font:14px Inter,system-ui,sans-serif}.cfbot-in:focus{outline:none;border-color:#2db4ff}',
    '.cfbot-send{background:#2db4ff;color:#021018;border:0;border-radius:8px;padding:0 14px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}',
    '.cfbot-foot{display:flex;justify-content:space-between;gap:8px;padding:0 12px 8px;font:11px Inter,system-ui,sans-serif;color:#7f93a6;background:#050e1c;flex:none}',
    '.cfbot-link{background:none;border:0;color:#6cc7ff;text-decoration:underline;cursor:pointer;font:inherit;padding:0}',
    '.cfbot-typing{display:inline-flex;gap:4px}.cfbot-typing i{width:6px;height:6px;border-radius:50%;background:#6cc7ff;animation:cfbot-b 1s infinite}.cfbot-typing i:nth-child(2){animation-delay:.15s}.cfbot-typing i:nth-child(3){animation-delay:.3s}',
    '@keyframes cfbot-b{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}',
    /* lead form */
    '.cfbot-lead b.t{display:block;margin-bottom:8px;color:#a9dcff}',
    '.cfbot-lead label.l{display:block;margin:8px 0 3px;font-size:12px;color:#9fb1c2}',
    '.cfbot-lead input[type=text],.cfbot-lead input[type=email],.cfbot-lead input[type=tel],.cfbot-lead textarea{width:100%;background:#020710;border:1px solid #234563;color:#fff;padding:9px 10px;border-radius:8px;font:14px Inter,system-ui,sans-serif}',
    '.cfbot-lead textarea{resize:vertical;min-height:70px}',
    '.cfbot-lead input:focus,.cfbot-lead textarea:focus{outline:none;border-color:#2db4ff}',
    '.cfbot-lead .hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}',
    '.cfbot-lead .consent{display:flex;gap:9px;align-items:flex-start;margin:12px 0 4px;font-size:12px;color:#c4d6e6}',
    '.cfbot-lead .consent input{flex:none;width:20px;height:20px;margin:1px 0 0;accent-color:#2db4ff}',
    '.cfbot-lead .go{width:100%;margin-top:10px;min-height:42px;background:#2db4ff;color:#021018;border:0;border-radius:8px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}',
    '.cfbot-lead .go[disabled]{opacity:.6;cursor:default}',
    '.cfbot-lead .st{margin-top:8px;font-size:12.5px;color:#ffb3b3}.cfbot-lead .st:empty{display:none}',
    /* privacy overlay */
    '.cfbot-priv{position:absolute;left:0;right:0;bottom:0;top:56px;background:#050e1c;z-index:3;display:none;flex-direction:column}.cfbot-priv.open{display:flex}',
    '.cfbot-priv-in{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px}',
    '.cfbot-priv h3{margin:0 0 10px;font:600 15px Inter,system-ui,sans-serif;color:#a9dcff}',
    '.cfbot-priv p{margin:0 0 10px;font-size:13px;color:#dcebf7}.cfbot-priv b{color:#fff}.cfbot-priv a{color:#6cc7ff}',
    '.cfbot-priv .bk{margin:0 14px 14px;min-height:42px;background:transparent;border:1px solid rgba(45,180,255,.5);color:#a9dcff;border-radius:8px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}',
    /* teaser bubble */
    '.cfbot-tease{position:fixed;right:23px;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:2147482999;max-width:min(260px,calc(100vw - 80px));background:#0a1b30;border:1px solid rgba(45,180,255,.4);color:#eef7ff;border-radius:14px 14px 4px 14px;padding:10px 30px 10px 12px;font:13px/1.4 Inter,system-ui,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.45);display:none;cursor:pointer;animation:cfbot-in .35s ease-out}',
    '.cfbot-tease.show{display:block}',
    '.cfbot-tx{position:absolute;top:2px;right:2px;width:26px;height:26px;border:0;background:none;color:#9fb1c2;font-size:18px;line-height:1;cursor:pointer;border-radius:6px}.cfbot-tx:hover{color:#fff}',
    '@keyframes cfbot-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
    /* mobile */
    'html.cfbot-lock,html.cfbot-lock body{overflow:hidden!important}',
    '@media(max-width:600px){',
    '.cfbot-btn{right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px))}',
    '.cfbot-tease{right:14px;bottom:calc(82px + env(safe-area-inset-bottom,0px))}',
    '.cfbot.open .cfbot-btn{display:none}',
    '.cfbot-panel{inset:0;right:0;left:0;bottom:0;top:0;width:100%;height:100%;max-height:none;border-radius:0;border:0}',
    '.cfbot-head{padding:calc(10px + env(safe-area-inset-top,0px)) 8px 10px 14px}',
    '.cfbot-ib{width:44px;height:44px}',
    '.cfbot-priv{top:calc(64px + env(safe-area-inset-top,0px))}',
    '.cfbot-m{font-size:14.5px;max-width:94%}',
    '.cfbot-chips{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:8px}.cfbot-chips::-webkit-scrollbar{display:none}',
    '.cfbot-chip{flex:none;min-height:36px;padding:7px 13px;font-size:13px}',
    '.cfbot-in,.cfbot-lead input[type=text],.cfbot-lead input[type=email],.cfbot-lead input[type=tel],.cfbot-lead textarea{font-size:16px}',
    '.cfbot-in{min-height:44px}.cfbot-send{min-width:76px;font-size:14px}',
    '.cfbot-foot{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}',
    '}',
    '@media(prefers-reduced-motion:reduce){.cfbot-btn,.cfbot-typing i,.cfbot-tease{animation:none;transition:none}.cfbot-body{scroll-behavior:auto}}'
  ].join('');

  function siteLang() { return String(document.documentElement.getAttribute('lang') || 'sv').toLowerCase().indexOf('en') === 0 ? 'en' : 'sv'; }
  function pageKind() {
    var k = String((document.body && document.body.getAttribute('data-page')) || '').toLowerCase();
    return k === 'business' || k === 'restaurant' || k === 'salon' ? k : 'home';
  }
  function plain(html) { return stripHtml(html); }

  /* Whitelist sanitiser for HTML restored from localStorage */
  function clean(html) {
    try {
      var t = document.createElement('template'); t.innerHTML = String(html || '');
      var bad = t.content.querySelectorAll('script,style,iframe,object,embed,link,meta,form,input,button,textarea,select,svg,img,video,audio');
      for (var i = 0; i < bad.length; i++) bad[i].parentNode && bad[i].parentNode.removeChild(bad[i]);
      var all = t.content.querySelectorAll('*');
      for (var j = 0; j < all.length; j++) {
        var el = all[j], at = Array.prototype.slice.call(el.attributes);
        for (var k = 0; k < at.length; k++) {
          var n = at[k].name.toLowerCase(), v = at[k].value;
          if (n === 'href' && /^(https?:|mailto:|tel:|\/|#)/i.test(v)) continue;
          if ((n === 'target' && v === '_blank') || (n === 'rel' && /^[a-z ]+$/i.test(v))) continue;
          el.removeAttribute(at[k].name);
        }
      }
      return t.innerHTML;
    } catch (e) { return esc(plain(html)); }
  }

  function store() {
    var s = null; try { s = root.localStorage; var k = '__cfbot_t'; s.setItem(k, '1'); s.removeItem(k); } catch (e) { s = null; } return s;
  }

  function init() {
    if (document.getElementById('cfbot-root')) return;
    var PAGE = pageKind(), LS = store();
    var st = document.createElement('style'); st.id = 'cfbot-style'; st.textContent = CSS; document.head.appendChild(st);
    var wrap = document.createElement('div'); wrap.id = 'cfbot-root'; wrap.className = 'cfbot';
    var IC_CHAT = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke-width="2.6"/></svg>';
    var IC_INFO = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M12 11v5M12 8h.01"/></svg>';
    var IC_TRASH = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v5M14 11v5"/></svg>';
    wrap.innerHTML =
      '<button class="cfbot-btn" id="cfbot-btn" type="button" aria-controls="cfbot-panel" aria-expanded="false">' + IC_CHAT + '</button>' +
      '<div class="cfbot-tease" id="cfbot-tease" role="status"><span id="cfbot-teasetxt"></span><button class="cfbot-tx" id="cfbot-tx" type="button" aria-label="×">×</button></div>' +
      '<div class="cfbot-panel" id="cfbot-panel" role="dialog" aria-modal="false" aria-hidden="true">' +
      '<div class="cfbot-head"><img src="/logo.png" alt="" onerror="this.style.display=\'none\'"><div class="cfbot-ht"><b id="cfbot-title"></b><small id="cfbot-sub"></small></div>' +
      '<button class="cfbot-ib" id="cfbot-privbtn" type="button">' + IC_INFO + '</button>' +
      '<button class="cfbot-ib" id="cfbot-clear" type="button">' + IC_TRASH + '</button>' +
      '<button class="cfbot-ib" id="cfbot-close" type="button">×</button></div>' +
      '<div class="cfbot-body" id="cfbot-body" aria-live="polite"></div><div class="cfbot-chips" id="cfbot-chips"></div>' +
      '<form class="cfbot-form" id="cfbot-form" autocomplete="off"><input class="cfbot-in" id="cfbot-input" type="text" maxlength="400" enterkeyhint="send"><button class="cfbot-send" id="cfbot-send" type="submit"></button></form>' +
      '<div class="cfbot-foot"><span id="cfbot-footl"></span><button class="cfbot-link" id="cfbot-footp" type="button"></button></div>' +
      '<div class="cfbot-priv" id="cfbot-priv"><div class="cfbot-priv-in" id="cfbot-privin"></div><button class="bk" id="cfbot-privbk" type="button"></button></div>' +
      '</div>';
    document.body.appendChild(wrap);

    var $ = function (id) { return document.getElementById(id); };
    var btn = $('cfbot-btn'), panel = $('cfbot-panel'), body = $('cfbot-body'), chips = $('cfbot-chips'), input = $('cfbot-input'), form = $('cfbot-form'),
      priv = $('cfbot-priv'), tease = $('cfbot-tease');
    var started = false, uiLang = siteLang(), history = [], leadCount = 0, chipSet = null;
    var mq = root.matchMedia ? root.matchMedia('(max-width:600px)') : { matches: false };
    function isMobile() { return !!mq.matches; }
    function T() { return UI[uiLang]; }

    /* ---------- persistence (browser-local only) ---------- */
    function save() {
      if (!LS) return;
      try {
        var hasUser = history.some(function (m) { return m.k === 'user'; });
        if (!hasUser) { LS.removeItem(STORE_KEY); return; }
        var c = root.CFBot._ctx;
        LS.setItem(STORE_KEY, JSON.stringify({ t: Date.now(), lang: uiLang, msgs: history.slice(-MAX_MSGS), ctx: { service: c.service, topic: c.topic, leadOffered: c.leadOffered } }));
      } catch (e) {}
    }
    function load() {
      if (!LS) return null;
      try {
        var o = JSON.parse(LS.getItem(STORE_KEY) || 'null');
        if (!o || !o.msgs || !o.msgs.length || (Date.now() - (o.t || 0)) > STORE_TTL) { LS.removeItem(STORE_KEY); return null; }
        return o;
      } catch (e) { return null; }
    }
    function record(kind, html) {
      history.push({ k: kind, h: html, x: plain(html).slice(0, 600) });
      if (history.length > MAX_MSGS) history = history.slice(-MAX_MSGS);
      save();
    }

    /* ---------- rendering helpers ---------- */
    function add(kind, html, extra) {
      var d = document.createElement('div'); d.className = 'cfbot-m ' + kind + (extra ? ' ' + extra : ''); d.innerHTML = html; body.appendChild(d);
      body.scrollTop = body.scrollHeight; return d;
    }
    function setChips(list) {
      chips.innerHTML = '';
      chipSet = list;
      (list || []).slice(0, 5).forEach(function (c) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'cfbot-chip' + (c.act === 'lead' ? ' lead' : ''); b.textContent = c.t;
        b.addEventListener('click', function () { if (c.act === 'lead') { add('user', esc(c.t.replace(/^✉\s*/, ''))); record('user', esc(c.t.replace(/^✉\s*/, ''))); openLead(); } else ask(c.q); });
        chips.appendChild(b);
      });
    }
    function pageChips() {
      return T().chips[PAGE].map(function (c) { return c[1] === 'LEAD' ? { t: c[0], act: 'lead' } : { t: c[0], q: c[1] }; });
    }
    function welcomeHtml() { return p(esc(T().welcome[PAGE])) + '<p class="cfbot-note">' + esc(T().note) + '</p>'; }
    function applyLabels() {
      var u = T();
      $('cfbot-title').textContent = u.title; $('cfbot-sub').textContent = u.sub;
      input.placeholder = u.ph; input.setAttribute('aria-label', u.ph);
      $('cfbot-send').textContent = u.send;
      $('cfbot-close').setAttribute('aria-label', u.close);
      $('cfbot-privbtn').setAttribute('aria-label', u.privacy); $('cfbot-privbtn').title = u.privacy;
      $('cfbot-clear').setAttribute('aria-label', u.clear); $('cfbot-clear').title = u.clear;
      $('cfbot-footl').textContent = u.foot; $('cfbot-footp').textContent = u.privacy;
      $('cfbot-privbk').textContent = u.back;
      $('cfbot-tx').setAttribute('aria-label', u.close);
      $('cfbot-teasetxt').textContent = u.teaser[PAGE];
      btn.setAttribute('aria-label', u.open);
      $('cfbot-privin').innerHTML = '<h3>' + esc(u.privTitle) + '</h3>' + u.priv.map(function (x) { return p(x.replace('{MAIL}', a('mailto:' + CO.email, CO.email))); }).join('');
      setChips(chipSet && history.length ? chipSet : pageChips());
    }

    /* ---------- asking ---------- */
    function ask(text) {
      text = String(text || '').trim(); if (!text) return;
      add('user', esc(text)); record('user', esc(text)); input.value = '';
      var typing = add('bot', '<span class="cfbot-typing"><i></i><i></i><i></i></span>');
      scanDocument(document, (root.location && root.location.pathname) || '/');
      loadOtherPages().then(function () { return null; }, function () { return null; }).then(function () {
        scanDocument(document, (root.location && root.location.pathname) || '/');
        var res = answer(text, siteLang());
        setTimeout(function () {
          typing.innerHTML = res.html; uiLang = res.lang === 'en' ? 'en' : 'sv';
          record('bot', res.html);
          setChips(res.sugg || pageChips());
          $('cfbot-title').textContent = T().title; applyStaticLang();
          body.scrollTop = body.scrollHeight;
          if (res.action === 'lead') openLead();
        }, 250);
      });
    }
    function applyStaticLang() {
      var u = T();
      input.placeholder = u.ph; $('cfbot-send').textContent = u.send;
      $('cfbot-footl').textContent = u.foot; $('cfbot-footp').textContent = u.privacy; $('cfbot-privbk').textContent = u.back;
      $('cfbot-privbtn').title = u.privacy; $('cfbot-clear').title = u.clear;
      $('cfbot-privin').innerHTML = '<h3>' + esc(u.privTitle) + '</h3>' + u.priv.map(function (x) { return p(x.replace('{MAIL}', a('mailto:' + CO.email, CO.email))); }).join('');
    }

    /* ---------- lead form (instant email) ---------- */
    function transcript() {
      var out = [], total = 0;
      for (var i = history.length - 1; i >= 0 && out.length < 20; i--) {
        var m = history[i], line = (m.k === 'user' ? 'Besökare: ' : 'Assistent: ') + String(m.x || '').slice(0, 400);
        total += line.length; if (total > 3500) break; out.unshift(line);
      }
      return out.join('\n');
    }
    function withTimeout(pr, ms) {
      return new Promise(function (res, rej) { var t = setTimeout(function () { rej(new Error('timeout')); }, ms); pr.then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); }); });
    }
    function sendLead(d) {
      var key = String(root.CF_WEB3FORMS_KEY || '').trim();
      var c = getContext();
      var subj = 'Cyberfort IT chatt: ' + (c.service || c.topic || 'förfrågan');
      var text = ['Ny förfrågan via Cyberfort IT-assistenten', '',
        'Namn: ' + d.name, 'E-post: ' + d.email, 'Telefon: ' + (d.phone || '-'), 'Språk: ' + uiLang,
        'Sida: ' + (root.location ? root.location.href : ''), 'Intresse: ' + (c.service || c.topic || '-'),
        'Samtycke: Ja (kryssruta i chatten, ' + new Date().toISOString() + ')', '', 'Meddelande:', d.message, '', '--- Chatt (senaste meddelanden) ---', transcript()].join('\n');
      function viaWeb3() {
        return fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ access_key: key, subject: subj, from_name: d.name, name: d.name, email: d.email, replyto: d.email, to_email: CO.email, message: text }) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || j.success === false) throw new Error(j.message || ('HTTP ' + r.status)); }); });
      }
      function viaNetlify() {
        var bodyStr = new URLSearchParams({ 'form-name': 'email-modal-form', recipient: CO.email, name: d.name, email: d.email, message: 'Subject: ' + subj + '\n\n' + text, 'bot-field': '' }).toString();
        return fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: bodyStr })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); });
      }
      var pr = (key && key !== 'YOUR_WEB3FORMS_ACCESS_KEY') ? viaWeb3().catch(viaNetlify) : viaNetlify();
      return withTimeout(pr, 15000);
    }
    function prefill() {
      var u = T().lead, c = getContext();
      if (c.service) return u.prefillSvc + (uiLang === 'en' ? SERVICES.filter(function (s) { return s.title.sv === c.service; })[0].title.en : c.service) + '.';
      if (c.topic === 'salon' || PAGE === 'salon') return u.prefillSalon;
      if (c.topic === 'restaurant' || c.topic === 'etna' || PAGE === 'restaurant') return u.prefillRest;
      if (c.topic === 'websites' || PAGE === 'business') return u.prefillWeb;
      return '';
    }
    function openLead() {
      var existing = body.querySelector('.cfbot-m.lead');
      if (existing) { body.scrollTop = existing.offsetTop - 8; var f0 = existing.querySelector('input[name=name]'); if (f0) f0.focus(); return; }
      if (leadCount >= 3) { add('bot', p(esc(T().lead.err)) + ul([phoneA(), mailA()])); return; }
      var u = T().lead, id = 'cfl' + Date.now();
      var html = '<form class="cfbot-lead" novalidate autocomplete="on"><b class="t">' + esc(u.title) + '</b>' +
        '<label class="l" for="' + id + 'n">' + esc(u.name) + '</label><input type="text" id="' + id + 'n" name="name" autocomplete="name" maxlength="80" required>' +
        '<label class="l" for="' + id + 'e">' + esc(u.email) + '</label><input type="email" id="' + id + 'e" name="email" autocomplete="email" inputmode="email" maxlength="120" required>' +
        '<label class="l" for="' + id + 'p">' + esc(u.phone) + '</label><input type="tel" id="' + id + 'p" name="phone" autocomplete="tel" inputmode="tel" maxlength="30">' +
        '<label class="l" for="' + id + 'm">' + esc(u.msg) + '</label><textarea id="' + id + 'm" name="message" rows="3" maxlength="1500" required></textarea>' +
        '<div class="hp" aria-hidden="true"><label>Do not fill this out <input type="text" name="bot-field" tabindex="-1" autocomplete="off"></label></div>' +
        '<label class="consent"><input type="checkbox" name="consent" required><span>' + esc(u.consent) + ' <button type="button" class="cfbot-link" data-priv="1">' + esc(u.privLink) + '</button></span></label>' +
        '<button class="go" type="submit">' + esc(u.submit) + '</button><div class="st" role="alert"></div></form>';
      var msg = add('bot', html, 'lead');
      var f = msg.querySelector('form');
      f.elements.message.value = prefill();
      msg.querySelector('[data-priv]').addEventListener('click', function () { setPriv(true); });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var st = f.querySelector('.st'), go = f.querySelector('.go'), el = f.elements;
        var d = { name: el.name.value.trim(), email: el.email.value.trim(), phone: el.phone.value.trim(), message: el.message.value.trim() };
        st.textContent = '';
        if (el['bot-field'].value) { done(); return; }
        if (d.name.length < 2 || d.message.length < 5 || !d.email) { st.textContent = u.req; return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { st.textContent = u.badEmail; el.email.focus(); return; }
        if (!el.consent.checked) { st.textContent = u.needConsent; el.consent.focus(); return; }
        go.disabled = true; go.textContent = u.sending; leadCount++;
        sendLead(d).then(done, function () {
          go.disabled = false; go.textContent = u.submit;
          st.innerHTML = esc(u.err) + phoneA() + ' · ' + mailA();
        });
        function done() {
          msg.className = 'cfbot-m bot'; msg.innerHTML = p('✅ ' + esc(u.ok));
          record('bot', p('✅ ' + esc(u.ok)));
          root.CFBot._ctx.leadOffered = false;
          setChips(suggestionsFor('lead', uiLang));
          body.scrollTop = body.scrollHeight;
        }
      });
      setTimeout(function () { body.scrollTop = msg.offsetTop - 8; if (!isMobile()) { var n = f.elements.name; n && n.focus(); } }, 60);
    }

    /* ---------- privacy overlay ---------- */
    function setPriv(o) { priv.classList.toggle('open', o); if (o) { $('cfbot-privbk').focus(); } }

    /* ---------- open / close / mobile ---------- */
    function fitViewport() {
      var vv = root.visualViewport;
      if (isMobile() && panel.classList.contains('open') && vv) { panel.style.height = vv.height + 'px'; panel.style.top = vv.offsetTop + 'px'; body.scrollTop = body.scrollHeight; }
      else { panel.style.height = ''; panel.style.top = ''; }
    }
    function setOpen(o) {
      panel.classList.toggle('open', o); wrap.classList.toggle('open', o);
      panel.setAttribute('aria-hidden', String(!o)); btn.setAttribute('aria-expanded', String(o));
      document.documentElement.classList.toggle('cfbot-lock', o && isMobile());
      hideTease(true);
      if (o) {
        if (!started) { started = true; add('bot', welcomeHtml()); scanDocument(document, (root.location && root.location.pathname) || '/'); loadOtherPages(); }
        fitViewport();
        if (!isMobile()) setTimeout(function () { input.focus(); }, 80);
        body.scrollTop = body.scrollHeight;
      } else { setPriv(false); fitViewport(); }
    }
    function hideTease(remember) {
      tease.classList.remove('show');
      if (remember) { try { root.sessionStorage.setItem('cf-bot-teased', '1'); } catch (e) {} }
    }

    btn.addEventListener('click', function () { setOpen(!panel.classList.contains('open')); });
    $('cfbot-close').addEventListener('click', function () { setOpen(false); btn.focus(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !panel.classList.contains('open')) return;
      if (priv.classList.contains('open')) { setPriv(false); return; }
      setOpen(false); btn.focus();
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
    $('cfbot-privbtn').addEventListener('click', function () { setPriv(!priv.classList.contains('open')); });
    $('cfbot-footp').addEventListener('click', function () { setPriv(true); });
    $('cfbot-privbk').addEventListener('click', function () { setPriv(false); input.focus && !isMobile() && input.focus(); });
    $('cfbot-clear').addEventListener('click', function () {
      if (history.length > 1 && root.confirm && !root.confirm(T().clearAsk)) return;
      history = []; body.innerHTML = ''; try { LS && LS.removeItem(STORE_KEY); } catch (e) {}
      root.CFBot.reset(); started = true; add('bot', welcomeHtml()); chipSet = null; setChips(pageChips());
    });
    tease.addEventListener('click', function (e) { if (e.target.id === 'cfbot-tx') { hideTease(true); return; } setOpen(true); });
    if (root.visualViewport) { root.visualViewport.addEventListener('resize', fitViewport); root.visualViewport.addEventListener('scroll', fitViewport); }
    try { (mq.addEventListener ? mq.addEventListener('change', function () { document.documentElement.classList.toggle('cfbot-lock', panel.classList.contains('open') && isMobile()); fitViewport(); }) : 0); } catch (e) {}

    /* ---------- restore saved conversation ---------- */
    var saved = load();
    applyLabels();
    if (saved) {
      started = true; uiLang = saved.lang === 'en' ? 'en' : 'sv';
      saved.msgs.forEach(function (m) {
        if (m.k !== 'user' && m.k !== 'bot') return;
        var html = m.k === 'user' ? esc(plain(m.h)) : clean(m.h);
        history.push({ k: m.k, h: html, x: String(m.x || '').slice(0, 600) });
        var d = document.createElement('div'); d.className = 'cfbot-m ' + m.k; d.innerHTML = html; body.appendChild(d);
      });
      root.CFBot._restore(saved.ctx);
      applyLabels(); applyStaticLang();
      var sg = suggestionsFor(root.CFBot._ctx.topic || 'fallback', uiLang); setChips(sg || pageChips());
      body.scrollTop = body.scrollHeight;
    } else {
      /* proactive welcome bubble – once per browser session, only when the chat has not been used */
      var teased = false; try { teased = root.sessionStorage.getItem('cf-bot-teased') === '1'; } catch (e) {}
      if (!teased) {
        setTimeout(function () {
          if (panel.classList.contains('open')) return;
          tease.classList.add('show'); try { root.sessionStorage.setItem('cf-bot-teased', '1'); } catch (e) {}
          setTimeout(function () { tease.classList.remove('show'); }, 15000);
        }, 10000);
      }
    }

    /* Follow the site's language button (until the visitor writes in the other language) */
    try {
      new MutationObserver(function () {
        uiLang = siteLang(); resetLang(); applyLabels();
        if (started && body.children.length === 1 && !history.some(function (m) { return m.k === 'user'; })) body.firstChild.innerHTML = welcomeHtml();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    } catch (e) {}
    function resetLang() { root.CFBot._resetLang(); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(typeof window !== 'undefined' ? window : globalThis);
