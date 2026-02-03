import { Box, Heading, Text, VStack, type BoxProps } from "@chakra-ui/react"
import type { ReactNode } from "react"

type EmptyStateProps = BoxProps & {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  ...props
}: EmptyStateProps) {
  return (
    <Box
      textAlign="center"
      w="full"
      {...props}
    >
      <VStack gap={3}>
        {icon ? (
          <Box
            display="inline-flex"
            alignItems="center"
            justifyContent="center"
            w="56px"
            h="56px"
            borderRadius="lg"
            bg="bg.subtle"
            borderWidth="1px"
            borderColor="border.subtle"
          >
            {icon}
          </Box>
        ) : null}

        <Heading size="md">{title}</Heading>

        {description ? (
          <Text color="fg.subtle" maxW="55ch">
            {description}
          </Text>
        ) : null}

        {action ? <Box pt={2}>{action}</Box> : null}
      </VStack>
    </Box>
  )
}
