import { handleMcpRequest } from "../../../src/core/transport/http.js";

export const runtime = "nodejs";
export const maxDuration = 30;
export const POST = handleMcpRequest;
export const GET = handleMcpRequest;
export const DELETE = handleMcpRequest;

