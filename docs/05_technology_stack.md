# 5.0 Technology Stack Overview

This document lists the finalized technology stacks designated for the development and deployment of the instant messaging platform and integrated AI services.

## 5.1. Backend & API Infrastructure
*   **Primary Framework:** NestJS (for robust, scalable API services).
*   **API Documentation Standard:** Swagger (for automated documentation generation).

## 5.2. Frontend Client
*   **Core Library:** React
*   **Build Tool:** Vite
*   **Styling & UI:** MUI v6 (Components), Tailwind CSS v4 (Utility/Theming).

## 5.3. AI Model Providers
*   **Primary Development Target:** Google Gemini (for initial integration and complex generation/analysis tasks).
*   **Self-Hosted/Local Options:** Ollama / deepseek R1 (for privacy-sensitive or cost-optimized inference where applicable).

## Interdependencies

All AI services must adhere to contracts defined by the NestJS backend, potentially utilizing asynchronous processing patterns.