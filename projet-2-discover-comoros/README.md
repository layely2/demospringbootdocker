# Discover Comoros

Plateforme web touristique et culturelle de l'Union des Comores : site immersif en **français, anglais et arabe (RTL)**,
backend **Spring Boot**, base de données **PostgreSQL**, le tout conteneurisé avec **Docker Compose**.

Le site remplace entièrement l'ancienne page « Hello » du projet : l'ancien contrôleur, l'ancien service et l'ancienne
page n'existent plus. L'architecture technique d'origine est conservée : Spring Boot 4.2 / Java 17, Maven Wrapper (`mvnw`),
port **9999**, package `com.groupeisi.demospringbootl3gl`, `Dockerfile` multi-étapes, limite d'upload de 5 Mo.

## Lancer le projet

### Option 1 — VS Code, sans Docker (le plus simple)
Prérequis : JDK 17 ou plus. Dans le terminal VS Code, à la racine du projet :

```bash
# Windows
.\mvnw.cmd spring-boot:run
# Linux / macOS
chmod +x mvnw && ./mvnw spring-boot:run
```
Ouvrez **http://localhost:9999**. Cette option utilise une base H2 en mémoire (les témoignages et messages sont perdus
à l'arrêt). Le contenu éditorial est rechargé à chaque démarrage par les migrations Flyway.

### Option 2 — Docker Compose (application + PostgreSQL)
```bash
copy .env.example .env        # Windows   (Linux/macOS : cp .env.example .env)
# éditez .env : changez DB_PASSWORD, et ADMIN_PASSWORD si vous voulez la modération
docker compose up --build
```
Ouvrez **http://localhost:9999**. Arrêt : `docker compose down` (les données restent dans le volume `pgdata` ;
`docker compose down -v` les supprime).

Le conteneur de base n'expose aucun port vers l'extérieur ; seule l'application est accessible. L'état de santé
est visible avec `docker compose ps` (colonne *healthy*).

### Tests
```bash
./mvnw test          # Windows : .\mvnw.cmd test
```
Tests unitaires + tests de bout en bout (serveur HTTP réel, migrations réelles, modération, en-têtes de sécurité).

## Architecture

```
src/main/java/com/groupeisi/demospringbootl3gl/
  config/       SecurityConfig (CSP, en-têtes, HTTP Basic pour /api/admin), WebConfig (dossier media/)
  domain/       Entités JPA : Island, Place, ContentItem, Testimonial(+Photo), ContactMessage
  repository/   Spring Data JPA
  service/      ContentService (cache par langue), SearchService, TestimonialService, ContactService, RateLimiter...
  web/          Contrôleurs REST + gestion uniforme des erreurs
  dto/          Objets renvoyés par l'API (records)
src/main/resources/
  db/migration/ V1__schema.sql (schéma), V2__seed_content.sql (contenu FR/EN/AR, généré)
  static/       Frontend : index.html, css/, js/, vendor/ (Bootstrap 5, Leaflet, polices : tout est embarqué, aucun CDN)
tools/seed_source.py   Source éditoriale trilingue + générateur de V2__seed_content.sql
```

| Route | Rôle |
|---|---|
| `GET /api/content?lang=fr\|en\|ar` | Tout le contenu du site dans une langue |
| `GET /api/islands/{slug}` | Détail d'une île |
| `GET /api/search?q=...&lang=...` | Recherche (insensible aux accents) |
| `GET/POST /api/testimonials` | Témoignages validés / dépôt d'un témoignage (photo facultative) |
| `POST /api/contact` | Formulaire de contact |
| `GET /api/media` | Médias réels disponibles |
| `/api/admin/**` | Modération (authentification requise) |
| `GET /actuator/health` | Santé (utilisée par Docker) |

**Modifier le contenu** : éditez `tools/seed_source.py`, lancez `python3 tools/seed_source.py` pour régénérer
`V2__seed_content.sql`. Si une base existe déjà, ajoutez plutôt une nouvelle migration `V3__...sql` (Flyway refuse de
modifier une migration déjà appliquée).

## Sécurité

- Aucun texte venant de l'API n'est inséré en HTML : tout passe par `textContent` (anti-XSS).
- En-têtes : Content-Security-Policy stricte (scripts, styles, polices uniquement depuis le site ; seules les tuiles
  OpenStreetMap sont autorisées en image), `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Formulaires : validation côté client et serveur, champ piège anti-robots, limitation de débit par IP.
  Derrière un reverse proxy, démarrez avec `SERVER_FORWARD_HEADERS_STRATEGY=framework` pour que l'IP réelle soit utilisée.
- Photos : type réel vérifié sur les premiers octets (JPEG, PNG, GIF, WebP), 5 Mo maximum, servies avec `nosniff`.
- **Aucun témoignage n'est publié avant validation.** La modération se fait sur `/admin.html` (identifiants
  `ADMIN_USERNAME` / `ADMIN_PASSWORD`). Sans `ADMIN_PASSWORD`, aucun compte n'existe : la modération est désactivée.
  Utilisez HTTPS en production (reverse proxy), car l'authentification est de type HTTP Basic.
- Conteneur : exécution sous un utilisateur non root, base non exposée, mots de passe via `.env` (ignoré par Git).

## Médias : photos et vidéos réelles

Le site n'embarque **aucune photographie** : je ne pouvais pas en obtenir dont les droits soient vérifiés. Tant qu'un
média manque, le site affiche une illustration vectorielle aux couleurs du pays (elle ne se présente pas comme une photo).
Pour mettre vos propres images, sans reconstruire l'application :

1. Déposez le fichier dans le dossier `media/` (monté dans Docker) avec comme nom la **clé** du contenu :
   `hero.jpg` (ou `hero.mp4` pour une vidéo d'accueil), `cta.jpg`, `island-grande-comore.jpg`, `island-anjouan.jpg`,
   `island-moheli.jpg`, `island-mayotte.jpg`, `nature-beaches.jpg`, `nature-lagoon.jpg`, `nature-reef.jpg`,
   `nature-volcano.jpg`, `nature-forest.jpg`, `nature-waterfall.jpg`, `nature-turtles.jpg`, `nature-wildlife.jpg`,
   `nature-mountains.jpg`, `media-aerial.jpg|mp4`, `media-villages.jpg`, `media-daily.jpg`, `media-events.jpg|mp4`,
   `media-nature.jpg`, `culture-<anda|dances|music|clothing|ceremonies|family|crafts|values>.jpg`,
   `dish-<langouste|pilao|mkatra|grillades|batabata|mataba|samboussa|fruits>.jpg`.
   Formats : jpg, png, webp (images), mp4, webm (vidéos).
2. **Droits d'utilisation** : ajoutez un fichier texte du même nom (`nature-beaches.txt`) dont la première ligne indique
   l'auteur et la licence, par exemple `Photo : Prénom Nom, CC BY-SA 4.0`. Ce crédit s'affiche sur l'image.
   N'utilisez que des images dont vous détenez les droits ou sous licence libre (Wikimedia Commons, par ex.).
3. Rechargez la page : `GET /api/media` détecte les nouveaux fichiers (rien à redémarrer).

## Contenu et points d'attention

- Les textes ne reprennent que des informations vérifiées dans des sources publiques ; aucune statistique n'est inventée
  (les chiffres clés sont arrondis ou datés « estimation »). Relisez-les avant publication, en particulier : le plat
  *batabata* (description volontairement prudente, aucune source fiable trouvée), les « figures historiques »
  et les coordonnées de la carte (précision d'environ quelques kilomètres).
- **Mayotte** est présentée avec le même traitement que les autres îles, avec une note de statut neutre :
  administrée par la France, revendiquée par l'Union des Comores.
- Les liens de réseaux sociaux sont des liens de **partage** de la page (Facebook, X, WhatsApp). Pour ajouter vos comptes
  officiels, ajoutez-les dans le pied de page de `static/index.html`.
- Variables d'environnement : `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `ADMIN_USERNAME`,
  `ADMIN_PASSWORD`, `MEDIA_DIR`, `APP_PORT` (Compose), `SPRING_PROFILES_ACTIVE` (`docker` = PostgreSQL).
