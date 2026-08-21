# ---- Stage 1: Build Vite React Frontend ----
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm ci

COPY frontend/ ./
RUN npm run build

# ---- Stage 2: Python Backend & Unified Server ----
FROM python:3.12-slim

WORKDIR /app

# Install system utilities if needed
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    git \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend code
COPY agents/ ./agents/
COPY config/ ./config/
COPY crew/ ./crew/
COPY tasks/ ./tasks/
COPY tools/ ./tools/
COPY requirements/ ./requirements/
COPY main.py server.py ./

# Copy built frontend assets from Stage 1 into frontend/dist
COPY --from=frontend-builder /app/frontend/dist ./frontend/dist

# Ensure output directories exist
RUN mkdir -p output/requirements output/architecture output/source \
    output/tests output/reviews/security output/reviews/performance \
    output/reviews/maintainability output/reviews/test_coverage \
    output/final_report requirements

EXPOSE 5005

ENV PORT=5005
ENV PYTHONUNBUFFERED=1

CMD ["gunicorn", "--bind", "0.0.0.0:5005", "--workers", "2", "--timeout", "300", "server:app"]
