// Inhalte der Unterseiten. Jede Seite wird beim Build vorgerendert
// (statisches HTML + eigenes JSON-LD), damit Suchmaschinen und KI-Crawler
// echten Text sehen – ohne JavaScript auszuführen.

export const pages = [
  {
    slug: 'hosting-ikaria-dev',
    section: 'projekte',
    path: '/projekte/hosting-ikaria-dev',
    category: 'Hosting & Infrastruktur',
    title: 'Hosting.ikaria.dev: Dienste selbst betreiben',
    kicker: 'Hosting.ikaria.dev',
    h1: 'Eigene Dienste auf eigener Hardware',
    description:
      'Wie ich Webprojekte und Dienste auf einem selbst gebauten Homeserver betreibe: Proxmox, getrennte VMs, Docker nur wo sinnvoll, Cloudflare Tunnel statt Portfreigaben.',
    excerpt:
      'Ich betreibe meine Webprojekte auf einem eigenen Server zu Hause statt bei einem Cloud-Anbieter: Proxmox als Basis, pro Aufgabengebiet eine eigene VM, Docker nur dort, wo es wirklich hilft – und die Erreichbarkeit von außen über Cloudflare Tunnel statt offener Ports am Router.',
    date: '2026-11-30',
    readingTime: 8,
    hero: '/assets/hosting.png',
    heroAlt: 'Hosting.ikaria.dev – Dashboard der selbst betriebenen Hosting-Plattform',
    tags: ['Proxmox', 'Linux', 'Docker', 'Cloudflare Tunnel', 'Homeserver'],
    facts: [
      { label: 'Aufgabe', value: 'Betrieb eigener Web- und Verwaltungsdienste' },
      { label: 'Basis', value: 'Proxmox VE, Linux-VMs, Docker-Container' },
      { label: 'Erreichbarkeit', value: 'Cloudflare Tunnel, keine offenen Router-Ports' },
      { label: 'Prozessverwaltung', value: 'systemd (User-Services) und PM2 für Node-Dienste' },
      { label: 'Status', value: 'produktiv im Eigenbetrieb' }
    ],
    sections: [
      {
        h2: 'Warum eigener Server statt Cloud',
        p: [
          'Der Auslöser war kein Prinzip, sondern eine Rechnung: Mehrere kleine Projekte, die dauerhaft laufen sollen, kosten bei den üblichen Plattformen schnell mehr, als die Hardware zu Hause an Strom verbraucht – und jede davon bringt ihre eigene Datenbank, ihre eigenen Grenzen und ihre eigenen Rechnungen mit.',
          'Der zweite Grund war Kontrolle über die Daten. Rezepte, Notizen und Backups sollen dort liegen, wo ich sie selbst sichere, und nicht in einem Tarif, den ich nicht lesen kann. Deshalb gibt es kein Supabase, kein Firebase und keine US-Cloud als Backend – die Dienste laufen auf einem Server, der in meinem Regal steht.'
        ]
      },
      {
        h2: 'Aufbau: ein Hypervisor, viele kleine Maschinen',
        p: [
          'Basis ist Proxmox VE auf einem selbst aufgebauten Rechner. Darauf liegt nicht ein großer Server mit allem, sondern pro Aufgabengebiet eine eigene virtuelle Maschine. Das klingt nach Overhead, spart in der Praxis aber sehr viel Ärger: Wenn ein Dienst Mist baut, startet man eine VM neu, und alles andere läuft weiter.',
          'Docker setze ich bewusst nur auf einer der Maschinen ein, für Dienste, die als Container geliefert werden. Auf der anderen VM läuft alles direkt über systemd. Diese Trennung hat mir mehr gebracht als jeder Versuch, alles in ein einziges Container-Setup zu pressen: Node-Dienste, die dauerhaft laufen sollen, sind als systemd-User-Service mit aktiviertem Linger schlicht robuster als in einem Container mit eigener Prozessverwaltung.'
        ],
        list: [
          'Proxmox VE als Hypervisor, Snapshots vor jedem riskanten Eingriff',
          'Eine VM für containerisierte Dienste (Docker), eine VM ohne Docker für Node- und Systemdienste',
          'Langlebige Prozesse über systemd --user und linger, nicht über eine offene SSH-Sitzung',
          'PM2 dort, wo mehrere Node-Dienste gebündelt verwaltet und beim Boot mitgestartet werden sollen'
        ]
      },
      {
        h2: 'Erreichbarkeit ohne offene Ports',
        p: [
          'Der Router zu Hause bekommt keine Portfreigaben. Stattdessen baut cloudflared eine ausgehende Verbindung zu Cloudflare auf, und die DNS-Einträge der Subdomains zeigen auf diese Tunnel. Von außen ist damit nur das sichtbar, was ich explizit veröffentliche – nicht die gesamte Infrastruktur.',
          'Der Tunnel selbst läuft als systemd-User-Service. Das ist der Punkt, an dem ich am längsten gebraucht habe: Ein Tunnel, den man in einer SSH-Sitzung startet, ist nach dem nächsten Verbindungsabbruch weg. Mit einer User-Unit plus Linger überlebt er Reboots und Logout.'
        ]
      },
      {
        h2: 'Die Fehler, die ich gemacht habe',
        p: [
          'Der teuerste Fehler war der CPU-Typ der VMs. In Proxmox ist standardmäßig ein generisches Modell eingestellt, und moderne Binaries – etwa CLI-Werkzeuge, die AVX2 voraussetzen – starten darin nicht mit einer Fehlermeldung, sondern stürzen ohne erkennbaren Grund ab. Die Lösung war unspektakulär: CPU-Typ auf den Host setzen, VM einmal komplett stoppen und neu starten. Ein Neustart aus dem Gastsystem reicht dafür nicht.',
          'Der zweite Fehler war Optimismus bei Backups. Inzwischen gilt: Vor jedem Eingriff, bei dem ich Daten verlieren könnte, wird gesichert – auch bei Ordnern, die in .gitignore stehen und deshalb nirgends sonst existieren. Genau die sind im Zweifel unersetzlich.'
        ]
      },
      {
        h2: 'Was ich heute anders machen würde',
        p: [
          'Ich würde früher mit getrennten VMs anfangen und nicht versuchen, alles auf einer Maschine zu stapeln, „weil es ja läuft“. Und ich würde die Erreichbarkeit von Anfang an über den Tunnel lösen statt über Portfreigaben, weil der Umstieg später bedeutet, jeden Dienst einzeln anzufassen.',
          'Offen ist die Überwachung: Ein Dienst, der still stirbt, fällt oft erst auf, wenn jemand die Seite aufruft. Ein einfacher Health-Check mit Benachrichtigung steht auf der Liste.'
        ]
      }
    ],
    links: [{ label: 'Hosting.ikaria.dev öffnen', href: 'https://hosting.ikaria.dev' }],
    related: ['cookary', 'github-pages-ssr-prerendering']
  },
  {
    slug: 'cookary',
    section: 'projekte',
    path: '/projekte/cookary',
    category: 'Web-App & KI',
    title: 'Cookary: Rezeptplanung mit eigenem Backend',
    kicker: 'Cookary',
    h1: 'Rezepte, Wochenplan und Einkaufsliste an einem Ort',
    description:
      'Cookary ist meine Rezept- und Kochplattform: Rezepte aus sozialen Medien strukturiert importieren, Woche per KI planen, Einkaufsliste mit Preisen. Self-hosted auf eigener Hardware.',
    excerpt:
      'Cookary ist eine Rezept- und Kochplattform, die ich für den eigenen Alltag gebaut habe: Rezepte aus sozialen Medien landen strukturiert in der Datenbank, die Woche wird per KI geplant, und am Ende steht eine Einkaufsliste mit Preisen. Das Backend läuft self-hosted auf eigener Hardware.',
    date: '2026-11-30',
    readingTime: 7,
    hero: '/assets/cookary.png',
    heroAlt: 'Cookary – Oberfläche der Rezept- und Wochenplanungs-Plattform',
    tags: ['React', 'PocketBase', 'KI', 'Expo', 'Self-hosted'],
    facts: [
      { label: 'Aufgabe', value: 'Rezepte organisieren, Woche planen, Einkauf kalkulieren' },
      { label: 'Frontend', value: 'React-Web-App, zusätzlich Android-App mit Expo/React Native' },
      { label: 'Backend', value: 'PocketBase, self-hosted auf eigener VM' },
      { label: 'Besonderheit', value: 'Strukturierter Import aus Social-Media-Rezepten' },
      { label: 'Status', value: 'in aktiver Entwicklung' }
    ],
    sections: [
      {
        h2: 'Das Problem: Rezepte versinken in Screenshots',
        p: [
          'Rezepte sammle ich seit Jahren – als Screenshot, als gemerkten Post, als Link in einer Chat-Historie. Wiederfinden lässt sich davon nichts, und planen schon gar nicht. Bestehende Apps lösen das teilweise, wollten aber entweder ein Konto bei einem Cloud-Anbieter oder waren auf ein Ökosystem festgelegt.',
          'Cookary dreht das um: Ein Rezept ist bei mir ein Datensatz mit Zutaten, Mengen, Einheiten, Schritten, Zeitaufwand und Portionen – nicht ein Bild von einem Text. Erst dadurch kann eine Wochenplanung überhaupt sinnvoll rechnen.'
        ]
      },
      {
        h2: 'Import statt Abtippen',
        p: [
          'Der wichtigste Teil ist der Import. Ein Rezept aus einem sozialen Netzwerk kommt selten in einer Form, die sich sauber parsen lässt: Mengenangaben schwanken zwischen „2 EL“, „ein Schuss“ und „nach Geschmack“, Einheiten sind abgekürzt oder fehlen, und derselbe Artikel heißt in zwei Rezepten anders.',
          'Deshalb normalisiere ich Zutaten in eigene Datensätze: Name, Menge, Einheit, optionale Notiz. Erst diese Normalisierung macht aus drei Rezepten eine Einkaufsliste, in der nicht dreimal „Zwiebel“ steht, sondern einmal die Summe.'
        ],
        list: [
          'Zutaten als normalisierte Datensätze statt Freitext',
          'Einheiten mit Umrechnung, damit aus Gramm und Packungen eine Summe wird',
          'Unschärfen („nach Geschmack“) bleiben als Notiz erhalten, statt die Planung zu blockieren'
        ]
      },
      {
        h2: 'Wochenplanung mit KI',
        p: [
          'Die Wochenplanung ist der Teil, bei dem KI tatsächlich Mehrwert bringt – nicht als Chatfenster, sondern als Vorschlag, der Randbedingungen einhält: wie viele Portionen, welche Mahlzeiten, was schon im Kühlschrank liegt, wie viel Zeit an welchem Tag realistisch ist.',
          'Wichtig war mir, dass der Vorschlag überprüfbar bleibt. Die KI schlägt vor, ich kann jeden Slot austauschen, und am Ende entsteht die Einkaufsliste deterministisch aus den gewählten Rezepten – nicht aus einem zweiten Modellaufruf, der plötzlich andere Mengen erfindet.'
        ]
      },
      {
        h2: 'Einkauf mit Preisen',
        p: [
          'Weil eine Liste ohne Preise nur die halbe Antwort ist, kommt eine Preisschätzung dazu: Was kostet der Einkauf ungefähr, und wie verändert sich das, wenn ich eine Zutat tausche. Die Preise kommen aus eigenen Abfragen und werden zwischengespeichert, damit die Liste schnell bleibt und nicht bei jedem Aufruf neu scrape-t.',
          'Genau hier steckt die meiste Arbeit – nicht in der Oberfläche, sondern in der Frage, welche Quelle für welchen Artikel verlässlich ist und wie man erkennt, dass eine Angabe veraltet ist.'
        ]
      },
      {
        h2: 'Self-hosted, mit Absicht',
        p: [
          'Cookary läuft auf meiner eigenen Infrastruktur, mit PocketBase als Backend statt eines Cloud-BaaS. Das kostet Zeit bei Betrieb und Backups, bringt aber zwei Dinge, die mir wichtig sind: Die Rezeptdaten liegen bei mir, und ich kann das Schema ändern, ohne auf die Grenzen eines Tarifs zu schauen.',
          'Als zweiter Client entsteht eine Android-App mit Expo und React Native. Sie teilt sich die Daten mit der Web-App, damit dieselbe Planung auf dem Handy in der Küche funktioniert – dort, wo man sie tatsächlich braucht.'
        ]
      }
    ],
    links: [{ label: 'Cookary öffnen', href: 'https://cookary.ikaria.dev' }],
    related: ['hosting-ikaria-dev']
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
    related: ['hosting-ikaria-dev']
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
    related: ['hosting-ikaria-dev', 'github-pages-ssr-prerendering']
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
