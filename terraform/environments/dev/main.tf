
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

# Look up ALB created by Kubernetes ingress (I need to uncomment after creating the cluster and deploying the ingress controller)

# data "aws_lb" "taskflow" {
#   count = var.enable_alb_lookup ? 1 : 0
#   name = "k8s-taskflow-taskflow-0d1f320786"
# }

# module "dns" {
#   source       = "../../modules/dns"
#   project_name = var.project_name
#   domain_name  = "ricardoeiji.space"
#   alb_dns_name = var.enable_alb_lookup && length(data.aws_lb.taskflow) > 0 ? data.aws_lb.taskflow[0].dns_name : "" # 
#   alb_zone_id  = var.enable_alb_lookup && length(data.aws_lb.taskflow) > 0 ? data.aws_lb.taskflow[0].zone_id  : "" # 
# }

data "aws_lb" "taskflow" {
  count = var.enable_alb_lookup ? 1 : 0

  name  = var.alb_name

  # tags = {
  #   "kubernetes.io/cluster/taskflow-cluster" = "owned"
  # }
}

module "dns" {
  source       = "../../modules/dns"
  project_name = var.project_name
  domain_name  = var.domain_name
  alb_dns_name = var.enable_alb_lookup && length(data.aws_lb.taskflow) > 0 ? data.aws_lb.taskflow[0].dns_name : ""
  alb_zone_id  = var.enable_alb_lookup && length(data.aws_lb.taskflow) > 0 ? data.aws_lb.taskflow[0].zone_id : ""
}