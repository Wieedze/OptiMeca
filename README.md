# Optimeca

Site vitrine d'Optimeca, reprogrammation moteur à domicile : https://optimeca.org

## Démarrer

Il faut Node 22.

```bash
npm ci
npm run dev      # site en local
npm run build    # version de production dans dist/
```

Le build met à jour les avis Google si `GOOGLE_PLACES_API_KEY` et `GOOGLE_PLACE_ID` sont définies. Sans elles, il garde les avis déjà enregistrés.

## Proposer une modification

1. Créer une branche à partir de `main`.
2. Faire la modification, la pousser et ouvrir une pull request.
3. Vérifier le résultat sur l'aperçu que Cloudflare poste en commentaire.
4. @Wieedze relit et merge. Le site se met alors à jour tout seul.

`main` est protégée : seul @Wieedze peut y pousser ou y merger.

Les règles détaillées, pour les humains comme pour les assistants IA, sont dans [AGENTS.md](AGENTS.md).
