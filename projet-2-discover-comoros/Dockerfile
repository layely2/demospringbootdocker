# ===== COMPILATION & PACKAGING DU PROJET =====
FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /app

# Les dépendances sont téléchargées dans une couche à part : elles ne sont refaites que si le pom.xml change.
COPY pom.xml .
RUN mvn -B -q dependency:go-offline || true

COPY src ./src
# Les tests se lancent avec « ./mvnw test » (voir README) ; l'image ne contient que l'application.
RUN mvn -B clean package -DskipTests


# ===== EXÉCUTION DE L'APPLICATION =====
FROM eclipse-temurin:17-jre

# Utilisateur non privilégié et dossier des médias (monté en volume par docker-compose)
RUN useradd --system --uid 1001 --create-home app \
    && mkdir -p /data/media \
    && chown -R app:app /data

WORKDIR /app
COPY --from=build /app/target/*.jar app.jar

ENV MEDIA_DIR=/data/media \
    JAVA_OPTS="-XX:MaxRAMPercentage=75"

USER app
EXPOSE 8090

# Vérifie que l'application répond « UP » (sans outil supplémentaire : bash suffit)
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
  CMD bash -c 'exec 3<>/dev/tcp/127.0.0.1/8090 && printf "GET /actuator/health HTTP/1.0\r\n\r\n" >&3 && grep -q UP <&3' || exit 1

ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar app.jar"]
