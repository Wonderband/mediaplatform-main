import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/global.scss'

import { Poppins } from 'next/font/google'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
})

export const metadata = {
  title: 'Adgrabber | Portal',
  description: 'Adgrabber är en fullservicebyrå som skapar marknadsföring med mätbart affärsvärde. Vi är specialister och marknadschefens bästa vän.'
}

export default function RootLayout ({ children }) {
  return (
    <html lang='sv-SE' dir='ltr'>
      <body className={poppins.className}>
        {children}
      </body>
    </html>
  )
}
