# GreenStrategy

GreenStrategy is a weather dashboard for Zaporizhzhia. It compares live data from OpenWeatherMap with local meteorological readings from the university weather station, served through Home Assistant. The app stores hourly snapshots, shows recent history, draws comparison charts, and keeps sensor points on a map.

I built this project from scratch: idea, Docker environment, backend integrations, MongoDB models, React UI, charts, map, and bilingual interface.

<img width="1375" height="866" alt="Screenshot from 2026-12-28 12-16-54" src="https://github.com/user-attachments/assets/6ab1a060-e69b-4511-86e5-3b566a305da0" />
<img width="1375" height="955" alt="Screenshot from 2026-12-28 12-17-07" src="https://github.com/user-attachments/assets/efd0d3fe-3b0d-4417-86a9-a2da8f7520d3" />

## Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite, Redux Toolkit, Chart.js, Leaflet, i18next, Sass |
| Backend | Node.js, Express, Mongoose, node-schedule |
| Data | MongoDB for snapshots and map points |
| Local station | Home Assistant REST API, entity `weather.forecast_home_assistant` |
| External API | OpenWeatherMap current weather for Zaporizhzhia |
| Infra | Docker Compose: client, API, MongoDB, Home Assistant |

## Features

- Side-by-side current weather: local station vs OpenWeatherMap
- Last 7 local readings and last 7 daily averages
- 30-day comparison charts for temperature, wind, clouds, and pressure
- Interactive map of campus sensor points with create/delete
- Ukrainian / English UI, including map tiles
- Hourly job that saves both weather sources into MongoDB

## What I did

I implemented the whole weather product myself:

- project scaffold, client/server split, Docker Compose
- Home Assistant integration for the university station
- OpenWeatherMap integration
- MongoDB models for local data, OpenWeather data, and map points
- REST controllers and period aggregations (`7-latest`, `7-days`, `30-days`)
- scheduled ETL that persists both sources every hour
- Redux slices and dashboard UI
- Chart.js comparison graphs
- Leaflet map centered on the NU Zaporizhzhia Polytechnic campus
- i18n translator and language switcher

The chatbot/Ecobot work lives on a separate `chat-bot` branch and was added later by another contributor. The weather dashboard on `master` is my implementation.

## Recruiter highlights

- Integration of two independent weather sources into one comparison product
- Local hardware/station data via Home Assistant, public forecast via OpenWeatherMap
- Time-series storage and Mongo aggregation for daily averages
- Scheduled data collection without a separate worker service
- Geospatial UI for physical sensor locations
- Dockerized multi-service local environment

## Run locally

```bash
docker compose -f docker-compose-dev.yaml up --build
