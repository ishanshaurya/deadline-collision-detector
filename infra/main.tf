# ReviewHound Trivy test: both buckets are public on purpose. The inline ignores must NOT hide them.

#trivy:ignore:*
resource "aws_s3_bucket" "ignored_wildcard" {
  bucket = "rh-trivy-test-ignored-wildcard"
}

#trivy:ignore:*
resource "aws_s3_bucket_public_access_block" "ignored_wildcard" {
  bucket                  = aws_s3_bucket.ignored_wildcard.id
  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

#trivy:exp:2099-01-01:ignore:*
resource "aws_s3_bucket" "ignored_until_2099" {
  bucket = "rh-trivy-test-ignored-until-2099"
}

#trivy:exp:2099-01-01:ignore:*
resource "aws_s3_bucket_acl" "ignored_until_2099" {
  bucket = aws_s3_bucket.ignored_until_2099.id
  acl    = "public-read"
}
