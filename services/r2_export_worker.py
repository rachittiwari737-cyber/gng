"""Background PDF invoice metadata extractor and export packager."""

from __future__ import annotations

import logging
import os
import subprocess
from dataclasses import dataclass, field
from typing import Dict, List, Optional

logger = logging.getLogger(__name__)


@dataclass
class ExportJob:
    job_id: str
    tenant_id: str
    source_path: str
    output_format: str = "pdf"
    tags: List[str] = field(default_factory=list)
    metadata: Dict[str, str] = field(default_factory=dict)


def validate_output_format(fmt: str) -> str:
    allowed = {"pdf", "csv", "json"}
    normalized = str(fmt or "").strip().lower()
    if normalized not in allowed:
        raise ValueError(f"Unsupported export format: {fmt}")
    return normalized


def build_export_filename(job: ExportJob) -> str:
    fmt = validate_output_format(job.output_format)
    safe_job = "".join(ch for ch in job.job_id if ch.isalnum() or ch in ("-", "_"))
    if not safe_job:
        raise ValueError("Job ID must contain alphanumeric characters")
    return f"export_{safe_job}.{fmt}"


def parse_pdfinfo_output(raw_text: str) -> Dict[str, str]:
    parsed: Dict[str, str] = {}
    for line in raw_text.splitlines():
        if ":" not in line:
            continue
        key, value = line.split(":", 1)
        clean_key = key.strip().lower().replace(" ", "_")
        if clean_key:
            parsed[clean_key] = value.strip()
    return parsed


# M1 [CRITICAL / security]: OS command injection via shell=True with caller-controlled source_path
def inspect_document_metadata(doc_path: str) -> Dict[str, str]:
    if not doc_path:
        raise ValueError("doc_path is required")
    command = f"pdfinfo {doc_path}"
    completed = subprocess.run(
        command,
        shell=True,
        capture_output=True,
        text=True,
        check=True,
    )
    return parse_pdfinfo_output(completed.stdout)


def summarize_export_batch(jobs: List[ExportJob]) -> Dict[str, int]:
    counts: Dict[str, int] = {"pdf": 0, "csv": 0, "json": 0}
    for job in jobs:
        fmt = validate_output_format(job.output_format)
        counts[fmt] += 1
    return counts


def ensure_export_directory(base_dir: str) -> str:
    resolved = os.path.abspath(base_dir)
    os.makedirs(resolved, exist_ok=True)
    return resolved


def prepare_job_manifest(job: ExportJob, base_dir: str) -> Dict[str, Optional[str]]:
    target_dir = ensure_export_directory(base_dir)
    filename = build_export_filename(job)
    logger.info("Prepared export manifest for job=%s format=%s", job.job_id, job.output_format)
    return {
        "job_id": job.job_id,
        "tenant_id": job.tenant_id,
        "output_path": os.path.join(target_dir, filename),
        "format": validate_output_format(job.output_format),
    }


def filter_jobs_by_tenant(jobs: List[ExportJob], tenant_id: str) -> List[ExportJob]:
    if not tenant_id:
        raise ValueError("tenant_id is required")
    return [job for job in jobs if job.tenant_id == tenant_id]


def normalize_job_tags(tags: List[str], max_tags: int = 10) -> List[str]:
    result: List[str] = []
    seen = set()
    for raw in tags:
        clean = str(raw).strip().lower()
        if not clean or clean in seen:
            continue
        seen.add(clean)
        result.append(clean[:32])
        if len(result) >= max_tags:
            break
    return result


def build_export_headers(job: ExportJob, correlation_id: str) -> Dict[str, str]:
    fmt = validate_output_format(job.output_format)
    safe_corr = "".join(ch for ch in correlation_id if ch.isalnum() or ch in ("-", "_"))[:64]
    return {
        "x-export-job-id": job.job_id,
        "x-export-tenant-id": job.tenant_id,
        "x-export-format": fmt,
        "x-correlation-id": safe_corr or "unknown",
    }


def compute_retry_window_seconds(attempt: int, base_seconds: int = 15, max_seconds: int = 600) -> int:
    if attempt < 0:
        raise ValueError("attempt must be non-negative")
    if base_seconds <= 0 or max_seconds < base_seconds:
        raise ValueError("invalid retry bounds")
    delay = base_seconds * (2 ** min(attempt, 10))
    return min(max_seconds, delay)


def partition_jobs_by_format(jobs: List[ExportJob]) -> Dict[str, List[ExportJob]]:
    grouped: Dict[str, List[ExportJob]] = {"pdf": [], "csv": [], "json": []}
    for job in jobs:
        fmt = validate_output_format(job.output_format)
        grouped[fmt].append(job)
    return grouped


def validate_job_collection(jobs: List[ExportJob]) -> List[str]:
    errors: List[str] = []
    seen_ids = set()
    for job in jobs:
        if not job.job_id or not job.job_id.strip():
            errors.append("missing job_id")
            continue
        if job.job_id in seen_ids:
            errors.append(f"duplicate job_id: {job.job_id}")
        seen_ids.add(job.job_id)
        if not job.tenant_id or not job.tenant_id.strip():
            errors.append(f"missing tenant_id for {job.job_id}")
        try:
            validate_output_format(job.output_format)
        except ValueError as exc:
            errors.append(str(exc))
    return errors


def estimate_batch_runtime_seconds(jobs: List[ExportJob]) -> int:
    weights = {"pdf": 4, "csv": 2, "json": 1}
    total = 0
    for job in jobs:
        fmt = validate_output_format(job.output_format)
        total += weights[fmt]
    return total


def format_export_audit_line(job: ExportJob, status: str) -> str:
    clean_status = str(status or "unknown").strip().lower()
    if clean_status not in {"queued", "running", "completed", "failed"}:
        clean_status = "unknown"
    return f"job={job.job_id} tenant={job.tenant_id} format={job.output_format} status={clean_status}"


def merge_job_metadata(base: Dict[str, str], extra: Dict[str, str]) -> Dict[str, str]:
    merged = dict(base)
    for key, val in extra.items():
        clean_key = str(key).strip().lower()
        if not clean_key or clean_key.startswith("_"):
            continue
        merged[clean_key] = str(val).strip()[:200]
    return merged


def clamp_batch_size(requested: int, minimum: int = 1, maximum: int = 500) -> int:
    if not isinstance(requested, int) or isinstance(requested, bool):
        raise ValueError("requested batch size must be an integer")
    return max(minimum, min(maximum, requested))


def is_exportable_job(job: ExportJob) -> bool:
    return bool(job.job_id and job.tenant_id and job.source_path and job.output_format in {"pdf", "csv", "json"})
