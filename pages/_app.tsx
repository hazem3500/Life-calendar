import { ChakraProvider } from '@chakra-ui/react'
import theme from '../constants/theme/theme'
import { CookiesProvider } from 'react-cookie'
import type { AppProps } from 'next/app'
import AppFeedback from '../components/AppFeedback/AppFeedback'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <CookiesProvider>
      <ChakraProvider resetCSS theme={theme}>
        <AppFeedback>
          <Component {...pageProps} />
        </AppFeedback>
      </ChakraProvider>
    </CookiesProvider>
  )
}

export default MyApp
