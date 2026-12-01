import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Pelumi Oke | Cloud & Software Engineer', description: 'Cloud and software engineering portfolio showcasing AWS architecture, Python and TypeScript backend development, REST APIs, Terraform, Docker, CI/CD automation and cost analytics.' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
