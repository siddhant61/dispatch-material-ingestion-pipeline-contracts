/**
 * Shared TypeScript interfaces for the Material Ingestion Pipeline API.
 * These interfaces define the canonical request and response models for API consumers.
 */

/**
 * Represents the request payload for initiating a new pipeline run.
 */
export interface PipelineRunRequest {
  materialId: string;
  sourceType: string;
  configuration: Record<string, any>; // Flexible configuration object for the pipeline
  priority?: number; // Optional priority for the pipeline run
  callbackUrl?: string; // Optional URL for status updates
}

/**
 * Represents the response after successfully initiating a pipeline run.
 */
export interface PipelineRunResponse {
  runId: string;
  status: 'QUEUED' | 'RUNNING' | 'FAILED' | 'COMPLETED';
  message: string;
  timestamp: string; // ISO 8601 format
}

/**
 * Represents the status of an ongoing or completed pipeline run.
 */
export interface PipelineStatusResponse {
  runId: string;
  status: 'QUEUED' | 'RUNNING' | 'FAILED' | 'COMPLETED' | 'CANCELLED';
  progress: number; // Percentage completion (0-100)
  currentStage?: string; // e.g., 'Extraction', 'Validation', 'Embedding'
  details?: Record<string, any>; // Additional details about the current stage or overall run
  errors?: ApiError[]; // List of errors encountered during the run
  startTime: string; // ISO 8601 format
  endTime?: string; // ISO 8601 format, if completed or failed
}

/**
 * Represents the response containing visualization data for a pipeline run.
 */
export interface PipelineVisualizationResponse {
  runId: string;
  visualizationType: 'graph' | 'mermaid' | 'image_url';
  data: string; // Graph definition (e.g., Mermaid syntax), base64 image, or URL
  description?: string;
}

/**
 * Represents the response containing a detailed report for a pipeline run.
 */
export interface PipelineReportResponse {
  runId: string;
  reportFormat: 'json' | 'pdf' | 'html';
  reportContent: Record<string, any> | string; // JSON object or URL/base64 content
  generatedAt: string; // ISO 8601 format
}

/**
 * Standardized error response format for API errors.
 */
export interface ApiError {
  code: string; // A unique, machine-readable error code (e.g., 'VALIDATION_ERROR', 'UNAUTHORIZED')
  message: string; // A human-readable error message
  details?: Record<string, any>; // Optional additional details about the error
  timestamp: string; // ISO 8601 format
}

/**
 * Represents a generic health check response.
 */
export interface HealthCheckResponse {
  status: 'OK' | 'DEGRADED' | 'UNAVAILABLE';
  version: string;
  timestamp: string; // ISO 8601 format
  dependencies?: Record<string, 'OK' | 'DEGRADED' | 'UNAVAILABLE'>;
}