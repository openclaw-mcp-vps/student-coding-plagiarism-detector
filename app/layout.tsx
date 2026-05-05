import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CodeGuard — Student Code Plagiarism Detector',
  description: 'Detect code plagiarism in programming assignments. Advanced similarity detection across languages, variable renaming, and structural changes.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0dc5215b-dd2f-48cb-9355-e76a6f812ce6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
