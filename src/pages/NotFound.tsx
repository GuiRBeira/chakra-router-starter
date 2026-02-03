import { Button, Heading, Text, VStack } from "@chakra-ui/react"
import { Link } from "react-router-dom"

export function NotFound() {
  return (
    <VStack align="start">
      <Heading size="lg">404</Heading>
      <Text>Página não encontrada.</Text>
      <Button colorScheme="teal" _hover={{ textDecoration: "none" }}>
        <Link to="/">Voltar para a Home</Link>
      </Button>
    </VStack>
  )
}
