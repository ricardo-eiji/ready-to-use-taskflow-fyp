output "task_service_url" {
  value = aws_ecr_repository.task_service.repository_url
}

output "user_service_url" {
  value = aws_ecr_repository.user_service.repository_url
}

output "frontend_url" {
  value = aws_ecr_repository.frontend.repository_url
}