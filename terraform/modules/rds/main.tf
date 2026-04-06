# RDS — managed PostgreSQL database
# Best practice: never run your own database server, use managed services
resource "aws_db_subnet_group" "main" {
  name       = "${var.project_name}-db-subnet-group"
  subnet_ids = var.private_subnet_ids  # RDS in private subnets — never public

  tags = { Name = "${var.project_name}-db-subnet-group" }
}

# Security group — controls who can connect to RDS
# Best practice: only allow traffic from inside the VPC, never from internet
resource "aws_security_group" "rds" {
  name   = "${var.project_name}-rds-sg"
  vpc_id = var.vpc_id

  ingress {
    from_port   = 5432
    to_port     = 5432
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/16"]  # only from within VPC
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = { Name = "${var.project_name}-rds-sg" }
}

resource "aws_db_instance" "main" {
  identifier        = "${var.project_name}-postgres"
  engine            = "postgres"
  engine_version    = "15.10"
  instance_class    = var.db_instance_class
  allocated_storage = 20

  db_name  = "taskmanagement"
  username = "taskuser"
  password = var.db_password

  db_subnet_group_name   = aws_db_subnet_group.main.name
  vpc_security_group_ids = [aws_security_group.rds.id]

  # Best practice: enable automated backups
  backup_retention_period = 7
  backup_window           = "03:00-04:00"

  # Best practice: enable deletion protection in prod (false for dev so we can destroy easily)
  deletion_protection = false
  skip_final_snapshot = true  # set to false in prod

  # Best practice: enable encryption at rest
  storage_encrypted = true

  tags = { Name = "${var.project_name}-postgres" }
}