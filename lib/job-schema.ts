import type { Job } from "@/data/jobs";
import type { ClientSafeJob } from "@/lib/pro";

export type JobSchemaInput = Pick<
  Job | ClientSafeJob,
  | "title"
  | "company"
  | "location"
  | "workMode"
  | "type"
  | "description"
  | "requirements"
  | "postedAt"
  | "expiresAt"
  | "country"
>;

interface CountryInfo {
  code: string;
  name: string;
}

const COUNTRY_LOOKUP: Record<string, CountryInfo> = {
  in: { code: "IN", name: "India" },
  ind: { code: "IN", name: "India" },
  india: { code: "IN", name: "India" },
  us: { code: "US", name: "United States" },
  usa: { code: "US", name: "United States" },
  "united states": { code: "US", name: "United States" },
  "united states of america": { code: "US", name: "United States" },
  gb: { code: "GB", name: "United Kingdom" },
  uk: { code: "GB", name: "United Kingdom" },
  "united kingdom": { code: "GB", name: "United Kingdom" },
  ca: { code: "CA", name: "Canada" },
  canada: { code: "CA", name: "Canada" },
  de: { code: "DE", name: "Germany" },
  germany: { code: "DE", name: "Germany" },
  sg: { code: "SG", name: "Singapore" },
  singapore: { code: "SG", name: "Singapore" },
  au: { code: "AU", name: "Australia" },
  australia: { code: "AU", name: "Australia" },
};

const ISO_TO_NAME: Record<string, string> = {
  IN: "India",
  US: "United States",
  GB: "United Kingdom",
  CA: "Canada",
  DE: "Germany",
  SG: "Singapore",
  AU: "Australia",
};

const CITY_REGION_BY_COUNTRY: Record<string, Record<string, string>> = {
  IN: {
    bangalore: "Karnataka",
    bengaluru: "Karnataka",
    hyderabad: "Telangana",
    pune: "Maharashtra",
    thane: "Maharashtra",
    mumbai: "Maharashtra",
    chennai: "Tamil Nadu",
    gurgaon: "Haryana",
    gurugram: "Haryana",
    noida: "Uttar Pradesh",
    "new delhi": "Delhi",
    delhi: "Delhi",
    kolkata: "West Bengal",
    lucknow: "Uttar Pradesh",
    nagpur: "Maharashtra",
    vijayawada: "Andhra Pradesh",
    madurai: "Tamil Nadu",
    guwahati: "Assam",
    "navi mumbai": "Maharashtra",
    chandigarh: "Chandigarh",
    jaipur: "Rajasthan",
    indore: "Madhya Pradesh",
    gandhidham: "Gujarat",
    mohali: "Punjab",
    faridabad: "Haryana",
    dispur: "Assam",
    khalapur: "Maharashtra",
    vadodara: "Gujarat",
    coimbatore: "Tamil Nadu",
    rajkot: "Gujarat",
    ahmedabad: "Gujarat",
    ghaziabad: "Uttar Pradesh",
    lonavala: "Maharashtra",
    haldia: "West Bengal",
    kakinada: "Andhra Pradesh",
    tirupati: "Andhra Pradesh",
    rajahmundry: "Andhra Pradesh",
    visakhapatnam: "Andhra Pradesh",
    bikaner: "Rajasthan",
    thiruvallur: "Tamil Nadu",
    "greater noida": "Uttar Pradesh",
    dadri: "Uttar Pradesh",
    mangaluru: "Karnataka",
    krishnagiri: "Tamil Nadu",
    tiruchirappalli: "Tamil Nadu",
    puducherry: "Puducherry",
    kochi: "Kerala",
    khammam: "Telangana",
    karnal: "Haryana",
    navsari: "Gujarat",
    thiruvananthapuram: "Kerala",
    akola: "Maharashtra",
    panaji: "Goa",
    goa: "Goa",
    kota: "Rajasthan",
    tiruppur: "Tamil Nadu",
    gobindgarh: "Punjab",
    "fatehgarh sahib": "Punjab",
    verna: "Goa",
    tumakuru: "Karnataka",
    raichur: "Karnataka",
    bhubaneswar: "Odisha",
    tada: "Andhra Pradesh",
    sullurpeta: "Andhra Pradesh",
    srikalahasti: "Andhra Pradesh",
  },
  CA: {
    toronto: "ON",
    vancouver: "BC",
    montreal: "QC",
    ottawa: "ON",
  },
};

const NON_LOCALITY_TOKENS = new Set([
  "india",
  "pan india",
  "across india",
  "remote",
  "us remote",
  "united states",
  "usa",
  "us",
  "uk",
  "united kingdom",
  "gb",
  "emea",
  "cet",
  "germany",
  "canada",
  "singapore",
  "australia",
  "see official posting",
]);

function normalizeCountryCode(rawCountry?: string): CountryInfo | null {
  if (!rawCountry) return null;
  const trimmed = rawCountry.trim();
  if (!trimmed) return null;

  const mapped = COUNTRY_LOOKUP[trimmed.toLowerCase()];
  if (mapped) return mapped;

  const upper = trimmed.toUpperCase();
  if (/^[A-Z]{2}$/.test(upper)) {
    return {
      code: upper,
      name: ISO_TO_NAME[upper] ?? upper,
    };
  }

  return null;
}

export function resolveJobCountry(
  location: string,
  explicitCountry?: string,
): CountryInfo {
  const fromField = normalizeCountryCode(explicitCountry);
  if (fromField) return fromField;

  const normalized = ` ${location.toLowerCase()} `;

  if (
    /\b(india|pan india|across india|bengaluru|bangalore|hyderabad|pune|chennai|gurgaon|gurugram|noida|new delhi|mumbai|kolkata|karnataka|telangana|maharashtra|tamil nadu|haryana|uttar pradesh)\b/i.test(
      normalized,
    )
  ) {
    return { code: "IN", name: "India" };
  }

  if (
    /\b(united states|usa|us remote|san francisco|new york|austin|seattle|boston)\b/i.test(
      normalized,
    ) ||
    /,\s*(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)\b/.test(
      location,
    )
  ) {
    return { code: "US", name: "United States" };
  }

  if (/\b(united kingdom|uk|london|manchester)\b/i.test(normalized)) {
    return { code: "GB", name: "United Kingdom" };
  }

  if (/\b(canada|toronto|vancouver|montreal|ottawa)\b/i.test(normalized)) {
    return { code: "CA", name: "Canada" };
  }

  if (/\b(germany|berlin|munich|hamburg)\b/i.test(normalized)) {
    return { code: "DE", name: "Germany" };
  }

  if (/\b(singapore)\b/i.test(normalized)) {
    return { code: "SG", name: "Singapore" };
  }

  if (/\b(australia|sydney|melbourne)\b/i.test(normalized)) {
    return { code: "AU", name: "Australia" };
  }

  return { code: "IN", name: "India" };
}

export interface PostalAddressSchema {
  "@type": "PostalAddress";
  addressLocality?: string;
  addressRegion?: string;
  addressCountry: string;
}

export function buildPostalAddress(
  rawLocation: string,
  explicitCountry?: string,
): { address: PostalAddressSchema; country: CountryInfo } {
  const country = resolveJobCountry(rawLocation, explicitCountry);

  // Strip parenthetical clarifications and secondary region/remote tags (e.g. "/ US Remote", "/ EMEA", "/ CET")
  const cleanedLocation = rawLocation
    .replace(/\([^)]*\)/g, "")
    .replace(/\s*\/\s*(US Remote|Remote|EMEA|CET|APAC)\b/gi, "")
    .trim();

  const segments = cleanedLocation
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

  let addressLocality: string | undefined;
  let addressRegion: string | undefined;

  if (segments.length >= 2) {
    const first = segments[0];
    const second = segments[1];

    if (first && !NON_LOCALITY_TOKENS.has(first.toLowerCase())) {
      addressLocality = first;
    }

    const isCountrySegment =
      Boolean(second) &&
      (COUNTRY_LOOKUP[second.toLowerCase()]?.code === country.code ||
        [
          "india",
          "ind",
          "united states",
          "united states of america",
          "usa",
          "united kingdom",
          "uk",
          "canada",
          "germany",
          "singapore",
          "australia",
        ].includes(second.toLowerCase()));

    if (
      second &&
      !NON_LOCALITY_TOKENS.has(second.toLowerCase()) &&
      !isCountrySegment
    ) {
      addressRegion = second;
    }
  } else if (segments.length === 1) {
    const single = segments[0];
    if (single && !NON_LOCALITY_TOKENS.has(single.toLowerCase())) {
      addressLocality = single;
    }
  }

  if (!addressRegion && addressLocality && !addressLocality.includes("/")) {
    const cityMap = CITY_REGION_BY_COUNTRY[country.code];
    const inferredRegion = cityMap?.[addressLocality.toLowerCase()];
    if (inferredRegion) {
      addressRegion = inferredRegion;
    }
  }

  const address: PostalAddressSchema = {
    "@type": "PostalAddress",
    ...(addressLocality ? { addressLocality } : {}),
    ...(addressRegion ? { addressRegion } : {}),
    addressCountry: country.code,
  };

  return { address, country };
}

const EMPLOYMENT_TYPE_MAP = {
  "Full-time": "FULL_TIME",
  "Part-time": "PART_TIME",
  Contract: "CONTRACTOR",
  Internship: "INTERN",
} as const;

export function buildJobPostingJsonLd(
  job: JobSchemaInput,
  canonicalUrl: string,
) {
  const { address, country } = buildPostalAddress(job.location, job.country);
  const isRemote = job.workMode === "Remote";

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: `${job.description}\n\nRequirements:\n- ${job.requirements.join("\n- ")}`,
    datePosted: job.postedAt,
    ...(job.expiresAt ? { validThrough: job.expiresAt } : {}),
    employmentType: EMPLOYMENT_TYPE_MAP[job.type],
    hiringOrganization: {
      "@type": "Organization",
      name: job.company,
    },
    jobLocation: {
      "@type": "Place",
      address,
    },
    ...(isRemote
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: {
            "@type": "Country",
            name: country.name,
          },
        }
      : {}),
    url: canonicalUrl,
    directApply: false,
  };
}
