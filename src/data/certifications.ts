export interface Certification {
  title: string;
  issuer: string;
  date: string;
  image?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export const certifications: Certification[] = [
  {
    title: "100xDevs Web Dev and DevOps Cohort 2.0",
    issuer: "100xDevs",
    date: "October 2026",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795959958/1_100xdevs-certificate_p1_kcvue5.jpg",
  },
  {
    title: "Namaste React",
    issuer: "Namaste Dev",
    date: "December 2025",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795959958/certificate_2_hsfc9v.png",
  },
  {
    title: "Namaste JavaScript",
    issuer: "Namase Dev",
    date: "September 2025",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795959959/certificate_kk5ajo.png",
  },
  {
    title: "Full Stack Development",
    issuer: "Launched Global",
    date: "December 2024",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795959958/3_Harsh_Verma_p1_lamqtj.jpg",
  },
  {
    title: "KYDP Progrsm",
    issuer: "EDC JSSUNI",
    date: "May 2026",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795959958/2_11_p1_nrszm9.jpg",
  },
  {
    title: "One Day Conclave : AI and Genomics",
    issuer: "JSS UNIVERSITY, NOIDA",
    date: "April 2025",
    image: "https://res.cloudinary.com/dh8cqlngr/image/upload/v1795959958/Screenshot_2026-09-21_192545_s5xnrh.png",
  },
];
