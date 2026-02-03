import { Center, Spinner, Text, VStack, type CenterProps } from "@chakra-ui/react"

type PageLoadingProps = CenterProps & {
  label?: string
}

export function PageLoading({ label = "Loading...", ...props }: PageLoadingProps) {
  return (
    <Center py={16} {...props}>
      <VStack gap={3}>
        <Spinner size="lg" />
        <Text color="fg.subtle">{label}</Text>
      </VStack>
    </Center>
  )
}
