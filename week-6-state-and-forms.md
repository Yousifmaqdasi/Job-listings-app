

<!-- # Vecka 6 – State, datahämtning och formulär

## User stories
- Som användare ska jag kunna filtrera jobb i listan baserat på en sökterm
- Som användare vill jag kunna se när jobben laddas in.
- Som användare ska jag kunna lägga till ett jobb via ett formulär (lagras i local state).

## Teknikfokus
- `useState`
- `useEffect` för datahämtning
- Formulär
- Kontrollerade komponenter
- Enkel loading-state

## Uppgift
1. Lägg till ett sökfält ovanför jobblistan:
   - Använd `useState` för att lagra söktermen.
   - Filtrera jobblistan baserat på söktermen (t.ex. på jobbtitel eller företag).
2. Gör sökfältet till en kontrollerad komponent:
   - Värdet styrs av state, `onChange` uppdaterar state.
3. Flytta jobbdatan till en separat JSON-fil eller en utforska ett externt API som tillhandahåller jobannsonser.
4. Använd `useEffect` för att hämta jobben:
   - Visa en loader eller texten "Laddar jobb…" medan data hämtas.
   - Hantera ev. fel (t.ex. visa ett felmeddelande). -->



## Teori / reflektionsfrågor

- Vad är lokalt state i React? Vad är syftet med Hook:en `useState`?
Med lokalt state så pratar man om data som tilhör en komponent och som kan ändras med tiden och man använder useState för att lagra och sedan uppdatera datan

- Vad är skillnaden mellan state och props?
State kan ändras och det är datan som en komponent äger medans props är datan som skickas in från en förlädrar och är endast läsbart (read-only)

- Vad menas med en kontrollerad komponent?
Kontrollerad komponent är ett formulärfält som styrs av React state. Man menar då att det alltid är state som är single source of truth och inte DOMen

- Vad är en callback handler i React-sammanhang?
En funktion som körs när någonting händer till exempel när man trycker på en knapp. Datan förs över från parent till en child komponent.

- Skissa och förklara komponentträdet och hur data går genom komponenterna.
App.tsx brukar vara den komponenten som hela appen är uppgbygt kring, alltså den högsta på listan, och alla andra refererar man till de som 'App.tsx' barn. Exemepl kan vara att man har app som skickar data till en 'Profile' komponent som prop som i sin tur skickar vidare datan till ännu en till komponent som till slut visar datan. App -> Profile -> Username ... etc

- Vad menas med "lifting state up"?
Om man har till ex. två komponenter som ska ha samma data men har olika states, alltå varsitt state, så kan man flytta upp state till en gemensam förlädrar som kan i detta fall dela med sig state så att både två är synkade. Till exemepl app som styr state av count och kan mata in data som props för både komponenterna så att både två har samma count state.  

- Vad är en side-effect (sidoeffekt) och vad är syftet med `useEffect`?
Side effect är någonting som körs vid sidan om av renderingen. När man till exempel fetchar data, starta timers eller lyssna på events. Syftet med det är att man till exempel inte ska fetcha eller anropa ett api varje gång sidan renderas. Man kanske vill fetcha bara en gång när sidan laddas eller när någontgin renderas en gång, och det gör man med ngotning som heter "dependencies".

- Vad är syftet med dependency-arrayen i `useEffect`?
Dependency är ett sätt att berätta om för sideeffekten när effekten ska köras. Den talar om vilka variabler som effekten är beroende på. En tom array [], innebär att den körs en gång vid mount, en array med en variable, till ex. [count], körs när count ändras, och ingen array -> körs efter varje render. 

<!-- 
## Extrauppgifter
   1. Skapa ett formulär för att lägga till ett nytt jobb:
   * Kontrollerade inputs (titel, företag, ort, etc.).
   * Vid submit: lägg till jobbet i jobblistan (local state).
   * Töm formuläret efter lyckad submit.
   2. Skapa en s.k. debounce i sökrutan (fördröjning av användarens input) med biblioteket Lodash eller React `useDeferredValue` (React 19). Implementera funktionaliteten som en s.k. custom hook.
   3. Implementera autocomplete i sökrutan. Egen funktion utan extra bibliotek. Använd Hook:en `useRef`.
   4. Visa en animerad loader när jobben laddas in. Använd en fördröjning med `setTimeout` om det behövs för att den ska visas. Tips: Använd `Promise.all` som väntar på både fetch och en 1 sekunds timeout.
   5. Utforska andra alternativ för datahämtning istället för useEffect. 
   * React Query / TanStack Query 
   * SWR (Vercel)
   * use() hook (React 19)
    -->

