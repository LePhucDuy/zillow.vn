# Zillow API system

## Requirements

- NodeJS version 20
- PostgreSQL
- Minio

## Libs

- NestJS
- TypeORM

## Installation

- Run `git submodule update --init --recursive` to get shared module
- Copy `.env.example` to `.env` and setup PostgreSQL, Redis connection info, Minio host and keys
- Run `npm install` command
- Run `npm run build` to build app
- Run `npm run migration:run` to migration database
- Run `npm run start:dev` for develop

## Run API

- Default host is [http://localhost:3000/api/v1/](http://localhost:3000/api/v1/)
- API Swagger: [http://localhost:3000/api-docs#/](http://localhost:3000/api-docs#/). Auth: `zillow/Zillowat123`
- Super admin account, phone: `0987654321`, password: `Zillow@123`

## Migration

- Run `npm run build` in the first time run in production
- Run `npm run migration:create --name=name_of_migration` to create migration
- After create migration, please run `npm run build` first then `npm run migration:run` command to apply migrations
- To revert, run `npm run migration:revert`
- No need to run `build` when using `npm run start:dev`

## Run in Production

- Prepair `.env` for production
- Run `make up` to build and start docker
- Run `make down` to stop containers
