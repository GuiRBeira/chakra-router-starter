import { Box, Container } from "@chakra-ui/react"
import { Outlet } from "react-router-dom"
import { AppHeader } from "@/components/ui/AppHeader"

export function RootLayout() {
  return (
    <Box minH="100vh">
      <AppHeader />
      <Container maxW="6xl" py={6}>
        <Outlet />
      </Container>
    </Box>
  )
}
