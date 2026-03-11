# EmpathLink Deployment Guide

## Table of Contents
1. [Deployment Architecture](#deployment-architecture)
2. [CI/CD Pipeline](#cicd-pipeline)
3. [Docker Deployment](#docker-deployment)
4. [Kubernetes Deployment](#kubernetes-deployment)
5. [Cloud Provider Guides](#cloud-provider-guides)
6. [Environment Management](#environment-management)
7. [Monitoring & Alerting](#monitoring--alerting)
8. [Scaling](#scaling)

## Deployment Architecture

### Overview

EmpathLink uses a modern three-tier architecture:

```
┌─────────────────────────────────────────┐
│           Client Layer                   │
│   React Frontend (CDN)                   │
│   Browser-based (React 19)               │
└──────────────────┬──────────────────────┘
                   │ HTTPS
┌──────────────────▼──────────────────────┐
│      Application Layer                   │
│   FastAPI Backend (Uvicorn)              │
│   Python 3.11 + Async Workers            │
└──────────────────┬──────────────────────┘
                   │ Secure Connection
┌──────────────────▼──────────────────────┐
│       Data Layer                         │
│   PostgreSQL (Supabase)                  │
│   Row-Level Security Policies            │
│   Real-time Subscriptions                │
└─────────────────────────────────────────┘
```

## CI/CD Pipeline

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches:
      - main
      - staging
  pull_request:
    branches:
      - main

jobs:
  lint-and-test:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [18.x]
        python-version: [3.11]
    
    steps:
      # Checkout
      - uses: actions/checkout@v3
      
      # Setup Python
      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: ${{ matrix.python-version }}
          cache: 'pip'
      
      # Install backend dependencies
      - name: Install backend dependencies
        run: |
          python -m pip install --upgrade pip
          pip install -r backend/requirements.txt
      
      # Lint backend
      - name: Lint backend
        run: |
          pip install flake8 black isort
          black --check backend/
          isort --check-only backend/
          flake8 backend/
      
      # Test backend
      - name: Test backend
        run: |
          cd backend
          pytest --cov=app --cov-report=xml
      
      # Setup Node
      - name: Set up Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'
          cache-dependency-path: frontend/package-lock.json
      
      # Install frontend dependencies
      - name: Install frontend dependencies
        run: |
          cd frontend
          npm ci
      
      # Lint frontend
      - name: Lint frontend
        run: |
          cd frontend
          npm run lint
      
      # Build frontend
      - name: Build frontend
        run: |
          cd frontend
          npm run build
      
      # Upload coverage
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./backend/coverage.xml
          flags: backend
  
  security-scan:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Run Trivy vulnerability scanner
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: 'fs'
          scan-ref: '.'
          format: 'sarif'
          output: 'trivy-results.sarif'
      
      - name: Upload Trivy results
        uses: github/codeql-action/upload-sarif@v2
        with:
          sarif_file: 'trivy-results.sarif'
  
  deploy-staging:
    needs: [lint-and-test, security-scan]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/staging' && github.event_name == 'push'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to staging
        env:
          DEPLOYMENT_KEY: ${{ secrets.STAGING_DEPLOYMENT_KEY }}
          STAGING_URL: ${{ secrets.STAGING_URL }}
        run: |
          # Deploy backend
          # Deploy frontend
          # Run migrations
          echo "Deploying to staging..."
  
  deploy-production:
    needs: [lint-and-test, security-scan]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to production
        env:
          PRODUCTION_KEY: ${{ secrets.PRODUCTION_DEPLOYMENT_KEY }}
          PRODUCTION_URL: ${{ secrets.PRODUCTION_URL }}
        run: |
          echo "Deploying to production..."
          # Add deployment steps
```

## Docker Deployment

### Dockerfile for Backend

Create `backend/Dockerfile`:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY app/ ./app
COPY .env.example .env

# Expose port
EXPOSE 8000

# Health check
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
    CMD python -c "import requests; requests.get('http://localhost:8000/health')"

# Run application
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Dockerfile for Frontend

Create `frontend/Dockerfile`:

```dockerfile
# Build stage
FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

RUN npm install -g http-server

COPY --from=builder /app/dist ./dist

EXPOSE 3000

HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
    CMD wget --quiet --tries=1 --spider http://localhost:3000 || exit 1

CMD ["http-server", "dist", "-p", "3000", "-c-1", "-z"]
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    environment:
      - SUPABASE_URL=${SUPABASE_URL}
      - SUPABASE_ANON_KEY=${SUPABASE_ANON_KEY}
      - SUPABASE_SERVICE_ROLE_KEY=${SUPABASE_SERVICE_ROLE_KEY}
      - JWT_SECRET_KEY=${JWT_SECRET_KEY}
      - ENVIRONMENT=development
    volumes:
      - ./backend:/app
    command: uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
    networks:
      - empathlink

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - VITE_SUPABASE_URL=${VITE_SUPABASE_URL}
      - VITE_SUPABASE_ANON_KEY=${VITE_SUPABASE_ANON_KEY}
      - VITE_GOOGLE_CLIENT_ID=${VITE_GOOGLE_CLIENT_ID}
      - VITE_API_BASE_URL=http://localhost:8000/api/v1
    depends_on:
      - backend
    networks:
      - empathlink

networks:
  empathlink:
    driver: bridge
```

## Kubernetes Deployment

### Backend Deployment

Create `k8s/backend-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: empathlink-backend
  namespace: empathlink
  labels:
    app: backend
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
      - name: backend
        image: empathlink/backend:latest
        imagePullPolicy: Always
        ports:
        - containerPort: 8000
        env:
        - name: SUPABASE_URL
          valueFrom:
            secretKeyRef:
              name: empathlink-secrets
              key: supabase-url
        - name: SUPABASE_SERVICE_ROLE_KEY
          valueFrom:
            secretKeyRef:
              name: empathlink-secrets
              key: supabase-service-role-key
        - name: JWT_SECRET_KEY
          valueFrom:
            secretKeyRef:
              name: empathlink-secrets
              key: jwt-secret-key
        - name: ENVIRONMENT
          value: "production"
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 8000
          initialDelaySeconds: 10
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /health
            port: 8000
          initialDelaySeconds: 5
          periodSeconds: 5

---
apiVersion: v1
kind: Service
metadata:
  name: empathlink-backend-service
  namespace: empathlink
spec:
  type: ClusterIP
  ports:
  - port: 8000
    targetPort: 8000
    protocol: TCP
  selector:
    app: backend

---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: backend-hpa
  namespace: empathlink
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: empathlink-backend
  minReplicas: 3
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
```

### Frontend Deployment

Create `k8s/frontend-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: empathlink-frontend
  namespace: empathlink
  labels:
    app: frontend
spec:
  replicas: 2
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
      - name: frontend
        image: empathlink/frontend:latest
        imagePullPolicy: Always
        ports:
        - containerPort: 3000
        env:
        - name: VITE_SUPABASE_URL
          valueFrom:
            secretKeyRef:
              name: empathlink-secrets
              key: supabase-url
        - name: VITE_API_BASE_URL
          value: "https://api.empathlink.example.com/api/v1"
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "256Mi"
            cpu: "200m"
        livenessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5

---
apiVersion: v1
kind: Service
metadata:
  name: empathlink-frontend-service
  namespace: empathlink
spec:
  type: LoadBalancer
  ports:
  - port: 80
    targetPort: 3000
    protocol: TCP
  selector:
    app: frontend
```

## Cloud Provider Guides

### Railway

1. Connect GitHub repository
2. Create environment variables:
   ```
   SUPABASE_URL=your_url
   SUPABASE_SERVICE_ROLE_KEY=your_key
   JWT_SECRET_KEY=your_key
   ```
3. Deploy:
   ```bash
   railway up --detach
   ```

### Vercel

For frontend deployment:

```bash
npm install -g vercel
vercel login
vercel deploy --prod

# Or connect GitHub directly via Vercel dashboard
```

### PlanetScale

For database:

1. Create PlanetScale account
2. Create database
3. Get connection string
4. Update Supabase connection

### Render

For both frontend and backend:

```bash
# Backend
render deploy --name empathlink-backend

# Frontend
vercel deploy --prod
```

## Environment Management

### Staging Environment

Use staging Supabase project (separate credentials):

```bash
# .env.staging
SUPABASE_URL=https://staging-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=staging_key_here
ENVIRONMENT=staging
```

### Production Environment

Use production Supabase project with hardened security:

```bash
# .env.production (not in repo, set in hosting)
SUPABASE_URL=https://prod-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=prod_key_here
ENVIRONMENT=production
JWT_SECRET_KEY=strong_random_key
```

### Environment Variables Strategy

```
Local Development:
├── .env (git ignored)
└── .env.example (template)

Staging:
├── GitHub Secrets (staging branch)
└── Vercel/Railway Environment Variables

Production:
├── GitHub Secrets (main branch)
├── Encryption at rest in GitHub
└── Rotation every 90 days
```

## Monitoring & Alerting

### Application Monitoring

**Sentry for Error Tracking:**

```python
# In app/main.py
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration

sentry_sdk.init(
    dsn=settings.SENTRY_DSN,
    integrations=[FastApiIntegration()],
    traces_sample_rate=0.1,
    environment=settings.ENVIRONMENT,
)
```

### Infrastructure Monitoring

**Prometheus + Grafana:**

```yaml
# prometheus.yml
scrape_configs:
  - job_name: 'empathlink'
    static_configs:
      - targets: ['localhost:8000']
    metrics_path: '/metrics'
```

### Logging

**Centralized Logging:**

```python
import logging
from pythonjsonlogger import jsonlogger

# Configure JSON logging for ELK/Datadog
handler = logging.StreamHandler()
formatter = jsonlogger.JsonFormatter()
handler.setFormatter(formatter)
logger = logging.getLogger()
logger.addHandler(handler)
```

### Health Checks

**Endpoint for monitoring:**

```http
GET /health

Response:
{
  "status": "healthy",
  "database": "connected",
  "version": "0.1.0"
}
```

## Scaling

### Horizontal Scaling

#### Backend
- Run multiple Uvicorn processes behind load balancer
- Use Redis for session state (optional)
- DB connection pooling via PgBouncer

#### Frontend
- Deploy to CDN (Cloudflare, CloudFront)
- Enable caching headers
- Lazy load components

### Vertical Scaling

- Increase pod/container resources
- Upgrade database plan (Supabase)
- More CPU/RAM for servers

### Caching Strategy

```
Request Flow:
Client
  ↓ (Cloudflare Cache)
  ↓ (Browser Cache - via Cache-Control headers)
  ↓ (Redis Cache - for frequent queries)
  ↓ (Database)
```

### Database Optimization

- Create indexes on hot columns
- Use connection pooling
- Archive old data
- Monitor query performance

## Backup & Recovery

### Database Backups

Supabase provides:
- Daily automated backups
- Point-in-time recovery
- 30-day retention

Manually backup:
```bash
pg_dump -h host -U user -d database > backup.sql
```

### Disaster Recovery

- RTO (Recovery Time Objective): < 1 hour
- RPO (Recovery Point Objective): < 1 day
- Test recovery monthly

## Security in Deployment

- ✅ Secrets in environment variables (not code)
- ✅ HTTPS/TLS everywhere
- ✅ Restrict outbound connections
- ✅ Run health checks
- ✅ Enable audit logging
- ✅ Regular security patches
- ✅ Network isolation (VPC/Private networks)

## Deployment Checklist

Before deploying to production:

- [ ] All tests passing
- [ ] Security scan clean
- [ ] Code review approved
- [ ] Database migrations tested in staging
- [ ] Environment variables configured
- [ ] Secrets rotated
- [ ] Monitoring alerts configured
- [ ] Backup strategy in place
- [ ] Incident response plan ready
- [ ] Team trained on runbooks
