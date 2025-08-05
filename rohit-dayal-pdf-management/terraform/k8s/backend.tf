resource "kubernetes_deployment" "backend" {
  metadata {
    name      = "backend-deployment"
    namespace = kubernetes_namespace.app_namespace.metadata[0].name
  }
  spec {
    replicas = 2
    selector {
      match_labels = {
        app = "backend"
      }
    }
    template {
      metadata {
        labels = {
          app = "backend"
        }
      }
      spec {
        container {
          name  = "backend"
          # UPDATED: Image path points to Google Artifact Registry
          image = "${var.gcp_region}-docker.pkg.dev/${var.gcp_project_id}/${var.gcp_repo_name}/my-fastapi-backend:latest"
          ports {
            container_port = 8000
          }
          env_from {
            config_map_ref { name = kubernetes_config_map.backend_config.metadata[0].name }
          }
          env_from {
            secret_ref { name = kubernetes_secret.backend_secret.metadata[0].name }
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "backend_service" {
  metadata {
    name      = "backend-service"
    namespace = kubernetes_namespace.app_namespace.metadata[0].name
  }
  spec {
    selector = { app = "backend" }
    ports {
      port        = 8000
      target_port = 8000
    }
    type = "ClusterIP"
  }
}