# terraform {
#   required_providers {
#     aws = {
#       source  = "hashicorp/aws"
#       version = "~> 5.0"
#     }
#   }
#   required_version = ">= 1.0"

#   # Remote state — shared, versioned, locked
#   backend "s3" {
#     bucket         = "taskflow-terraform-state-552490306900"
#     key            = "taskflow/dev/terraform.tfstate"
#     region         = "us-east-1"
#     dynamodb_table = "taskflow-terraform-locks"
#     encrypt        = true
#   }
# }

terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
  required_version = ">= 1.0"
}


provider "aws" {
  region = var.aws_region
}

module "vpc" {
  source       = "../../modules/vpc"
  project_name = var.project_name
  aws_region   = var.aws_region
}

module "ecr" {
  source       = "../../modules/ecr"
  project_name = var.project_name
}

module "rds" {
  source            = "../../modules/rds"
  project_name      = var.project_name
  vpc_id            = module.vpc.vpc_id
  private_subnet_ids = module.vpc.private_subnet_ids
  db_password       = var.db_password
}

module "eks" {
  source             = "../../modules/eks"
  project_name       = var.project_name
  vpc_id             = module.vpc.vpc_id
  private_subnet_ids = module.vpc.private_subnet_ids
}

module "dns" {
  source       = "../../modules/dns"
  project_name = var.project_name
  domain_name  = "ricardoeiji.space"
}