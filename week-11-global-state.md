<!-- 

# Vecka 11 – Global state-hantering med Zustand

## User stories
  - Som användare vill jag kunna filtrera jobb efter flera villkor (t.ex. kategori, ort, fritext)
    och att mina filterval behålls när jag navigerar, så att jag snabbt hittar relevanta jobb.
  - Som användare vill jag bli omdirigerad till inloggningssidan om jag försöker nå en skyddad
    sida utan att vara inloggad, och förbli inloggad vid sidomladdning.
  - Som utvecklare vill jag ha ett centralt ställe för global state, så att flera komponenter
    kan läsa och uppdatera samma data utan prop drilling.

## Teknikfokus
- **Zustand** – Lättviktigt bibliotek för globalt state
- **Auth-state** – Hantera inloggningsstatus i hela applikationen
- **Jämförelse med Context API** – Förstå skillnader och användningsområden

## Uppgift

### 1. Hantera auth-state i frontend
- Skapa en auth-store med Zustand för att hålla koll på inloggningsstatus:
  - `user` – Den inloggade användarens information
  - `token` – JWT-token för autentiserade API-anrop
  - `isAuthenticated` – Boolean för att enkelt kolla inloggningsstatus
- Skapa actions i storen:
  - `login(user, token)` – Spara användare och token vid inloggning
  - `logout()` – Rensa användare och token vid utloggning
- Persistera token i `localStorage` så att användaren förblir inloggad vid sidomladdning
- Visa/dölj UI-element baserat på om användaren är inloggad (t.ex. visa "Logga ut" istället för "Logga in") -->
<!-- 
### 2. Skydda routes i frontend
- Uppdatera `ProtectedRoute` så att den:
  - Kontrollerar `isAuthenticated` från auth-storen (istället för att läsa `localStorage` direkt)
  - Redirectar till `/signin` om användaren inte är inloggad
  - Renderar barn-komponenten om användaren är inloggad -->

<!-- 
### 3. Implementera avancerad filtrering med Zustand
- Skapa en filter-store med Zustand med minst tre filter utöver fritextsökning
- Välj filter som passar JSON-datat eller det API du använder, t.ex.:
  - `position` – Filtrera på yrkestitel
  - `level`.   - Filterera på Senior, Junior, etc
  - `location` – Filtrera på ort
  - `category` – Filtrera på kategori
  - ...eller andra fält som finns i ditt JSON-data/API
- Storen ska alltid ha:
  - `textFilter` – Fritextsökning på valfria textfält -->
  <!-- - `clearFilters()` – Återställ alla filter
- Skapa en `FilterPanel`-komponent med inputfält för varje filter
- Konsumera storen i olika komponenter:
  - `FilterPanel` – Uppdaterar filter
  - `JobList` – Läser filter och visar filtrerade jobb
  - `Header` – Visar antal aktiva filter (valfritt) -->

### 4. Behåll Theme Context
- Låt tidigare Theme Context (dark/light mode) ligga kvar
- Detta visar skillnaden mellan Context API och Zustand i samma app – Context passar bra för saker som sällan uppdateras (t.ex. tema), medan Zustand passar bättre för state som uppdateras ofta och delas mellan många komponenter

## Teori och reflektionsfrågor

### Lokal vs global state
- När räcker lokal state (komponent-nivå) i React?
- Vilka problem uppstår när man behöver dela state mellan många komponenter?
- Vad är "prop drilling" och varför är det problematiskt?

### Context API vs Zustand
- Vilka fördelar och nackdelar har Context API?
- Vilka fördelar har ett dedikerat state management-bibliotek som Zustand?
- När är det motiverat att införa globalt state i ett projekt?

### Auth-state i frontend
- Varför är det viktigt att hantera auth-state reaktivt (inte bara läsa från `localStorage`)?
- Hur säkerställer man att skyddade routes verkligen är skyddade?
- Vad händer om en token går ut medan användaren är aktiv i appen?

## Extrauppgifter
- Lägg till "favoritjobb" eller "sparade jobb" i Zustand-storen
- Implementera automatisk utloggning när JWT-token går ut
- Använd Zustand devtools-middleware för att logga state-ändringar
- Visa antal aktiva filter i `Header`