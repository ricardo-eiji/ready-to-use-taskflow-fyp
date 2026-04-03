variable "aws_region" {
  default = "us-east-1"
}

variable "project_name" {
  default = "taskflow"
}

variable "db_password" {
  description = "RDS PostgreSQL password"
  sensitive   = true  # never printed in logs
}

variable "domain_name" {
  default = "ricardoeiji.space"
}