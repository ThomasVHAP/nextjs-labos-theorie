# Demo nextjs

## "use client"
usestate wordt via de browser gedaan. Je hebt "use client" daarvoor nodig.

## routing & loading "spinner"
in elke route folder en op app "/". Kun je een loading.tsx aanmaken. Dat verwijderd ook de unsaved cache error.

## error handler
elke map kan zijn eigen Error.tsx hebben

# Route
toevoegen aan de next.config.ts voor statische routes: typedRoutes: true. Het geeft ook auto completion voor routes. In layout kun je de NavBar component steken. LayoutProps<"/"> voor op de route.