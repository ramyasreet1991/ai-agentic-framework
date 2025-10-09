terraform {
  required_version = ">= 1.6.0"
  required_providers {
    vercel = {
      source  = "vercel/vercel"
      version = ">= 0.13.0"
    }
  }
}

variable "env" { type = string }
variable "project" { type = string }

provider "vercel" {
  api_token = var.vercel_api_token
}

variable "vercel_api_token" {
  type = string
  description = "Vercel API token"
}
