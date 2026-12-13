/* Shared by the app (runtime) and scripts/prerender.mjs (build time). */
export const BRAND = "Ramay Clinic & Medical Store";

export const HOME_SEO = {
  title: "Ramay Clinic & Medical Store Lahore | Doctors & Appointments",
  description:
    "Visit Ramay Clinic & Medical Store in Ali View Garden, Bedian Road, Lahore. Explore our doctors, medical departments, physiotherapy, consultations and appointment booking.",
  path: "/",
};

export const docSeo = (d) => ({
  title: `${d.n} – ${d.r} in Lahore | Ramay Clinic`,
  description: `${d.n}, ${d.r}, at ${BRAND}, Ali View Garden, Bedian Road, Lahore. ${d.q}. Book an appointment online or call 042-38900939.`,
  path: `/doctors/${d.id}`,
});

export const docLd = (d, site) => ({
  "@context": "https://schema.org",
  "@type": "Physician",
  name: d.n,
  description: `${d.r}. ${d.q}`,
  url: site + `/doctors/${d.id}`,
  worksFor: { "@id": site + "/#clinic" },
  telephone: "+92-42-38900939",
});
