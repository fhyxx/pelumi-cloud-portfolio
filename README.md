# Pelumi Oke — Cloud & Software Engineering Portfolio

A project-led portfolio showcasing practical engineering across AWS cloud infrastructure, backend/API development, DevOps automation, infrastructure as code and data-driven tooling.

**Live portfolio:** https://pelumi-cloud-portfolio.vercel.app/  
**GitHub:** https://github.com/fhyxx  
**LinkedIn:** https://www.linkedin.com/in/oluwapelumioke

## Engineering focus

I build and document software systems with attention to secure design, maintainability, testing and operational considerations. My work combines an AWS cloud engineering foundation with hands-on backend and web development.

- **Cloud & architecture:** AWS VPC, EC2, IAM, S3, Lambda, API Gateway, DynamoDB, Cognito, ECS and ECR.
- **Backend & APIs:** Python, Node.js/Express, REST API design, JWT-based authentication, OAuth scopes, validation and OpenAPI.
- **Web development:** TypeScript, JavaScript, React, Next.js, HTML and CSS.
- **Delivery & automation:** Docker, GitHub Actions, CI/CD, GitHub OIDC and container registries.
- **Infrastructure as code:** Terraform, modular infrastructure definitions, remote state and validation.
- **Quality practices:** automated tests, linting, type checking and technical documentation.

## Selected projects

The five projects below represent different parts of the engineering lifecycle. Deployment status is stated explicitly: a validated design or local implementation is not presented as a live production system.

| # | Project | Focus | Source |
|---|---|---|---|
| 01 | AWS Three-Tier Network & Application Foundation | VPC design, subnet segmentation, security groups, EC2, Terraform and state management | [Repository](https://github.com/fhyxx/aws-three-tier-architecture) |
| 02 | Containerized CI/CD Pipeline | Node.js, Docker, GitHub Actions, OIDC, ECR, ECS and Fargate deployment | [Repository](https://github.com/fhyxx/pelumi-containerized-cicd) |
| 03 | AWS Cloud Migration Blueprint | Migration assessment, target architecture, hybrid networking, MGN, DMS, DataSync, Terraform design and cost model | [Repository](https://github.com/fhyxx/aws-cloud-migration-blueprint) |
| 04 | AWS Cost Optimization Dashboard | Python, Streamlit, Pandas, Plotly, billing analysis, anomaly detection, recommendations and exports | [Repository](https://github.com/fhyxx/aws-cost-optimization-dashboard) · [Live demo](https://aws-cost-optimization-dashboard-rjcxdmifaqmqiqynpsw7cl.streamlit.app/) |
| 05 | AWS Serverless Task Management REST API | Python, Lambda, API Gateway, Cognito, DynamoDB, Terraform, OpenAPI and automated tests | [Repository](https://github.com/fhyxx/fhyxx-aws-serverless-rest-api) |

### Project scope and verification notes

- **Project 01:** A cost-conscious AWS network and application foundation. The repository documents a six-subnet VPC design, Terraform, security controls and independently verified EC2 bootstrap testing. It is not represented as a fully deployed production three-tier application; the baseline resources were subject to cleanup and audit.
- **Project 02:** An end-to-end container delivery workflow. GitHub Actions builds and tests the Node.js application, publishes versioned images to GHCR and ECR, and deploys to ECS Fargate using GitHub OIDC. The deployment was tested and verified, then scaled down for cost control.
- **Project 03:** A fictional, design-only migration case study. It includes discovery assumptions, target architecture, migration service design, implementation preparation, runbooks, rollback planning and a documented cost model. It has not been deployed.
- **Project 04:** A billing analytics dashboard using synthetic demonstration data. It supports CSV analysis, spend trends, explainable anomaly rules, evidence-led recommendations and downloadable reports. It does not connect to AWS or claim actual customer savings.
- **Project 05:** A serverless task API implementation with Cognito JWT authorization, route scopes and user-scoped DynamoDB access. It includes Terraform, OpenAPI, tests and CI. It has not been deployed to AWS or live-verified.

Visit each repository for architecture diagrams, implementation details, tests, CI configuration, evidence and project-specific limitations.

## Certifications

- **AWS Certified Solutions Architect – Associate** — [Verify on Credly](https://www.credly.com/badges/e33418b2-b5f6-43c0-9955-b101d2041400/public_url)
- **AWS Certified Cloud Practitioner** — [Verify on Credly](https://www.credly.com/badges/8dd03523-b93e-4837-9be3-bccac6b0c3d2/public_url)
- [View all credentials on Credly](https://www.credly.com/users/pelumi-oke.38928bbb)

## Contact

I am open to international and remote opportunities across software engineering, backend development, cloud engineering and DevOps, and to collaborating with engineers building useful, reliable software.

- Email: [okepelumi5@gmail.com](mailto:okepelumi5@gmail.com)
- LinkedIn: https://www.linkedin.com/in/oluwapelumioke
- GitHub: https://github.com/fhyxx

## Run the portfolio locally

**Prerequisites:** Node.js 20.9.0 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Run a production build before deployment:

```bash
npm run build
```

## Deploy with Vercel

1. Import this repository into Vercel.
2. Confirm Next.js is detected and the project root is selected.
3. Deploy and inspect the generated URL.
4. After future pushes, check the deployment result and verify navigation, project links, resume download and responsive layouts.

Do not commit credentials, environment files, Terraform state, plan files or other secrets. Configure any required environment variables in Vercel.

---

*Project descriptions distinguish implemented, tested, deployed and design-only work. Refer to the individual repositories for the latest technical evidence and limitations.*
