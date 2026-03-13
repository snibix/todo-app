# ✅ Todo App

Une application de gestion de tâches fullstack en style **Kanban**, construite avec Spring Boot et React.

---

## 📸 Aperçu

Organisez vos tâches en colonnes : **Non commencé**, **En cours**, **En test** et **Terminé**. Créez, modifiez, déplacez et supprimez vos tâches en temps réel, avec persistance en base de données.

---

## 🛠️ Stack technique

### Backend
- **Java 21**
- **Spring Boot 3.5**
- **Spring Data JPA / Hibernate**
- **Spring Security**
- **MySQL**
- **Lombok**

### Frontend
- **React 18**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Shadcn**

---

## 📁 Structure du projet

```
todo-app/
├── backend/         # API REST Spring Boot
│   └── src/
│       └── main/java/com/todo/todo_app/
│           ├── controller/
│           ├── model/
│           ├── repository/
│           └── service/
└── frontend/        # Application React
    └── src/
        ├── components/
        ├── services/
        └── types/
```

---

## 🚀 Lancer le projet

### Prérequis
- Java 21+
- Node.js 18+
- MySQL (ex: Laragon, XAMPP)

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

L'API démarre sur `http://localhost:8080`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

L'app démarre sur `http://localhost:5173`

---

## 📡 Endpoints API

| Méthode | Endpoint        | Description              |
|---------|-----------------|--------------------------|
| GET     | `/tasks`        | Récupérer toutes les tâches |
| GET     | `/tasks/{id}`   | Récupérer une tâche      |
| POST    | `/tasks`        | Créer une tâche          |
| PUT     | `/tasks/{id}`   | Modifier une tâche       |
| DELETE  | `/tasks/{id}`   | Supprimer une tâche      |

---

## ⚙️ Configuration

Créez votre fichier `backend/src/main/resources/application.properties` :

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/todo_db
spring.datasource.username=root
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=update
spring.jpa.open-in-view=false
```

---

## ✨ Fonctionnalités

- 📋 Tableau Kanban avec 4 colonnes
- ➕ Création de tâches avec titre, description, statut et échéance
- ✏️ Modification des tâches
- 🗑️ Suppression des tâches
- ⬅️➡️ Déplacement des tâches entre colonnes
- 💾 Persistance en base de données MySQL

---

## 👤 Auteur

Projet réalisé dans le cadre d'un apprentissage du développement fullstack Java / React.
