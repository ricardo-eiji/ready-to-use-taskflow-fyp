output "ecr_task_service_url" {
  value = module.ecr.task_service_url
}

output "ecr_user_service_url" {
  value = module.ecr.user_service_url
}

output "ecr_frontend_url" {
  value = module.ecr.frontend_url
}

output "rds_endpoint" {
  value     = module.rds.db_endpoint
  sensitive = true
}

output "eks_cluster_name" {
  value = module.eks.cluster_name
}

output "name_servers" {
  value = module.dns.name_servers
}

output "certificate_arn" {
  value = module.dns.certificate_arn
}