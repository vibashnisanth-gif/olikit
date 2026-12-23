// @ts-check
import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))

/** @type {import("next").NextConfig} */
const nextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
            "source": "/:locale/tools/salary/compare",
            "destination": "/:locale/tools/salary-calculator/compare",
            "permanent": true
      },
      {
            "source": "/us/cost-of-living",
            "destination": "/us/best-states-for-cost-of-living",
            "permanent": true
      },
      {
            "source": "/guides/:slug",
            "destination": "/us/guides/:slug",
            "permanent": true
      },
      {
            "source": "/comparisons/tax/:slug",
            "destination": "/us/comparisons/tax/:slug",
            "permanent": true
      },
      {
            "source": "/comparisons/profession-salary/:slug",
            "destination": "/us/comparisons/profession-salary/:slug",
            "permanent": true
      },
      {
            "source": "/comparisons/cost-of-living/:slug",
            "destination": "/us/comparisons/cost-of-living/:slug",
            "permanent": true
      },
      {
            "source": "/comparisons/purchasing-power/:slug",
            "destination": "/us/comparisons/purchasing-power/:slug",
            "permanent": true
      },
      {
            "source": "/ai-engineer-best-countries",
            "destination": "/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-highest-paying-countries",
            "destination": "/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-ppp-adjusted-salary",
            "destination": "/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-salary",
            "destination": "/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-salary-au",
            "destination": "/au/salary/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-salary-by-country",
            "destination": "/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-salary-ca",
            "destination": "/ca/salary/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-salary-in",
            "destination": "/in/salary/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-salary-nz",
            "destination": "/nz/salary/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-salary-sg",
            "destination": "/sg/salary/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-salary-uk",
            "destination": "/uk/salary/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-salary-us",
            "destination": "/us/salary/ai-engineer",
            "permanent": true
      },
      {
            "source": "/ai-engineer-tax-adjusted-salary",
            "destination": "/ai-engineer",
            "permanent": true
      },
      {
            "source": "/best-countries-for-product-managers",
            "destination": "/rankings/best-countries-for-product-managers",
            "permanent": true
      },
      {
            "source": "/business-analyst-best-countries",
            "destination": "/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-highest-paying-countries",
            "destination": "/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-ppp-adjusted-salary",
            "destination": "/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-salary",
            "destination": "/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-salary-au",
            "destination": "/au/salary/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-salary-by-country",
            "destination": "/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-salary-ca",
            "destination": "/ca/salary/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-salary-in",
            "destination": "/in/salary/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-salary-nz",
            "destination": "/nz/salary/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-salary-sg",
            "destination": "/sg/salary/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-salary-uk",
            "destination": "/uk/salary/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-salary-us",
            "destination": "/us/salary/business-analyst",
            "permanent": true
      },
      {
            "source": "/business-analyst-tax-adjusted-salary",
            "destination": "/business-analyst",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-best-countries",
            "destination": "/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-highest-paying-countries",
            "destination": "/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-ppp-adjusted-salary",
            "destination": "/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-salary",
            "destination": "/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-salary-au",
            "destination": "/au/salary/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-salary-by-country",
            "destination": "/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-salary-ca",
            "destination": "/ca/salary/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-salary-in",
            "destination": "/in/salary/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-salary-nz",
            "destination": "/nz/salary/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-salary-sg",
            "destination": "/sg/salary/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-salary-uk",
            "destination": "/uk/salary/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-salary-us",
            "destination": "/us/salary/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cloud-engineer-tax-adjusted-salary",
            "destination": "/cloud-engineer",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-best-countries",
            "destination": "/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-highest-paying-countries",
            "destination": "/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-ppp-adjusted-salary",
            "destination": "/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-salary",
            "destination": "/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-salary-au",
            "destination": "/au/salary/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-salary-by-country",
            "destination": "/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-salary-ca",
            "destination": "/ca/salary/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-salary-in",
            "destination": "/in/salary/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-salary-nz",
            "destination": "/nz/salary/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-salary-sg",
            "destination": "/sg/salary/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-salary-uk",
            "destination": "/uk/salary/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-salary-us",
            "destination": "/us/salary/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/cybersecurity-analyst-tax-adjusted-salary",
            "destination": "/cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/data-engineer-best-countries",
            "destination": "/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-highest-paying-countries",
            "destination": "/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-ppp-adjusted-salary",
            "destination": "/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-salary",
            "destination": "/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-salary-au",
            "destination": "/au/salary/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-salary-by-country",
            "destination": "/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-salary-ca",
            "destination": "/ca/salary/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-salary-in",
            "destination": "/in/salary/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-salary-nz",
            "destination": "/nz/salary/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-salary-sg",
            "destination": "/sg/salary/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-salary-uk",
            "destination": "/uk/salary/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-salary-us",
            "destination": "/us/salary/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-engineer-tax-adjusted-salary",
            "destination": "/data-engineer",
            "permanent": true
      },
      {
            "source": "/data-scientist-best-countries",
            "destination": "/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-highest-paying-countries",
            "destination": "/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-ppp-adjusted-salary",
            "destination": "/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-salary",
            "destination": "/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-salary-australia",
            "destination": "/au/salary/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-salary-by-country",
            "destination": "/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-salary-canada",
            "destination": "/ca/salary/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-salary-india",
            "destination": "/in/salary/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-salary-new-zealand",
            "destination": "/nz/salary/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-salary-singapore",
            "destination": "/sg/salary/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-salary-uk",
            "destination": "/uk/salary/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-salary-us",
            "destination": "/us/salary/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-tax-adjusted-salary",
            "destination": "/data-scientist",
            "permanent": true
      },
      {
            "source": "/data-scientist-uk-vs-australia",
            "destination": "/comparisons/data-scientist-uk-vs-australia",
            "permanent": true
      },
      {
            "source": "/data-scientist-us-vs-canada",
            "destination": "/comparisons/data-scientist-us-vs-canada",
            "permanent": true
      },
      {
            "source": "/data-scientist-us-vs-uk",
            "destination": "/comparisons/data-scientist-us-vs-uk",
            "permanent": true
      },
      {
            "source": "/data-scientist-vs-data-analyst",
            "destination": "/comparisons/data-scientist-vs-data-analyst",
            "permanent": true
      },
      {
            "source": "/data-scientist-vs-product-manager",
            "destination": "/comparisons/data-scientist-vs-product-manager",
            "permanent": true
      },
      {
            "source": "/data-scientist-vs-software-engineer",
            "destination": "/comparisons/data-scientist-vs-software-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-best-countries",
            "destination": "/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-highest-paying-countries",
            "destination": "/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-ppp-adjusted-salary",
            "destination": "/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-salary",
            "destination": "/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-salary-au",
            "destination": "/au/salary/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-salary-by-country",
            "destination": "/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-salary-ca",
            "destination": "/ca/salary/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-salary-in",
            "destination": "/in/salary/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-salary-nz",
            "destination": "/nz/salary/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-salary-sg",
            "destination": "/sg/salary/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-salary-uk",
            "destination": "/uk/salary/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-salary-us",
            "destination": "/us/salary/devops-engineer",
            "permanent": true
      },
      {
            "source": "/devops-engineer-tax-adjusted-salary",
            "destination": "/devops-engineer",
            "permanent": true
      },
      {
            "source": "/financial-analyst-best-countries",
            "destination": "/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-highest-paying-countries",
            "destination": "/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-ppp-adjusted-salary",
            "destination": "/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-salary",
            "destination": "/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-salary-au",
            "destination": "/au/salary/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-salary-by-country",
            "destination": "/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-salary-ca",
            "destination": "/ca/salary/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-salary-in",
            "destination": "/in/salary/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-salary-nz",
            "destination": "/nz/salary/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-salary-sg",
            "destination": "/sg/salary/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-salary-uk",
            "destination": "/uk/salary/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-salary-us",
            "destination": "/us/salary/financial-analyst",
            "permanent": true
      },
      {
            "source": "/financial-analyst-tax-adjusted-salary",
            "destination": "/financial-analyst",
            "permanent": true
      },
      {
            "source": "/highest-paying-countries-for-product-managers",
            "destination": "/rankings/highest-paying-countries-for-product-managers",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-best-countries",
            "destination": "/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-highest-paying-countries",
            "destination": "/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-ppp-adjusted-salary",
            "destination": "/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-salary",
            "destination": "/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-salary-au",
            "destination": "/au/salary/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-salary-by-country",
            "destination": "/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-salary-ca",
            "destination": "/ca/salary/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-salary-in",
            "destination": "/in/salary/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-salary-nz",
            "destination": "/nz/salary/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-salary-sg",
            "destination": "/sg/salary/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-salary-uk",
            "destination": "/uk/salary/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-salary-us",
            "destination": "/us/salary/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/machine-learning-engineer-tax-adjusted-salary",
            "destination": "/machine-learning-engineer",
            "permanent": true
      },
      {
            "source": "/product-manager-highest-paying-countries",
            "destination": "/rankings/highest-paying-countries-for-product-managers",
            "permanent": true
      },
      {
            "source": "/product-manager-ppp-adjusted-salary",
            "destination": "/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-salary",
            "destination": "/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-salary-australia",
            "destination": "/au/salary/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-salary-by-country",
            "destination": "/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-salary-canada",
            "destination": "/ca/salary/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-salary-india",
            "destination": "/in/salary/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-salary-new-zealand",
            "destination": "/nz/salary/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-salary-singapore",
            "destination": "/sg/salary/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-salary-uk",
            "destination": "/uk/salary/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-salary-us",
            "destination": "/us/salary/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-tax-adjusted-salary",
            "destination": "/product-manager",
            "permanent": true
      },
      {
            "source": "/product-manager-uk-vs-australia",
            "destination": "/comparisons/product-manager-uk-vs-australia",
            "permanent": true
      },
      {
            "source": "/product-manager-us-vs-canada",
            "destination": "/comparisons/product-manager-us-vs-canada",
            "permanent": true
      },
      {
            "source": "/product-manager-us-vs-uk",
            "destination": "/comparisons/product-manager-us-vs-uk",
            "permanent": true
      },
      {
            "source": "/product-manager-vs-data-scientist",
            "destination": "/comparisons/product-manager-vs-data-scientist",
            "permanent": true
      },
      {
            "source": "/product-manager-vs-software-engineer",
            "destination": "/comparisons/product-manager-vs-software-engineer",
            "permanent": true
      },
      {
            "source": "/professions/data-scientist",
            "destination": "/data-scientist",
            "permanent": true
      },
      {
            "source": "/professions/software-engineer",
            "destination": "/software-engineer",
            "permanent": true
      },
      {
            "source": "/project-manager-best-countries",
            "destination": "/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-highest-paying-countries",
            "destination": "/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-ppp-adjusted-salary",
            "destination": "/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-salary",
            "destination": "/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-salary-au",
            "destination": "/au/salary/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-salary-by-country",
            "destination": "/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-salary-ca",
            "destination": "/ca/salary/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-salary-in",
            "destination": "/in/salary/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-salary-nz",
            "destination": "/nz/salary/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-salary-sg",
            "destination": "/sg/salary/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-salary-uk",
            "destination": "/uk/salary/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-salary-us",
            "destination": "/us/salary/project-manager",
            "permanent": true
      },
      {
            "source": "/project-manager-tax-adjusted-salary",
            "destination": "/project-manager",
            "permanent": true
      },
      {
            "source": "/software-engineer-best-countries",
            "destination": "/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-highest-paying-countries",
            "destination": "/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-india-vs-singapore",
            "destination": "/comparisons/software-engineer-india-vs-singapore",
            "permanent": true
      },
      {
            "source": "/software-engineer-ppp-adjusted-salary",
            "destination": "/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-salary",
            "destination": "/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-salary-australia",
            "destination": "/au/salary/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-salary-by-country",
            "destination": "/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-salary-canada",
            "destination": "/ca/salary/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-salary-india",
            "destination": "/in/salary/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-salary-new-zealand",
            "destination": "/nz/salary/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-salary-singapore",
            "destination": "/sg/salary/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-salary-uk",
            "destination": "/uk/salary/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-salary-us",
            "destination": "/us/salary/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-tax-adjusted-salary",
            "destination": "/software-engineer",
            "permanent": true
      },
      {
            "source": "/software-engineer-uk-vs-australia",
            "destination": "/comparisons/software-engineer-uk-vs-australia",
            "permanent": true
      },
      {
            "source": "/software-engineer-us-vs-australia",
            "destination": "/comparisons/software-engineer-us-vs-australia",
            "permanent": true
      },
      {
            "source": "/software-engineer-us-vs-canada",
            "destination": "/comparisons/software-engineer-us-vs-canada",
            "permanent": true
      },
      {
            "source": "/software-engineer-us-vs-uk",
            "destination": "/comparisons/software-engineer-us-vs-uk",
            "permanent": true
      },
      {
            "source": "/software-engineer-vs-cybersecurity-analyst",
            "destination": "/comparisons/software-engineer-vs-cybersecurity-analyst",
            "permanent": true
      },
      {
            "source": "/software-engineer-vs-data-scientist",
            "destination": "/comparisons/software-engineer-vs-data-scientist",
            "permanent": true
      },
      {
            "source": "/software-engineer-vs-product-manager",
            "destination": "/comparisons/software-engineer-vs-product-manager",
            "permanent": true
      },
      {
            "source": "/solutions-architect-best-countries",
            "destination": "/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-highest-paying-countries",
            "destination": "/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-ppp-adjusted-salary",
            "destination": "/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-salary",
            "destination": "/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-salary-au",
            "destination": "/au/salary/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-salary-by-country",
            "destination": "/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-salary-ca",
            "destination": "/ca/salary/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-salary-in",
            "destination": "/in/salary/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-salary-nz",
            "destination": "/nz/salary/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-salary-sg",
            "destination": "/sg/salary/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-salary-uk",
            "destination": "/uk/salary/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-salary-us",
            "destination": "/us/salary/solutions-architect",
            "permanent": true
      },
      {
            "source": "/solutions-architect-tax-adjusted-salary",
            "destination": "/solutions-architect",
            "permanent": true
      }
]
  },
  async headers() {
    return [
      {
        source: "/sitemap.xml",
        headers: [
          { key: "X-Robots-Tag", value: "index, follow" },
          {
            key: "Cache-Control",
            value:
              "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          { key: "X-Robots-Tag", value: "index, follow" },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ]
  },
}

export default nextConfig
