# Using the official GKE module for best practices
module "gke" {
  source  = "terraform-google-modules/kubernetes-engine/google"
  version = "31.0.0"

  project_id                 = var.gcp_project_id
  name                       = var.cluster_name
  region                     = var.gcp_region
  zones                      = ["${var.gcp_region}-a", "${var.gcp_region}-b"]
  network                    = "default" # Using the default VPC for simplicity
  subnetwork                 = "default"
  ip_range_pods              = "pods-range"
  ip_range_services          = "services-range"
  create_service_account     = false # Using default service account

  node_pools = [
    {
      name           = "default-node-pool"
      machine_type   = "e2-medium"
      min_count      = 1
      max_count      = 3
      node_locations = "${var.gcp_region}-a,${var.gcp_region}-b"
    },
  ]
}