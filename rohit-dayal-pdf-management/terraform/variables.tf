variable "gcp_project_id" {
  description = "The GCP Project ID to deploy resources in."
  type        = string
  # Make sure to replace this or set it via environment variables
}

variable "gcp_region" {
  description = "The GCP region for the GKE cluster."
  type        = string
  default     = "asia-south1"
}

variable "cluster_name" {
  description = "The name for the GKE cluster."
  type        = string
  default     = "my-gcp-app-cluster"
}

variable "gcp_repo_name" {
  description = "The name of the Artifact Registry repository."
  type        = string
  default     = "my-app-repo"
}