RetailSPORTS Mockup
===================

Panoramica
----------
RetailSPORTS e un mockup di sito e-commerce dedicato alla vendita di articoli sportivi. Il progetto mostra un flusso completo per la scoperta delle categorie, la consultazione dei prodotti 
e la gestione dell'area utente, con un design responsive ottimizzato per desktop e mobile.

Funzionalita principali
-----------------------
- Navigazione coerente tra home, categorie, catalogo prodotti e servizi offerti.
- Schede prodotto con filtri (categoria, valutazione, fascia prezzo) e messaggi di stato predisposti per l'integrazione futura con JavaScript.
- Sezioni istituzionali per raccontare storia, missione, termini legali e politiche di privacy.
- Pagine dedicate a registrazione, login e profilo utente pronte per essere collegate a un backend.
- Call to action verso consulenze, newsletter e community RetailSPORTS.

Mappa delle pagine
------------------
- `index.html`: landing page con overview del brand e collegamenti rapidi alle sezioni principali.
- `categorie.html`: carrellata di discipline sportive con descrizioni e suggerimenti di utilizzo.
- `prodotti.html`: griglia prodotti con filtri dinamici (segnalati da attributi `data-*`).
- `servizi.html`: panoramica su servizi post-vendita, newsletter e testimonianze clienti.
- `chi-siamo.html`: storia, valori e competenze del team RetailSPORTS.
- `faq.html`: risposte ai dubbi piu comuni su ordini, spedizioni e resi.
- `contatti.html`: recapiti aziendali, form di contatto e informazioni logistiche.
- `login.html`, `register.html`, `utente.html`: mockup delle esperienze di autenticazione e area personale.
- `privacy.html`, `termini.html`: documentazione legale di riferimento.
- `categorie.html#...`, `servizi.html#servizi`, `servizi.html#testimonianze`: ancora interne per navigazione rapida.

Struttura del progetto
----------------------
- `style.css`: foglio di stile unico che gestisce tipografia, layout e componenti.
- `assets/`: directory predisposta per immagini locali (le pagine attualmente usano fonti esterne).
- `Demo/DemoMockup.mov`: registrazione video della navigazione tra le principali pagine.

Come visualizzare il mockup
---------------------------
1. Clona o scarica il repository in locale.
2. Apri il file `index.html` con un browser moderno (Chrome, Edge, Firefox, Safari).
3. Utilizza la barra di navigazione per esplorare le pagine; i collegamenti funzionano anche offline perche il progetto e interamente statico.
4. Per un'esperienza fluida durante lo sviluppo, puoi usare un'estensione come Live Server (VS Code) o un semplice server HTTP (`python -m http.server`) avviato nella radice del progetto.

Personalizzazioni suggerite
---------------------------
- Integrare un layer JavaScript per rendere attivi i filtri del catalogo e le call to action.
- Sostituire le immagini remote con asset locali ottimizzati dentro la cartella `assets/`.
- Collegare le pagine di login, registrazione e profilo utente a una API reale o mock di backend.
- Aggiungere test di accessibilita (es. con Lighthouse) per misurare contrasto, semantica e performance.

Prospettive Future
------------------
- Collegare/Creare progetto Backend in JavaEE 
- Persistenza dati in MySQL

Crediti
-------
Mockup ideato e curato da Francesco Chifari come demo RetailSPORTS | Academy Java GiGroup - iTConsulting
