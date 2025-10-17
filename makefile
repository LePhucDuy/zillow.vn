COMPOSE_FILE := docker-compose.yml
SERVICE_NAME := zillow_api

.PHONY: build up down logs shell rebuild restart build-prod up-prod down-prod

build:
	docker compose -f $(COMPOSE_FILE) build

up:
	docker compose -f $(COMPOSE_FILE) up -d

down:
	docker compose -f $(COMPOSE_FILE) down --rmi local

logs:
	docker compose -f $(COMPOSE_FILE) logs -f $(SERVICE_NAME)

shell:
	docker compose -f $(COMPOSE_FILE) exec $(SERVICE_NAME) sh

rebuild: down build up

restart:
	docker compose -f $(COMPOSE_FILE) restart $(SERVICE_NAME)

build-prod:
	docker compose -f docker-compose.prod.yml build

up-prod:
	docker compose -f docker-compose.prod.yml up -d

down-prod:
	docker compose -f docker-compose.prod.yml down --rmi local
