import 'bootstrap/dist/css/bootstrap.min.css'
import './globals.css'

export const metadata = {
  title: 'Ashish Agrawal – Full-Stack Web Developer',
  description: 'Personal portfolio of Ashish Agrawal – 10+ years of expertise in frontend, WordPress, MySQL, Git, and modern web technologies.',
  keywords: ['Frontend Developer', 'WordPress Developer', 'Full Stack', 'React', 'Next.js', 'Gurugram'],
  authors: [{ name: 'Ashish Agrawal' }],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
