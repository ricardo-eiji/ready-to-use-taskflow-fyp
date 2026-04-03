# Route53 hosted zone for your domain
resource "aws_route53_zone" "main" {
  name = var.domain_name
  tags = { Name = "${var.project_name}-zone" }
}

# SSL Certificate via ACM (supports apex + wildcard)
resource "aws_acm_certificate" "main" {
  domain_name               = var.domain_name
  subject_alternative_names = ["*.${var.domain_name}"]
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }

  tags = { Name = "${var.project_name}-cert" }
}

# # DNS validation records - robust deduplication (Uncomment)

# resource "aws_route53_record" "cert_validation" {
#   for_each = {
#     for dvo in aws_acm_certificate.main.domain_validation_options :
#     "${dvo.domain_name}-${dvo.resource_record_type}" => dvo
#   }

#   allow_overwrite = true   # Important: allows overwriting if record already exists

#   zone_id = aws_route53_zone.main.zone_id
#   name    = each.value.resource_record_name
#   type    = each.value.resource_record_type
#   records = [each.value.resource_record_value]
#   ttl     = 60
# }

# Wait for certificate validation
resource "aws_acm_certificate_validation" "main" {
  certificate_arn         = aws_acm_certificate.main.arn
  # validation_record_fqdns = [for record in aws_route53_record.cert_validation : record.fqdn] # Uncomment if using DNS validation records
}