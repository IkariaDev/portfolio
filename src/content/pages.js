// Inhalte der Unterseiten. Jede Seite wird beim Build vorgerendert
// (statisches HTML + eigenes JSON-LD), damit Suchmaschinen und KI-Crawler
// echten Text sehen – ohne JavaScript auszuführen.

export const pages = [
  {
    slug: 'ikaria-os',
    section: 'projekte',
    path: '/projekte/ikaria-os',
    category: 'Eigenentwicklung & Homelab',
    title: 'Ikaria OS: persönliche Startseite für das Homelab',
    kicker: 'Ikaria OS',
    h1: 'Eine Startseite, die den Tag zusammenfasst',
    description:
      'Ikaria OS ist meine selbst gebaute Live-Startseite: Heute-Übersicht, Mail, To-dos, Notizen, Homelab-Alerts und KI-Seitenleiste in einem Dashboard – absichtlich nur im Heimnetz.',
    excerpt:
      'Ikaria OS ist eine Startseite, die mir morgens in einem Bild zeigt, was heute ansteht: Termine, ungelesene Mails, offene Aufgaben, Zustand der Dienste im Homelab – dazu ein KI-Chat, der auf diese Daten zugreifen kann. Gebaut mit Hono und React, gespeichert in JSON-Dateien, erreichbar nur im eigenen Netz.',
    date: '2026-11-30',
    readingTime: 7,
    hero: '/assets/ikaria_os.png',
    heroAlt: 'Ikaria OS – Cover der selbst gebauten Live-Startseite mit Kachel-Layout',
    tags: ['React', 'TypeScript', 'Hono', 'Homelab', 'Proxmox', 'Expo'],
    facts: [
      { label: 'Aufgabe', value: 'Ein Ort für Tagesübersicht, Mail, To-dos, Notizen und Dienste-Status' },
      { label: 'Stack', value: 'Hono-API auf Node, React + TypeScript im Frontend, JSON als Speicher' },
      { label: 'Integrationen', value: 'Proxmox, Uptime Kuma, Gmail (IMAP), Kalender (iCal), Checkmk, Hermes' },
      { label: 'Handy', value: 'Android-App, Kopplung per 6-stelligem Code und Gerätetoken' },
      { label: 'Betrieb', value: 'nur im Heimnetz, ohne Anmeldung – bewusst nicht öffentlich' }
    ],
    sections: [
      {
        h2: 'Warum eine eigene Startseite',
        p: [
          'Ich hatte irgendwann sieben Tabs, die ich jeden Morgen der Reihe nach aufgemacht habe: Kalender, Mail, Aufgaben, Proxmox, Monitoring, Notizen. Jeder Dienst für sich war in Ordnung, die Summe war eine Ritualaufgabe von zehn Minuten.',
          'Ikaria OS dreht das um: eine Seite, die diese Quellen einsammelt und als Kacheln anzeigt. Was mich interessiert, steht oben; alles andere ist einen Scroll entfernt. Und weil die Oberfläche nur mir dient, darf sie Dinge, die eine öffentliche App nie dürfte – zum Beispiel ohne Anmeldung direkt im Heimnetz laufen.'
        ]
      },
      {
        h2: 'Aufbau: wenig Magie, viel Datei',
        p: [
          'Der Server ist eine kleine Hono-API auf Node, die das gebaute Frontend gleich mit ausliefert. Gespeichert wird in JSON-Dateien, die atomar geschrieben werden – kein Datenbankserver, kein Container-Stack, nichts, was um drei Uhr nachts ein Update zieht. Ein Neustart kostet Sekunden, ein Backup ist ein Dateikopie.',
          'Im Frontend liegt React mit TypeScript, die Kacheln sind frei anordenbar über ein Grid-Layout. Alle API-Aufrufe sind relativ, deshalb läuft die App auch unter einem Unterpfad – praktisch, weil sie so hinter demselben Cloudflare-Tunnel hängt wie die anderen Dienste.'
        ],
        list: [
          'Hono-API liefert Frontend und Daten aus einer Hand',
          'JSON-Speicher statt Datenbankserver: schnell gesichert, leicht zu lesen',
          'Kacheln frei verschiebbar, Anordnung wird gespeichert',
          'Relative API-Pfade, damit der Betrieb unter einem Unterpfad funktioniert'
        ]
      },
      {
        h2: 'Die Integrationen',
        p: [
          'Der Wert der Seite hängt an den Anschlüssen: Proxmox liefert den Zustand der VMs, Uptime Kuma und Checkmk die Erreichbarkeit der Dienste, Gmail per IMAP die ungelesenen Mails, ein iCal-Feed die Termine. Dazu kommt eine eigene Anbindung an meinen Agenten-Stack für den Chat in der Seitenleiste.',
          'Wichtig war mir, dass Schlüssel und Zugangsdaten den Server nie verlassen: Das Frontend fragt nur den Verbindungsstatus ab, nie die Zugangsdaten selbst. Jede Integration meldet „verbunden“ oder „nicht konfiguriert“ – mehr braucht die Oberfläche nicht.'
        ]
      },
      {
        h2: 'Handy ohne offene Türen',
        p: [
          'Zur Web-Oberfläche gehört eine Android-App. Statt die API öffentlich zu machen, koppelt man das Gerät im Heimnetz: Die Oberfläche zeigt einen sechsstelligen Code samt QR-Bild, die App schickt ihn an die API und bekommt ein Gerätetoken. Gespeichert wird davon nur ein SHA-256-Abdruck, und ein Gerät lässt sich sofort trennen.',
          'Die App selbst wird vom Server ausgeliefert – wer sie braucht, lädt sie direkt aus der Oberfläche. Auch das ist bewusst gegen den App-Store gebaut: kein Review, keine Fristen, keine Abhängigkeit.'
        ]
      },
      {
        h2: 'Grenzen, die Absicht sind',
        p: [
          'Ikaria OS ist ein Ein-Personen-Werkzeug. Es gibt keine Anmeldung, keine Rollen, keine Mandanten – deshalb läuft es ausschließlich im Heimnetz und wird nicht ins Internet gestellt. Das ist keine fehlende Funktion, sondern die Sicherheitsentscheidung, die das Projekt überhaupt so klein hält.',
          'Was ich noch verbessern will: eine echte Ausfallbenachrichtigung, damit ich merke, wenn ein Dienst stirbt, ohne die Seite zu öffnen. Und Aufräumen im Datenmodell – nach ein paar Monaten merkt man, welche Kacheln man nie anschaut.'
        ]
      }
    ],
    links: [],
    related: ['chemical-intelligence', 'homeserver-proxmox-setup']
  },
  {
    slug: 'chemical-intelligence',
    section: 'projekte',
    path: '/projekte/chemical-intelligence',
    category: 'TV & Wissenschaft',
    title: 'Chemical Intelligence: Das School Battle auf PULS 4',
    kicker: 'Chemical Intelligence',
    h1: 'Mit der Schule im Chemie-Duell vor der Kamera',
    description:
      'Mit dem BG/BRG St. Pölten bei „Chemical Intelligence: Das School Battle“ auf PULS 4 und JOYN: Lavalampe ohne Strom, Slime in zwei Minuten – und jeder Punkt bringt Geld für die Schule.',
    excerpt:
      'Im November 2026 war ich mit dem Team des BG/BRG St. Pölten Teil der vierten Staffel von „Chemical Intelligence“: sechs österreichische Schulen, echte Experimente statt Tests, Moderation Julia Winkler – und für jeden erspielten Punkt 50 Euro für ein Schulprojekt.',
    date: '2026-11-30',
    readingTime: 5,
    hero: '/assets/chemical.jpg',
    heroAlt: 'Team des BG/BRG St. Pölten im Chemiesaal mit Molekülmodell vor der Tafel',
    heroCredit: 'Foto: PULS 4 / Laura Ahammer',
    tags: ['TV', 'Chemie', 'PULS 4', 'JOYN', 'MINT'],
    facts: [
      { label: 'Format', value: '„Chemical Intelligence: Das School Battle“, 4. Staffel' },
      { label: 'Sender', value: 'PULS 4 und JOYN, sonntags 18:55 Uhr' },
      { label: 'Moderation', value: 'Julia Winkler' },
      { label: 'Team', value: 'BG/BRG St. Pölten, erste Folge gegen das BRG Kepler (Graz)' },
      { label: 'Preisgeld', value: '50 Euro pro Punkt, im Finale 100 Euro – für ein Schulprojekt' }
    ],
    sections: [
      {
        h2: 'Worum es ging',
        p: [
          '„Chemical Intelligence“ ist eine Sendung, die der Fachverband der Chemischen Industrie Österreichs gemeinsam mit PULS 4 entwickelt hat – mit dem Ziel, jungen Leuten zu zeigen, dass Chemie mehr ist als Formeln an der Tafel. In der vierten Staffel passierte zum ersten Mal das, was das Format eigentlich nahelegt: Schulklassen traten direkt gegeneinander an.',
          'Sechs Schulen aus fünf Bundesländern, drei Vorrunden, ein Finale. Unser Team vom BG/BRG St. Pölten war in der ersten Folge am 1. November 2026 gegen das BRG Kepler aus Graz dran.'
        ]
      },
      {
        h2: 'Die Aufgaben: Erst leuchten, dann kleben',
        p: [
          'Die erste Challenge klang einfach und war es nicht: eine Lavalampe bauen, ganz ohne Strom. Wer die Dichteunterschiede richtig einschätzt, bekommt die Blasen in Bewegung – wer zu schnell mischt, bekommt eine trübe Brühe.',
          'Danach wurde es glitschig. In der „Slime Factory“ lag ein Satz Zutaten bereit: Kontaktlinsenlösung, Lebensmittelfarbe, Natron, Essig, Kleber, Zitronensäure. Der Haken: Nicht alles davon gehört in die Mischung, und die Zeit war auf zwei Minuten begrenzt. Zwischen den Experimenten kamen Quizfragen, die genauso zählten wie ein gelungenes Experiment.'
        ],
        list: [
          'Challenge 1: Lavalampe ohne Strom',
          'Challenge 2: Slime unter Zeitdruck, mit überflüssigen Zutaten',
          'Dazwischen: Quizfragen zu Chemie und Alltag'
        ]
      },
      {
        h2: 'Punkte, die zu Geld werden',
        p: [
          'Das Besondere am Format ist die Rechnung dahinter: Jeder erspielte Punkt bringt dem Team 50 Euro, im Finale sogar 100 Euro – ausgezahlt für ein selbst gewähltes Schulprojekt. Es ging also nicht nur um einen Titel, sondern um Ausstattung, die am Ende im Chemiesaal bleibt.',
          'Für mich war das der spannendste Teil: Ein Wettbewerb, bei dem man nicht für eine Note arbeitet, sondern für etwas, das danach allen zugutekommt.'
        ]
      },
      {
        h2: 'Was ich mitgenommen habe',
        p: [
          'Vor der Kamera zu experimentieren ist etwas anderes, als es im Unterricht zu tun. Zwei Minuten Zeit, ein Team, das gleichzeitig redet, und eine Moderatorin, die nachfragt – da merkt man, wie viel Routine im normalen Ablauf steckt.',
          'Inhaltlich hat sich mein Blick auf Chemie verschoben: Weg von „welche Formel brauche ich“, hin zu „was passiert eigentlich, wenn ich diese beiden Sachen zusammengebe“. Genau das versucht die Sendung zu zeigen, und bei mir hat es funktioniert.'
        ]
      }
    ],
    links: [
      { label: 'Bericht auf heute.at', href: 'https://www.heute.at/s/schleim-experimente-preisgeld-schueler-kaempfen-im-tv-120275222' },
      { label: 'Pressemitteilung PULS 4', href: 'https://www.prosiebensat1puls4.com/n/261030-ci-schoolbattle-f1-puls4-joyn/' }
    ],
    related: ['ikaria-os']
  },
  {
    slug: 'github-pages-ssr-prerendering',
    section: 'blog',
    path: '/blog/github-pages-ssr-prerendering',
    category: 'Notiz',
    title: 'React auf GitHub Pages mit echtem HTML im Quelltext',
    kicker: 'React & Vite',
    h1: 'Prerendern statt auf Google warten',
    description:
      'Ein Vite-React-Projekt liefert anfangs ein fast leeres HTML. Wie ich mit SSR-Build und einem kleinen Prerender-Skript vorgerenderte Seiten auf GitHub Pages ausliefere.',
    excerpt:
      'Eine React-App auf GitHub Pages liefert im ersten Moment einen leeren Container im HTML. Crawler sehen dann nichts. Die Lösung ist unspektakulär: zweiter Vite-Build als SSR-Bundle, ein Skript rendert die Seite zu HTML, das Ergebnis wird ausgeliefert und im Browser hydriert.',
    date: '2026-11-30',
    readingTime: 6,
    hero: '/assets/hosting.png',
    heroAlt: 'Prerendertes HTML einer React-Seite auf GitHub Pages',
    tags: ['React', 'Vite', 'GitHub Pages', 'SSR', 'SEO'],
    facts: [
      { label: 'Problem', value: 'Single-Page-App liefert leeres HTML aus' },
      { label: 'Lösung', value: 'Zweiter Build als SSR-Bundle plus Prerender-Skript' },
      { label: 'Hosting', value: 'GitHub Pages über Actions, keine Server-Komponente' },
      { label: 'Ergebnis', value: 'Vollständiger Text im Quelltext, hydriert im Browser' }
    ],
    sections: [
      {
        h2: 'Das Problem in einem Satz',
        p: [
          'Eine klassische Vite-React-App schickt ein HTML mit einem leeren <div id="root"> und lädt danach JavaScript. Der Browser baut die Seite daraus zusammen – ein Crawler, der nur das HTML liest, sieht eine leere Seite mit einem Titel.',
          'Google führt JavaScript zwar aus, aber das kostet Zeit, ist nie garantiert und hilft anderen Systemen (Vorschauen in Chats, KI-Crawler, Suchmaschinen mit eigenem Index) überhaupt nicht. Wer will, dass seine Inhalte ankommen, liefert sie besser direkt aus.'
        ]
      },
      {
        h2: 'Der Build in zwei Durchgängen',
        p: [
          'Der Trick ist, denselben Code zweimal zu bauen: einmal als normales Client-Bundle, einmal als Server-Bundle. Das Server-Bundle enthält nur die Render-Funktion und wird nicht ausgeliefert – es dient allein dazu, HTML zu erzeugen.'
        ],
        list: [
          'vite build – erzeugt dist/ mit HTML, CSS und Client-JavaScript',
          'vite build --ssr src/entry-server.jsx --outDir dist-ssr – erzeugt ein Node-fähiges Bundle',
          'node scripts/prerender.mjs – rendert die App zu HTML und ersetzt einen Platzhalter im index.html',
          'dist wird zu GitHub Pages hochgeladen, dist-ssr wird wieder gelöscht'
        ]
      },
      {
        h2: 'Der Platzhalter im Template',
        p: [
          'Im index.html steht statt des leeren Containers ein Kommentar-Marker. Das Prerender-Skript liest das fertige dist/index.html, ruft die Render-Funktion auf und ersetzt den Marker durch das erzeugte HTML.',
          'Wichtig ist, dass das Skript hart fehlschlägt, wenn der Marker fehlt oder ein Platzhalter übrig bleibt. Ein stillschweigend nicht ersetzter Marker führt sonst zu einer Seite, die im Quelltext wieder leer ist – und man merkt es erst Wochen später.'
        ]
      },
      {
        h2: 'Im Browser hydrieren statt neu rendern',
        p: [
          'Wenn im Container schon HTML steckt, darf React es nicht neu aufbauen, sondern muss es übernehmen – sonst flackert die Seite und der Vorteil ist weg. Deshalb prüft der Einstiegspunkt, ob der Container bereits Kinder hat, und ruft dann hydrateRoot statt createRoot auf.',
          'Der zweite Stolperstein ist die Route: Damit Client und Server dasselbe rendern, muss der Server-Pfad bekannt sein. Beim Prerendern mehrerer Seiten wird deshalb pro Route mit einem statischen Router gerendert, nicht mit dem Browser-Router.'
        ]
      },
      {
        h2: 'Was GitHub Pages dabei nicht kann',
        p: [
          'GitHub Pages liefert nur Dateien aus: keine Weiterleitungen nach Wunsch, keine eigenen Header, kein Server-Rendering on demand. Deshalb wird jede Route als eigener Ordner mit eigener index.html vorgerendert – /blog/beispiel/index.html ist dann einfach eine Datei, die unter /blog/beispiel/ ausgeliefert wird.',
          'Für unbekannte Pfade gibt es zusätzlich eine 404.html. Und weil GitHub Pages keine Cache-Header setzen lässt, bleibt nur der Weg über Dateinamen mit Hash – der hat sich bewährt.'
        ]
      },
      {
        h2: 'Fazit',
        p: [
          'Der ganze Mechanismus ist ein Skript von wenigen Dutzend Zeilen und ein zweiter Build-Aufruf. Dafür ist der Quelltext der Seite vollständig, funktioniert ohne JavaScript und jede Unterseite ist eine echte URL mit eigenem Titel, eigener Beschreibung und eigenem strukturierten Daten.',
          'Wer mehr braucht – Formulare, Datenbank, personalisierte Inhalte – kommt um einen echten Server nicht herum. Für ein Portfolio ist das hier die günstigste Variante, die trotzdem alles ausliefert.'
        ]
      }
    ],
    links: [],
    related: ['ikaria-os']
  },
  {
    slug: 'homeserver-proxmox-setup',
    section: 'blog',
    path: '/blog/homeserver-proxmox-setup',
    category: 'Notiz',
    title: 'Homeserver mit Proxmox: was ich beim Aufsetzen gelernt habe',
    kicker: 'Proxmox & Homeserver',
    h1: 'Proxmox, VMs und die Fehler danach',
    description:
      'Praxisnotizen zum Aufbau eines Homeservers mit Proxmox VE: VM-Strategie, CPU-Typ, Dienste persistent machen, Backups – und was davon rückblickend wichtig war.',
    excerpt:
      'Ein Homeserver ist schnell installiert und danach eine Weile Arbeit. Meine Notizen zum Aufsetzen: warum eine VM pro Aufgabengebiet, warum der CPU-Typ der VMs über Stabilität entscheidet, wie Dienste Reboots überleben und warum Backups vor jedem Eingriff Pflicht sind.',
    date: '2026-11-30',
    readingTime: 7,
    hero: '/assets/hosting.png',
    heroAlt: 'Proxmox-Oberfläche mit virtuellen Maschinen eines Homeservers',
    tags: ['Proxmox', 'Virtualisierung', 'Linux', 'Backup', 'Homeserver'],
    facts: [
      { label: 'Hypervisor', value: 'Proxmox VE' },
      { label: 'Aufteilung', value: 'eine VM pro Aufgabengebiet, Docker nur auf einer' },
      { label: 'Zugriff', value: 'SSH mit Schlüsseln, keine Passwort-Anmeldung' },
      { label: 'Betrieb', value: 'systemd-User-Services mit Linger, PM2 für Node-Bündel' }
    ],
    sections: [
      {
        h2: 'Erst die Aufteilung, dann die Software',
        p: [
          'Der naheliegende Weg ist, alles auf eine Maschine zu installieren, „weil es ja läuft“. Genau das rächt sich: Ein Dienst, der Speicher frisst oder in einer Schleife stirbt, nimmt alle anderen mit, und beim Aktualisieren muss man raten, was daran hängt.',
          'Ich plane deshalb vor der Installation, welche Aufgabengebiete getrennt sein sollen: eine Maschine für containerisierte Dienste, eine für Node- und Systemdienste, eine für Smart-Home-Komponenten. Jede bekommt einen eigenen Namen, eigene Backups und ein eigenes Update-Fenster.'
        ]
      },
      {
        h2: 'Der CPU-Typ ist keine Nebensache',
        p: [
          'Proxmox setzt bei neuen VMs einen generischen CPU-Typ. Das ist kompatibel und wirkt harmlos, kann aber dazu führen, dass moderne Binaries ohne Fehlermeldung abstürzen – sie erwarten Instruktionen, die die virtuelle CPU nicht anbietet.',
          'Die Lösung ist ein Häkchen: CPU-Typ auf den Host setzen. Wichtig ist danach ein vollständiger Stop und Start der VM – ein Neustart aus dem Gastsystem heraus übernimmt die Änderung nicht. Wer diesen Zusammenhang nicht kennt, sucht den Fehler tagelang in der Software.'
        ]
      },
      {
        h2: 'Dienste müssen Reboots überleben',
        p: [
          'Ein Dienst, den man in einer SSH-Sitzung startet, ist nach dem nächsten Verbindungsabbruch weg. Für alles, was dauerhaft laufen soll, gibt es zwei Werkzeuge: systemd-User-Services mit aktiviertem Linger (überlebt Logout und Reboot) und PM2 für Node-Bündel, das mehrere Prozesse gemeinsam startet und überwacht.',
          'Wichtig ist, die Persistenz einmal echt zu testen: Reboot auslösen, warten, prüfen, ob der Dienst von selbst wieder da ist. Ein Dienst, der „eigentlich“ automatisch startet, startet oft nicht.'
        ],
        list: [
          'systemd --user plus loginctl enable-linger für Dauerläufer',
          'PM2 für Bündel mehrerer Node-Dienste, Zustand nach dem Speichern persistent',
          'Nach jeder Änderung: Reboot-Test statt Annahme'
        ]
      },
      {
        h2: 'Backups vor dem Eingriff, nicht danach',
        p: [
          'Der Punkt, an dem ich am meisten gelernt habe: Es gibt lokale Daten, die in keinem Repository liegen – Datenbanken, Konfigurationen, Stores, Schlüssel. Genau die sind unersetzlich und werden beim Aufräumen am ehesten übersehen.',
          'Meine Regel inzwischen: Vor jedem Eingriff, der Daten kosten könnte, wird gesichert, und der Pfad der Sicherung notiert. Snapshots auf Hypervisor-Ebene sind praktisch, ersetzen aber kein echtes Backup auf einem anderen Datenträger.'
        ]
      },
      {
        h2: 'Was noch offen ist',
        p: [
          'Überwachung. Ein Dienst, der still stirbt, fällt erst auf, wenn jemand die Seite aufruft. Als Nächstes kommt ein einfacher Health-Check mit Benachrichtigung, damit Ausfälle nicht durch Zufall entdeckt werden.',
          'Und die Dokumentation: Jede VM, jeder Dienst, jeder Tunnel steht inzwischen in einer Notiz – inklusive der Ports und der Stelle, an der die Konfiguration liegt. Nicht aus Ordnungsliebe, sondern weil man nach drei Monaten nichts mehr weiß.'
        ]
      }
    ],
    links: [],
    related: ['ikaria-os', 'github-pages-ssr-prerendering']
  }
];

export function getPage(section, slug) {
  return pages.find((p) => p.section === section && p.slug === slug);
}

export function getRelated(page) {
  return (page.related || [])
    .map((slug) => pages.find((p) => p.slug === slug))
    .filter(Boolean);
}

export const routes = [
  { path: '/', title: 'Ilias Kapusta | Portfolio aus Niederösterreich, Österreich' },
  ...pages.map((p) => ({ path: p.path, page: p }))
];
