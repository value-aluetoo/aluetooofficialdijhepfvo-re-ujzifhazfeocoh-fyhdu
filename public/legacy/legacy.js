const SUPABASE_URL = "https://zhvigqisuhycinaszuht.supabase.co";
    const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_rdEbFfgX3vYBUORwJDDO-A_1WsOfl18";
    const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
    let authSession = null;
    const serverQuota = {};
// ⚠️ 
    const GOOGLE_CLIENT_ID = "619367591618-qa36e2ibh8e3f0gv0eknkhhfro4a6g9n.apps.googleusercontent.com";

    const modelsConfig = {
      "fast-lite": { name: "Oxygen", apiName: "openai/gpt-oss-20b", limit: 20, pill: "Oxygen" },
      "super-fast": { name: "Argon", apiName: "qwen/qwen3.8-27b", limit: 10, pill: "Argon" },
      "pro": { name: "Calcite", apiName: "openai/gpt-oss-120b", limit: 5, pill: "Calcite" }
    };
    let selectedModelKey = "fast-lite";
    let currentUser = null;
    let conversationHistory = [];
    let currentAttachedFile = null;
    let currentActiveChatId = null;
    let currentActiveChatPinned = false;
    let conversationsRealtimeChannel = null;
    let banStatusRealtimeChannel = null;
    let currentLang = localStorage.getItem("alu_lang") || "fr";
    let accountSecurityFlow = null;
    let accountVerifiedForAction = false;
    let accountVerifiedNonce = null;

    const translations = {
      fr: {
        authTitleLogin: "Connexion à Aluetoo",
        authTitleSignup: "Créer un compte Aluetoo",
        labelFirstname: "Prénom",
        labelEmail: "Adresse e-mail",
        labelPassword: "Mot de passe",
        placeholderFirstname: "Votre prénom",
        placeholderEmail: "nom@exemple.com",
        btnLogin: "Se connecter",
        btnSignup: "S'inscrire",
        toggleTextNoAccount: "Pas encore de compte ?",
        toggleTextHasAccount: "Déjà un compte ?",
        toggleBtnCreate: "Créer un compte",
        toggleBtnLogin: "Se connecter",
        or: "ou",
        newChat: "Nouvelle conversation",
        searchHistory: "Rechercher une discussion...",
        modeCode: "Mode Code",
        last: "Le dernier",
        noConversation: "Aucune conversation",
        activity: "Événements",
        eventPopupTitle: "Événements",
        eventEmpty: "Aucun événement pour le moment.",
        eventLoadError: "Impossible de charger les événements. Veuillez réessayer dans un instant.",
        eventStarts: "Commence le",
        eventEnds: "Se termine le",
        eventNoDetails: "Aucun détail supplémentaire.",
        locDesc: "En fonction de votre lieu de résidence",
        updateLocation: "Mettre à jour l'emplacement",
        settingsTitle: "Paramètres",
        upgrade: "Passez à une formule supérieure",
        welcome: "Avez-vous de nouvelles idées ?",
        welcomeWithName: "Avez-vous de nouvelles idées {name} ?",
        askAluetoo: "Demandez à Aluetoo",
        limitReached: "Limite de messages atteinte. Changez de modèle.",
        langSection: "Langue",
        accentSection: "Couleur d'accentuation",
        bonusTitle: "Message Bonus Quotidien",
        bonusDesc: "Voici le code secret d'aujourd'hui. Entrez-le ci-dessous pour obtenir +1 message bonus sur Oxygen !",
        bonusPlaceholder: "Recopiez le code ici",
        close: "Fermer",
        activateBonus: "Activer mon bonus",
        wrongPassword: "Mot de passe incorrect.",
        activitySoon: "Activité bientôt disponible !",
        wrongCode: "Code incorrect.",
        alreadyClaimed: "Déjà récupéré aujourd'hui !",
        bonusGranted: "Bonus accordé !",
        confirmDelete: "Voulez-vous supprimer cette discussion ?",
        enterLocation: "Entrez votre pays ou localisation :",
        connectionError: "Erreur de connexion en direct.",
        googleError: "Erreur lors de la connexion Google."
      },
      pl: {
        authTitleLogin: "Logowanie do Aluetoo",
        authTitleSignup: "Utwórz konto Aluetoo",
        labelFirstname: "Imię",
        labelEmail: "Adres e-mail",
        labelPassword: "Hasło",
        placeholderFirstname: "Imię",
        placeholderEmail: "nazwa@przyklad.com",
        btnLogin: "Zaloguj się",
        btnSignup: "Zarejestruj się",
        toggleTextNoAccount: "Nie mają Państwo jeszcze konta?",
        toggleTextHasAccount: "Czy mają już Państwo konto?",
        toggleBtnCreate: "Utwórz konto",
        toggleBtnLogin: "Zaloguj się",
        or: "lub",
        newChat: "Nowa rozmowa",
        searchHistory: "Szukaj rozmowy...",
        modeCode: "Tryb kodu",
        last: "Ostatnie",
        noConversation: "Brak rozmów",
        activity: "Wydarzenia",
        eventPopupTitle: "Wydarzenia",
        eventEmpty: "Obecnie brak wydarzeń.",
        eventLoadError: "Nie można załadować wydarzeń. Proszę spróbować ponownie za chwilę.",
        eventStarts: "Rozpoczyna się",
        eventEnds: "Kończy się",
        eventNoDetails: "Brak dodatkowych informacji.",
        locDesc: "Na podstawie Państwa lokalizacji",
        updateLocation: "Zaktualizuj lokalizację",
        settingsTitle: "Ustawienia",
        upgrade: "Przejdź na wyższy plan",
        welcome: "Czy mają Państwo nowe pomysły?",
        welcomeWithName: "Czy mają Państwo nowe pomysły, {name}?",
        askAluetoo: "Zapytaj Aluetoo",
        limitReached: "Osiągnięto limit wiadomości. Zmień model.",
        langSection: "Język",
        accentSection: "Kolor akcentu",
        bonusTitle: "Codzienny bonus wiadomości",
        bonusDesc: "Oto dzisiejszy tajny kod. Proszę wpisać go poniżej, aby otrzymać +1 wiadomość bonusową na Oxygen!",
        bonusPlaceholder: "Wpisz kod tutaj",
        close: "Zamknij",
        activateBonus: "Aktywuj bonus",
        wrongPassword: "Nieprawidłowe hasło.",
        activitySoon: "Aktywność wkrótce dostępna!",
        wrongCode: "Nieprawidłowy kod.",
        alreadyClaimed: "Już odebrano dzisiaj!",
        bonusGranted: "Bonus przyznany!",
        confirmDelete: "Czy chcesz usunąć tę rozmowę?",
        enterLocation: "Proszę podać kraj lub lokalizację:",
        connectionError: "Błąd połączenia na żywo.",
        googleError: "Błąd logowania Google."
      }
    };

    const extraTranslations={"en":{"accountSection":"Account","accountDescription":"Your account information and security","accountName":"Name","accountEmail":"Email address","googleStatus":"Google","disconnectGoogle":"Disconnect Google","changePassword":"Change password","logout":"Log out","deleteAccount":"Permanently delete account","accountHelp":"A verification code will be sent to your account email for sensitive actions.","languageDescription":"Choose the app language","colorDescription":"Customize the interface colors","connected":"Connected","notConnected":"Not connected","langSection":"Language","accentSection":"Accent color","settingsTitle":"Settings","newChat":"New chat","searchHistory":"Search conversations...","modeCode":"Code mode","noConversation":"No conversations","activity":"Events","updateLocation":"Update location","askAluetoo":"Ask Aluetoo","close":"Close","colorWhite":"White","colorRed":"Red","colorGreen":"Green","colorBlue":"Blue","colorMauve":"Mauve","colorPink":"Pink","colorTurquoise":"Turquoise","colorOrange":"Orange"},"nl":{"accountSection":"Account","accountDescription":"Accountgegevens en beveiliging","accountName":"Naam","accountEmail":"E-mailadres","googleStatus":"Google","disconnectGoogle":"Google ontkoppelen","changePassword":"Wachtwoord wijzigen","logout":"Uitloggen","deleteAccount":"Account definitief verwijderen","accountHelp":"Voor gevoelige acties wordt een verificatiecode naar uw e-mailadres gestuurd.","languageDescription":"Kies de taal van de app","colorDescription":"Pas de interfacekleuren aan","connected":"Verbonden","notConnected":"Niet verbonden","langSection":"Taal","accentSection":"Accentkleur","settingsTitle":"Instellingen","newChat":"Nieuw gesprek","searchHistory":"Gesprekken zoeken...","modeCode":"Codemodus","noConversation":"Geen gesprekken","activity":"Evenementen","updateLocation":"Locatie bijwerken","askAluetoo":"Vraag het aan Aluetoo","close":"Sluiten","colorWhite":"Wit","colorRed":"Rood","colorGreen":"Groen","colorBlue":"Blauw","colorMauve":"Paars","colorPink":"Roze","colorTurquoise":"Turquoise","colorOrange":"Oranje"},"de":{"accountSection":"Konto","accountDescription":"Kontoinformationen und Sicherheit","accountName":"Name","accountEmail":"E-Mail-Adresse","googleStatus":"Google","disconnectGoogle":"Google trennen","changePassword":"Passwort ändern","logout":"Abmelden","deleteAccount":"Konto dauerhaft löschen","accountHelp":"Bei sensiblen Aktionen wird ein Bestätigungscode an Ihre Konto-E-Mail-Adresse gesendet.","languageDescription":"App-Sprache auswählen","colorDescription":"Passen Sie die Farben der Oberfläche an","connected":"Verbunden","notConnected":"Nicht verbunden","langSection":"Sprache","accentSection":"Akzentfarbe","settingsTitle":"Einstellungen","newChat":"Neuer Chat","searchHistory":"Unterhaltungen suchen...","modeCode":"Code-Modus","noConversation":"Keine Unterhaltungen","activity":"Ereignisse","updateLocation":"Standort aktualisieren","askAluetoo":"Frage Aluetoo","close":"Schließen","colorWhite":"Weiß","colorRed":"Rot","colorGreen":"Grün","colorBlue":"Blau","colorMauve":"Lila","colorPink":"Rosa","colorTurquoise":"Türkis","colorOrange":"Orange"},"es":{"accountSection":"Cuenta","accountDescription":"Información y seguridad de su cuenta","accountName":"Nombre","accountEmail":"Correo electrónico","googleStatus":"Google","disconnectGoogle":"Desconectar Google","changePassword":"Cambiar contraseña","logout":"Cerrar sesión","deleteAccount":"Eliminar cuenta permanentemente","accountHelp":"Para las acciones sensibles se enviará un código de verificación al correo de su cuenta.","languageDescription":"Elija el idioma de la aplicación","colorDescription":"Personalice los colores de la interfaz","connected":"Conectado","notConnected":"No conectado","langSection":"Idioma","accentSection":"Color de acento","settingsTitle":"Ajustes","newChat":"Nuevo chat","searchHistory":"Buscar conversaciones...","modeCode":"Modo código","noConversation":"No hay conversaciones","activity":"Eventos","updateLocation":"Actualizar ubicación","askAluetoo":"Pregunta a Aluetoo","close":"Cerrar","colorWhite":"Blanco","colorRed":"Rojo","colorGreen":"Verde","colorBlue":"Azul","colorMauve":"Malva","colorPink":"Rosa","colorTurquoise":"Turquesa","colorOrange":"Naranja"},"it":{"accountSection":"Account","accountDescription":"Informazioni e sicurezza del Suo account","accountName":"Nome","accountEmail":"Indirizzo e-mail","googleStatus":"Google","disconnectGoogle":"Disconnetti Google","changePassword":"Cambia password","logout":"Esci","deleteAccount":"Elimina definitivamente l’account","accountHelp":"Per le operazioni sensibili verrà inviato un codice di verifica all’indirizzo e-mail del Suo account.","languageDescription":"Scelga la lingua dell’app","colorDescription":"Personalizzi i colori dell’interfaccia","connected":"Connesso","notConnected":"Non connesso","langSection":"Lingua","accentSection":"Colore di accento","settingsTitle":"Impostazioni","newChat":"Nuova chat","searchHistory":"Cerca conversazioni...","modeCode":"Modalità codice","noConversation":"Nessuna conversazione","activity":"Eventi","updateLocation":"Aggiorna posizione","askAluetoo":"Chiedi ad Aluetoo","close":"Chiudi","colorWhite":"Bianco","colorRed":"Rosso","colorGreen":"Verde","colorBlue":"Blu","colorMauve":"Malva","colorPink":"Rosa","colorTurquoise":"Turchese","colorOrange":"Arancione"}};
    Object.assign(extraTranslations.en,{last:"Recent",eventPopupTitle:"Events",eventEmpty:"No events right now.",eventLoadError:"Unable to load events. Try again shortly.",eventStarts:"Starts",eventEnds:"Ends",eventNoDetails:"No additional details.",locDesc:"Based on your location",upgrade:"Upgrade your plan",welcome:"Have you got new ideas?",welcomeWithName:"Have you got new ideas {name}?",limitReached:"Message limit reached. Change model.",bonusTitle:"Daily bonus message",bonusDesc:"Enter today's secret code below to get +1 bonus message on Oxygen!",bonusPlaceholder:"Enter the code",activateBonus:"Activate bonus",wrongPassword:"Incorrect password.",activitySoon:"Activity coming soon!",wrongCode:"Incorrect code.",alreadyClaimed:"Already claimed today!",bonusGranted:"Bonus granted!",confirmDelete:"Delete this conversation?",enterLocation:"Enter your country or location:",toggleTextNoAccount:"Don't have an account?",toggleTextHasAccount:"Already have an account?",toggleBtnCreate:"Create account",toggleBtnLogin:"Sign in",btnLogin:"Sign in",btnSignup:"Sign up",labelFirstname:"First name",labelPassword:"Password",placeholderFirstname:"Your first name",placeholderEmail:"name@example.com",authTitleLogin:"Sign in to Aluetoo",authTitleSignup:"Create an Aluetoo account",or:"or"});
    Object.assign(extraTranslations.nl,{last:"Recent",eventPopupTitle:"Evenementen",eventEmpty:"Momenteel geen evenementen.",eventLoadError:"Evenementen laden lukt niet. Probeer het later opnieuw.",eventStarts:"Begint",eventEnds:"Eindigt",eventNoDetails:"Geen extra details.",locDesc:"Op basis van uw locatie",upgrade:"Upgrade uw abonnement",welcome:"Heeft u nieuwe ideeën?",welcomeWithName:"Heeft u nieuwe ideeën, {name}?",limitReached:"Berichtlimiet bereikt. Wijzig het model.",bonusTitle:"Dagelijks bonusbericht",bonusDesc:"Voer de geheime code van vandaag in voor +1 bonusbericht op Oxygen!",bonusPlaceholder:"Voer de code in",activateBonus:"Bonus activeren",wrongPassword:"Onjuist wachtwoord.",activitySoon:"Activiteit binnenkort beschikbaar!",wrongCode:"Onjuiste code.",alreadyClaimed:"Vandaag al opgeëist!",bonusGranted:"Bonus toegekend!",confirmDelete:"Dit gesprek verwijderen?",enterLocation:"Voer uw land of locatie in:",toggleTextNoAccount:"Nog geen account?",toggleTextHasAccount:"Heeft u al een account?",toggleBtnCreate:"Account maken",toggleBtnLogin:"Inloggen",btnLogin:"Inloggen",btnSignup:"Registreren",labelFirstname:"Voornaam",labelPassword:"Wachtwoord",placeholderFirstname:"Uw voornaam",placeholderEmail:"naam@voorbeeld.nl",authTitleLogin:"Inloggen bij Aluetoo",authTitleSignup:"Aluetoo-account maken",or:"of"});
    Object.assign(extraTranslations.de,{last:"Zuletzt",eventPopupTitle:"Ereignisse",eventEmpty:"Zurzeit keine Ereignisse.",eventLoadError:"Ereignisse konnten nicht geladen werden. Bitte versuchen Sie es später erneut.",eventStarts:"Beginnt",eventEnds:"Endet",eventNoDetails:"Keine weiteren Details.",locDesc:"Basierend auf Ihrem Standort",upgrade:"Tarif upgraden",welcome:"Haben Sie neue Ideen?",welcomeWithName:"Haben Sie neue Ideen, {name}?",limitReached:"Nachrichtenlimit erreicht. Modell wechseln.",bonusTitle:"Tägliche Bonusnachricht",bonusDesc:"Geben Sie den heutigen Geheimcode ein und erhalten Sie +1 Bonusnachricht für Oxygen!",bonusPlaceholder:"Code eingeben",activateBonus:"Bonus aktivieren",wrongPassword:"Falsches Passwort.",activitySoon:"Aktivität bald verfügbar!",wrongCode:"Falscher Code.",alreadyClaimed:"Heute bereits eingelöst!",bonusGranted:"Bonus gewährt!",confirmDelete:"Dieses Gespräch löschen?",enterLocation:"Bitte geben Sie Ihr Land oder Ihren Standort ein:",toggleTextNoAccount:"Noch kein Konto?",toggleTextHasAccount:"Haben Sie bereits ein Konto?",toggleBtnCreate:"Konto erstellen",toggleBtnLogin:"Anmelden",btnLogin:"Anmelden",btnSignup:"Registrieren",labelFirstname:"Vorname",labelPassword:"Passwort",placeholderFirstname:"Ihr Vorname",placeholderEmail:"name@beispiel.de",authTitleLogin:"Bei Aluetoo anmelden",authTitleSignup:"Aluetoo-Konto erstellen",or:"oder"});
    Object.assign(extraTranslations.es,{last:"Recientes",eventPopupTitle:"Eventos",eventEmpty:"No hay eventos por ahora.",eventLoadError:"No se pudieron cargar los eventos. Inténtelo de nuevo.",eventStarts:"Empieza",eventEnds:"Termina",eventNoDetails:"No hay más detalles.",locDesc:"Según su ubicación",upgrade:"Mejorar su plan",welcome:"¿Tiene nuevas ideas?",welcomeWithName:"¿Tiene nuevas ideas, {name}?",limitReached:"Límite de mensajes alcanzado. Cambie de modelo.",bonusTitle:"Mensaje extra diario",bonusDesc:"Introduzca el código secreto de hoy para obtener +1 mensaje extra en Oxygen.",bonusPlaceholder:"Introduzca el código",activateBonus:"Activar bonus",wrongPassword:"Contraseña incorrecta.",activitySoon:"¡Actividad próximamente!",wrongCode:"Código incorrecto.",alreadyClaimed:"¡Ya lo has reclamado hoy!",bonusGranted:"¡Bonus concedido!",confirmDelete:"¿Eliminar esta conversación?",enterLocation:"Introduzca su país o ubicación:",toggleTextNoAccount:"¿Aún no tienes cuenta?",toggleTextHasAccount:"¿Ya tiene una cuenta?",toggleBtnCreate:"Crear cuenta",toggleBtnLogin:"Iniciar sesión",btnLogin:"Iniciar sesión",btnSignup:"Registrarse",labelFirstname:"Nombre",labelPassword:"Contraseña",placeholderFirstname:"Su nombre",placeholderEmail:"nombre@ejemplo.com",authTitleLogin:"Iniciar sesión en Aluetoo",authTitleSignup:"Crear una cuenta de Aluetoo",or:"o"});
    Object.assign(extraTranslations.it,{last:"Recenti",eventPopupTitle:"Eventi",eventEmpty:"Nessun evento al momento.",eventLoadError:"Impossibile caricare gli eventi. Riprovi più tardi.",eventStarts:"Inizia",eventEnds:"Termina",eventNoDetails:"Nessun altro dettaglio.",locDesc:"In base alla Sua posizione",upgrade:"Passi a un piano superiore",welcome:"Ha nuove idee?",welcomeWithName:"Ha nuove idee, {name}?",limitReached:"Limite di messaggi raggiunto. Cambi modello.",bonusTitle:"Messaggio bonus giornaliero",bonusDesc:"Inserisca il codice segreto di oggi per ottenere +1 messaggio bonus su Oxygen!",bonusPlaceholder:"Inserisca il codice",activateBonus:"Attiva bonus",wrongPassword:"Password non corretta.",activitySoon:"Attività disponibile a breve!",wrongCode:"Codice non corretto.",alreadyClaimed:"Già richiesto oggi!",bonusGranted:"Bonus assegnato!",confirmDelete:"Eliminare questa conversazione?",enterLocation:"Inserisca il Suo paese o la Sua posizione:",toggleTextNoAccount:"Non ha ancora un account?",toggleTextHasAccount:"Ha già un account?",toggleBtnCreate:"Crea account",toggleBtnLogin:"Accedi",btnLogin:"Accedi",btnSignup:"Registrati",labelFirstname:"Nome",labelPassword:"Password",placeholderFirstname:"Il Suo nome",placeholderEmail:"nome@esempio.it",authTitleLogin:"Accedi ad Aluetoo",authTitleSignup:"Crea un account Aluetoo",or:"o"});
    Object.entries(extraTranslations).forEach(([lang, values]) => { translations[lang] = { ...translations.fr, ...values }; });
    translations.fr = {...translations.fr,appearanceSection:"Apparence",accountSection:"Compte",accountDescription:"Informations et sécurité de votre compte",accountName:"Nom",accountEmail:"Adresse e-mail",googleStatus:"Google",disconnectGoogle:"Déconnecter Google",changePassword:"Changer mon mot de passe",logout:"Se déconnecter",deleteAccount:"Supprimer définitivement mon compte",accountHelp:"Un code de vérification sera envoyé par e-mail pour les opérations sensibles.",languageDescription:"Choisissez la langue de l’application",colorDescription:"Personnalisez les couleurs de l’interface",connected:"Connecté",notConnected:"Non connecté",colorWhite:"Blanc",colorRed:"Rouge",colorGreen:"Vert",colorBlue:"Bleu",colorMauve:"Mauve",colorPink:"Rose",colorTurquoise:"Turquoise",colorOrange:"Orange"};
    translations.pl = {...translations.pl,accountSection:"Konto",accountDescription:"Informacje o koncie i zabezpieczenia",accountName:"Imię",accountEmail:"Adres e-mail",googleStatus:"Google",disconnectGoogle:"Odłącz Google",changePassword:"Zmień hasło",logout:"Wyloguj się",deleteAccount:"Trwale usuń konto",accountHelp:"Kod weryfikacyjny zostanie wysłany na adres e-mail konta.",languageDescription:"Wybierz język aplikacji",colorDescription:"Dostosuj kolory interfejsu",connected:"Połączono",notConnected:"Nie połączono",colorWhite:"Biały",colorRed:"Czerwony",colorGreen:"Zielony",colorBlue:"Niebieski",colorMauve:"Fioletowy",colorPink:"Różowy",colorTurquoise:"Turkusowy",colorOrange:"Pomarańczowy"};
    function t(key) {
      return translations[currentLang][key] || translations.fr[key] || key;
    }

    function applyLanguage(lang) {
      currentLang = lang;
      localStorage.setItem("alu_lang", lang);
      document.documentElement.lang = lang;

      const isSignUp = !document.getElementById("firstname-field").classList.contains("hidden");
      document.getElementById("auth-title").innerText = isSignUp ? t("authTitleSignup") : t("authTitleLogin");
      document.getElementById("label-firstname").innerText = t("labelFirstname");
      document.getElementById("label-email").innerText = t("labelEmail");
      document.getElementById("label-password").innerText = t("labelPassword");
      document.getElementById("auth-firstname").placeholder = t("placeholderFirstname");
      document.getElementById("auth-email").placeholder = t("placeholderEmail");
      document.getElementById("auth-submit-btn").innerText = isSignUp ? t("btnSignup") : t("btnLogin");
      document.getElementById("auth-toggle-text").innerText = isSignUp ? t("toggleTextHasAccount") : t("toggleTextNoAccount");
      document.getElementById("auth-toggle-btn").innerText = isSignUp ? t("toggleBtnLogin") : t("toggleBtnCreate");
      document.getElementById("txt-or").innerText = t("or");

      document.querySelectorAll("[data-lang]").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === lang));

      document.getElementById("txt-new-chat").innerText = t("newChat");
      document.getElementById("search-history").placeholder = t("searchHistory");
      document.getElementById("txt-mode-code").innerText = t("modeCode");
      document.getElementById("txt-last").innerText = t("last");
      const emptyEl = document.getElementById("txt-no-conv");
      if (emptyEl) emptyEl.innerText = t("noConversation");
      document.getElementById("txt-activity").innerText = t("activity");
      document.getElementById("txt-loc-desc").innerText = t("locDesc");
      document.getElementById("update-location-btn").innerText = t("updateLocation");
      document.getElementById("txt-settings-title").innerText = t("settingsTitle");
      document.getElementById("txt-upgrade").innerText = t("upgrade");
      document.getElementById("txt-lang-section").innerText = t("langSection");
      document.getElementById("txt-accent-section").innerText = t("accentSection");
      const settingLabels={"txt-account-section":"accountSection","txt-account-description":"accountDescription","txt-account-name-label":"accountName","txt-account-email-label":"accountEmail","txt-google-status-label":"googleStatus","txt-disconnect-google":"disconnectGoogle","txt-change-password":"changePassword","txt-settings-logout":"logout","txt-delete-account":"deleteAccount","txt-account-help":"accountHelp","txt-language-description":"languageDescription","txt-color-description":"colorDescription"};
      Object.entries(settingLabels).forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.textContent=t(key);});
      document.querySelectorAll(".alu-color-swatch").forEach(btn=>{const key="color"+btn.dataset.color[0].toUpperCase()+btn.dataset.color.slice(1);const name=t(key);btn.title=name;const label=btn.querySelector("span");if(label)label.textContent=name;});

      if (currentUser) {
        document.getElementById("welcome-text").innerText = t("welcomeWithName").replace("{name}", currentUser.firstname.toUpperCase());
      } else {
        document.getElementById("welcome-text").innerText = t("welcome");
      }

      const input = document.getElementById("chat-input");
      if (!input.disabled) input.placeholder = t("askAluetoo");

      document.getElementById("txt-bonus-title").innerText = t("bonusTitle");
      document.getElementById("txt-bonus-desc").innerText = t("bonusDesc");
      document.getElementById("bonus-code-input").placeholder = t("bonusPlaceholder");
      document.getElementById("close-bonus-modal").innerText = t("close");
      document.getElementById("submit-bonus-btn").innerText = t("activateBonus");

      document.getElementById("settings-btn").title = t("settingsTitle");
      document.getElementById("logout-btn").title = currentLang === "pl" ? "Wyloguj się" : "Se déconnecter";
    }

    function updateLimitCountersDisplay() {
      ["fast-lite", "super-fast", "pro"].forEach((key) => {
        const q = serverQuota[key];
        const remaining = q ? Math.max(0, q.limit - q.used) : modelsConfig[key].limit;
        const bonus = key === "fast-lite" && q ? q.bonus : 0;
        document.getElementById("count-" + key).innerText =
          `(${remaining + bonus}/${modelsConfig[key].limit}${bonus ? " + " + bonus + " bonus" : ""})`;
      });
    }
    function checkGlobalLimits() {
      const input = document.getElementById("chat-input");
      const composer = document.getElementById("composer-box");
      input.disabled = false;
      input.placeholder = t("askAluetoo");
      composer.style.opacity = "1";
      updateLimitCountersDisplay();
    }
    function switchModel(key) {
      selectedModelKey = key;
      document.getElementById("input-model-indicator").innerText = modelsConfig[key].pill;
      checkGlobalLimits();
    }

    // ========== SUPABASE AUTH ==========
    let googleSignInNonce = null;

    async function createGoogleSignInNonce() {
      const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))));
      const encodedNonce = new TextEncoder().encode(nonce);
      const hashBuffer = await crypto.subtle.digest("SHA-256", encodedNonce);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashedNonce = hashArray.map(byte => byte.toString(16).padStart(2, "0")).join("");
      return { nonce, hashedNonce };
    }

    async function handleGoogleCredentialResponse(response) {
      try {
        if (!response?.credential || !googleSignInNonce) {
          throw new Error("Google n’a pas renvoyé de jeton de connexion valide. Veuillez réessayer.");
        }
        const { data, error } = await supabaseClient.auth.signInWithIdToken({
          provider: "google",
          token: response.credential,
          nonce: googleSignInNonce
        });
        if (error) throw error;
        authSession = data.session;
        currentUser = {
          id: data.user.id,
          firstname: data.user.user_metadata?.display_name || data.user.user_metadata?.full_name || data.user.email.split("@")[0],
          email: data.user.email,
          picture: data.user.user_metadata?.avatar_url || null
        };
        startApp();
      } catch (err) {
        console.error("Erreur Google Sign-In :", err);
        alert(err.message || t("googleError"));
      }
    }

    async function initGoogleSignIn() {
      if (typeof google === "undefined" || !google.accounts) {
        setTimeout(initGoogleSignIn, 400);
        return;
      }
      const buttonContainer = document.getElementById("google-btn-container");
      if (!buttonContainer) return;
      try {
        const nonceData = await createGoogleSignInNonce();
        googleSignInNonce = nonceData.nonce;
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleCredentialResponse,
          nonce: nonceData.hashedNonce,
          use_fedcm_for_prompt: true,
          auto_select: false,
          cancel_on_tap_outside: true
        });
        buttonContainer.innerHTML = "";
        google.accounts.id.renderButton(
          buttonContainer,
          {
            type: "standard",
            theme: "filled_black",
            size: "large",
            text: "signin_with",
            shape: "pill",
            logo_alignment: "left",
            width: 320
          }
        );
      } catch (err) {
        console.error("Initialisation Google impossible :", err);
        alert(t("googleError"));
      }
    }


    function openAccountSecurityModal(flow) {
      accountSecurityFlow = flow;
      accountVerifiedForAction = false;
      accountVerifiedNonce = null;
      const modal = document.getElementById("account-security-modal");
      const emailInput = document.getElementById("account-modal-email");
      emailInput.value = currentUser?.email || document.getElementById("auth-email").value.trim().toLowerCase();
      emailInput.readOnly = !!currentUser;
      document.getElementById("account-modal-code").value = "";
      document.getElementById("account-new-password").value = "";
      document.getElementById("account-confirm-password").value = "";
      document.getElementById("account-code-step").classList.add("hidden");
      document.getElementById("account-password-step").classList.add("hidden");
      document.getElementById("account-send-code-btn").classList.remove("hidden");
      document.getElementById("account-modal-title").textContent =
        flow === "recovery" ? "Réinitialiser le mot de passe" :
        flow === "delete" ? "Supprimer le compte" : "Changer le mot de passe";
      document.getElementById("account-modal-description").textContent =
        flow === "recovery" ? "Un code sera envoyé à l’adresse e-mail de votre compte." :
        flow === "delete" ? "Confirmez votre identité par e-mail avant la suppression définitive." :
        "Pour protéger votre compte, confirmez votre identité avec le code envoyé par e-mail.";
      modal.classList.remove("hidden");
    }

    async function sendAccountVerificationCode() {
      const email = document.getElementById("account-modal-email").value.trim().toLowerCase();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Saisissez une adresse e-mail valide.");
      if (accountSecurityFlow !== "recovery" && (!currentUser || email !== currentUser.email.toLowerCase())) {
        throw new Error("L’adresse e-mail doit être celle du compte connecté.");
      }
      let result;
      if (accountSecurityFlow === "recovery") {
        result = await supabaseClient.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + window.location.pathname
        });
      } else {
        result = await supabaseClient.auth.reauthenticate();
      }
      if (result?.error) throw result.error;
      document.getElementById("account-code-step").classList.remove("hidden");
      document.getElementById("account-send-code-btn").textContent = "Renvoyer le code";
      document.getElementById("account-modal-description").textContent =
        "Code envoyé si cette adresse correspond à un compte. Vérifiez aussi vos courriers indésirables.";
    }

    async function verifyAccountSecurityCode() {
      const email = document.getElementById("account-modal-email").value.trim().toLowerCase();
      const token = document.getElementById("account-modal-code").value.replace(/\D/g, "").trim();
      if (!token) throw new Error("Saisissez le code reçu par e-mail.");

      // A reauthentication code is a nonce, not a sign-in OTP: do not pass it to verifyOtp().
      if (accountSecurityFlow === "recovery") {
        const { data, error } = await supabaseClient.auth.verifyOtp({ email, token, type: "recovery" });
        if (error) throw error;
        if (data?.session) authSession = data.session;
        accountVerifiedForAction = true;
        accountVerifiedNonce = null;
      } else if (accountSecurityFlow === "delete") {
        const { data: sessionData, error: sessionError } = await supabaseClient.auth.getSession();
        if (sessionError) throw sessionError;
        if (!sessionData?.session?.access_token) throw new Error("Votre session a expiré. Reconnectez-vous avant de supprimer votre compte.");
        authSession = sessionData.session;
        const confirmed = window.confirm("Dernière confirmation : supprimer définitivement votre compte Aluetoo ? Cette action est irréversible.");
        if (!confirmed) return;
        const response = await fetch(SUPABASE_URL + "/functions/v1/aluetoo-delete-account", {
          method: "POST",
          headers: {
            "Authorization": "Bearer " + (authSession?.access_token || ""),
            "apikey": SUPABASE_PUBLISHABLE_KEY,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({})
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || "La suppression du compte a échoué.");
        localStorage.removeItem("alu_history_" + email);
        await supabaseClient.auth.signOut({ scope: "local" });
        alert("Votre compte Aluetoo a été supprimé.");
        window.location.reload();
        return;
      } else {
        // The nonce is validated by Supabase when updateUser({ password, nonce }) is called.
        accountVerifiedForAction = true;
        accountVerifiedNonce = token;
      }

      document.getElementById("account-send-code-btn").classList.add("hidden");
      document.getElementById("account-password-step").classList.remove("hidden");
      document.getElementById("account-code-step").classList.add("hidden");
      document.getElementById("account-modal-description").textContent = "Code reçu. Choisissez maintenant votre nouveau mot de passe.";
    }

    async function saveAccountNewPassword() {
      if (!accountVerifiedForAction) throw new Error("Vérifie d’abord le code reçu par e-mail.");
      const password = document.getElementById("account-new-password").value;
      const confirmation = document.getElementById("account-confirm-password").value;
      if (password.length < 8) throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
      if (password !== confirmation) throw new Error("Les deux mots de passe ne correspondent pas.");
      const attributes = { password };
      if (accountVerifiedNonce) attributes.nonce = accountVerifiedNonce;
      const { error } = await supabaseClient.auth.updateUser(attributes);
      if (error) throw error;
      accountVerifiedForAction = false;
      accountVerifiedNonce = null;
      document.getElementById("account-security-modal").classList.add("hidden");
      alert("Votre mot de passe a été modifié avec succès.");
    }

    function wireAccountSecurity() {
      const run = async (fn, button) => {
        button.disabled = true;
        try { await fn(); }
        catch (error) { alert(error.message || "Une erreur est survenue."); }
        finally { button.disabled = false; }
      };
      document.getElementById("forgot-password-btn").addEventListener("click", () => openAccountSecurityModal("recovery"));
      document.getElementById("change-password-btn").addEventListener("click", () => openAccountSecurityModal("change-password"));
      document.getElementById("delete-account-btn").addEventListener("click", () => openAccountSecurityModal("delete"));
      document.getElementById("account-send-code-btn").addEventListener("click", (e) => run(sendAccountVerificationCode, e.currentTarget));
      document.getElementById("account-verify-code-btn").addEventListener("click", (e) => run(verifyAccountSecurityCode, e.currentTarget));
      document.getElementById("account-save-password-btn").addEventListener("click", (e) => run(saveAccountNewPassword, e.currentTarget));
      document.getElementById("account-modal-cancel-btn").addEventListener("click", () => {
        document.getElementById("account-security-modal").classList.add("hidden");
      });
    }

    function setupAuth() {
      const authForm = document.getElementById("auth-form");
      const firstnameField = document.getElementById("firstname-field");
      const authButton = document.getElementById("auth-submit-btn");
      let isSignUpMode = false;

      wireAccountSecurity();

      document.querySelectorAll(".auth-lang-btn[data-lang]").forEach(btn => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang)));

      document.getElementById("auth-toggle-btn").addEventListener("click", (e) => {
        e.preventDefault();
        isSignUpMode = !isSignUpMode;
        if (isSignUpMode) firstnameField.classList.remove("hidden");
        else firstnameField.classList.add("hidden");
        document.getElementById("forgot-password-btn").classList.toggle("hidden", isSignUpMode);
        applyLanguage(currentLang);
      });

      authForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("auth-email").value.trim().toLowerCase();
        const password = document.getElementById("auth-password").value;
        authButton.disabled = true;
        try {
          let result;
          if (isSignUpMode) {
            const firstname = document.getElementById("auth-firstname").value.trim() || "Utilisateur";
            result = await supabaseClient.auth.signUp({
              email,
              password,
              options: {
                data: { display_name: firstname },
                emailRedirectTo: window.location.origin + window.location.pathname
              }
            });
          } else {
            result = await supabaseClient.auth.signInWithPassword({ email, password });
          }
          if (result.error) throw result.error;
          if (!result.data.session) {
            alert("Compte créé. Vérifiez votre boîte e-mail pour confirmer votre adresse, puis connectez-vous.");
            return;
          }
          authSession = result.data.session;
          currentUser = {
            id: result.data.user.id,
            firstname: result.data.user.user_metadata?.display_name || email.split("@")[0],
            email: result.data.user.email
          };
          startApp();
        } catch (err) {
          alert(err.message || "Connexion impossible.");
        } finally {
          authButton.disabled = false;
        }
      });

      supabaseClient.auth.getSession().then(({ data, error }) => {
        if (error || !data.session) return;
        authSession = data.session;
        currentUser = {
          id: data.session.user.id,
          firstname: data.session.user.user_metadata?.display_name || data.session.user.email.split("@")[0],
          email: data.session.user.email,
          picture: data.session.user.user_metadata?.avatar_url || null
        };
        startApp();
      });
      supabaseClient.auth.onAuthStateChange((event, session) => {
        authSession = session;
        if (event === "SIGNED_OUT") {
          currentUser = null;
          window.location.reload();
        }
      });
      initGoogleSignIn();
    }

    function showAluetooPopup(titleText, bodyText, buttons, accent = "#8b9cff") {
      return new Promise(resolve => {
        if (!document.getElementById("alu-popup-motion")) {
          const motion = document.createElement("style");
          motion.id = "alu-popup-motion";
          motion.textContent = "@keyframes aluPopupIn{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes aluPopupOut{from{opacity:1;transform:translateY(0) scale(1)}to{opacity:0;transform:translateY(8px) scale(.97)}}@keyframes aluOverlayIn{from{opacity:0}to{opacity:1}}";
          document.head.appendChild(motion);
        }
        const overlay = document.createElement("div");
        overlay.style.cssText = "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.76);display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(5px);animation:aluOverlayIn .2s ease both;";
        const panel = document.createElement("section");
        panel.style.cssText = "width:min(440px,100%);max-height:82vh;overflow:auto;background:#1d2430;border:1px solid #3c4a60;border-radius:24px;padding:24px;color:#f4f6fb;box-shadow:0 24px 90px rgba(0,0,0,.5);position:relative;animation:aluPopupIn .24s cubic-bezier(.2,.8,.2,1) both;";
        const close = document.createElement("button");
        close.type = "button"; close.textContent = "×"; close.setAttribute("aria-label","Fermer");
        close.style.cssText = "position:absolute;right:14px;top:10px;width:36px;height:36px;border:0;border-radius:50%;background:#303b4c;color:#fff;font-size:25px;cursor:pointer;";
        const title = document.createElement("h2");
        title.textContent = titleText; title.style.cssText = "font-size:20px;font-weight:700;margin:4px 42px 14px 0;color:"+accent+";";
        const body = document.createElement("p");
        body.textContent = bodyText; body.style.cssText = "white-space:pre-wrap;line-height:1.6;color:#d7deea;font-size:15px;margin:0 0 22px;";
        const actions = document.createElement("div");
        actions.style.cssText = "display:flex;flex-direction:column;gap:9px;";
        let closing = false;
        const finish = value => {
          if (closing) return; closing = true;
          panel.style.animation = "aluPopupOut .16s ease both";
          overlay.style.transition = "opacity .16s ease"; overlay.style.opacity = "0";
          setTimeout(() => { overlay.remove(); resolve(value); }, 160);
        };
        close.addEventListener("click",()=>finish("close"));
        overlay.addEventListener("click",e=>{if(e.target===overlay)finish("close");});
        buttons.forEach(item=>{
          const b=document.createElement("button");b.type="button";b.textContent=item.label;
          b.style.cssText="width:100%;padding:12px 16px;border:1px solid #46546a;border-radius:13px;background:"+(item.primary?accent:"#2b3545")+";color:"+(item.primary?"#101522":"#e8edf5")+";font-weight:600;cursor:pointer;";
          b.addEventListener("click",()=>{
            if (item.openUrl) window.open(item.openUrl, "_blank", "noopener,noreferrer");
            finish(item.value);
          });actions.appendChild(b);
        });
        panel.append(close,title,body,actions);overlay.appendChild(panel);document.body.appendChild(overlay);
      });
    }

    let banOverlayActive = false;
    async function loadBanStatus() {
      if (!currentUser?.id) return false;
      const {data,error}=await supabaseClient.from("user_controls")
        .select("is_banned,ban_reason,ban_until,ban_permanent")
        .eq("user_id",currentUser.id).maybeSingle();
      if(error) throw error;
      const permanent=!!data?.is_banned && !!data.ban_permanent;
      const until=data?.ban_until ? new Date(data.ban_until).getTime() : 0;
      if(!data?.is_banned || (!permanent && (!until || until<=Date.now()))) return false;
      if(banOverlayActive) return true;
      banOverlayActive=true;
      await new Promise(resolve=>{
        const overlay=document.createElement("div");
        overlay.setAttribute("role","alertdialog");
        overlay.setAttribute("aria-modal","true");
        overlay.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;z-index:2147483647;background:#171216;display:flex;align-items:center;justify-content:center;padding:0;backdrop-filter:blur(8px);overflow:auto;";
        const panel=document.createElement("section");
        panel.style.cssText="display:flex;flex-direction:column;justify-content:center;width:100%;min-width:100%;height:100%;min-height:100vh;min-height:100dvh;margin:0;padding:clamp(28px,7vw,64px);background:#241d25;border:0;border-radius:0;color:#f9e8eb;box-shadow:none;text-align:center;";
        const title=document.createElement("h2");title.textContent="Compte banni";title.style.cssText="font-size:23px;font-weight:800;margin:0 0 14px;color:#fda4af;";
        const reason=document.createElement("p");reason.textContent="Votre compte est banni pour la raison suivante : "+(data.ban_reason||"Non précisée.");
        reason.style.cssText="white-space:pre-wrap;line-height:1.55;color:#f3dce1;font-size:15px;margin:0 0 18px;";
        const timer=document.createElement("p");timer.style.cssText="font-weight:800;font-size:18px;color:#fda4af;margin:0;";
        panel.append(title,reason,timer);overlay.appendChild(panel);document.body.appendChild(overlay);
        let interval=null,finished=false,lastStatusCheck=0;
        const finish=()=>{if(finished)return;finished=true;if(interval)clearInterval(interval);overlay.remove();banOverlayActive=false;resolve();};
        const update=async()=>{
          if(permanent){
            timer.textContent="Banni à vie";
          } else {
            const secs=Math.max(0,Math.ceil((until-Date.now())/1000));
            timer.textContent=secs>0?"Temps restant : "+Math.floor(secs/60)+" min "+(secs%60)+" s":"Le bannissement est terminé. Vous pouvez accéder à votre compte.";
            if(secs===0){finish();return;}
          }
          if(Date.now()-lastStatusCheck<5000)return;
          lastStatusCheck=Date.now();
          try {
            const check=await supabaseClient.from("user_controls").select("is_banned,ban_until,ban_permanent").eq("user_id",currentUser.id).maybeSingle();
            if(!check.error && (!check.data?.is_banned || (!check.data.ban_permanent && (!check.data.ban_until || new Date(check.data.ban_until).getTime()<=Date.now())))) finish();
          } catch(_) {}
        };
        update();interval=setInterval(update,1000);
      });
      return false;
    }

    async function loadUpcomingEvents() {
      try {
        const { data, error } = await supabaseClient.from("events")
          .select("id,title,description,type,start_date,end_date,is_active")
          .eq("is_active", true)
          .order("start_date", { ascending: true, nullsFirst: false })
          .limit(100);
        if (error) throw error;
        await showEventsListPopup(data || []);
      } catch (error) {
        console.error("Chargement des événements impossible:", error);
        await showAluetooPopup(t("eventPopupTitle"), t("eventLoadError"), [{label:t("close"),value:"close",primary:true}]);
      }
    }

    function showEventDetailsPopup(item) {
      if (!document.getElementById("alu-popup-motion")) {
        const motion = document.createElement("style");
        motion.id = "alu-popup-motion";
        motion.textContent = "@keyframes aluPopupIn{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes aluPopupOut{from{opacity:1;transform:translateY(0) scale(1)}to{opacity:0;transform:translateY(8px) scale(.97)}}@keyframes aluOverlayIn{from{opacity:0}to{opacity:1}}";
        document.head.appendChild(motion);
      }
      return new Promise(resolve => {
        const overlay=document.createElement("div");
        overlay.style.cssText="position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.76);display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(5px);animation:aluOverlayIn .2s ease both;";
        const panel=document.createElement("section");
        panel.style.cssText="width:min(440px,100%);max-height:82vh;overflow:auto;background:#1d2430;border:1px solid #3c4a60;border-radius:24px;padding:24px;color:#f4f6fb;box-shadow:0 24px 90px rgba(0,0,0,.5);position:relative;animation:aluPopupIn .24s cubic-bezier(.2,.8,.2,1) both;";
        const close=document.createElement("button");close.type="button";close.textContent="×";close.setAttribute("aria-label","Fermer");
        close.style.cssText="position:absolute;right:14px;top:10px;width:36px;height:36px;border:0;border-radius:50%;background:#303b4c;color:#fff;font-size:25px;cursor:pointer;";
        const finish=()=>{panel.style.animation="aluPopupOut .16s ease both";overlay.style.transition="opacity .16s ease";overlay.style.opacity="0";setTimeout(()=>{overlay.remove();resolve();},160);};
        close.addEventListener("click",finish);
        overlay.addEventListener("click",e=>{if(e.target===overlay)finish();});
        const dateLocale=currentLang==="pl"?"pl-PL":"fr-FR";
        const end=item.end_date?new Date(item.end_date):null;
        const formatDate=value=>value&&!Number.isNaN(value.getTime())?value.toLocaleString(dateLocale,{dateStyle:"full",timeStyle:"short"}):"";
        const endLabel=document.createElement("div");
        endLabel.textContent=end&&!Number.isNaN(end.getTime())?t("eventEnds")+" : "+formatDate(end):"";
        endLabel.style.cssText="font-size:15px;font-weight:650;line-height:1.5;color:#a5b4fc;margin:2px 42px 12px 0;";
        const title=document.createElement("h2");
        title.textContent=item.title||t("eventPopupTitle");
        title.style.cssText="font-size:20px;font-weight:700;margin:0 42px 14px 0;color:#a5b4fc;overflow-wrap:anywhere;";
        const description=document.createElement("p");
        const cleanDescription=(item.description||t("eventNoDetails")).replace(/\\\\n/g," ").replace(/\\n/g," ").replace(/\s+/g," ").trim();
        description.textContent=cleanDescription;
        description.style.cssText="white-space:pre-wrap;line-height:1.6;color:#d7deea;font-size:15px;margin:0 0 22px;overflow-wrap:anywhere;";
        const actions=document.createElement("div");actions.style.cssText="display:flex;flex-direction:column;gap:9px;";
        const button=document.createElement("button");button.type="button";button.textContent=t("close");
        button.style.cssText="width:100%;padding:11px 16px;border:1px solid #59698a;border-radius:12px;background:#303b4c;color:#fff;font-weight:600;cursor:pointer;";
        button.addEventListener("click",finish);actions.appendChild(button);
        panel.append(close,endLabel,title,description,actions);overlay.appendChild(panel);document.body.appendChild(overlay);
      });
    }

    async function showEventsListPopup(events) {
      if (!document.getElementById("alu-popup-motion")) {
        const motion = document.createElement("style");
        motion.id = "alu-popup-motion";
        motion.textContent = "@keyframes aluPopupIn{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes aluPopupOut{from{opacity:1;transform:translateY(0) scale(1)}to{opacity:0;transform:translateY(8px) scale(.97)}}@keyframes aluOverlayIn{from{opacity:0}to{opacity:1}}";
        document.head.appendChild(motion);
      }
      return new Promise(resolve => {
        const overlay=document.createElement("div");
        overlay.style.cssText="position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.76);display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(5px);animation:aluOverlayIn .2s ease both;";
        const panel=document.createElement("section");
        panel.style.cssText="width:min(440px,100%);max-height:82vh;overflow:auto;background:#1d2430;border:1px solid #3c4a60;border-radius:24px;padding:24px;color:#f4f6fb;box-shadow:0 24px 90px rgba(0,0,0,.5);position:relative;animation:aluPopupIn .24s cubic-bezier(.2,.8,.2,1) both;";
        const close=document.createElement("button");close.type="button";close.textContent="×";close.setAttribute("aria-label","Fermer");
        close.style.cssText="position:absolute;right:14px;top:10px;width:36px;height:36px;border:0;border-radius:50%;background:#303b4c;color:#fff;font-size:25px;cursor:pointer;";
        const title=document.createElement("h2");title.textContent=t("eventPopupTitle");title.style.cssText="font-size:20px;font-weight:700;margin:4px 42px 16px 0;color:#a5b4fc;";
        const list=document.createElement("div");list.style.cssText="display:flex;flex-direction:column;gap:9px;";
        let closing=false;
        const finish=()=>{if(closing)return;closing=true;panel.style.animation="aluPopupOut .16s ease both";overlay.style.transition="opacity .16s ease";overlay.style.opacity="0";setTimeout(()=>{overlay.remove();resolve();},160);};
        close.addEventListener("click",finish);
        overlay.addEventListener("click",e=>{if(e.target===overlay)finish();});
        if(!events.length){
          const empty=document.createElement("p");empty.textContent=t("eventEmpty");
          empty.style.cssText="padding:12px 0;color:#d7deea;font-size:14px;line-height:1.6;";
          list.appendChild(empty);
        } else {
          events.forEach(item=>{
            const button=document.createElement("button");button.type="button";
            button.style.cssText="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;padding:13px 14px;border:1px solid #3c4a60;border-radius:14px;background:#2b3545;color:#f4f6fb;font-size:14px;font-weight:600;cursor:pointer;transition:background .15s,border-color .15s,transform .15s;";
            const name=document.createElement("span");name.textContent=item.title||"Événement";name.style.cssText="min-width:0;overflow-wrap:anywhere;";
            const arrow=document.createElement("span");arrow.textContent="›";arrow.style.cssText="font-size:23px;color:#a5b4fc;flex-shrink:0;";
            button.append(name,arrow);
            button.addEventListener("mouseenter",()=>{button.style.background="#354258";button.style.borderColor="#7182bd";});
            button.addEventListener("mouseleave",()=>{button.style.background="#2b3545";button.style.borderColor="#3c4a60";});
            button.addEventListener("click",()=>{finish();setTimeout(()=>showEventDetailsPopup(item),170);});
            list.appendChild(button);
          });
        }
        panel.append(close,title,list);overlay.appendChild(panel);document.body.appendChild(overlay);
      });
    }

    async function loadCommunityAnnouncements() {
      try {
        const now = new Date().toISOString();
        const { data, error } = await supabaseClient.from("announcements")
          .select("id,title,content,priority,created_at,expires_at")
          .eq("is_active", true).order("priority",{ascending:false})
          .order("created_at",{ascending:false}).limit(10);
        if (error) throw error;
        const hidden = new Set(JSON.parse(localStorage.getItem("alu_never_show_announcements_" + currentUser.id) || "[]"));
        const visible = (data || []).filter(item => (!item.expires_at || item.expires_at > now) && !hidden.has(item.id));
        for (const item of visible) {
          const choice = await showAluetooPopup(item.title || "Annonce Aluetoo", item.content || "",
            [{label:"Fermer",value:"close"},{label:"Ne plus afficher ce message",value:"never"}],
            "#a5b4fc");
          if (choice === "never") {
            hidden.add(item.id);
            localStorage.setItem("alu_never_show_announcements_" + currentUser.id,JSON.stringify([...hidden]));
          }
        }
      } catch (error) {
        console.error("Chargement des annonces impossible:",error);
      }
    }

    async function loadBonusNotifications() {
      if (!currentUser?.id) return;
      try {
        const {data,error}=await supabaseClient.from("user_notifications")
          .select("id,title,message").eq("user_id",currentUser.id).is("read_at",null)
          .order("created_at",{ascending:true}).limit(10);
        if(error) throw error;
        for(const item of (data||[])) {
          await showAluetooPopup(item.title || "Bonus reçu !",item.message || "L’administration vous a offert des messages bonus.",
            [{label:"Super, merci !",value:"ok",primary:true}],"#86efac");
          const {error:readError}=await supabaseClient.from("user_notifications")
            .update({read_at:new Date().toISOString()}).eq("id",item.id).eq("user_id",currentUser.id);
          if(readError) console.error("Impossible de marquer la notification comme lue:",readError);
        }
      } catch(error) { console.error("Chargement des notifications bonus impossible:",error); }
    }

    function setupConversationsRealtime() {
      if (!currentUser?.id) return;
      if (conversationsRealtimeChannel) supabaseClient.removeChannel(conversationsRealtimeChannel);
      conversationsRealtimeChannel = supabaseClient
        .channel("aluetoo-conversations-" + currentUser.id)
        .on("postgres_changes", {
          event: "*", schema: "public", table: "aluetoo_conversations",
          filter: "user_id=eq." + currentUser.id
        }, () => {
          loadSavedConversations();
        })
        .subscribe();
    }

    async function startApp() {
      try {
        const stillBanned = await loadBanStatus();
        if (stillBanned) return;
      } catch (error) {
        console.error("Impossible de vérifier le statut du compte :",error);
        alert("Impossible de vérifier le statut de votre compte. Veuillez réessayer lorsque la connexion sera rétablie.");
        return;
      }
      document.getElementById("auth-screen").classList.add("hidden");
      document.getElementById("app-container").classList.remove("hidden");
      document.getElementById("user-display-name").innerText = currentUser.firstname;

      // Avatar : photo Google ou initiales
      const avatarEl = document.getElementById("user-avatar");
      if (currentUser.picture) {
        avatarEl.innerHTML = `<img src="${currentUser.picture}" alt="Avatar" style="width:100%;height:100%;object-fit:cover;border-radius:999px;">`;
      } else {
        avatarEl.innerText = currentUser.firstname.substring(0, 2).toUpperCase();
      }

      applyLanguage(currentLang);
      loadSavedConversations().then(() => setupConversationsRealtime());
      loadCommunityAnnouncements().then(() => loadBonusNotifications());
      if (banStatusRealtimeChannel) supabaseClient.removeChannel(banStatusRealtimeChannel);
      banStatusRealtimeChannel = supabaseClient.channel("aluetoo-ban-status-" + currentUser.id)
        .on("postgres_changes",{event:"*",schema:"public",table:"user_controls",filter:"user_id=eq."+currentUser.id},()=>loadBanStatus().catch(error=>console.error("Vérification du bannissement impossible:",error)))
        .subscribe();
      updateLimitCountersDisplay();
      checkGlobalLimits();
    }

    function getDailyCodeDetails() {
      const d = new Date();
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      return { dateStr: `${d.getFullYear()}-${month}-${day}`, code: `ALU-${day}${month}` };
    }

    function setupUI() {
      const modelToggleBtn = document.getElementById("input-model-indicator-btn");
      const modelDropdownBottom = document.getElementById("model-dropdown-bottom");
      const input = document.getElementById("chat-input");
      const sendBtn = document.getElementById("send-btn");

      modelToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        modelDropdownBottom.classList.toggle("show");
      });
      document.querySelectorAll(".alu-model-opt").forEach(opt => {
        opt.addEventListener("click", (e) => {
          switchModel(e.currentTarget.getAttribute("data-model"));
          modelDropdownBottom.classList.remove("show");
        });
      });

      const sidebar = document.getElementById("alu-sidebar");
      const sidebarToggle = document.getElementById("mobile-sidebar-toggle");
      const backdrop = document.getElementById("sidebar-backdrop");
      const appContainer = document.getElementById("app-container");
      const isMobileSidebar = () => window.matchMedia("(max-width: 900px)").matches;
      const closeMobileSidebar = () => {
        sidebar.classList.remove("active");
        backdrop.classList.add("hidden");
        if (sidebarToggle) sidebarToggle.setAttribute("aria-expanded", "false");
      };
      if (sidebarToggle) {
        sidebarToggle.addEventListener("click", (e) => {
          e.stopPropagation();
          if (isMobileSidebar()) {
            const opening = !sidebar.classList.contains("active");
            sidebar.classList.toggle("active", opening);
            backdrop.classList.toggle("hidden", !opening);
            sidebarToggle.setAttribute("aria-expanded", String(opening));
          } else {
            const collapsed = appContainer.classList.toggle("sidebar-collapsed");
            sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
            sidebarToggle.title = collapsed ? "Agrandir le menu" : "Réduire le menu";
          }
        });
      }
      backdrop.addEventListener("click", closeMobileSidebar);
      window.addEventListener("resize", () => {
        if (!isMobileSidebar()) closeMobileSidebar();
        else appContainer.classList.remove("sidebar-collapsed");
      });

      input.addEventListener("input", () => {
        input.style.height = "auto";
        input.style.height = Math.min(input.scrollHeight, 150) + "px";
        sendBtn.disabled = !(input.value.trim().length > 0 && !input.disabled);
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey && !sendBtn.disabled) {
          e.preventDefault();
          handleSendMessage();
        }
      });
      sendBtn.addEventListener("click", handleSendMessage);
      document.getElementById("search-history").addEventListener("input", e => {
        const query = e.target.value.trim().toLocaleLowerCase();
        document.querySelectorAll("#history-list .alu-history-item-container").forEach(item => {
          item.style.display = item.dataset.title.includes(query) ? "" : "none";
        });
      });

      document.getElementById("new-chat-btn").addEventListener("click", () => {
        document.getElementById("chat-messages").innerHTML = "";
        conversationHistory = [];
        currentActiveChatId = null;
        currentActiveChatPinned = false;
        document.getElementById("welcome-screen").classList.remove("hidden");
        input.style.height = "auto";
        closeMobileSidebar();
      });

      document.getElementById("logout-btn").addEventListener("click", async () => {
        await supabaseClient.auth.signOut();
      });

      window.addEventListener("click", (e) => {
        if (!modelToggleBtn.contains(e.target)) modelDropdownBottom.classList.remove("show");
      });

      document.getElementById("update-location-btn").addEventListener("click", () => {
        const newLoc = prompt(t("enterLocation"));
        if (newLoc) document.getElementById("current-location").innerText = newLoc;
      });

      document.getElementById("events-nav-btn").addEventListener("click", async () => {
        closeMobileSidebar();
        await loadUpcomingEvents();

      });

      const realFileInput = document.getElementById("real-file-input");
      const filePreview = document.getElementById("attached-file-preview");
      const fileNameSpan = document.getElementById("attached-file-name");
      document.getElementById("attach-btn").addEventListener("click", () => {
        realFileInput.removeAttribute("accept");
        realFileInput.click();
      });
      document.getElementById("image-btn").addEventListener("click", () => {
        realFileInput.accept = "image/*";
        realFileInput.click();
      });
      realFileInput.addEventListener("change", (e) => {
        if (e.target.files.length > 0) {
          currentAttachedFile = e.target.files[0];
          fileNameSpan.innerText = currentAttachedFile.name;
          filePreview.classList.remove("hidden");
        }
      });
      document.getElementById("remove-file-btn").addEventListener("click", () => {
        currentAttachedFile = null;
        filePreview.classList.add("hidden");
        realFileInput.value = "";
      });

      document.getElementById("search-history").addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll(".alu-history-item-container").forEach(item => {
          item.style.display = item.innerText.toLowerCase().includes(query) ? "flex" : "none";
        });
      });

      const supportAluetooBtn = document.getElementById("support-aluetoo-btn");
      supportAluetooBtn.addEventListener("click", () => {
        showAluetooPopup(
          "Ouvrir la page de soutien ?",
          "Tu vas être redirigé vers le site de soutien d’Aluetoo :\nhttps://value-atlas.github.io/donate",
          [
            { label: "Annuler", value: "cancel" },
            { label: "OK", value: "open", primary: true, openUrl: "https://value-atlas.github.io/donate" }
          ],
          "#8b9cff"
        );
      });

      const upgradeBtn = document.getElementById("upgrade-btn");
      const bonusModal = document.getElementById("bonus-modal");
      const closeBonusModal = document.getElementById("close-bonus-modal");
      const submitBonusBtn = document.getElementById("submit-bonus-btn");
      const bonusInput = document.getElementById("bonus-code-input");
      upgradeBtn.addEventListener("click", () => {
        document.getElementById("daily-code-display").innerText = "Bonus gérés par l’administration";
        bonusInput.classList.add("hidden");
        submitBonusBtn.classList.add("hidden");
        bonusModal.classList.remove("hidden");
      });
      closeBonusModal.addEventListener("click", () => bonusModal.classList.add("hidden"));
      submitBonusBtn.addEventListener("click", () => {
        alert("Les messages bonus sont attribués depuis le tableau d'administration Aluetoo.");
        bonusModal.classList.add("hidden");
      });

      const accentThemes = {
        white:     { accent: "#e3e3e3", strong: "#ffffff", soft: "rgba(227, 227, 227, 0.14)" },
        red:       { accent: "#f87171", strong: "#ef4444", soft: "rgba(239, 68, 68, 0.14)" },
        green:     { accent: "#4ade80", strong: "#22c55e", soft: "rgba(34, 197, 94, 0.14)" },
        blue:      { accent: "#8ab4f8", strong: "#3b82f6", soft: "rgba(59, 130, 246, 0.14)" },
        mauve:     { accent: "#c4b5fd", strong: "#a78bfa", soft: "rgba(167, 139, 250, 0.14)" },
        pink:      { accent: "#f472b6", strong: "#ec4899", soft: "rgba(236, 72, 153, 0.14)" },
        turquoise: { accent: "#2dd4bf", strong: "#14b8a6", soft: "rgba(20, 184, 166, 0.14)" },
        orange:    { accent: "#fb923c", strong: "#f97316", soft: "rgba(249, 115, 22, 0.14)" }
      };
      function applyAccentColor(colorKey) {
        const theme = accentThemes[colorKey] || accentThemes.white;
        document.documentElement.style.setProperty("--accent", theme.accent);
        document.documentElement.style.setProperty("--accent-strong", theme.strong);
        document.documentElement.style.setProperty("--accent-soft", theme.soft);
        document.querySelectorAll(".alu-color-swatch").forEach(btn => {
          btn.classList.toggle("active", btn.dataset.color === colorKey);
        });
        localStorage.setItem("alu_accent_color", colorKey);
      }

      const settingsCategoryTitles = {
        account: "Compte", language: "Langue", colors: "Couleurs", appearance: "Apparence"
      };
      function showSettingsCategory(category) {
        document.getElementById("settings-category-menu").style.display = "none";
        document.querySelectorAll("[data-settings-panel]").forEach(panel => {
          panel.style.display = panel.dataset.settingsPanel === category ? "block" : "none";
        });
        document.getElementById("settings-category-back").style.display = "inline-flex";
        const titleKey = category === "account" ? "accountSection" : category === "language" ? "langSection" : category === "colors" ? "accentSection" : "appearanceSection";
        document.getElementById("txt-settings-title").textContent = t(titleKey);
      }
      function showSettingsCategories() {
        document.getElementById("settings-category-menu").style.display = "flex";
        document.querySelectorAll("[data-settings-panel]").forEach(panel => panel.style.display = "none");
        document.getElementById("settings-category-back").style.display = "none";
        document.getElementById("txt-settings-title").textContent = t("settingsTitle");
      }
      document.querySelectorAll("[data-settings-category]").forEach(button => {
        button.addEventListener("click", () => {
          const category = button.dataset.settingsCategory;
          showSettingsCategory(category);
          if (category === "account") refreshAccountSettings();
        });
      });
      document.getElementById("settings-category-back").addEventListener("click", showSettingsCategories);
      const glassToggle=document.getElementById("glass-mode-toggle");
      function applyGlassSettings(enabled){
        document.documentElement.classList.toggle("glass-mode",Boolean(enabled));
        glassToggle.checked=Boolean(enabled);
        localStorage.setItem("alu_glass_enabled",enabled?"1":"0");
      }
      glassToggle.addEventListener("change",()=>applyGlassSettings(glassToggle.checked));
      applyGlassSettings(localStorage.getItem("alu_glass_enabled")==="1");

      async function refreshAccountSettings() {
        document.getElementById("account-settings-name").textContent = currentUser?.firstname || "—";
        document.getElementById("account-settings-email").textContent = currentUser?.email || "—";
        const status=document.getElementById("account-google-status"), disconnect=document.getElementById("disconnect-google-btn");
        status.textContent="—"; disconnect.disabled=true;
        try {
          const {data,error}=await supabaseClient.auth.getUser(); if(error) throw error;
          const identities=data.user?.identities||[], googleIdentity=identities.find(identity=>identity.provider==="google");
          status.textContent=googleIdentity?t("connected"):t("notConnected");
          // Conserver au moins une autre méthode d’authentification.
          disconnect.disabled=!googleIdentity || identities.length<2;
          disconnect.title=disconnect.disabled&&googleIdentity?"Ajoute une autre méthode de connexion avant de déconnecter Google.":"";
        } catch(error){ console.warn("Vérification du lien Google impossible:",error); }
      }
      document.getElementById("settings-btn").addEventListener("click", () => {
        showSettingsCategories(); document.getElementById("settings-screen").classList.add("open");
        closeMobileSidebar();
      });
      document.getElementById("disconnect-google-btn").addEventListener("click", async () => {
        if(!window.confirm("Déconnecter Google de ce compte Aluetoo ?")) return;
        const {data,error}=await supabaseClient.auth.getUser(); if(error){alert(error.message);return;}
        const identities=data.user?.identities||[], identity=identities.find(item=>item.provider==="google");
        if(!identity||identities.length<2){alert("Ajoute d’abord une autre méthode de connexion avant de déconnecter Google.");return;}
        const result=await supabaseClient.auth.unlinkIdentity(identity);
        if(result.error){alert(result.error.message);return;}
        await refreshAccountSettings(); alert("Google a été déconnecté de votre compte Aluetoo.");
      });
      document.getElementById("settings-logout-btn").addEventListener("click", async () => {
        const {error}=await supabaseClient.auth.signOut(); if(error) alert(error.message);
      });
      document.getElementById("settings-back-btn").addEventListener("click", () => {
        showSettingsCategories(); document.getElementById("settings-screen").classList.remove("open");
      });
      document.querySelectorAll(".alu-color-swatch").forEach(btn => {
        btn.addEventListener("click", () => applyAccentColor(btn.dataset.color));
      });
      document.querySelectorAll(".settings-language-grid [data-lang]").forEach(btn => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang)));

      const savedAccent = localStorage.getItem("alu_accent_color") || "white";
      applyAccentColor(savedAccent);
      applyLanguage(currentLang);
    }

    async function handleSendMessage() {
      const input = document.getElementById("chat-input");
      let text = input.value.trim();
      if (!text && !currentAttachedFile) return;
      if (!authSession?.access_token) {
        alert("Votre session a expiré. Reconnectez-vous.");
        return;
      }
      let isImageAttached = false;
      if (currentAttachedFile) {
        if (currentAttachedFile.type.startsWith("image/") || /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(currentAttachedFile.name)) {
          isImageAttached = true;
        }
        text = `[Document Joint: ${currentAttachedFile.name}] \n` + text;
        currentAttachedFile = null;
        document.getElementById("attached-file-preview").classList.add("hidden");
      }
      input.value = "";
      input.style.height = "auto";
      document.getElementById("send-btn").disabled = true;
      document.getElementById("welcome-screen").classList.add("hidden");
      appendMessageUI("user", text);
      conversationHistory.push({ role: "user", content: text });
      const aiBubble = appendMessageUI("assistant", "");
      const contentDiv = aiBubble.querySelector(".alu-msg-content");
      const statusDiv = document.createElement("div");
      statusDiv.className = "alu-ai-status";
      statusDiv.textContent = "Analyse de la demande…";
      contentDiv.parentElement.insertBefore(statusDiv, contentDiv);
      const container = document.getElementById("conversation-container");
      container.scrollTop = container.scrollHeight;
      let fullReply = "";
      try {
        const response = await fetch(SUPABASE_URL + "/functions/v1/aluetoo-chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${authSession.access_token}`,
            "apikey": SUPABASE_PUBLISHABLE_KEY
          },
          body: JSON.stringify({
            modelKey: selectedModelKey,
            messages: conversationHistory
          })
        });

        const quotaUsed = Number(response.headers.get("X-Aluetoo-Quota-Used"));
        const quotaLimit = Number(response.headers.get("X-Aluetoo-Quota-Limit"));
        const bonusRemaining = Number(response.headers.get("X-Aluetoo-Bonus-Remaining"));
        const quotaModel = response.headers.get("X-Aluetoo-Quota-Model");
        if (quotaModel && Number.isFinite(quotaUsed) && Number.isFinite(quotaLimit)) {
          serverQuota[quotaModel] = {
            used: quotaUsed,
            limit: quotaLimit,
            bonus: Number.isFinite(bonusRemaining) ? bonusRemaining : 0
          };
          updateLimitCountersDisplay();
        }

        if (!response.ok) {
          let errorData = {};
          try { errorData = await response.json(); } catch (_) {}
          if (errorData.quota && quotaModel) {
            serverQuota[quotaModel] = {
              used: Number(errorData.quota.used || 0),
              limit: Number(errorData.quota.quota_limit || modelsConfig[quotaModel].limit),
              bonus: Number(errorData.quota.bonus_remaining || 0)
            };
            updateLimitCountersDisplay();
          }
          if (errorData.error === "account_banned" && errorData.ban) {
            const ban = errorData.ban;
            contentDiv.textContent = ban.permanent
              ? "Vous êtes banni à vie. Raison : " + (ban.reason || "Non précisée.")
              : "Vous êtes banni pour la raison suivante : " + (ban.reason || "Non précisée.");
            if (!ban.permanent && ban.ban_until) {
              const counter = document.createElement("p");
              counter.style.cssText = "margin-top:10px;color:#fca5a5;font-weight:700;";
              contentDiv.appendChild(counter);
              let banTimer = null;
              const updateBanCounter = () => {
                const seconds = Math.max(0,Math.ceil((new Date(ban.ban_until).getTime()-Date.now())/1000));
                counter.textContent = seconds > 0
                  ? "Temps restant : " + Math.floor(seconds/60) + " min " + (seconds%60) + " s"
                  : "Le bannissement est terminé. Vous pouvez réessayer.";
                if (seconds <= 0) clearInterval(banTimer);
              };
              updateBanCounter();
              banTimer = setInterval(updateBanCounter,1000);
            }
          } else {
            contentDiv.innerText = errorData.message ||
              (response.status === 403 ? "Ce compte est bloqué." :
               response.status === 429 ? "Limite de messages atteinte. Veuillez réessayer plus tard." :
               "Le service IA est momentanément indisponible.");
          }
          statusDiv.remove();
          conversationHistory.pop();
          return;
        }

        if (!response.body) throw new Error("Réponse IA vide.");
        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let buffer = "";
        let webSearchUsed = false;
        let responseSources = [];
        let streamError = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";
          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const data = line.slice(6).trim();
            if (data === "[DONE]") continue;
            try {
              const json = JSON.parse(data);
              if (json.status === "searching") statusDiv.textContent = "Recherche sur le Web…";
              if (json.status === "analyzing") statusDiv.textContent = json.message || (json.webSearchUsed ? "Analyse des sources trouvées…" : "Réflexion en cours…");
              if (json.status === "waiting") statusDiv.textContent = json.message || "Nouvelle tentative en cours…";
              if (json.error) streamError = String(json.error);
              if (json.webSearchUsed === true) webSearchUsed = true;
              if (Array.isArray(json.sources)) responseSources = json.sources;
              const delta = json.choices?.[0]?.delta?.content;
              if (delta) {
                statusDiv.remove();
                fullReply += delta;
                contentDiv.innerHTML = formatAIResponse(fullReply);
                enhanceAIContent(contentDiv);
                container.scrollTop = container.scrollHeight;
              }
            } catch (_) {}
          }
        }
        if (streamError) throw new Error(streamError);
        statusDiv.remove();
        if (!fullReply.trim()) throw new Error("Réponse IA vide.");
        const assistantMessage = {
          role: "assistant",
          content: fullReply,
          ...(webSearchUsed ? { webSearchUsed: true, sources: responseSources } : {})
        };
        conversationHistory.push(assistantMessage);
        appendAssistantWebMeta(aiBubble, assistantMessage);
        await saveConversationToGlobal(text, fullReply);
      } catch (err) {
        console.error("Aluetoo backend error:", err);
        statusDiv.remove();
        contentDiv.innerText = err?.message || t("connectionError");
        conversationHistory.pop();
      } finally {
        container.scrollTop = container.scrollHeight;
        checkGlobalLimits();
      }
    }

    function enhanceAIContent(contentDiv) {
      if (!contentDiv) return;
      contentDiv.querySelectorAll("table").forEach(table => {
        if (table.parentElement?.classList.contains("alu-table-scroll")) return;
        const scroll = document.createElement("div");
        scroll.className = "alu-table-scroll";
        table.parentNode.insertBefore(scroll, table);
        scroll.appendChild(table);
      });
      contentDiv.querySelectorAll("pre").forEach(pre => {
        if (pre.previousElementSibling?.classList.contains("alu-code-toolbar")) return;
        const code = pre.querySelector("code");
        if (!code) return;
        const languageClass = [...code.classList].find(name => name.startsWith("language-")) || "";
        const language = languageClass.slice(9).toLowerCase().split(/[^a-z0-9+#.-]/)[0];
        const extensions = {python:"py",py:"py",javascript:"js",js:"js",typescript:"ts",ts:"ts",jsx:"jsx",tsx:"tsx",html:"html",css:"css",json:"json",java:"java",c:"c",cpp:"cpp",csharp:"cs",cs:"cs",php:"php",ruby:"rb",rb:"rb",go:"go",rust:"rs",rs:"rs",sql:"sql",bash:"sh",sh:"sh",shell:"sh",yaml:"yml",yml:"yml",xml:"xml",markdown:"md",md:"md"};
        const toolbar = document.createElement("div");
        toolbar.className = "alu-code-toolbar";
        const copy = document.createElement("button");
        copy.type = "button"; copy.dataset.codeAction = "copy"; copy.textContent = "Copier";
        const download = document.createElement("button");
        download.type = "button"; download.dataset.codeAction = "download"; download.textContent = "Télécharger";
        download.dataset.extension = extensions[language] || "txt";
        toolbar.append(copy, download);
        pre.parentNode.insertBefore(toolbar, pre);
      });
      if (contentDiv.dataset.codeActionsBound) return;
      contentDiv.dataset.codeActionsBound = "1";
      contentDiv.addEventListener("click", async event => {
        const button = event.target.closest("button[data-code-action]");
        if (!button || !contentDiv.contains(button)) return;
        const pre = button.parentElement?.nextElementSibling;
        const code = pre?.querySelector("code");
        if (!code) return;
        const source = code.textContent || "";
        if (button.dataset.codeAction === "copy") {
          try {
            await navigator.clipboard.writeText(source);
            button.textContent = "Copié !";
            setTimeout(() => { if (button.isConnected) button.textContent = "Copier"; }, 1600);
          } catch (_) {
            const field = document.createElement("textarea");
            field.value = source; field.style.position = "fixed"; field.style.opacity = "0";
            document.body.appendChild(field); field.select();
            try { document.execCommand("copy"); button.textContent = "Copié !"; }
            finally { field.remove(); setTimeout(() => { if (button.isConnected) button.textContent = "Copier"; }, 1600); }
          }
        } else {
          const extension = button.dataset.extension || "txt";
          const blob = new Blob([source], {type:"text/plain;charset=utf-8"});
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url; link.download = "aluetoo-code." + extension;
          document.body.appendChild(link); link.click(); link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
      });
    }

    function formatAIResponse(text) {
      // Retire les marqueurs de citation bruts (ex. 【0†L4-L21】).
      // Les sources restent accessibles sous la réponse sous forme de liens.
      const cleanText = String(text || "").replace(/【\s*\d+†[^】]*】/g, "");
      return marked.parse(cleanText);
    }

    function appendMessageUI(sender, text, metadata = null) {
      const holder = document.getElementById("chat-messages");
      const wrapper = document.createElement("div");
      wrapper.className = `alu-msg alu-msg-${sender}`;
      if (sender === "assistant") {
        wrapper.innerHTML = `
          <div class="alu-msg-avatar">A</div>
          <div class="alu-msg-body">
            <div class="alu-msg-content">${text}</div>
          </div>`;
      } else {
        wrapper.innerHTML = `
          <div class="alu-msg-body">
            <div class="alu-msg-content">${text.replace(/\n/g, '<br>')}</div>
          </div>`;
      }
      holder.appendChild(wrapper);
      if (sender === "assistant" && metadata) appendAssistantWebMeta(wrapper, metadata);
      return wrapper;
    }

    function appendAssistantWebMeta(wrapper, metadata) {
      const sources = Array.isArray(metadata?.sources) ? metadata.sources : [];
      if (!metadata?.webSearchUsed && !sources.length) return;
      const body = wrapper.querySelector(".alu-msg-body");
      if (!body) return;
      const footer = document.createElement("div");
      footer.className = "alu-web-meta";
      if (metadata?.webSearchUsed) {
        const label = document.createElement("span");
        label.className = "alu-web-search-label";
        label.textContent = "🌐 Recherche sur le Web";
        footer.appendChild(label);
      }
      if (sources.length) {
        const sourcesLabel = document.createElement("span");
        sourcesLabel.className = "alu-web-search-label";
        sourcesLabel.textContent = "Sources";
        footer.appendChild(sourcesLabel);
      }
      sources.slice(0, 8).forEach(source => {
        if (!source || typeof source.url !== "string") return;
        let parsed;
        try { parsed = new URL(source.url); } catch (_) { return; }
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return;
        const chip = document.createElement("a");
        chip.className = "alu-source-chip";
        chip.href = parsed.href;
        chip.target = "_blank";
        chip.rel = "noopener noreferrer";
        chip.textContent = String(source.title || source.domain || parsed.hostname).slice(0, 64);
        chip.title = String(source.title || parsed.hostname);
        footer.appendChild(chip);
      });
      body.appendChild(footer);
    }

    async function saveConversationToGlobal(userPrompt, aiReply) {
      if (!currentUser?.id) return;
      try {
        if (!currentActiveChatId) currentActiveChatId = crypto.randomUUID();
        const firstUserMessage = conversationHistory.find(message => message.role === "user")?.content || userPrompt || "Nouvelle conversation";
        const { error } = await supabaseClient.from("aluetoo_conversations").upsert({
          id: currentActiveChatId,
          user_id: currentUser.id,
          title: String(firstUserMessage).slice(0, 500),
          messages: conversationHistory,
          pinned: currentActiveChatPinned,
          updated_at: new Date().toISOString()
        }, { onConflict: "id" });
        if (error) throw error;
        // Generate an AI summary title in the background, without consuming the user's chat quota.
        if (conversationHistory.filter(message => message.role === "user").length >= 1) {
          try {
            const summaryResponse = await fetch(SUPABASE_URL + "/functions/v1/aluetoo-summarize-conversation", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + (authSession?.access_token || ""),
                "apikey": SUPABASE_PUBLISHABLE_KEY
              },
              body: JSON.stringify({ conversationId: currentActiveChatId })
            });
            if (summaryResponse.ok) {
              const summaryData = await summaryResponse.json();
              if (summaryData.title) {
                const cleanTitle = String(summaryData.title).trim().slice(0, 120);
                // Persist the generated title in Supabase; updating only the local cache
                // caused the next history reload to restore the original first message.
                const { error: titleError } = await supabaseClient.from("aluetoo_conversations")
                  .update({ title: cleanTitle })
                  .eq("id", currentActiveChatId)
                  .eq("user_id", currentUser.id);
                if (titleError) throw titleError;
                const cached = (window.aluetooConversationCache || []).find(chat => chat.id === currentActiveChatId);
                if (cached) cached.title = cleanTitle;
              }
            } else {
              console.warn("Résumé IA indisponible pour cette conversation.");
            }
          } catch (summaryError) {
            console.warn("Génération du résumé IA impossible:", summaryError);
          }
        }
        await loadSavedConversations();
      } catch (error) {
        console.error("Sauvegarde Supabase de la conversation impossible:", error);
      }
    }

    async function togglePinChat(id, e) {
      e.stopPropagation();
      try {
        const item = (window.aluetooConversationCache || []).find(chat => chat.id === id);
        if (!item || !currentUser?.id) return;
        const { error } = await supabaseClient.from("aluetoo_conversations")
          .update({ pinned: !item.pinned, updated_at: new Date().toISOString() })
          .eq("id", id).eq("user_id", currentUser.id);
        if (error) throw error;
        if (currentActiveChatId === id) currentActiveChatPinned = !item.pinned;
        await loadSavedConversations();
      } catch (error) {
        console.error("Épinglage impossible:", error);
        alert("Impossible de modifier cette discussion pour le moment.");
      }
    }

    async function deleteChat(id, e) {
      e.stopPropagation();
      if (!confirm(t("confirmDelete"))) return;
      try {
        const { error } = await supabaseClient.from("aluetoo_conversations")
          .delete().eq("id", id).eq("user_id", currentUser.id);
        if (error) throw error;
        if (currentActiveChatId === id) {
          document.getElementById("chat-messages").replaceChildren();
          conversationHistory = [];
          currentActiveChatId = null;
          currentActiveChatPinned = false;
          document.getElementById("welcome-screen").classList.remove("hidden");
        }
        await loadSavedConversations();
      } catch (error) {
        console.error("Suppression de la discussion impossible:", error);
        alert("Impossible de supprimer cette discussion pour le moment.");
      }
    }

    async function loadSavedConversations() {
      const listContainer = document.getElementById("history-list");
      if (!currentUser?.id) return;
      listContainer.replaceChildren();
      try {
        const legacyKey = `alu_history_${currentUser.email}`;
        const legacyRaw = localStorage.getItem(legacyKey);
        if (legacyRaw) {
          let legacy;
          try { legacy = JSON.parse(legacyRaw); }
          catch (_) { throw new Error("L’ancien historique local est illisible ; il a été conservé pour éviter toute perte."); }
          if (!Array.isArray(legacy)) throw new Error("L’ancien historique local a un format inattendu ; il a été conservé.");
          if (legacy.length) {
            const rows = legacy.map(chat => {
              const messages = Array.isArray(chat.history) && chat.history.length ? chat.history : [
                { role:"user", content:chat.prompt || "Ancienne conversation" },
                { role:"assistant", content:chat.reply || "" }
              ];
              const rawTimestamp = Number(chat.timestamp);
              const stamp = new Date(Number.isFinite(rawTimestamp) && rawTimestamp > 0 ? rawTimestamp : Date.now()).toISOString();
              return {
                id: crypto.randomUUID(), user_id: currentUser.id,
                title: String(chat.prompt || messages.find(message => message.role === "user")?.content || "Ancienne conversation").slice(0,500),
                messages, pinned: !!chat.pinned, created_at: stamp, updated_at: stamp
              };
            });
            const { error: importError } = await supabaseClient.from("aluetoo_conversations").insert(rows);
            if (importError) throw importError;
          }
          localStorage.removeItem(legacyKey);
        }
        const { data, error } = await supabaseClient.from("aluetoo_conversations")
          .select("id,title,messages,pinned,created_at,updated_at")
          .eq("user_id", currentUser.id)
          .order("pinned", { ascending:false })
          .order("updated_at", { ascending:false });
        if (error) throw error;
        const items = data || [];
        window.aluetooConversationCache = items;
        if (!items.length) {
          const empty = document.createElement("div");
          empty.className = "alu-history-empty";
          empty.textContent = t("noConversation");
          listContainer.appendChild(empty);
          return;
        }
        items.forEach(item => {
          const messages = Array.isArray(item.messages) ? item.messages : [];
          const firstPrompt = messages.find(message => message.role === "user")?.content || item.title || "Conversation";
          const summaryTitle = String(item.title || firstPrompt).trim();
          const title = summaryTitle.length > 28 ? summaryTitle.substring(0, 28) + "..." : summaryTitle;
          const container = document.createElement("div");
          container.className = `alu-history-item-container ${item.pinned ? "pinned" : ""}`;
          container.dataset.title = (String(summaryTitle) + " " + String(firstPrompt)).toLocaleLowerCase();
          const textBtn = document.createElement("button");
          textBtn.className = "alu-history-btn-text";
          textBtn.textContent = title;
          textBtn.addEventListener("click", () => {
            document.getElementById("welcome-screen").classList.add("hidden");
            const chatMessages = document.getElementById("chat-messages");
            chatMessages.replaceChildren();
            currentActiveChatId = item.id;
            currentActiveChatPinned = !!item.pinned;
            conversationHistory = messages;
            conversationHistory.forEach(msg => {
              appendMessageUI(msg.role, msg.role === "assistant" ? formatAIResponse(msg.content) : msg.content, msg.role === "assistant" ? msg : null);
            });
            const containerWrap = document.getElementById("conversation-container");
            containerWrap.scrollTop = containerWrap.scrollHeight;
            document.getElementById("alu-sidebar").classList.remove("active");
            document.getElementById("sidebar-backdrop").classList.add("hidden");
          });
          const actionsDiv = document.createElement("div");
          actionsDiv.className = "alu-history-actions";
          const pinIcon = document.createElement("span");
          pinIcon.className = `material-symbols-outlined alu-action-icon ${item.pinned ? "pinned-active" : ""}`;
          pinIcon.textContent = "push_pin";
          pinIcon.title = "Épingler";
          pinIcon.addEventListener("click", e => togglePinChat(item.id, e));
          const deleteIcon = document.createElement("span");
          deleteIcon.className = "material-symbols-outlined alu-action-icon delete";
          deleteIcon.textContent = "delete";
          deleteIcon.title = "Supprimer";
          deleteIcon.addEventListener("click", e => deleteChat(item.id, e));
          actionsDiv.append(pinIcon, deleteIcon);
          container.append(textBtn, actionsDiv);
          listContainer.appendChild(container);

          // Upgrade older conversations whose title is still just the first user message.
          if (items.indexOf(item) < 10 && messages.length >= 2 &&
              String(item.title || "") === String(firstPrompt).slice(0, 500)) {
            fetch(SUPABASE_URL + "/functions/v1/aluetoo-summarize-conversation", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + (authSession?.access_token || ""),
                "apikey": SUPABASE_PUBLISHABLE_KEY
              },
              body: JSON.stringify({ conversationId: item.id })
            }).then(response => response.ok ? response.json() : null).then(async summaryData => {
              if (!summaryData?.title) return;
              const cleanTitle = String(summaryData.title).trim().slice(0, 120);
              const { error: titleError } = await supabaseClient.from("aluetoo_conversations")
                .update({ title: cleanTitle })
                .eq("id", item.id)
                .eq("user_id", currentUser.id);
              if (titleError) throw titleError;
              item.title = cleanTitle;
              textBtn.textContent = cleanTitle.length > 28
                ? cleanTitle.substring(0, 28) + "..." : cleanTitle;
              container.dataset.title = (cleanTitle + " " + String(firstPrompt)).toLocaleLowerCase();
            }).catch(error => console.warn("Résumé IA d'une ancienne conversation impossible:", error));
          }
        });
      } catch (error) {
        console.error("Chargement des conversations Supabase impossible:", error);
        const message = document.createElement("div");
        message.className = "alu-history-empty";
        message.textContent = "Impossible de charger les conversations.";
        listContainer.appendChild(message);
      }
    }

    document.addEventListener("DOMContentLoaded", () => {
      setupAuth();
      setupUI();
    });
