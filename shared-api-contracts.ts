/**
 * @file Shared TypeScript interfaces for the Material Ingestion Pipeline API.
 * These contracts define the expected structure for API requests and responses,
 * facilitating consistent integration for client applications.
 */

/**
 * Represents a request to initiate a new material ingestion pipeline run.
 */
export interface IPipelineRunRequest {
  pipelineConfigId: string; // Unique identifier for the pipeline configuration to use
  inputData: Record<string, any>; // The raw input data for the pipeline, e.g., document content, URLs
  callbackUrl?: string; // Optional URL for the API to send status updates or webhooks
  metadata?: Record<string, any>; // Optional additional metadata to associate with the run
}

/**
 * Represents the response after successfully initiating a pipeline run.
 */
export interface IPipelineRunResponse {
  runId: string; // A unique identifier for the initiated pipeline run
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'; // Current status of the run
  message: string; // A brief message about the status, e.g., "Pipeline run initiated successfully"
  submittedAt: string; // ISO 8601 timestamp when the run was submitted
}

/**
 * Represents the detailed status of an ongoing or completed pipeline run.
 */
export interface IPipelineStatusResponse {
  runId: string; // The unique identifier for the pipeline run
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'; // Current status of the run
  progress: number; // Percentage completion of the pipeline run (0-100)
  currentStage?: string; // Optional: Describes the current stage of processing (e.g., "Data Validation", "Embedding Generation")
  reportUrl?: string; // Optional: URL to a detailed report once the pipeline is completed
  visualizationUrl?: string; // Optional: URL to a visualization of the pipeline's output
  error?: IPipelineErrorDetail; // Present if the status is 'FAILED'
  lastUpdatedAt: string; // ISO 8601 timestamp of the last status update
}

/**
 * Represents a standardized error detail object within an API response.
 */
export interface IPipelineErrorDetail {
  code: string; // Application-specific error code (e.g., "VALIDATION_ERROR", "PIPELINE_FAILED")
  message: string; // A human-readable error message
  traceId?: string; // Optional: A unique ID to trace the error in logs
}

/**
 * Represents a standardized error response structure for API calls.
 */
export interface IPipelineErrorResponse {
  statusCode: number; // The HTTP status code of the error (e.g., 400, 500)
  errorCode: string; // An application-specific error code
  message: string; // A human-readable description of the error
  details?: Record<string, any>; // Optional: Additional details about the error, e.g., validation errors
}

/**
 * Represents a basic health check response from the API.
 */
export interface IHealthCheckResponse {
  status: 'ok' | 'degraded' | 'unavailable';
  message: string;
  timestamp: string; // ISO 8601 timestamp
  version?: string; // Optional: API version
}
