provider "kubernetes" {
  # This uses the gcloud command to get authentication tokens.
  # Ensure you have run 'gcloud container clusters get-credentials...'
  exec {
    api_version = "client.authentication.k8s.io/v1beta1"
    command     = "gcloud"
    args        = ["container", "clusters", "get-credentials", data.google_container_cluster.primary.name, "--region", data.google_container_cluster.primary.location]
  }
}

data "google_container_cluster" "primary" {
  name     = var.cluster_name
  location = var.gcp_region
  project  = var.gcp_project_id
}


resource "kubernetes_namespace" "app_namespace" {
  metadata {
    name = "my-app"
  }
}