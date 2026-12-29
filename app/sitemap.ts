import type { MetadataRoute } from "next";
import { isJobExpired } from "@/data/jobs";
import { AI_FEATURED_WORKFLOWS, AI_GUIDES } from "@/lib/ai-hub-data";
import {
  JOB_CATEGORIES,
  getAllCompaniesSummary,
  getCategorySlug,
} from "@/lib/jobs-meta";
import { getAllJobsFromStore } from "@/lib/jobs-store";
import { RESOURCE_GUIDES } from "@/lib/resources";
import { getCanonicalUrl } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const allJobs = await getAllJobsFromStore();
  const publicJobs = allJobs.filter((job) => !job.isPremium);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: getCanonicalUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: getCanonicalUrl("/jobs"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/companies"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: getCanonicalUrl("/pro"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: getCanonicalUrl("/resources"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: getCanonicalUrl("/about"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: getCanonicalUrl("/contact"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: getCanonicalUrl("/privacy-policy"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: getCanonicalUrl("/terms"),
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: getCanonicalUrl("/ai"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/ai/instinct-invites"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/ai/chatgpt-dots-rules"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/ai/compare"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/ai/feed"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/ai/workflows"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/ai/claude-duet"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getCanonicalUrl("/ai/meta-muse"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  const aiWorkflowRoutes: MetadataRoute.Sitemap = AI_FEATURED_WORKFLOWS.map(
    (workflow) => ({
      url: getCanonicalUrl(`/ai/workflows/${workflow.slug}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    }),
  );

  const aiGuideRoutes: MetadataRoute.Sitemap = AI_GUIDES.map((guide) => ({
    url: getCanonicalUrl(`/ai/guides/${guide.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const companyRoutes: MetadataRoute.Sitemap = getAllCompaniesSummary(
    publicJobs,
    isJobExpired,
  )
    .filter((company) => company.activeJobs.length > 0)
    .map((company) => ({
      url: getCanonicalUrl(`/companies/${company.slug}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const categoryRoutes: MetadataRoute.Sitemap = JOB_CATEGORIES.map((category) => ({
    url: getCanonicalUrl(`/categories/${getCategorySlug(category.name)}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const resourceRoutes: MetadataRoute.Sitemap = RESOURCE_GUIDES.map(
    (guide) => ({
      url: getCanonicalUrl(`/resources/${guide.slug}`),
      lastModified: new Date(`${guide.updatedAt}T00:00:00Z`),
      changeFrequency: "monthly",
      priority: 0.75,
    }),
  );

  const jobRoutes: MetadataRoute.Sitemap = publicJobs
    .filter((job) => !isJobExpired(job))
    .map((job) => ({
      url: getCanonicalUrl(`/jobs/${job.slug}`),
      lastModified: new Date(`${job.postedAt}T00:00:00Z`),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [
    ...staticRoutes,
    ...aiWorkflowRoutes,
    ...aiGuideRoutes,
    ...companyRoutes,
    ...categoryRoutes,
    ...resourceRoutes,
    ...jobRoutes,
  ];
}
