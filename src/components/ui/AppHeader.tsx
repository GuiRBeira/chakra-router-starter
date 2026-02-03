import {
  Box,
  Container,
  HStack,
  Heading,
  IconButton,
  Spacer,
} from "@chakra-ui/react"
import { Link as RouterLink } from "react-router-dom"
import { Sun, Moon } from "lucide-react"
import { useColorMode } from "./color-mode"

export function AppHeader() {
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <Box borderBottomWidth="1px">
      <Container maxW="6xl" py={3}>
        <HStack>
          <RouterLink to="/">
            <Heading
              size="md"
              _hover={{ textDecoration: "none" }}
            >
              Starter
            </Heading>
          </RouterLink>
          <Spacer />

          <IconButton
            aria-label="Toggle color mode"
            variant="ghost"
            onClick={toggleColorMode}
          >
            {colorMode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </IconButton>
        </HStack>
      </Container>
    </Box>
  )
}
