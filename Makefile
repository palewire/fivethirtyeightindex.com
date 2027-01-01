.DEFAULT_GOAL := help

.PHONY: help install dev check build verify

help: ## Show available commands
	@awk 'BEGIN {FS = ":.*## "}; /^[a-zA-Z0-9_-]+:.*## / {printf "%-10s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install the site's locked packages
	cd web && npm ci

dev: ## Run the site locally
	cd web && npm run dev

check: ## Type-check the site
	cd web && npm run check

build: ## Build the site into web/build/
	cd web && npm run build

verify: check build ## Check and build
