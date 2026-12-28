"use client";

import {
  CheckCircle2,
  Crown,
  Edit3,
  Plus,
  Send,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import type { Job, JobLevel, JobType, WorkMode } from "@/data/jobs";
import { formatJobDate } from "@/data/jobs";

interface AdminJobsManagerProps {
  initialJobs: Job[];
}

interface JobFormState {
  company: string;
  title: string;
  eligibleBatches: string;
  salary: string;
  location: string;
  workMode: WorkMode;
  type: JobType;
  level: JobLevel;
  applyUrl: string;
  hrContact: string;
  description: string;
  requirementsText: string;
  isPremium: boolean;
}

const EMPTY_FORM: JobFormState = {
  company: "",
  title: "",
  eligibleBatches: "2025, 2026, 2027",
  salary: "",
  location: "Bengaluru, India",
  workMode: "On-site",
  type: "Full-time",
  level: "Fresher",
  applyUrl: "",
  hrContact: "",
  description: "",
  requirementsText: "",
  isPremium: false,
};

export function AdminJobsManager({ initialJobs }: AdminJobsManagerProps) {
  const { showToast } = useToast();
  const [jobsList, setJobsList] = useState<Job[]>(initialJobs);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<JobFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [broadcastingId, setBroadcastingId] = useState<string | null>(null);
  const [bulkSending, setBulkSending] = useState(false);
  const [bulkProgress, setBulkProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const unsentProJobs = jobsList.filter(
    (job) => Boolean(job.isPremium) && !job.telegramBroadcasted,
  );

  const startEdit = (job: Job) => {
    setEditingId(job.id || job.slug);
    setFormError(null);
    setForm({
      company: job.company,
      title: job.title,
      eligibleBatches: (job.eligibleBatches ?? []).join(", "),
      salary: job.salary ?? "",
      location: job.location,
      workMode: job.workMode,
      type: job.type,
      level: job.level,
      applyUrl: job.applyUrl,
      hrContact: job.hrContact ?? "",
      description: job.description,
      requirementsText: job.requirements.join("\n"),
      isPremium: Boolean(job.isPremium),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!form.company.trim() || !form.title.trim()) {
      setFormError("Company and Role are required.");
      return;
    }

    if (!/^https?:\/\//i.test(form.applyUrl.trim())) {
      setFormError("Apply URL must start with https:// or http://");
      return;
    }

    setSaving(true);
    try {
      const payloadBody = {
        company: form.company.trim(),
        title: form.title.trim(),
        eligibleBatches: form.eligibleBatches,
        salary: form.salary.trim(),
        location: form.location.trim() || "India",
        workMode: form.workMode,
        type: form.type,
        level: form.level,
        applyUrl: form.applyUrl.trim(),
        hrContact: form.hrContact.trim(),
        description: form.description.trim(),
        requirements: form.requirementsText.trim(),
        isPremium: form.isPremium,
      };

      const url = editingId
        ? `/api/admin/jobs/${encodeURIComponent(editingId)}`
        : "/api/admin/jobs";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payloadBody),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        job?: Job;
      };

      if (!res.ok || !payload.ok || !payload.job) {
        setFormError(payload.error || "Could not save job.");
        return;
      }

      const savedJob = payload.job;
      setJobsList((prev) => {
        if (editingId) {
          return prev.map((item) =>
            (item.id || item.slug) === editingId || item.slug === savedJob.slug
              ? savedJob
              : item,
          );
        }
        return [savedJob, ...prev];
      });

      showToast({
        title: editingId ? "Job updated" : "Job published",
        description: `${savedJob.title} at ${savedJob.company}`,
        tone: "success",
      });
      resetForm();
    } catch {
      setFormError("Network error while saving job.");
    } finally {
      setSaving(false);
    }
  };

  const handleBroadcastTelegram = async (job: Job) => {
    const targetId = job.id || job.slug;
    setBroadcastingId(targetId);

    try {
      const res = await fetch("/api/admin/broadcast-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: targetId }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        sentCount?: number;
        subscribersCount?: number;
      };

      if (!res.ok || !payload.ok) {
        showToast({
          title: "Broadcast failed",
          description: payload.error || "Could not send Telegram alerts.",
          tone: "error",
        });
        return;
      }

      setJobsList((prev) =>
        prev.map((item) =>
          (item.id || item.slug) === targetId
            ? { ...item, telegramBroadcasted: true }
            : item,
        ),
      );

      showToast({
        title: "Telegram alert sent",
        description: `Delivered to ${payload.sentCount ?? 0} of ${payload.subscribersCount ?? 0} Pro subscribers.`,
        tone: "success",
      });
    } catch {
      showToast({
        title: "Network error",
        description: "Unable to trigger Telegram broadcast.",
        tone: "error",
      });
    } finally {
      setBroadcastingId(null);
    }
  };

  const handleBulkBroadcastUnsentPro = async () => {
    if (unsentProJobs.length === 0 || bulkSending) return;
    setBulkSending(true);
    setBulkProgress({ done: 0, total: unsentProJobs.length });

    let sentJobsCount = 0;
    let totalDelivered = 0;

    try {
      for (let i = 0; i < unsentProJobs.length; i += 1) {
        const job = unsentProJobs[i];
        const targetId = job.id || job.slug;
        try {
          const res = await fetch("/api/admin/broadcast-telegram", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ jobId: targetId }),
          });
          const payload = (await res.json()) as {
            ok?: boolean;
            sentCount?: number;
          };
          if (res.ok && payload.ok) {
            sentJobsCount += 1;
            totalDelivered += payload.sentCount ?? 0;
            setJobsList((prev) =>
              prev.map((item) =>
                (item.id || item.slug) === targetId
                  ? { ...item, telegramBroadcasted: true }
                  : item,
              ),
            );
          }
        } catch {
          // Continue remaining jobs even if one request fails
        }
        setBulkProgress({ done: i + 1, total: unsentProJobs.length });
      }

      showToast({
        title: `Sent ${sentJobsCount} of ${unsentProJobs.length} Pro alerts`,
        description: `Delivered ${totalDelivered} total Telegram DMs to active Pro subscribers.`,
        tone: sentJobsCount > 0 ? "success" : "error",
      });
    } finally {
      setBulkSending(false);
      setBulkProgress(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Create / Edit Form */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-[#0F172A]">
            {editingId ? (
              <Edit3 aria-hidden="true" className="h-4.5 w-4.5 text-[#4F46E5]" />
            ) : (
              <Plus aria-hidden="true" className="h-4.5 w-4.5 text-[#4F46E5]" />
            )}
            <span>{editingId ? "Edit Job Listing" : "Create New Job"}</span>
          </h2>

          {editingId ? (
            <Button variant="ghost" size="sm" onClick={resetForm}>
              <X aria-hidden="true" className="h-4 w-4" />
              <span>Cancel edit</span>
            </Button>
          ) : null}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              id="admin-job-company"
              label="Company"
              placeholder="e.g. Microsoft"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              required
            />
            <Input
              id="admin-job-role"
              label="Role"
              placeholder="e.g. Software Engineer I"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <Input
              id="admin-job-batches"
              label="Eligible Batches"
              placeholder="e.g. 2025, 2026, 2027"
              value={form.eligibleBatches}
              onChange={(e) =>
                setForm({ ...form, eligibleBatches: e.target.value })
              }
            />
            <Input
              id="admin-job-salary"
              label="Stipend / CTC"
              placeholder="e.g. ₹12 LPA or ₹45,000/month"
              value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })}
            />
            <Input
              id="admin-job-location"
              label="Location"
              placeholder="e.g. Bengaluru, India"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
            <Select
              id="admin-job-workmode"
              label="Work Mode"
              value={form.workMode}
              onChange={(e) =>
                setForm({ ...form, workMode: e.target.value as WorkMode })
              }
            >
              <option value="On-site">On-site</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Remote">Remote</option>
            </Select>
            <Select
              id="admin-job-type"
              label="Job Type"
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value as JobType })
              }
            >
              <option value="Full-time">Full-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
              <option value="Part-time">Part-time</option>
            </Select>
            <Select
              id="admin-job-level"
              label="Experience Level"
              value={form.level}
              onChange={(e) =>
                setForm({ ...form, level: e.target.value as JobLevel })
              }
            >
              <option value="Fresher">Fresher</option>
              <option value="Junior">Junior</option>
              <option value="Mid-level">Mid-level</option>
              <option value="Senior">Senior</option>
            </Select>
            <Input
              id="admin-job-hr"
              label="HR Contact (Pro-only, optional)"
              placeholder="HR email or LinkedIn URL"
              value={form.hrContact}
              onChange={(e) => setForm({ ...form, hrContact: e.target.value })}
            />
          </div>

          <Input
            id="admin-job-apply-url"
            label="Official Apply URL"
            placeholder="https://careers.company.com/..."
            value={form.applyUrl}
            onChange={(e) => setForm({ ...form, applyUrl: e.target.value })}
            required
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="admin-job-description"
                className="mb-1.5 block text-sm font-medium text-[#0F172A]"
              >
                Description (optional)
              </label>
              <textarea
                id="admin-job-description"
                rows={3}
                placeholder="Role summary and hiring overview..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
              />
            </div>

            <div>
              <label
                htmlFor="admin-job-requirements"
                className="mb-1.5 block text-sm font-medium text-[#0F172A]"
              >
                Requirements (1 per line, optional)
              </label>
              <textarea
                id="admin-job-requirements"
                rows={3}
                placeholder={"B.E. / B.Tech in CS/IT\nStrong DSA & SQL"}
                value={form.requirementsText}
                onChange={(e) =>
                  setForm({ ...form, requirementsText: e.target.value })
                }
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/15"
              />
            </div>
          </div>

          {/* Free vs. Pro Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={form.isPremium}
                onChange={(e) =>
                  setForm({ ...form, isPremium: e.target.checked })
                }
                className="h-4.5 w-4.5 rounded border-[#CBD5E1] text-[#4F46E5] focus:ring-[#4F46E5]"
              />
              <span>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
                  <Crown aria-hidden="true" className="h-4 w-4 text-[#4F46E5]" />
                  Mark as Pro Exclusive (<code>isPremium: true</code>)
                </span>
                <span className="block text-xs text-[#475569]">
                  Leave unchecked for Free jobs. Checked locks the Apply URL
                  &amp; HR contact behind HingeOut Pro.
                </span>
              </span>
            </label>

            <Button type="submit" variant="primary" size="md" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId
                  ? "Save Changes"
                  : "Publish Job"}
            </Button>
          </div>

          {formError ? (
            <p
              role="alert"
              className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#DC2626]"
            >
              {formError}
            </p>
          ) : null}
        </form>
      </section>

      {/* Recent Jobs Table */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Recent Jobs ({jobsList.length})
          </h2>

          {unsentProJobs.length > 0 ? (
            <Button
              variant="primary"
              size="sm"
              disabled={bulkSending}
              onClick={handleBulkBroadcastUnsentPro}
            >
              <Send aria-hidden="true" className="h-3.5 w-3.5" />
              <span>
                {bulkSending && bulkProgress
                  ? `Sending ${bulkProgress.done}/${bulkProgress.total}...`
                  : `Send All Unsent Pro Alerts (${unsentProJobs.length})`}
              </span>
            </Button>
          ) : null}
        </div>

        <div className="table-wrapper mt-4 rounded-xl border border-[#E2E8F0]">
          <table className="responsive-table text-sm">
            <thead className="bg-[#F1F5F9] text-left text-xs font-semibold uppercase tracking-wider text-[#475569]">
              <tr>
                <th className="px-4 py-3">Company &amp; Role</th>
                <th className="px-4 py-3">Tier &amp; Batches</th>
                <th className="px-4 py-3">Posted</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {jobsList.map((job) => {
                const rowId = job.id || job.slug;
                const isSending = broadcastingId === rowId;
                return (
                  <tr key={rowId} className="hover:bg-[#F8FAFC]">
                    <td data-label="Role" className="px-4 py-3">
                      <Link
                        href={`/jobs/${job.slug}`}
                        className="font-semibold text-[#0F172A] hover:text-[#4F46E5]"
                      >
                        {job.title}
                      </Link>
                      <p className="text-xs text-[#475569]">
                        {job.company} • {job.location}
                        {job.salary ? ` • ${job.salary}` : ""}
                      </p>
                      {job.hrContact ? (
                        <p className="text-[11px] font-medium text-[#16A34A]">
                          HR: {job.hrContact}
                        </p>
                      ) : null}
                    </td>
                    <td data-label="Tier" className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        <Badge variant={job.isPremium ? "primary" : "neutral"}>
                          {job.isPremium ? "Pro" : "Free"}
                        </Badge>
                        {job.eligibleBatches && job.eligibleBatches.length > 0 ? (
                          <Badge variant="secondary">
                            {job.eligibleBatches.join(", ")}
                          </Badge>
                        ) : null}
                      </div>
                    </td>
                    <td
                      data-label="Posted"
                      className="px-4 py-3 text-xs text-[#475569]"
                    >
                      {formatJobDate(job.postedAt)}
                    </td>
                    <td data-label="Actions" className="px-4 py-3 text-right">
                      <div className="flex flex-wrap justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEdit(job)}
                        >
                          <Edit3 aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </Button>

                        {job.telegramBroadcasted ? (
                          <Badge variant="success">
                            <CheckCircle2 aria-hidden="true" className="h-3 w-3" />
                            Sent
                          </Badge>
                        ) : null}

                        <Button
                          variant={
                            job.telegramBroadcasted ? "ghost" : "softPrimary"
                          }
                          size="sm"
                          disabled={isSending}
                          onClick={() => handleBroadcastTelegram(job)}
                        >
                          <Send aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>
                            {isSending
                              ? "Sending..."
                              : job.telegramBroadcasted
                                ? "Resend Alert"
                                : "Send Telegram Alert"}
                          </span>
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
