import { handleHealthRequest } from "../../../src/core/transport/health.js";

export const dynamic = "force-dynamic";
export const GET = handleHealthRequest;
export const HEAD = handleHealthRequest;

