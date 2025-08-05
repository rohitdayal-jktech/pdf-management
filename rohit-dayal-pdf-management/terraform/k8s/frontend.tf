resource "kubernetes_deployment" "frontend" {
  metadata {
    name      = "frontend-deployment"
    namespace = kubernetes_namespace.app_namespace.metadata[0].name
  }
  spec {
    replicas = 2
    selector {
      match_labels = {
        app = "frontend"
      }
    }
    template {
      metadata {
        labels = {
          app = "frontend"
        }
      }
      spec {
        container {
          name  = "frontend"
          # UPDATED: Image path points to Google Artifact Registry
          image = "${var.gcp_region}-docker.pkg.dev/${var.gcp_project_id}/${var.gcp_repo_name}/my-react-frontend:latest"
          ports {
            container_port = 5173
          }
          env_from {
            config_map_ref { name = kubernetes_config_map.frontend_config.metadata[0].name }
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "frontend_service" {
  metadata {
    name      = "frontend-service"
    namespace = kubernetes_namespace.app_namespace.metadata[0].name
  }
  spec {
    selector = { app = "frontend" }
    ports {
      port        = 80
      target_port = 5173
    }
    type = "LoadBalancer"
  }
}