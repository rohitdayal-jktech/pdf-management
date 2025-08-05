# Secret for PostgreSQL credentials
resource "kubernetes_secret" "postgres_secret" {
  metadata {
    name      = "postgres-secret"
    namespace = kubernetes_namespace.app_namespace.metadata[0].name
  }
  data = {
    POSTGRES_USER     = "rohit"
    POSTGRES_PASSWORD = "password" # For production, use a secrets manager
  }
}

# Secret for Backend application
resource "kubernetes_secret" "backend_secret" {
  metadata {
    name      = "backend-secret"
    namespace = kubernetes_namespace.app_namespace.metadata[0].name
  }
  data = {
    # Replace with your actual secrets
    JWT_SECRET_KEY  = "8ffe3c59e4ce290ae7b5fd4f4ba163a3dfba3180"
    GEMINI_API_KEY  = "AIzaSyBlGBNJp6B4fec6AmhfvJRc2VndDyLy9Ec"
  }
}

# ConfigMap for PostgreSQL
resource "kubernetes_config_map" "postgres_config" {
  metadata {
    name      = "postgres-config"
    namespace = kubernetes_namespace.app_namespace.metadata[0].name
  }
  data = {
    POSTGRES_DB = "bookdb"
  }
}

# ConfigMap for Backend application
resource "kubernetes_config_map" "backend_config" {
  metadata {
    name      = "backend-config"
    namespace = kubernetes_namespace.app_namespace.metadata[0].name
  }
  data = {
    # Kubernetes uses service names for DNS. `postgres-service` is the name of our DB service.
    DATABASE_URL                = "postgresql+asyncpg://rohit:${kubernetes_secret.postgres_secret.data.POSTGRES_PASSWORD}@postgres-service:5432/bookdb"
    ACCESS_TOKEN_EXPIRE_MINUTES = "60"
    JWT_ALGORITHM               = "HS256"
    FILE_STORAGE_PATH           = "/app/uploaded_books"
    # Assuming OLLAMA is running elsewhere and accessible
    OLLAMA_HOST                 = "http://172.17.0.1:8080"
  }
  depends_on = [kubernetes_secret.postgres_secret]
}

# ConfigMap for Frontend to know the backend URL
resource "kubernetes_config_map" "frontend_config" {
  metadata {
    name = "frontend-config"
    namespace = kubernetes_namespace.app_namespace.metadata[0].name
  }
  data = {
    # The frontend will call the backend via its internal service name
    VITE_API_BASE_URL = "http://backend-service:8000"
  }
}