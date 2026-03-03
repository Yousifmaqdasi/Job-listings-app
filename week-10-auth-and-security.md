<!-- # Vecka 10 – Autentisering, säkerhet och JWT

## User stories
- Som användare vill jag kunna skapa ett konto (signup) och logga in (signin).
- Som inloggad användare vill jag bara kunna se och manipulera mina egna jobb.
- Som utvecklare vill jag skydda känsliga routes i API:et med autentisering.

## Teknikfokus
- Autentisering med JWT
- Lösenordshantering (hashning)
- Middleware i Express
- Grundläggande säkerhetstänk (tokens, skyddade routes) -->

## Uppgift
<!-- 1. Skapa auth-endpoints:
   - `POST /auth/signup` – skapa en ny användare:
     - Hasha lösenordet innan det sparas i databasen.
   - `POST /auth/signin` – logga in användare:
     - Verifiera lösenord.
     - Generera och returnera en JWT.
2. Skapa middleware för auth:
   - Läser `Authorization`-header med bearer token.
   - Verifierar JWT.
   - Lägger användarinfo på `req.user` om token är giltig. -->
<!-- 3. Skydda relevanta routes:
   - T.ex. `POST/PUT/DELETE /jobs` får bara användas av inloggade användare.
8  - Koppla skapade jobb till `req.user.id` automatiskt.
   - Filtrera `GET /jobs` så att användare endast ser sina egna jobb. -->
<!-- 4. Koppla frontend-formulären från `/signup` och `/signin`:
   - Skicka data till backend-auth-endpoints.
   - Spara JWT i frontend (t.ex. `localStorage` eller `http-only cookie`).
   - Skicka token i `Authorization`-header vid skyddade anrop. -->

## Teori / reflektionsfrågor
- Hur fungerar Middleware och vad används den till?
Middleware är en funktion som körs mellan en Request och Response. Den kan användas för att autentisera, loggning, validering etc. Flödet går till så här: Request -> Middleware -> Route -> Response

- Vad är skillnaden mellan autentisering och auktorisering?
Med autentisering så frågar man: Vem är du? och auktorisering frågar man: Vad får du göra? 
Till exempel så behöver man logga in för autentisering, och vara auktoriserad för att få tillstånd att göra saker som kanske inte alla är tillåtna att göra ( alltså är man admin eller en vanlig användare?)


- Vad är en JWT och vilka för- och nackdelar finns?
JWT står för JSON Web Token och det är i princip en signerad token som bevisar vem man är. Den innehåller alltså användarinformation och är uppdelad i tre olika delar, header, payload och signature. 

Fördelar med JWT:
Stateless - servern behöver inte spara tokens i sessioner utan man använder httponly cookies för att skicka och verifera tokens
Man kan sätta expiry datum på de så att de går ut vilket ökar säkerheten

Nackdelar med JWT: 
Om den stjäls så kan den användas tills den går ut

- Vilka risker finns kring hantering av tokens i frontend?
Man ska aldirg lita på frontend eftersom den kan lätt manipuleraras och ändra JS kod. Om man sparar tokens i Frontend till exempel i localstorage, så finns det en stor risk för XSS attacker. Man ska istället använda httponly coookies då den inte sparas i frontend och inte kan manipuleraras med JS. 

- Varför ska lösenord aldrig sparas i klartext?
Man ska hasha lösenordet med bcrypt för säkerhetsskäl. Om databasen läcker så kan en hackare logga in på andras kontouppgifter om lösenorden inte är hashade. Om lösenorden är hashade så betyder det att även om någon får tag i databasen kan de inte använda lösenorden utan att känna till det ursprungliga lösenordet.

<!-- ## Extrauppgifter
- Implementera "refresh tokens" för att förnya utgångna access tokens.
- Lägg till lösenordsvalidering (minst 8 tecken, specialtecken, etc.).
- Implementera "glömt lösenord"-funktionalitet.
- Lägg till rate limiting på auth-endpoints för att förhindra brute force-attacker.
- Använd HttpOnly cookies istället för localStorage för säkrare tokenlagring. -->