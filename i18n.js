// Translations for LTS Web Control.
// English is the default. German is used when the browser's *primary* preferred
// language is German (same rule as the Web Flasher). `?lang=de` / `?lang=en` overrides it.
//
// Texts are keyed by their English wording:
// - Static texts in index.html are translated once when the page has loaded
//   (text nodes plus aria-label, alt and placeholder).
// - Texts set from JavaScript go through t('English text', { placeholder: value }).
(() => {
  const DE = {
    // Browser not supported notice
    'Browser Not Supported': 'Browser nicht unterstützt',
    'Not Supported': 'Nicht unterstützt',
    'To connect to your Respooler, use a compatible browser like Chrome or Edge on desktop and Android. You can also use the app for':
      'Um dich mit deinem Respooler zu verbinden, verwende einen kompatiblen Browser wie Chrome oder Edge am Computer oder unter Android. Alternativ gibt es die App für',
    'or': 'oder',
    'Download App': 'App herunterladen',
    'Have a Look': 'Trotzdem öffnen',

    // Status pills and info card
    'Connection': 'Verbindung',
    'Connected': 'Verbunden',
    'Disconnected': 'Getrennt',
    'Not Detected': 'Nicht erkannt',
    'Detected': 'Erkannt',
    'Control image': 'Respooler Bild',
    'Change Respooler variant': 'Respooler Variante ändern',
    'Respooler version': 'Respooler Version',
    'Board info': 'Board Info',
    'Board version': 'Board Version',
    'Board firmware': 'Board Firmware',
    'Wi‑Fi status': 'WLAN Status',
    'Connect Respooler': 'Respooler verbinden',
    'Disconnect': 'Trennen',
    'Unknown': 'Unbekannt',
    'Unknown ({raw})': 'Unbekannt ({raw})',
    '{version} (up to date)': '{version} (aktuell)',
    'Update to {version}': 'Update auf {version}',
    'Update available, no Wi‑Fi': 'Update verfügbar, kein WLAN',
    'Updating...': 'Wird aktualisiert…',
    'Update failed!': 'Update fehlgeschlagen!',
    'Change': 'Ändern',
    'Connect': 'Verbinden',

    // Control card
    'Not connected': 'Nicht verbunden',
    'Not Connected': 'Nicht verbunden',
    'Running…': 'Läuft…',
    'Paused': 'Pausiert',
    'Updating…': 'Wird aktualisiert…',
    'Done!': 'Fertig!',
    'Auto-Stop!': 'Auto-Stopp!',
    'Idle': 'Leerlauf',
    'Stop': 'Stopp',
    'Speed:': 'Geschwindigkeit:',

    // Settings
    'Transfer Amount:': 'Respool-Menge:',
    'Entire Spool': 'Gesamte Spule',
    '1.0 kg': '1,0 kg',
    '0.5 kg': '0,5 kg',
    '0.25 kg': '0,25 kg',
    'Completion Sound:': 'Ton bei Fertigstellung:',
    'Off': 'Aus',
    'Simple': 'Einfach',
    'LED Brightness:': 'LED Helligkeit:',
    'Use Filament Sensor': 'Filament Sensor nutzen',
    'Change Direction': 'Richtung umkehren',
    'Motor Strength:': 'Motorstärke:',
    'Motor strength controls': 'Motorstärke einstellen',
    'Decrease motor strength': 'Motorstärke verringern',
    'Increase motor strength': 'Motorstärke erhöhen',
    'Auto-Stop will stop the motor on high resistance.': 'Der Auto-Stopp stoppt den Motor bei Widerstand.',
    'Auto-Stop Sensitivity:': 'Auto-Stopp Empfindlichkeit:',
    'Low': 'Gering',
    'Medium': 'Mittel',
    'High': 'Hoch',
    'The High-Speed mode increases the speed of the motor. Auto-Stop is not available when active.':
      'Der High-Speed Modus erhöht die Geschwindigkeit des Motors. Auto-Stopp ist dabei nicht verfügbar.',
    'Servo Calibration:': 'Servo Kalibrierung:',
    'Calibrate': 'Kalibrieren',
    'Step Distance:': 'Schrittweite:',
    'Step distance controls': 'Schrittweite einstellen',
    'Decrease step distance': 'Schrittweite verringern',
    'Increase step distance': 'Schrittweite erhöhen',
    '1.75 mm': '1,75 mm',
    'Home Position:': 'Startposition:',
    'Left': 'Links',
    'Right': 'Rechts',
    // Soft hyphen: the long word may break on phones instead of pushing the slider aside.
    'Fan Speed:': 'Lüfter­geschwindigkeit:',
    'Fan Always On': 'Lüfter immer an',
    'For more accurate times and amounts, measure the duration of a 1 kg spool at 85 % speed without High-Speed mode and adjust it here.':
      'Für genauere Zeit- und Mengenangaben die Dauer einer 1 kg Spule bei 85 % Geschwindigkeit ohne High-Speed Modus messen und hier anpassen.',
    'Reference Time:': 'Referenzzeit:',
    'Reference time controls': 'Referenzzeit einstellen',
    'Decrease reference time': 'Referenzzeit verringern',
    'Increase reference time': 'Referenzzeit erhöhen',
    'With a lower sensitivity, the Respooler only reacts to longer interruptions at the filament sensor.':
      'Bei geringerer Empfindlichkeit reagiert der Respooler erst auf längere Unterbrechungen am Filament Sensor.',
    'Sensor Sensitivity:': 'Sensor Empfindlichkeit:',
    'Power Loss Recovery': 'Stromausfall Wiederherstellung',
    'If the power fails while respooling, the progress is kept.':
      'Fällt beim Umspulen der Strom aus, bleibt der Fortschritt erhalten.',
    'If the power fails while respooling, the progress and servo position are kept.':
      'Fällt beim Umspulen der Strom aus, bleiben Fortschritt und Servoposition erhalten.',

    // Wi-Fi modal
    'Update and Wi‑Fi': 'Update und WLAN',
    'Close': 'Schließen',
    'Create Wi‑Fi Connection': 'WLAN-Verbindung herstellen',
    'To establish a Wi-Fi connection, scan for available networks and enter the password. Only works with 2.4 GHz networks.':
      'Für die WLAN-Verbindung hier nach verfügbaren Netzwerken suchen und das Passwort eingeben. Funktioniert nur mit 2,4 GHz Netzwerken.',
    'Network:': 'Netzwerk:',
    'Select (0)': 'Auswählen (0)',
    'Select ({count})': 'Auswählen ({count})',
    'Scan': 'Suchen',
    'Password:': 'Passwort:',
    'Wi-Fi password': 'WLAN-Passwort',
    'Scanning...': 'Suche läuft…',
    'Ready for connection': 'Bereit für Verbindung',
    'Connecting...': 'Verbinde…',
    'Connected successfully!': 'Erfolgreich verbunden!',
    'Connection failed!': 'Verbindung fehlgeschlagen!',
    'Connected to "{ssid}"': 'Verbunden mit „{ssid}“',

    // OTA success modal
    'Update successful': 'Update erfolgreich',
    'Update successful!': 'Update erfolgreich!',
    'Reconnect Respooler': 'Respooler erneut verbinden',

    // Variant modal
    'Respooler variant': 'Respooler Variante',
    'Select Respooler Variant': 'Variante wählen',
    'Your Board reported an unknown Respooler variant. Please select the correct one and press Save.':
      'Dein Board hat eine unbekannte Respooler Variante gemeldet. Wähle die richtige aus und klicke auf Speichern.',
    'Select the Respooler variant that this Board is connected to.':
      'Wähle die Respooler Variante, an die dieses Board angeschlossen ist.',
    'Save': 'Speichern',

    // Servo calibration modal
    'Servo calibration': 'Servo Kalibrierung',
    'Calibrate End Positions': 'Endpositionen kalibrieren',
    'Adjust the left and right end stops so that the filament guide just touches the sides.':
      'Stelle die Endanschläge links und rechts so ein, dass die Filamentführung gerade so die Seiten berührt.',
    'Decrease angle': 'Winkel verringern',
    'Increase angle': 'Winkel erhöhen',
    'Angle: –°': 'Winkel: –°',
    'Angle: {angle}°': 'Winkel: {angle}°',
    'Calibration side': 'Kalibrierungsseite',
    'Left Side': 'Linke Seite',
    'Right Side': 'Rechte Seite',

    // Errors
    'Web Bluetooth is not supported.': 'Web Bluetooth wird nicht unterstützt.',
  };

  function detectLang() {
    try {
      const forced = new URLSearchParams(location.search).get('lang');
      if (forced === 'de' || forced === 'en') return forced;
    } catch (_) {}
    const primary =
      (Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages[0]
        : navigator.language) || '';
    return /^de(-|$)/i.test(String(primary)) ? 'de' : 'en';
  }

  const lang = detectLang();
  const dict = lang === 'de' ? DE : {};

  function t(text, vars) {
    let s = Object.prototype.hasOwnProperty.call(dict, text) ? dict[text] : text;
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
    }
    return s;
  }

  // Decimal numbers in the page language (1.75 -> 1,75 in German).
  function num(value, digits) {
    const s = Number(value).toFixed(digits);
    return lang === 'de' ? s.replace('.', ',') : s;
  }

  // Translates the static texts of the page. Leading/trailing whitespace of text
  // nodes is kept, so texts next to checkboxes and icons stay spaced as before.
  function translatePage(root) {
    if (lang === 'en') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const raw = node.nodeValue;
      const key = raw.trim();
      if (!key || !Object.prototype.hasOwnProperty.call(dict, key)) continue;
      const start = raw.indexOf(key);
      node.nodeValue = raw.slice(0, start) + dict[key] + raw.slice(start + key.length);
    }
    for (const attr of ['aria-label', 'alt', 'placeholder']) {
      root.querySelectorAll('[' + attr + ']').forEach((el) => {
        const v = el.getAttribute(attr);
        if (Object.prototype.hasOwnProperty.call(dict, v)) el.setAttribute(attr, dict[v]);
      });
    }
  }

  document.documentElement.lang = lang;
  window.i18n = { lang, t, num };
  window.t = t;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => translatePage(document.body));
  } else {
    translatePage(document.body);
  }
})();
