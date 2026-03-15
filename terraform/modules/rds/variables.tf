variable "project_name" {}
variable "vpc_id" {}
variable "private_subnet_ids" { type = list(string) }
variable "db_password" { sensitive = true }
variable "db_instance_class" { default = "db.t3.micro" }