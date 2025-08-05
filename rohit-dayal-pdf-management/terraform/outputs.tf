output "gke_cluster_name" {
  description = "GKE Cluster Name"
  value       = module.gke.name
}

output "gke_cluster_endpoint" {
  description = "Endpoint for GKE control plane."
  value       = module.gke.endpoint
}