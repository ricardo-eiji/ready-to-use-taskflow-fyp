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

variable "alb_name" {
  default = ""
}

variable "enable_alb_lookup" {
  description = "Enable ALB lookup via data source"
  type        = bool
  default     = true
}